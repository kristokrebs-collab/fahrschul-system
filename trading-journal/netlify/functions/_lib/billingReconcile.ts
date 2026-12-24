/**
 * Daily comparison with Stripe (`billing-reconcile.mts`, Runde 11, Linse 1 #13 / #3): the webhook is the fast path, this is the safety
 * net for everything a webhook cannot do or can miss.
 *
 *  1. Every open subscription is read from Stripe again and written (`syncSubscription`, fresh): a missed or failed webhook, a trial that
 *     ended without an event we handled, a subscription that vanished – the profile follows Stripe, not the other way round.
 *  2. Every profile that still shows a paid plan is recomputed from the database facts (`recomputePlan`): a stale `team` of a member whose
 *     seat went away, a plan of a subscription row that ended. Teams are re-checked (`recomputeMembers`: surplus seats are removed).
 *  3. Referral credits that waited out `REFERRAL_HOLD_DAYS` are put on the referrer's Stripe balance (`applyPendingCredits`).
 *  4. Subscriptions of the last days that Stripe has and we do not (the webhook never arrived): the customer paid, so they get the plan.
 *
 * A scheduled function is stopped after 30 s, so the run has a deadline (`BUDGET_MS`). The short steps come first (4, 3), then the
 * subscriptions and the profiles share the rest, stalest first: a big stock is worked off over several days, nothing starves. Nothing here sends mail or money; a Stripe error on one row is counted and the run goes on. Never logs ids of people.
 */
import { isMissingTable } from "./account";
import { audit } from "./audit";
import { envOptional } from "./env";
import {
  applyPendingCredits,
  customerIdOf,
  lookUpSubscription,
  recomputeMembers,
  recomputePlan,
  stripeApi,
  syncSubscription,
} from "./stripe";
import { supabaseAdmin } from "./supabase";

const LIMIT = 200;
const OPEN = new Set(["trialing", "active", "past_due", "unpaid", "paused", "incomplete"]);

export interface ReconcileSummary {
  /** Stripe is configured (steps 1 and 3 ran). */
  stripe: boolean;
  /** Open subscriptions read again from Stripe. */
  subscriptions: number;
  /** …of which Stripe could not be asked. */
  subscriptionsFailed: number;
  /** Profiles with a paid plan that were recomputed. */
  profiles: number;
  /** …whose plan changed. */
  profilesChanged: number;
  /** Team seats removed (more members than paid seats). */
  seatsRemoved: number;
  /** Referral credits put on a Stripe balance. */
  creditsApplied: number;
  /** Paid subscriptions Stripe had and we did not (a lost webhook). */
  recovered: number;
  /** The time ran out before everything was looked at (the rest is first tomorrow). */
  cut: boolean;
}

/** Stop starting new work after this (the platform ends the function at 30 s; one Stripe call may take a few seconds). */
export const BUDGET_MS = 22_000;
const RECENT_DAYS = 4;

/** Step 4: what Stripe sold in the last days and our table does not know. */
async function recoverLost(now: number, out: ReconcileSummary): Promise<void> {
  try {
    const recent = await stripeApi().subscriptions.list({ status: "all", created: { gte: Math.floor(now / 1000) - RECENT_DAYS * 86_400 }, limit: 100 });
    const ids = recent.data.filter((s) => OPEN.has(s.status) && s.status !== "incomplete").map((s) => s.id);
    if (!ids.length) return;
    const { data, error } = await supabaseAdmin().from("subscriptions").select("id").in("id", ids);
    if (error) return;
    const known = new Set(((data ?? []) as { id: string }[]).map((r) => r.id));
    for (const s of recent.data) {
      if (!ids.includes(s.id) || known.has(s.id)) continue;
      if (await syncSubscription(s, { fresh: true, eventAt: Math.floor(now / 1000) })) out.recovered++;
    }
  } catch (e) {
    console.error("[fn] reconcile recent failed", e instanceof Error ? e.name : typeof e);
  }
}

