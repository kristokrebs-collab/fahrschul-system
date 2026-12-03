/**
 * Rückmeldung aller Anklickbaren (Runde 15). Über alle Seiten, das Menü, die Suche, den Trade-Editor, die Trade-Details, den
 * Assistenten, eine geöffnete Auswahlliste und das Tor (Anmeldung, Rechtstexte): JEDES sichtbare anklickbare Element muss beim
 * Drücken und – wenn es mit der Tastatur erreichbar ist – beim Fokussieren sichtbar antworten (berechnete Stile ändern sich; gemessen
 * wird der fertige Zustand, `feedbackAudit.ts`). Ausnahmen stehen mit Begründung in `EXEMPT`.
 *
 * Dazu sechs Beispiele mit echtem Zeiger (Finger auf dem Tablet): der Druck sinkt ein und federt zurück, mit „Bewegung reduzieren“
 * wechselt nur die Deckkraft; der Fokusring erscheint mit der Tabulatortaste.
 *
 * `FEEDBACK_DUMP=<Ordner>` schreibt das Inventar je Projekt als JSON (Zahlen der Tabelle in docs/ANIMATIONEN-MATRIX.md).
 */
import { expect, test, type Locator, type Page, type TestInfo } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import { blockExternalNetwork, entryGate, openGated } from "./cloudSignIn";
import { auditFeedback, FEEDBACK_PAGES, gapsOf, mountAll, type FeedbackRow, type Gap } from "./feedbackAudit";
import { cloudUrl, seed } from "./helpers";
import { mockBilling } from "./mocks/billing";
import { mockSupabase } from "./mocks/supabase";

const PROJECTS = ["tablet", "mobile", "desktop"];
const DUMP = process.env.FEEDBACK_DUMP;

/**
 * Ausnahmen (Selector-Teil oder Art → Begründung). Jede Zeile ist eine bewusste Entscheidung, keine Lücke.
 */
const EXEMPT: { test: (row: FeedbackRow) => boolean; why: string }[] = [
  // the sr-only skip link is 1 px until it is focused; a press on it is not possible before
  { test: (r) => r.w <= 2 || r.h <= 2, why: "nur für Screenreader sichtbar (1 px)" },
];

const exempt = (row: FeedbackRow): boolean => EXEMPT.some((e) => e.test(row));

function dump(info: TestInfo, name: string, rows: Record<string, FeedbackRow[]>): void {
  if (!DUMP) return;
  mkdirSync(DUMP, { recursive: true });
  writeFileSync(`${DUMP}/${name}-${info.project.name}.json`, JSON.stringify(rows));
}

function report(gaps: Gap[]): string {
  return gaps.map((g) => `${g.where} · ${g.row.kind} ${g.row.sel} „${g.row.name}“ ${g.row.w}×${g.row.h}: ohne ${g.missing.join(" + ")}`).join("\n");
}

const only = (info: TestInfo) => test.skip(!PROJECTS.includes(info.project.name), "Rückmeldung: Galaxy Tab (Finger), Telefon und Desktop (Zeiger)");

/** Audits one open surface (a dialog, a menu, a list). */
async function auditIn(page: Page, root: Locator, hover: boolean): Promise<FeedbackRow[]> {
  await root.evaluate((el) => el.setAttribute("data-fa-root", ""));
  try {
    return await auditFeedback(page, { root: "[data-fa-root]", hover });
  } finally {
    await root.evaluate((el) => el.removeAttribute("data-fa-root")).catch(() => undefined);
  }
}

async function openPage(page: Page, hash: string): Promise<void> {
  await page.goto(`/#${hash}`);
  await expect(page.locator(`[data-page="${hash}"][data-page-role="current"] h1`).first()).toBeAttached({ timeout: 40_000 });
  await mountAll(page);
}

