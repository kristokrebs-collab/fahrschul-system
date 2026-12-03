/**
 * P10 billing UI: PlanCard states (no cloud / closed / signed out / Pro with the § 312k button / trial countdown),
 * UpgradeTeaser → UpgradeSheet (via BillingHost), LimitMeter, the dunning banner, the in-app cancellation flow and the
 * pricing page (h1, four plans, comparison table, honest states).
 */
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { BillingStatus, SubscriptionSummary } from "@/billing/contract";
import { resetBilling, useBilling } from "@/billing/store";
import { BillingBanner, BillingCard, BillingHost, LimitMeter, PlanCard, UpgradeTeaser } from "@/billing/ui";
import { setCloudEnabledForTests } from "@/cloud/env";
import { resetCloudSession, useCloudSession } from "@/cloud/session";
import { MotionRoot } from "@/motion/MotionRoot";
import { clearReturnTo, peekReturnTo } from "@/store/returnTo";
import { PreiseView } from "@/views/preise";

const USER = { id: "11111111-1111-4111-8111-111111111111", email: "t@example.com", aal: "aal1" as const, mfaEnrolled: false };
const CONFIG: BillingStatus["config"] = { enabled: true, trialDays: 14, referralTrialDays: 30, cardless: false, prices: {}, available: ["pro", "premium", "team"], purchaseOpen: true };
const SUB: SubscriptionSummary = {
  id: "sub_1",
  plan: "pro",
  status: "active",
  interval: "month",
  seats: 1,
  currentPeriodEnd: "2026-11-12T08:00:00Z",
  cancelAtPeriodEnd: false,
  cancelAt: null,
  trialEnd: null,
  pausedUntil: null,
  amount: 1200,
  currency: "eur",
  hasPaymentMethod: true,
};
const ACCOUNT = (sub: SubscriptionSummary | null, plan = sub ? { plan: sub.plan, status: sub.status, trialEnd: sub.trialEnd } : { plan: "free" as const, status: "none" as const, trialEnd: null }) => ({
  userId: USER.id,
  plan,
  subscription: sub,
  invoices: [],
  hasCustomer: !!sub,
  trialUsed: false,
  team: null,
});

const posts: { path: string; body: unknown }[] = [];

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  posts.length = 0;
  setCloudEnabledForTests(true);
  resetCloudSession();
  useCloudSession.setState({ phase: "signedOut" });
  resetBilling();
  clearReturnTo();
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string, init: RequestInit = {}) => {
      const url = new URL(input, "https://journal.test");
      const body = init.body ? JSON.parse(String(init.body)) : null;
      posts.push({ path: url.pathname, body });
      if (url.pathname.endsWith("/portal")) {
        const cur = useBilling.getState().account?.subscription ?? SUB;
        const next = body.action === "cancel" ? { ...cur, cancelAtPeriodEnd: true, cancelAt: cur.currentPeriodEnd } : { ...cur, cancelAtPeriodEnd: false, cancelAt: null };
        return Response.json({ subscription: next, plan: { plan: "pro", status: "active", trialEnd: null } });
      }
      const st = useBilling.getState();
      return Response.json({ config: st.config ?? CONFIG, plan: st.account?.plan ?? null, subscription: st.account?.subscription ?? null, invoices: [], hasCustomer: !!st.account?.hasCustomer, trialUsed: false, team: null });
    }),
  );
});

afterEach(() => {
  setCloudEnabledForTests(null);
  resetCloudSession();
  resetBilling();
  vi.unstubAllGlobals();
});

const wrap = (ui: React.ReactNode) => render(<MotionRoot>{ui}</MotionRoot>);

