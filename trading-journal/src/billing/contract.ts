/**
 * Wire contract of the billing functions (P10) – request / response shapes shared by the client (`src/billing/api.ts`)
 * and the Netlify functions (`netlify/functions/billing-*.mts`, imported by relative path). PURE: types and tiny
 * validators only, no `@/…` alias, no React.
 *
 * Routes (all JSON, errors in the shared envelope `{ error: { code, message } }`):
 * - GET  /api/v1/billing/status[?invoices=1]  → `BillingStatus` (config always; plan / subscription when signed in)
 * - POST /api/v1/billing/checkout             `CheckoutRequest` → `CheckoutResponse` (Stripe Checkout URL)
 * - POST /api/v1/billing/portal               `PortalRequest` → `PortalResponse` (portal URL, or the changed subscription)
 * - POST /api/v1/billing/code                 `{ code }` → `CodeLookup` (promotion code preview)
 * - GET  /api/v1/billing/referral[?code=…]    → `ReferralInfo` (own code + stats) / `ReferralCheck` (public check)
 * - POST /api/v1/stripe/webhook               Stripe only (raw body + `stripe-signature`)
 */
import type { PaidPlanId } from "./plans";
import type { BillingInterval, PlanId, PlanInfo, PlanStatus } from "./types";

export interface PriceInfo {
  /** Cents (per seat for team). */
  amount: number;
  currency: string;
  interval: BillingInterval;
}

/** Why payments are not available (`enabled: false`). */
export type BillingOffReason = "stripe_missing" | "functions_missing" | "no_cloud";

export interface BillingConfig {
  /** Stripe is configured (secret key + at least one price) – checkout works. */
  enabled: boolean;
  reason?: BillingOffReason;
  trialDays: number;
  referralTrialDays: number;
  /** Trial without a card (`payment_method_collection: if_required`). */
  cardless: boolean;
  /** Real Stripe prices per plan / interval (missing = not configured or Stripe unreachable). */
  prices: Partial<Record<PaidPlanId, Partial<Record<BillingInterval, PriceInfo>>>>;
  /** Plans that can be bought right now (a configured price id). */
  available: PaidPlanId[];
  /**
   * The AI coach can actually answer (`ANTHROPIC_API_KEY` set on the server). Without it the pricing page never sells
   * "KI-Coach" (Review F06); absent (older server / no functions) counts as off.
   */
  coachAi?: boolean;
  /**
   * Services this deployment can NOT deliver right now. Whatever needs one of them is not sold (highlights, comparison, tariff details,
   * upgrade sheet). Absent (config not loaded yet, older server) = nothing known to be missing – nothing can be ordered in that state either.
   */
  missingServices?: Service[];
  /**
   * The purchase flow may start (B4): Stripe is set up AND the operator's legal texts are complete (`legalReady`). The SERVER
   * decides (`netlify/functions/_lib/purchase.ts`); absent (older server) counts as locked – never an invented "open".
   */
  purchaseOpen?: boolean;
  /** Why it is locked (`stripe`: no secret key / price; `legal`: Impressum / AGB / Datenschutz of the operator missing). */
  purchaseBlockedBy?: PurchaseBlock[];
  /**
   * V15: Stripe runs in its SANDBOX (the server's secret key is a test-mode key): nothing is charged, Stripe's test cards work. The server then opens
   * the purchase flow even while the legal texts are missing (`legalDraft`) – the browser shows the test banner and keeps it shut when its
   * own publishable key is a LIVE one (a mixed set-up is never sold). Absent (older server) = not the test mode.
   */
  testMode?: boolean;
  /** V15: the operator's legal texts are incomplete – the in-app drafts with placeholders stand in (only in the test mode the flow is open). */
  legalDraft?: boolean;
  /** Stripe Tax is on (`STRIPE_AUTOMATIC_TAX`): the checkout shows the tax; off = the amounts are the list prices, tax is the operator's matter. */
  automaticTax?: boolean;
  /** SHA-256 of the consent wordings the server knows (`src/legal/consentRecord.ts`) – the order sheet compares it with its own. */
  consentHash?: string;
  /** Contract e-mails (Resend + sender) are set up: the cancel / withdraw confirmation can be sent. */
  mailReady?: boolean;
}

export type PurchaseBlock = "stripe" | "legal";

/**
 * Services a sold feature depends on besides the AI key: `exchange` = keys can be stored encrypted (`EXCHANGE_ENC_KEY_V1`), `background` = the
 * schedule really runs (Netlify runs scheduled functions on the production deploy only), `mail` = Resend, `phone` = Twilio, `sec` = SEC contact.
 */
export const SERVICES = ["exchange", "background", "mail", "phone", "sec"] as const;
export type Service = (typeof SERVICES)[number];

