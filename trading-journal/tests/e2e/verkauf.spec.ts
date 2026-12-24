/**
 * V15 – die Verkaufsstrecke am Stück, auf dem Cloud-Build gegen den Supabase- und den Billing-/(FAKE-)Stripe-Mock: Tor (nicht angemeldet)
 * → „Preise ansehen“ → Tarif wählen (Premium · jährlich) → Registrierung → Bestätigungsmail (Mock-Postfach, Link mit `?order=`) → das
 * Bestellfenster öffnet sich von selbst mit genau diesem Tarif → Pflichtkästchen → Stripe (Fake-Checkout) → „aktiv“ erst nach der
 * Bestätigung des Servers (Webhook im Mock) → die App zeigt den Tarif. Alles im TESTMODUS (Server-Schlüssel `sk_test_…`, Rechtsangaben
 * fehlen: `testMode` + `legalDraft`): das Banner „TESTMODUS – es wird nichts abgebucht“ steht auf der Preisseite und im Fenster.
 *
 * Dazu: die Upgrade-Stellen in der App (Konto, Limit-Hinweise) landen im Bestellfenster; ein Live-Aufbau ohne Rechtsangaben bleibt
 * gesperrt. Keine echte Karteneingabe: dieser Build hat keinen Publishable Key (Übergabe an Checkout), Stripe.js wird nie geladen.
 * Beweist den Browser-Weg, NICHT ein echtes Stripe-Konto, eine echte Webhook-Zustellung oder eine echte Mail.
 */
import { expect, test, type Page } from "@playwright/test";
import { blockExternalNetwork, entryGate, expectNotInert, openGated, signInViaSheet } from "./cloudSignIn";
import { cloudUrl, collectErrors, expectNoHorizontalScroll, openRoute, seed } from "./helpers";
import { mockBilling, type MockBillingOptions } from "./mocks/billing";
import { mockSupabase, type MockSupabaseOptions, type SupabaseCore } from "./mocks/supabase";

const PROJECTS = ["mobile", "desktop", "tablet"];
const EMAIL = "kaeufer@example.com";
const PASSWORD = "Ein-langer-Satz-42!";
const SHOTS = process.env.VERKAUF_SHOTS_DIR;
const SANDBOX: MockBillingOptions = { testMode: true, legalDraft: true, outcome: "trialing" };

async function setup(page: Page, supa: MockSupabaseOptions = {}, billing: MockBillingOptions = SANDBOX) {
  const errors = collectErrors(page);
  await blockExternalNetwork(page);
  const sb = (await mockSupabase(page, supa)) as SupabaseCore;
  const bill = await mockBilling(page, billing);
  await seed(page, { empty: true });
  return { sb, bill, errors };
}