test.describe("Rückmeldung aller Anklickbaren", () => {
  test("jede Seite: alles Anklickbare antwortet auf Druck und Fokus", async ({ page }, info) => {
    only(info);
    test.setTimeout(600_000);
    await seed(page);
    const hover = info.project.name === "desktop";
    const all: Record<string, FeedbackRow[]> = {};
    const gaps: Gap[] = [];
    let total = 0;
    for (const hash of FEEDBACK_PAGES) {
      await openPage(page, hash);
      const rows = (await auditFeedback(page, { hover })).filter((r) => !exempt(r));
      all[hash] = rows;
      total += rows.length;
      gaps.push(...gapsOf(hash, rows));
    }
    dump(info, "seiten", all);
    console.log(`Rückmeldung [${info.project.name}]: ${total} Anklickbare auf ${FEEDBACK_PAGES.length} Seiten, Lücken ${gaps.length}`);
    expect(total, "es wurden Elemente gefunden").toBeGreaterThan(400);
    expect(report(gaps)).toBe("");
  });

  test("geöffnete Flächen: Menü, Suche, Trade-Editor, Trade-Details, Assistent, Auswahlliste", async ({ page }, info) => {
    only(info);
    test.setTimeout(300_000);
    await seed(page);
    const hover = info.project.name === "desktop";
    const all: Record<string, FeedbackRow[]> = {};
    const gaps: Gap[] = [];
    const take = async (where: string, root: Locator) => {
      await page.waitForTimeout(900); // the opening sequence of the surface has run
      const rows = (await auditIn(page, root, hover)).filter((r) => !exempt(r));
      expect(rows.length, `${where}: Elemente gefunden`).toBeGreaterThan(0);
      all[where] = rows;
      gaps.push(...gapsOf(where, rows));
    };

    await openPage(page, "trades");
    await page.getByRole("button", { name: /Navigation öffnen|Menü/ }).first().click();
    const menu = page.locator('[data-layer="Navigation (Vollbild)"]');
    await expect(menu).toBeVisible();
    await take("Menü", menu);
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();

    await page.keyboard.press("/");
    const search = page.getByRole("dialog", { name: "Suche" });
    await expect(search).toBeVisible({ timeout: 20_000 });
    await search.getByRole("combobox", { name: "Suche" }).fill("risiko");
    await take("Suche", search);
    await page.keyboard.press("Escape");
    await expect(search).toBeHidden();

    await page.locator('[data-layer="Dock"], [data-layer="Seitenleiste"]').getByRole("button", { name: "Trade eintragen" }).first().click();
    const editor = page.getByRole("dialog", { name: "Trade eintragen" });
    await expect(editor.locator("#f-entry")).toBeVisible({ timeout: 20_000 });
    await take("Trade-Editor", editor);
    await page.keyboard.press("Escape");
    await expect(editor).toBeHidden();

    const row = info.project.name === "mobile" ? page.locator("[data-trade-card]").first() : page.locator("tbody tr").first();
    await (await row.count() ? row : page.locator('[data-page="trades"] [role="button"]').first()).click();
    const detail = page.getByRole("dialog", { name: "Trade-Details" });
    await expect(detail).toBeVisible({ timeout: 20_000 });
    await take("Trade-Details", detail);
    await page.keyboard.press("Escape");
    await expect(detail).toBeHidden();

    await page.getByTestId("assistant-button").click();
    const assistant = page.getByRole("dialog").last();
    await expect(assistant).toBeVisible({ timeout: 20_000 });
    await take("Assistent", assistant);
    await page.keyboard.press("Escape");

    await openPage(page, "settings");
    const select = page.locator('[data-page="settings"][data-page-role="current"] button[aria-haspopup="listbox"]').first();
    await select.scrollIntoViewIfNeeded();
    await select.click();
    await expect(page.getByRole("listbox").first()).toBeVisible();
    await take("Auswahlliste", page.getByRole("listbox").first());
    await page.keyboard.press("Escape");

    dump(info, "flaechen", all);
    console.log(`Rückmeldung Flächen [${info.project.name}]: ${Object.entries(all).map(([k, v]) => `${k} ${v.length}`).join(", ")}, Lücken ${gaps.length}`);
    expect(report(gaps)).toBe("");
  });

  test("das Tor: Konto erstellen, Anmelden und ein Rechtstext", async ({ page }, info) => {
    only(info);
    test.setTimeout(200_000);
    await blockExternalNetwork(page);
    await mockSupabase(page, {});
    await mockBilling(page);
    await seed(page, { empty: true });
    await openGated(page, cloudUrl("overview"));
    const gate = entryGate(page);
    const hover = info.project.name === "desktop";
    const all: Record<string, FeedbackRow[]> = {};
    const gaps: Gap[] = [];
    const take = async (where: string, root: Locator) => {
      await page.waitForTimeout(1500);
      const rows = (await auditIn(page, root, hover)).filter((r) => !exempt(r));
      expect(rows.length, `${where}: Elemente gefunden`).toBeGreaterThan(0);
      all[where] = rows;
      gaps.push(...gapsOf(where, rows));
    };
    await expect(gate.getByRole("dialog", { name: "Konto erstellen" })).toBeVisible();
    await take("Tor: Konto erstellen", gate);
    await gate.getByTestId("legal-impressum").click();
    const legal = page.getByRole("dialog", { name: /Impressum/ });
    await expect(legal).toBeVisible({ timeout: 20_000 });
    await take("Rechtstext", legal);
    dump(info, "tor", all);
    console.log(`Rückmeldung Tor [${info.project.name}]: ${Object.entries(all).map(([k, v]) => `${k} ${v.length}`).join(", ")}, Lücken ${gaps.length}`);
    expect(report(gaps)).toBe("");
  });
});