export interface SubscriptionSummary {
  id: string;
  plan: PlanId;
  status: PlanStatus;
  interval: BillingInterval | null;
  seats: number;
  /** ISO end of the current period (renewal or end date). */
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
  /** ISO date the subscription will end (cancellation scheduled), null when it renews. */
  cancelAt: string | null;
  trialEnd: string | null;
  /** ISO date collection resumes (paused), null when not paused. */
  pausedUntil: string | null;
  /** Cents per period (all seats), null when unknown. */
  amount: number | null;
  currency: string | null;
  /** ISO time the contract was concluded (the subscription row was created) – the withdrawal period (14 days) counts from it; null when unknown. */
  startedAt?: string | null;
  /** A payment method is on file (false during a card-less trial). */
  hasPaymentMethod: boolean | null;
}

export interface InvoiceSummary {
  id: string;
  number: string | null;
  status: string | null;
  /** Cents. */
  total: number;
  currency: string;
  /** ISO creation date. */
  created: string;
  hostedUrl: string | null;
  pdfUrl: string | null;
}

export interface TeamSeats {
  seats: number;
  used: number;
}

export interface BillingStatus {
  config: BillingConfig;
  /** Effective plan of the signed-in user; null when the request was anonymous. */
  plan: PlanInfo | null;
  subscription: SubscriptionSummary | null;
  /** Only with `?invoices=1` (newest first, ≤ 6); null when not requested / unavailable. */
  invoices: InvoiceSummary[] | null;
  /** The user has a Stripe customer (portal available). */
  hasCustomer: boolean;
  /** The user already used a trial (no second one). */
  trialUsed: boolean;
  /** Team owner: seats bought / used. */
  team: TeamSeats | null;
}

export interface CheckoutRequest {
  plan: PaidPlanId;
  interval: BillingInterval;
  /** Team seats (2–50); ignored for the other plans. */
  seats?: number;
  /** Customer-facing promotion code (re-validated on the server). */
  code?: string;
  /** Referral code (`?ref=`). */
  ref?: string;
  /** Same-origin path (+ hash) to return to, e.g. `/#preise`. */
  returnTo?: string;
  /** One UUID per order (made when the order sheet opens): the idempotency key – a double click never makes two sessions. */
  orderId: string;
  /** Both boxes of the order sheet, ticked (§ 312j / § 356 BGB). The server refuses anything else. */
  consents: { terms: boolean; immediateStart: boolean };
  /** SHA-256 of the consent wordings the person was SHOWN (`consentSetHash`). */
  consentHash: string;
}

export interface CheckoutResponse {
  url: string;
  sessionId: string;
}

/**
 * Paket V: the order paid INSIDE the app (Stripe Elements). `POST /billing/subscribe` with the same body as the checkout starts it;
 * a second call with `setupIntent` (the trial path, after `confirmCardSetup`) asks the server to create the subscription. The card
 * itself never reaches us: the browser hands it to Stripe, we only see the intent's id. "Aktiv" is still only what the webhook writes.
 */
export interface SubscribeRequest extends CheckoutRequest {
  /** Second step of the trial path: the SetupIntent Stripe confirmed (`seti_…`). */
  setupIntent?: string;
}

export interface SubscribeResponse {
  /** `setup`: a trial – confirm the card with `confirmCardSetup`; `payment`: pay the first invoice with `confirmCardPayment`; `created`: the subscription exists (second step). */
  kind: "setup" | "payment" | "created";
  clientSecret?: string;
  /** The subscription (payment path, and the second step of the trial path). */
  subscriptionId?: string | null;
  /** Trial days of this order (0 = the first payment is today). */
  trialDays: number;
  /** Shown after the payment: brand and last four of the card Stripe stored (never more). */
  card?: { brand: string | null; last4: string | null } | null;
}

/* ------------------------------------------------------------------ cancel / withdraw without a login (§ 312k, § 356a BGB) */

export const CONTRACT_KINDS = ["cancel", "withdraw"] as const;
export type ContractKind = (typeof CONTRACT_KINDS)[number];

/**
 * POST /api/v1/billing/contract – the declaration (no login needed; with a login of the same address it runs at once).
 * The answer is the same whether or not a contract exists for the address (nobody can probe who has one).
 */
export interface ContractDeclaration {
  kind: ContractKind;
  email: string;
  /** Withdrawal: name of the consumer (§ 356a: name, contract, way of contact). */
  name?: string;
  /** Withdrawal / cancel: free text naming the contract (plan, order date). */
  contract?: string;
}

export interface ContractReceipt {
  kind: ContractKind;
  /** ISO time the declaration was received (server clock) – shown to the person and written in the mail. */
  receivedAt: string;
  /** `sent`: the confirmation mail is on its way; `unavailable`: the operator has not set up mail yet (the declaration is stored, the page says so). */
  mail: "sent" | "unavailable";
  /** `done`: executed at once (signed in as this address); `check`: waits for the link in the mail. */
  next: "done" | "check";
}

