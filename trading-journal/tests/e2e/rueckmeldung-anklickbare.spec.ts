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

/**
 * Hover (nur Desktop): bekannte offene Stellen – sie antworten auf Druck und Fokus, aber nicht aufs Überfahren. Jede Zeile nennt den Grund;
 * alles andere muss beim Überfahren antworten.
 */
const HOVER_OPEN: { test: (row: FeedbackRow) => boolean; why: string }[] = [
  { test: (r) => r.kind === "a" && r.h <= 20, why: "Text-Verweis im Fließtext (Rechtstexte am Tor): unterstrichen, ohne eigene Fläche" },
  { test: (r) => r.kind === "button" && r.h <= 20 && /underline|w-fit/.test(r.sel), why: "Text-Knopf ohne Fläche (Übersicht): die Unterstreichung ist das Zeichen" },
  { test: (r) => r.kind === "label", why: "Beschriftung eines Kästchens: das Kästchen selbst antwortet" },
  { test: (r) => /glass-chip/.test(r.sel), why: "Glas-Kachel: ihr Rand antwortet nur mit Glas an (die Tests laufen flach)" },
  { test: (r) => r.kind === "div[role=option]" && /^#(s-currency-opt-0|heat-)/.test(r.sel), why: "die gewählte Zeile einer Liste / der heutige Tag: trägt schon die Markierung, die sonst das Überfahren zeigt" },
];
const hoverOpen = (g: Gap): boolean => g.missing.length === 1 && g.missing[0] === "hover" && HOVER_OPEN.some((e) => e.test(g.row));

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
  // the 19 pages in four tests (each well under the time limit, and they run side by side)
  const PARTS = 4;
  for (let part = 0; part < PARTS; part++) {
    const pages = FEEDBACK_PAGES.filter((_, k) => k % PARTS === part);
    test(`Seiten ${part + 1}/${PARTS} (${pages.join(", ")}): alles Anklickbare antwortet auf Druck und Fokus`, async ({ page }, info) => {
      only(info);
      test.setTimeout(420_000);
      await seed(page);
      const hover = info.project.name === "desktop";
      const all: Record<string, FeedbackRow[]> = {};
      const gaps: Gap[] = [];
      let total = 0;
      for (const hash of pages) {
        await openPage(page, hash);
        const rows = (await auditFeedback(page, { hover })).filter((r) => !exempt(r));
        all[hash] = rows;
        total += rows.length;
        gaps.push(...gapsOf(hash, rows, hover).filter((g) => !hoverOpen(g)));
      }
      dump(info, `seiten-${part + 1}`, all);
      console.log(`Rückmeldung [${info.project.name}] Seiten ${part + 1}/${PARTS}: ${total} Anklickbare, Lücken ${gaps.length}`);
      expect(total, "es wurden Elemente gefunden").toBeGreaterThan(60);
      expect(report(gaps)).toBe("");
    });
  }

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
      gaps.push(...gapsOf(where, rows, hover).filter((g) => !hoverOpen(g)));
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

    // first trade: a table row from md up, a card button in the list below
    const row = info.project.name === "mobile" ? page.getByRole("list", { name: "Trades" }).locator("li").first().getByRole("button").first() : page.locator("tbody tr[tabindex='0']").first();
    await row.click();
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
      gaps.push(...gapsOf(where, rows, hover).filter((g) => !hoverOpen(g)));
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

/* ------------------------------------------------------------------ sechs Beispiele mit echtem Zeiger */

interface Sample {
  name: string;
  hash: string;
  open?: (page: Page) => Promise<void>;
  target: (page: Page) => Locator;
  /** the deepest sink the family allows for this element (its tier) and the shallowest that still counts */
  sink: [number, number];
}

const cur = (page: Page, hash: string) => page.locator(`[data-page="${hash}"][data-page-role="current"]`);
const MENU = '[data-layer="Navigation (Vollbild)"]';

const SAMPLES: Sample[] = [
  { name: "Primärknopf", hash: "wachstum", target: (p) => cur(p, "wachstum").getByTestId("challenge-draw"), sink: [0.955, 0.985] },
  { name: "Chip", hash: "risiko", target: (p) => cur(p, "risiko").getByTestId("risk-chip-2"), sink: [0.93, 0.975] },
  { name: "Karte mit Klick", hash: "funktionen", target: (p) => cur(p, "funktionen").getByTestId("funktionen-tile").first(), sink: [0.98, 0.99] },
  { name: "Segmented", hash: "setups", target: (p) => cur(p, "setups").getByRole("radio", { name: "Scalp" }).first(), sink: [0.93, 0.975] },
  { name: "Schalter", hash: "settings", target: (p) => cur(p, "settings").getByRole("switch").first(), sink: [0.93, 0.975] },
  {
    name: "Menüeintrag",
    hash: "trades",
    open: async (p) => {
      await p.getByRole("button", { name: /Navigation öffnen|Menü/ }).first().click();
      await expect(p.locator(MENU)).toBeVisible();
      await p.waitForTimeout(1500); // the menu's entrance has run
    },
    target: (p) => p.locator(MENU).locator("a[href], button").filter({ hasText: "Risiko" }).first(),
    sink: [0.955, 0.99],
  },
];

/**
 * How far the element is pressed in: its drawn width over the drawn width it had at rest (`data-rest-w`, noted by `ready`; 1 = at rest),
 * and its opacity.
 */
const state = (el: Locator): Promise<{ sink: number; opacity: number }> =>
  el.evaluate((n: HTMLElement) => ({ sink: Math.round((n.getBoundingClientRect().width / Number(n.dataset.restW)) * 1000) / 1000, opacity: Math.round(Number(getComputedStyle(n).opacity) * 100) / 100 }));

/** The press is looked at, the action behind it is not run (a card that opens a page would leave). */
const holdClicks = (page: Page): Promise<void> => page.evaluate(() => window.addEventListener("click", (e) => (e.stopPropagation(), e.preventDefault()), true));

async function ready(page: Page, sample: Sample): Promise<Locator> {
  await seed(page);
  await page.goto(`/#${sample.hash}`);
  await expect(cur(page, sample.hash).locator("h1").first()).toBeAttached({ timeout: 40_000 });
  await page.waitForTimeout(1500);
  if (sample.open) await sample.open(page);
  const el = sample.target(page);
  await el.scrollIntoViewIfNeeded({ timeout: 20_000 });
  // into the middle of the window: clear of the sticky header, the section strip and the dock
  await el.evaluate((n) => n.scrollIntoView({ block: "center", inline: "nearest" }));
  // at rest (entrance animations over) before anything is pressed: the drawn width stands still, then it is the measure
  let last = -1;
  await expect
    .poll(
      async () => {
        const w = await el.evaluate((n) => n.getBoundingClientRect().width);
        const still = w === last;
        last = w;
        return still;
      },
      { timeout: 8000, intervals: [300] },
    )
    .toBe(true);
  await el.evaluate((n: HTMLElement) => (n.dataset.restW = String(n.getBoundingClientRect().width)));
  await holdClicks(page);
  return el;
}

test.describe("Rückmeldung: sechs Beispiele mit echtem Zeiger", () => {
  for (const sample of SAMPLES) {
    test(`${sample.name}: sinkt beim Drücken ein und federt zurück; Tabulator zeigt den Fokusring`, async ({ page }, info) => {
      only(info);
      test.setTimeout(120_000);
      const el = await ready(page, sample);
      const box = (await el.boundingBox())!;
      const rest = await state(el);
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.down();
      // held: the sink of the element's tier (the finished state, not a frame on the way)
      await expect.poll(async () => (await state(el)).sink, { timeout: 4000, message: `${sample.name}: gedrückt` }).toBeLessThanOrEqual(sample.sink[1]);
      await page.waitForTimeout(250);
      const held = await state(el);
      expect(held.sink, `${sample.name}: nicht tiefer als die Familie erlaubt`).toBeGreaterThanOrEqual(sample.sink[0]);
      await page.mouse.up();
      await expect.poll(async () => (await state(el)).sink, { timeout: 4000, message: `${sample.name}: zurück in Ruhe` }).toBe(1);
      expect((await state(el)).opacity).toBe(rest.opacity);

      // keyboard: the ring (outline or ring shadow) appears and stands
      const ring = () => el.evaluate((n) => { const c = getComputedStyle(n); return `${c.outlineStyle}|${c.outlineWidth}|${c.outlineColor}|${c.boxShadow}`; });
      const before = await ring();
      await page.keyboard.press("Tab");
      await el.focus();
      expect(await el.evaluate((n) => n.matches(":focus-visible"))).toBe(true);
      await expect.poll(ring, { timeout: 3000, message: `${sample.name}: Fokusring` }).not.toBe(before);
    });

    test(`${sample.name}: „Bewegung reduzieren“ – nichts bewegt sich, die Deckkraft wechselt`, async ({ page }, info) => {
      only(info);
      test.setTimeout(120_000);
      await page.emulateMedia({ reducedMotion: "reduce" });
      const el = await ready(page, sample);
      const box = (await el.boundingBox())!;
      const rest = await state(el);
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.down();
      await expect.poll(async () => (await state(el)).opacity, { timeout: 4000, message: `${sample.name}: gedrückt = blasser` }).toBeLessThan(rest.opacity - 0.2);
      expect((await state(el)).sink, "keine Bewegung").toBe(1);
      await page.mouse.up();
      await expect.poll(async () => (await state(el)).opacity, { timeout: 4000 }).toBe(rest.opacity);
    });
  }

  test("Finger: ein kurzer Tipp zeigt den ganzen Druck (Karte und Chip), nichts verschiebt das Layout", async ({ page }, info) => {
    test.skip(!info.project.use.hasTouch || !PROJECTS.includes(info.project.name), "Finger: Galaxy Tab und Telefon");
    test.setTimeout(120_000);
    for (const sample of [SAMPLES[2]!, SAMPLES[1]!]) {
      const el = await ready(page, sample);
      const box = (await el.boundingBox())!;
      // note every animation the tap starts on the element (a tap is over in a few frames – on a busy machine a sampled reading
      // could miss it), and every layout shift of the page
      await el.evaluate((n: HTMLElement) => {
        const w = window as unknown as { __played: string[]; __cls: number };
        w.__played = [];
        w.__cls = 0;
        const play = n.animate.bind(n);
        n.animate = (keyframes: Keyframe[] | PropertyIndexedKeyframes | null, options?: number | KeyframeAnimationOptions) => {
          w.__played.push(JSON.stringify(keyframes));
          return play(keyframes, options);
        };
        new PerformanceObserver((list) => {
          for (const e of list.getEntries() as unknown as { value: number }[]) w.__cls += e.value;
        }).observe({ type: "layout-shift", buffered: false });
      });
      await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
      const played = () => page.evaluate(() => (window as unknown as { __played: string[] }).__played);
      // the whole press: down to the depth of its tier, then back to rest – although the finger was gone at once
      await expect.poll(played, { timeout: 4000, message: `${sample.name}: der Tipp spielt Druck und Rückfederung` }).toHaveLength(2);
      const [down, up] = (await played()).map((k) => Number((JSON.parse(k) as { scale: string }[])[0]!.scale));
      console.log(`Tipp ${sample.name} [${info.project.name}]: sinkt auf ${down}, zurück auf ${up}`);
      expect(down).toBeGreaterThanOrEqual(sample.sink[0]);
      expect(down).toBeLessThanOrEqual(sample.sink[1]);
      expect(up).toBe(1);
      await page.waitForTimeout(700);
      const cls = await page.evaluate(() => (window as unknown as { __cls: number }).__cls);
      expect(cls, "kein Layoutsprung").toBeLessThanOrEqual(0.02);
      await expect.poll(async () => (await state(el)).sink, { timeout: 4000 }).toBe(1);
    }
  });
});