describe("PlanCard", () => {
  it("renders nothing without cloud", () => {
    setCloudEnabledForTests(false);
    const { container } = wrap(<PlanCard />);
    expect(container).toBeEmptyDOMElement();
  });

  it("closed shop: the honest notice", () => {
    useBilling.setState({ config: { ...CONFIG, enabled: false, reason: "stripe_missing" } });
    wrap(<PlanCard />);
    expect(screen.getByTestId("billing-closed")).toHaveTextContent("Zahlungen noch nicht eingerichtet");
  });

  it("Stripe set up but the operator's legal texts missing: the notice names what is missing and does NOT claim that everything is unlocked", () => {
    useBilling.setState({ config: { ...CONFIG, purchaseOpen: false, purchaseBlockedBy: ["legal"] } });
    wrap(<PlanCard />);
    const note = screen.getByTestId("billing-closed");
    expect(note).toHaveTextContent("Bestellung noch nicht freigeschaltet");
    expect(note).toHaveTextContent("Impressum, AGB und Datenschutz des Betreibers fehlen noch");
    expect(note.textContent).not.toMatch(/alle Funktionen freigeschaltet/);
  });

  it("an open shop shows no such notice", () => {
    useBilling.setState({ config: CONFIG });
    wrap(<PlanCard />);
    expect(screen.queryByTestId("billing-closed")).toBeNull();
  });

  it("signed out: sign in, and the pricing page when navigation is wired", () => {
    useBilling.setState({ config: CONFIG });
    const nav = vi.fn();
    wrap(<PlanCard onNavigate={nav} />);
    expect(screen.getByText("Melde dich an, um ein Abo abzuschließen.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Tarife ansehen" }));
    expect(nav).toHaveBeenCalledWith("preise");
    fireEvent.click(screen.getByRole("button", { name: "Anmelden" }));
    expect(useCloudSession.getState().sheet.open).toBe(true);
  });

  it("Pro: status, renewal, price and the always-visible cancel button", () => {
    useCloudSession.setState({ phase: "signedIn", user: USER });
    useBilling.setState({ config: CONFIG, account: ACCOUNT(SUB) });
    wrap(<PlanCard usage={{ savedViews: 25 }} />);
    expect(screen.getByText("Aktiv")).toBeInTheDocument();
    expect(screen.getByTestId("plan-next")).toHaveTextContent("Verlängert sich am 12.11.2026.");
    expect(screen.getByText("12 € pro Monat")).toBeInTheDocument();
    expect(screen.getByTestId("limit-savedViews")).toHaveAttribute("data-full");
    fireEvent.click(screen.getByRole("button", { name: "Verträge hier kündigen" }));
    expect(useBilling.getState().cancelOpen).toBe(true);
  });

  it("trial: days left in rolling digits; cancelled: undo instead of cancel", () => {
    useCloudSession.setState({ phase: "signedIn", user: USER });
    const trialEnd = new Date(Date.now() + 5 * 86_400_000 - 60_000).toISOString();
    useBilling.setState({ config: CONFIG, account: ACCOUNT({ ...SUB, status: "trialing", trialEnd }) });
    const { unmount } = wrap(<PlanCard />);
    // the rolling number is read as „5“ and the unit once: „5 Tage Testphase“, never „5 Tage Tage Testphase“ (V15)
    // (RollingDigits puts its label into a leading sr-only span; the digit columns after it are aria-hidden)
    expect(screen.getByTestId("plan-trial").querySelector(".sr-only")?.textContent).toBe("5");
    expect(screen.getByTestId("plan-trial")).toHaveTextContent("Tage Testphase");
    expect(screen.getByTestId("plan-trial").textContent).not.toMatch(/Tage.*Tage/);
    unmount();
    useBilling.setState({ account: ACCOUNT({ ...SUB, cancelAtPeriodEnd: true, cancelAt: SUB.currentPeriodEnd }) });
    wrap(<PlanCard />);
    expect(screen.getByRole("button", { name: "Kündigung zurücknehmen" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Verträge hier kündigen" })).toBeNull();
  });
});

describe("BillingCard", () => {
  it("no invoices of its own: a team seat says who gets them, a free account when they appear (P2-08)", async () => {
    useCloudSession.setState({ phase: "signedIn", user: USER });
    // Premium through the group's team: a plan, no own subscription, no Stripe customer
    useBilling.setState({ config: CONFIG, account: { ...ACCOUNT(null, { plan: "premium", status: "active", trialEnd: null }), hasCustomer: false } });
    const seat = wrap(<BillingCard />);
    const card = screen.getByTestId("billing-card");
    expect(card).toHaveTextContent("Keine eigenen Rechnungen");
    expect(card).toHaveTextContent("die Rechnungen bekommt der Inhaber");
    expect(card).not.toHaveTextContent("sobald du ein Abo hast");
    seat.unmount();
    useBilling.setState({ config: CONFIG, account: ACCOUNT(null) });
    wrap(<BillingCard />);
    expect(screen.getByTestId("billing-card")).toHaveTextContent("Noch keine Rechnungen");
    expect(screen.getByTestId("billing-card")).toHaveTextContent("Rechnungen erscheinen hier, sobald du ein Abo hast.");
  });
});

describe("gates", () => {
  it("UpgradeTeaser opens the UpgradeSheet with the feature and the right plan", async () => {
    useBilling.setState({ config: CONFIG });
    wrap(
      <>
        <UpgradeTeaser feature="coachAi" />
        <BillingHost />
      </>,
    );
    expect(screen.getByTestId("upgrade-teaser")).toHaveTextContent("Ab Premium");
    fireEvent.click(screen.getByRole("button", { name: "Freischalten" }));
    const sheet = await screen.findByTestId("upgrade-sheet");
    expect(sheet).toHaveTextContent("Enthalten in Premium");
    expect(sheet).toHaveTextContent("KI-Coach");
    // the way to the order summary – the order button itself says "Zahlungspflichtig bestellen" (B4); Paket B: signed out
    // "<Plan> auswählen", signed in "Weiter zur Zahlung" (the same two words as the cards)
    expect(screen.getByTestId("upgrade-cta")).toHaveTextContent("Premium auswählen");
    expect(screen.getByTestId("upgrade-cta")).not.toHaveTextContent(/zahlungspflichtig|bestellen/i);
  });

  it("LimitMeter: usage against the plan's limit, unlimited without payments", () => {
    useBilling.setState({ config: CONFIG });
    const { unmount } = wrap(<LimitMeter limitKey="savedViews" used={2} />);
    expect(screen.getByTestId("limit-savedViews")).toHaveTextContent("/ 3");
    expect(screen.getByTestId("limit-savedViews")).not.toHaveAttribute("data-full");
    unmount();
    useBilling.setState({ config: { ...CONFIG, enabled: false } });
    wrap(<LimitMeter limitKey="savedViews" used={40} />);
    expect(screen.getByTestId("limit-savedViews")).toHaveTextContent("/ ∞");
  });

  it("dunning banner on a failed payment (dismissable for the session)", async () => {
    useCloudSession.setState({ phase: "signedIn", user: USER });
    useBilling.setState({ config: CONFIG, account: ACCOUNT({ ...SUB, status: "past_due" }) });
    wrap(<BillingBanner />);
    expect(screen.getByTestId("billing-banner")).toHaveTextContent("Die letzte Zahlung ist fehlgeschlagen.");
    fireEvent.click(screen.getByRole("button", { name: "Ausblenden" }));
    await waitFor(() => expect(screen.queryByTestId("billing-banner")).toBeNull());
  });
});

describe("2FA", () => {
  it("BillingHost loads the account again once the code step is done (status answers aal1 like a visitor)", async () => {
    const statusCalls = () => posts.filter((p) => p.path.endsWith("/billing/status")).length;
    useCloudSession.setState({ phase: "signedIn", user: { ...USER, mfaEnrolled: true }, needsMfa: true });
    wrap(<BillingHost />);
    await waitFor(() => expect(statusCalls()).toBe(1));
    act(() => useCloudSession.setState({ user: { ...USER, aal: "aal2", mfaEnrolled: true }, needsMfa: false }));
    await waitFor(() => expect(statusCalls()).toBe(2));
  });
});

describe("cancellation (§ 312k: the confirmation first, the reason only after it)", () => {
  it("confirmation page → 'Jetzt kündigen' → done; THEN the optional reason reaches the server", async () => {
    useCloudSession.setState({ phase: "signedIn", user: USER });
    useBilling.setState({ config: CONFIG, account: ACCOUNT(SUB), cancelOpen: true });
    wrap(<BillingHost />);
    const sheet = await screen.findByTestId("cancel-sheet");
    // the FIRST page is the confirmation: no reason chips, no offer in front of it
    expect(sheet).toHaveAttribute("data-step", "confirm");
    expect(within(sheet).queryByRole("radio")).toBeNull();
    expect(sheet).not.toHaveTextContent("pausieren");
    await waitFor(() => expect(screen.getByTestId("cancel-end")).toHaveTextContent("Dein Abo endet am 12.11.2026."));
    await act(async () => {
      fireEvent.click(screen.getByTestId("cancel-now"));
    });
    await waitFor(() => expect(screen.getByTestId("cancel-sheet")).toHaveAttribute("data-step", "done"));
    expect(posts.find((p) => p.path.endsWith("/portal"))?.body).toEqual({ action: "cancel" });
    expect(useBilling.getState().account?.subscription?.cancelAtPeriodEnd).toBe(true);
    // the reason comes after, changes nothing
    const after = await screen.findByTestId("cancel-after");
    fireEvent.click(within(after).getByRole("radio", { name: "Zu teuer" }));
    await act(async () => {
      fireEvent.click(screen.getByTestId("cancel-feedback"));
    });
    const last = posts.filter((p) => p.path.endsWith("/portal")).at(-1)!;
    expect(last.body).toEqual({ action: "feedback", reason: "too_expensive" });
  });
});

describe("PreiseView", () => {
  it("h1 Preise, four plans, the full comparison table and the cancel link", () => {
    // a server with ANTHROPIC_API_KEY sells the AI coach
    useBilling.setState({ config: { ...CONFIG, coachAi: true } });
    wrap(<PreiseView />);
    expect(screen.getByRole("heading", { level: 1, name: "Preise" })).toBeInTheDocument();
    for (const p of ["free", "pro", "premium", "team"]) expect(screen.getByTestId(`plan-${p}`)).toBeInTheDocument();
    const table = screen.getByRole("table", { name: "Alle Funktionen im Vergleich" });
    expect(within(table).getByRole("rowheader", { name: "KI-Coach" })).toBeInTheDocument();
    expect(screen.getByTestId("plan-premium")).toHaveTextContent("KI-Coach mit Wochenanalyse");
    expect(screen.getByTestId("legal-cancel")).toHaveTextContent("Verträge hier kündigen");
    // never "N Tage gratis testen" on the way to the order (§ 312j Abs. 3 BGB): the button leads to the summary
    expect(screen.getByTestId("cta-pro")).toHaveTextContent("Pro auswählen");
    expect(screen.getByTestId("cta-premium")).toHaveTextContent("Premium auswählen");
    expect(screen.getByTestId("cta-free")).toHaveTextContent("Kostenlos starten");
    // the yearly cards show the amount that is DUE per year (default = yearly), Team its seats × price
    expect(screen.getByTestId("price-pro")).toHaveTextContent("120 €");
    expect(screen.getByTestId("price-pro")).toHaveTextContent("pro Jahr · entspricht 10 € pro Monat");
    expect(screen.getByTestId("price-premium")).toHaveTextContent("240 €");
    expect(screen.getByTestId("price-team")).toHaveTextContent("190 €");
    expect(screen.getByTestId("price-team")).toHaveTextContent("pro Sitz und Jahr");
    expect(screen.getByTestId("team-total")).toHaveTextContent("2 Sitze: 380 € pro Jahr");
    expect(screen.getByTestId("preise-view")).not.toHaveTextContent(/Tage gratis testen\s*$/);
  });

  it("Paket B – signed in without a subscription: 'Weiter zur Zahlung' on the paid cards, the own Free plan is a status", () => {
    useCloudSession.setState({ phase: "signedIn", user: USER });
    useBilling.setState({ config: CONFIG, account: ACCOUNT(null) });
    wrap(<PreiseView />);
    for (const p of ["pro", "premium", "team"]) expect(screen.getByTestId(`cta-${p}`)).toHaveTextContent("Weiter zur Zahlung");
    expect(screen.queryByTestId("cta-free")).toBeNull();
    expect(screen.getByTestId("note-free")).toHaveTextContent("Dein aktueller Tarif");
    expect(screen.getByTestId("hero-cta")).toHaveTextContent("Weiter zur Zahlung");
  });

  it("Paket B – a running Pro subscription: 'Dein aktueller Tarif' is NOT a button, managing is named as in the account, others 'Zu Premium wechseln' / 'Tarif ändern'", () => {
    useCloudSession.setState({ phase: "signedIn", user: USER });
    useBilling.setState({ config: CONFIG, account: ACCOUNT(SUB) });
    wrap(<PreiseView />);
    const own = screen.getByTestId("note-pro");
    expect(own).toHaveTextContent("Dein aktueller Tarif");
    expect(own.tagName).not.toBe("BUTTON");
    expect(screen.queryByTestId("cta-pro")).toBeNull();
    expect(screen.getByTestId("manage-pro")).toHaveTextContent("Abo und Rechnungen verwalten");
    expect(screen.getByTestId("cta-premium")).toHaveTextContent("Zu Premium wechseln");
    expect(screen.getByTestId("cta-team")).toHaveTextContent("Zu Team wechseln");
    expect(screen.getByTestId("note-free")).toHaveTextContent("Gilt nach einer Kündigung");
  });

  it("Paket B – a Premium subscriber sees 'Tarif ändern' on Pro; the Konto card says 'Abo und Rechnungen verwalten'", () => {
    useCloudSession.setState({ phase: "signedIn", user: USER });
    useBilling.setState({ config: CONFIG, account: ACCOUNT({ ...SUB, plan: "premium", amount: 2400 }) });
    wrap(<PreiseView />);
    expect(screen.getByTestId("cta-pro")).toHaveTextContent("Tarif ändern");
    expect(screen.getByTestId("note-premium")).toHaveTextContent("Dein aktueller Tarif");
  });

  it("Paket B – Monat ↔ Jahr: the big number is the amount DUE (Pro 120 / 12, Premium 240 / 24, Team 190 / 19 per seat), Team shows seats × price", async () => {
    useBilling.setState({ config: CONFIG });
    wrap(<PreiseView />);
    expect(screen.getByTestId("team-total")).toHaveTextContent("2 Sitze: 380 € pro Jahr");
    fireEvent.click(screen.getByRole("radio", { name: "Monatlich" }));
    await waitFor(() => expect(screen.getByTestId("price-pro")).toHaveAttribute("data-interval", "month"));
    expect(screen.getByTestId("price-pro")).toHaveTextContent("12 €");
    expect(screen.getByTestId("price-pro")).toHaveTextContent("pro Monat · monatlich abgerechnet");
    expect(screen.getByTestId("price-team")).toHaveTextContent("19 €");
    expect(screen.getByTestId("team-total")).toHaveTextContent("2 Sitze: 38 € pro Monat");
  });

  it("without an AI key on the server the page never sells the KI-Coach (Review F06)", () => {
    useBilling.setState({ config: CONFIG });
    wrap(<PreiseView />);
    const table = screen.getByRole("table", { name: "Alle Funktionen im Vergleich" });
    expect(within(table).queryByRole("rowheader", { name: "KI-Coach" })).toBeNull();
    expect(within(table).queryByRole("rowheader", { name: "KI-Coach pro Tag" })).toBeNull();
    expect(screen.getByTestId("plan-premium")).not.toHaveTextContent("KI-Coach");
    expect(screen.getByTestId("plan-premium")).toHaveTextContent("Berichte als PDF & eigene Dashboards");
  });

  it("without cloud: plans shown, no checkout, honest line", () => {
    setCloudEnabledForTests(false);
    wrap(<PreiseView />);
    expect(screen.getByTestId("preise-view")).toHaveAttribute("data-mode", "off");
    expect(screen.getByTestId("billing-closed")).toHaveTextContent("Keine Abos in dieser Version");
    // Runde 13: the title and the sentence behind it said the same thing twice („Keine Abos in dieser Version – In dieser Version gibt es keine Abos – …“)
    expect(screen.getByTestId("billing-closed").textContent).toBe("Keine Abos in dieser Version – alle Funktionen sind freigeschaltet.");
    expect(screen.queryByTestId("cta-pro")).toBeNull();
    expect(screen.getByTestId("note-pro")).toHaveTextContent("Noch nicht buchbar");
    for (const p of ["free", "pro", "premium", "team"]) expect(screen.queryByTestId(`cta-${p}`)).toBeNull();
    // Launch-Audit D1: „Tarif im Detail“ opened a sheet that no host mounts without billing – a dead button on the Preise page of the plain build
    for (const p of ["pro", "premium", "team"]) expect(screen.queryByTestId(`details-${p}`)).toBeNull();
  });

  it("the cards: the free card registers, a paid card leads to the order (signed out: noted for returnTo, registration opens) or to the detail", async () => {
    useBilling.setState({ config: CONFIG });
    wrap(<PreiseView />);
    fireEvent.click(screen.getByTestId("cta-free"));
    await waitFor(() => expect(useCloudSession.getState().sheet).toMatchObject({ open: true, view: "signup" }));
    useCloudSession.setState({ sheet: { ...useCloudSession.getState().sheet, open: false } });
    fireEvent.click(screen.getByTestId("cta-pro"));
    expect(peekReturnTo()).toMatchObject({ target: { kind: "order" }, wait: { on: "signedIn" } });
    fireEvent.click(screen.getByTestId("details-premium"));
    expect(useBilling.getState().detail).toMatchObject({ open: true, plan: "premium" });
  });

  it("the purchase flow stays locked while the server says so: the paid cards say 'Noch nicht bestellbar' and offer no order", () => {
    useBilling.setState({ config: { ...CONFIG, purchaseOpen: false, purchaseBlockedBy: ["legal"] } });
    wrap(<PreiseView />);
    for (const p of ["pro", "premium", "team"]) {
      expect(screen.queryByTestId(`cta-${p}`)).toBeNull();
      expect(screen.getByTestId(`note-${p}`)).toHaveTextContent("Noch nicht bestellbar");
    }
    // …and the page says WHY, in one place: the operator's Impressum / AGB / Datenschutz are missing (not just a grey button)
    expect(screen.getByTestId("billing-closed")).toHaveTextContent("Impressum, AGB und Datenschutz des Betreibers fehlen noch");
  });

  it("every price carries the tax note (PAngV) and the yearly saving is a calculation: 24 € / 17 % / 2 months for Pro", () => {
    useBilling.setState({ config: CONFIG });
    wrap(<PreiseView />);
    expect(screen.getByTestId("preise-view")).toHaveTextContent("für Verbraucher inklusive gesetzlicher Umsatzsteuer");
    expect(screen.getByTestId("price-pro")).toHaveTextContent("2 Monate gratis");
    expect(screen.getByTestId("price-pro")).toHaveTextContent("spart 24 € gegenüber 12 Monatszahlungen (−17 %)");
  });
});