/** POST /api/v1/billing/contract/confirm `{ token }` – the link of the mail. */
export interface ContractConfirmResponse {
  kind: ContractKind;
  /** `done` ended / scheduled; `none` no running contract; `expired` link too old; `late` (withdraw) the 14 days are over. */
  status: "done" | "none" | "expired" | "late";
  /** ISO time the contract ends (cancel: period end; withdraw: now). */
  endsAt: string | null;
  confirmedAt: string;
}

export const PORTAL_FLOWS = ["manage", "cancel", "update", "payment"] as const;
export type PortalFlow = (typeof PORTAL_FLOWS)[number];

export const PORTAL_ACTIONS = ["cancel", "resume", "pause", "feedback"] as const;
export type PortalAction = (typeof PORTAL_ACTIONS)[number];

/** Stripe's `cancellation_details.feedback` values. */
export const CANCEL_REASONS = [
  "too_expensive",
  "missing_features",
  "unused",
  "switched_service",
  "too_complex",
  "low_quality",
  "customer_service",
  "other",
] as const;
export type CancelReason = (typeof CANCEL_REASONS)[number];

export interface PortalRequest {
  /** Open the Stripe customer portal (optionally deep-linked into a flow). */
  flow?: PortalFlow;
  /** Change the subscription directly (in-app cancellation, undo, pause). */
  action?: PortalAction;
  reason?: CancelReason;
  comment?: string;
  /** pause: months (1–3). */
  months?: number;
  returnTo?: string;
}

export interface PortalResponse {
  url?: string;
  subscription?: SubscriptionSummary | null;
  plan?: PlanInfo;
  /** In-app cancel: the confirmation mail (§ 312k Abs. 4 BGB) went out (`sent`) or mail is not set up (`unavailable`). */
  mail?: "sent" | "unavailable";
}

export interface CodeLookup {
  valid: boolean;
  code: string;
  percentOff?: number | null;
  /** Cents. */
  amountOff?: number | null;
  currency?: string | null;
  duration?: "once" | "repeating" | "forever";
  durationInMonths?: number | null;
  /** Only for customers without a payment so far. */
  firstTimeOnly?: boolean;
  /** Restricted to some products. */
  restricted?: boolean;
  /** German note (why invalid, or the terms). */
  message?: string;
}

export interface ReferralCheck {
  valid: boolean;
  trialDays: number;
}

export interface LedgerEntry {
  id: number;
  kind: "credit" | "commission" | "reversal";
  /** Cents. */
  amount: number;
  currency: string;
  status: "pending" | "applied" | "paid" | "void";
  createdAt: string;
}

export interface ReferralInfo {
  code: string;
  /** Path to share (`/?ref=CODE`); the client prefixes its origin. */
  path: string;
  trialDays: number;
  /** Credit per paying referral (cents), null for affiliates (commission instead). */
  rewardCents: number | null;
  /** Affiliate commission in percent, null for normal referrals. */
  commissionPct: number | null;
  currency: string;
  stats: { signups: number; paying: number };
  earned: { pending: number; applied: number };
  ledger: LedgerEntry[];
}

/* ------------------------------------------------------------------ validators (client + server) */

/** Referral codes: 6–12 upper-case letters / digits (normalised to upper case). */
export const REF_CODE_RE = /^[A-Z0-9]{6,12}$/;

export function normalizeRefCode(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const c = raw.trim().toUpperCase();
  return REF_CODE_RE.test(c) ? c : null;
}

/** Stripe promotion codes: letters, digits and dashes (3–40). */
export const PROMO_CODE_RE = /^[A-Za-z0-9-]{3,40}$/;

export function normalizePromoCode(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const c = raw.trim().toUpperCase();
  return PROMO_CODE_RE.test(c) ? c : null;
}

/**
 * A safe same-origin return target: a path (no `//`, no scheme, ≤ 200 chars) and an optional `#hash` of the hash router.
 * Anything else falls back to `/#preise`.
 */
export function safeReturnTo(raw: unknown, fallback = "/#preise"): { path: string; hash: string } {
  const parse = (s: string) => {
    const m = /^(\/(?!\/)[A-Za-z0-9._~\-/]*)(#[A-Za-z0-9_\-/=&.]*)?$/.exec(s);
    return m ? { path: m[1]!, hash: m[2] ?? "" } : null;
  };
  if (typeof raw === "string" && raw.length <= 200) {
    const ok = parse(raw);
    if (ok) return ok;
  }
  return parse(fallback) ?? { path: "/", hash: "" };
}