/** Step 3: referral credits whose hold has run out. */
async function releaseCredits(now: number, out: ReconcileSummary, late: () => boolean): Promise<void> {
  const pending = await supabaseAdmin().from("affiliate_ledger").select("referrer_id").eq("kind", "credit").eq("status", "pending").limit(LIMIT);
  if (pending.error) return;
  for (const referrer of new Set(((pending.data ?? []) as { referrer_id: string }[]).map((r) => r.referrer_id))) {
    if (late()) return;
    try {
      const customer = await customerIdOf(referrer);
      if (customer) out.creditsApplied += await applyPendingCredits(referrer, customer, now);
    } catch (e) {
      console.error("[fn] reconcile credit failed", e instanceof Error ? e.name : typeof e);
    }
  }
}

/** Step 1: the open subscriptions, read again from Stripe. */
async function rereadSubscriptions(now: number, out: ReconcileSummary, late: () => boolean): Promise<void> {
  const sb = supabaseAdmin();
  const { data, error } = await sb.from("subscriptions").select("id,user_id,status,updated_at").neq("status", "canceled").order("updated_at", { ascending: true }).limit(LIMIT * 2);
  if (error) {
    if (!isMissingTable(error)) console.error("[fn] reconcile subscriptions read failed", error.code);
    return;
  }
  const open = ((data ?? []) as { id: string; user_id: string; status: string }[]).filter((r) => OPEN.has(r.status)).slice(0, LIMIT);
  for (const r of open) {
    if (late()) return;
    const sub = await lookUpSubscription(r.id);
    if (!sub) {
      out.subscriptionsFailed++;
      continue;
    }
    try {
      if (sub === "gone") {
        await sb.from("subscriptions").update({ status: "canceled", updated_at: new Date(now).toISOString() }).eq("id", r.id);
        await recomputePlan(r.user_id);
      } else await syncSubscription(sub, { fresh: true, eventAt: Math.floor(now / 1000) });
      out.subscriptions++;
    } catch (e) {
      out.subscriptionsFailed++;
      console.error("[fn] reconcile sync failed", e instanceof Error ? e.name : typeof e);
    }
  }
}

/** Step 2: the profiles that still claim a paid plan. */
async function recheckProfiles(out: ReconcileSummary, late: () => boolean): Promise<void> {
  const paid = await supabaseAdmin().from("profiles").select("id,plan,plan_status,trial_end").neq("plan", "free").limit(LIMIT * 2);
  if (paid.error) {
    if (!isMissingTable(paid.error)) console.error("[fn] reconcile profiles read failed", paid.error.code);
    return;
  }
  for (const p of ((paid.data ?? []) as { id: string; plan: string; plan_status: string | null; trial_end: string | null }[]).slice(0, LIMIT)) {
    if (late()) return;
    try {
      const info = await recomputePlan(p.id);
      out.profiles++;
      if (info.plan !== p.plan || info.status !== (p.plan_status ?? "none") || (info.trialEnd ?? null) !== (p.trial_end ?? null)) out.profilesChanged++;
      out.seatsRemoved += await recomputeMembers(p.id);
    } catch (e) {
      console.error("[fn] reconcile profile failed", e instanceof Error ? e.name : typeof e);
    }
  }
}

export async function reconcileBilling(now = Date.now(), budgetMs = BUDGET_MS): Promise<ReconcileSummary> {
  const started = Date.now();
  const out: ReconcileSummary = {
    stripe: !!envOptional("STRIPE_SECRET_KEY"),
    subscriptions: 0,
    subscriptionsFailed: 0,
    profiles: 0,
    profilesChanged: 0,
    seatsRemoved: 0,
    creditsApplied: 0,
    recovered: 0,
    cut: false,
  };
  /** Past `share` of the budget – and remember that something was left. */
  const after = (share: number) => (): boolean => {
    const late = Date.now() - started >= budgetMs * share;
    if (late) out.cut = true;
    return late;
  };
  if (out.stripe) {
    await recoverLost(now, out);
    await releaseCredits(now, out, after(0.35));
    await rereadSubscriptions(now, out, after(0.75));
  }
  await recheckProfiles(out, after(1));
  if (out.subscriptionsFailed || out.profilesChanged || out.seatsRemoved || out.recovered) await audit(null, "billing.reconcile", { ...out });
  return out;
}