test.describe("V15 Verkaufsstrecke: Preis wählen → Konto → bezahlen → Abo aktiv", () => {
  test.setTimeout(180_000);
  test.beforeEach(({ page }, info) => {
    void page;
    test.skip(!PROJECTS.includes(info.project.name), "the sales path runs on mobile, desktop and the Galaxy Tab");
  });

  test("Tor → Preise → Premium jährlich → Registrierung → Bestätigungslink → Bestellfenster mit genau diesem Tarif → Stripe (Fake) → aktiv → App zeigt Premium", async ({ page }, info) => {
    const { sb, bill, errors } = await setup(page, { signupConfirm: true, mailbox: true });
    await openGated(page, cloudUrl("overview"));

    // 1 · the gate links to the prices; signed out the page is public and says plainly that this is the sandbox
    await entryGate(page).getByTestId("gate-link-preise").click();
    await expect(page.getByTestId("public-pricing")).toBeVisible({ timeout: 30_000 });
    const banner = page.getByTestId("billing-testmode");
    await expect(banner).toBeVisible({ timeout: 20_000 });
    await expect(banner).toContainText("TESTMODUS – es wird nichts abgebucht");
    await expect(banner).toContainText("Testkarte 4242 4242 4242 4242, beliebiges Ablaufdatum und CVC");
    await expect(banner.getByTestId("billing-testmode-legal")).toContainText("Entwürfe");
    await expectNoHorizontalScroll(page);
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/preise-test-${info.project.name}.png` });

    // 2 · a plan is chosen (yearly is the default) – the button says what it does, nothing is ordered yet
    await page.getByRole("radio", { name: /Jährlich/ }).click();
    const cta = page.getByTestId("cta-premium");
    await cta.scrollIntoViewIfNeeded();
    await expect(cta).toHaveText("Premium auswählen");
    await cta.click();

    // 3 · the registration; the choice rides along in the confirmation mail's link (AUTH-06)
    const signup = page.getByRole("dialog", { name: "Konto erstellen" });
    await expect(signup).toBeVisible({ timeout: 20_000 });
    await expectNotInert(signup.getByLabel("E-Mail"));
    await signup.getByLabel("E-Mail").fill(EMAIL);
    await signup.getByLabel("Passwort", { exact: true }).fill(PASSWORD);
    const consent = signup.getByTestId("signup-consent").getByRole("checkbox");
    if (await consent.count()) await consent.check();
    await signup.getByRole("button", { name: "Konto erstellen", exact: true }).click();
    await expect(page.getByRole("dialog", { name: "Schau in dein Postfach" })).toBeVisible({ timeout: 20_000 });
    expect(bill.checkouts).toHaveLength(0);

    const mail = sb.mails.find((m) => m.kind === "confirm" && m.email === EMAIL);
    expect(mail, "a confirmation mail was sent").toBeTruthy();
    expect(mail!.redirectTo).toMatch(/\?order=premium\.year\.1$/);
    const link = sb.openMail(mail!.id);
    expect(link?.url).toMatch(/\?order=premium\.year\.1&code=|\?code=.*order=premium\.year\.1/);

    // 4 · the link signs in and opens the order window by itself – exactly this plan (the setup wizard waits until after it)
    await page.goto(link!.url);
    const order = page.getByTestId("order-sheet");
    const wizard = page.getByRole("dialog", { name: "Einrichtung" });
    const welcome = page.locator('[data-auth-view="welcome"]');
    await expect(order.or(wizard).or(welcome).first()).toBeVisible({ timeout: 30_000 });
    if (await welcome.isVisible()) await page.getByRole("button", { name: "Los geht’s" }).click();
    if (await wizard.isVisible()) await wizard.getByTestId("wizard-later").click();
    await expect(order).toBeVisible({ timeout: 30_000 });
    await expect(order).toHaveAttribute("data-plan", "premium");
    await expect(order).toHaveAttribute("data-interval", "year");
    await expect(order.getByTestId("order-total")).toContainText("240 €");
    await expect(order.getByTestId("pay-test-badge")).toHaveText("TESTMODUS");
    await expect(order.getByTestId("pay-test-note")).toContainText("Es wird nichts abgebucht · Testkarte 4242 4242 4242 4242");
    await expect(order.getByTestId("pay-test-draft")).toContainText("Entwürfe mit Platzhaltern");
    expect(page.url()).not.toContain("code=");
    expect(page.url()).not.toContain("order=");
    await expectNoHorizontalScroll(page);
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/bestellfenster-test-${info.project.name}.png` });

    // 5 · both boxes, then the one order button; a double click is ONE order (the order id is the idempotency key)
    const pay = page.getByTestId("order-pay");
    await pay.click();
    await expect(page.getByText("Bitte bestätige zuerst die AGB.")).toBeVisible();
    expect(bill.checkouts).toHaveLength(0);
    await order.getByTestId("order-terms").getByRole("checkbox").check();
    await order.getByTestId("order-immediate").getByRole("checkbox").check();
    await pay.dblclick();
    await page.waitForURL(/checkout\.stripe\.com/);
    expect(bill.checkouts.length).toBeGreaterThanOrEqual(1);
    expect(new Set(bill.checkouts.map((c) => c.orderId)).size).toBe(1);
    expect(bill.checkouts[0]).toMatchObject({ plan: "premium", interval: "year", consents: { terms: true, immediateStart: true } });

    // 6 · the (fake) Stripe page pays; „aktiv“ only once the server knows (the mock's webhook) – then the app shows the plan
    await page.getByRole("link", { name: "Jetzt abonnieren" }).click();
    const result = page.getByTestId("order-result");
    await expect(result).toHaveAttribute("data-state", "confirmed", { timeout: 30_000 });
    expect(bill.state.plan.plan).toBe("premium");
    await page.goto(cloudUrl("konto"));
    // the setup wizard of the fresh registration waited for the order; it comes now, once – „Später fortsetzen“
    const heading = page.getByRole("heading", { level: 1, name: "Konto" }).first();
    await expect(heading.or(wizard).first()).toBeVisible({ timeout: 30_000 });
    if (await wizard.isVisible()) {
      await wizard.getByTestId("wizard-later").click();
      await expect(wizard).toHaveCount(0);
    }
    await expect(heading).toBeVisible({ timeout: 30_000 });
    // Premium, in its 14-day trial (the webhook of the mock wrote `trialing`) – the plan card says so
    const planCard = page.getByTestId("plan-card");
    await expect(planCard.getByRole("heading", { name: "Premium", exact: true })).toBeVisible({ timeout: 20_000 });
    await expect(planCard.getByTestId("plan-trial")).toContainText("Testphase");
    expect(errors).toEqual([]);
  });

  test("angemeldet auf Free: „Pro wählen“ im Konto führt über das Tarif-Fenster ins Bestellfenster (Testmodus sichtbar)", async ({ page }) => {
    const { errors } = await setup(page, { users: [{ email: EMAIL, password: PASSWORD }] });
    await openGated(page, cloudUrl("konto"));
    await signInViaSheet(page, { email: EMAIL, password: PASSWORD, synced: true });
    await expect(page.getByRole("heading", { level: 1, name: "Konto" }).first()).toBeVisible({ timeout: 30_000 });
    const card = page.getByTestId("plan-card");
    await card.getByRole("button", { name: "Pro wählen" }).click();
    const sheet = page.getByTestId("upgrade-sheet");
    await expect(sheet).toBeVisible({ timeout: 20_000 });
    await expect(sheet.getByTestId("billing-testmode")).toBeVisible();
    await page.getByTestId("upgrade-cta").click();
    const order = page.getByTestId("order-sheet");
    await expect(order).toBeVisible({ timeout: 20_000 });
    await expect(order).toHaveAttribute("data-plan", "pro");
    await expect(order.getByTestId("pay-test-badge")).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("Live-Schlüssel ohne Rechtsangaben: alles bleibt gesperrt – kein Testmodus-Banner, „Noch nicht bestellbar“", async ({ page }) => {
    const { bill, errors } = await setup(page, {}, { purchaseOpen: false, testMode: false, legalDraft: true });
    await openRoute(page, cloudUrl("preise"), "Preise", { timeout: 30_000 });
    await expect(page.getByTestId("billing-closed")).toBeVisible({ timeout: 20_000 });
    await expect(page.getByTestId("billing-testmode")).toHaveCount(0);
    await expect(page.getByTestId("note-premium")).toHaveText("Noch nicht bestellbar");
    await expect(page.getByTestId("cta-premium")).toHaveCount(0);
    expect(bill.checkouts).toHaveLength(0);
    expect(errors).toEqual([]);
  });
});
