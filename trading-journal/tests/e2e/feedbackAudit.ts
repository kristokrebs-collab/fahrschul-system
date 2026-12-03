/// <reference lib="dom" />
/**
 * Rückmeldung aller Anklickbaren (Runde 15): the measuring side. For every visible clickable element of the page it answers,
 * from COMPUTED STYLES only (never from class names):
 *
 *   press   does anything change while the element is held – `:active` (forced through the DevTools protocol, so no handler
 *           runs) and/or a real `pointerdown` on the element (the global press of `src/motion/pressFeedback.ts`, Motion's `whileTap`)
 *   focus   does anything change under `:focus-visible`
 *   hover   does anything change under `:hover` (only meaningful where the device can hover)
 *
 * Every reading waits for the transitions and animations it started (`settle`) – the finished state is compared, never a frame
 * on the way. "Anything" = transform / scale / translate / rotate, opacity, colours, shadow, outline, filter of the element, its
 * `::before` / `::after` and its first descendants (a switch answers with its thumb, a card with its chevron).
 */
import type { CDPSession, Page } from "@playwright/test";

/** What counts as clickable by its markup. Elements that only carry a click handler are found by their pointer cursor (`collect`). */
export const CLICKABLE =
  'button, a[href], summary, [role="button"], [role="tab"], [role="menuitem"], [role="menuitemradio"], [role="menuitemcheckbox"], [role="switch"], [role="checkbox"], [role="radio"], [role="option"], [role="link"], label:has(input[type="checkbox"], input[type="radio"]), input[type="checkbox"], input[type="radio"]';

export interface FeedbackRow {
  i: number;
  /** `button`, `a`, `div[role=option]`, `tr·cursor` … */
  kind: string;
  /** readable name (aria-label, text) */
  name: string;
  /** stable-ish selector: test id, id or tag + first classes */
  sel: string;
  w: number;
  h: number;
  focusable: boolean;
  /** press feedback through `:active` */
  cssPress: boolean;
  /** press feedback through a real pointerdown (script-driven) */
  jsPress: boolean;
  focus: boolean;
  hover: boolean;
  /** the element changes by itself at rest (a live price, a running loop): its readings prove nothing */
  noisy: boolean;
}

const PROPS = [
  "transform",
  "scale",
  "translate",
  "rotate",
  "opacity",
  "color",
  "backgroundColor",
  "backgroundImage",
  "borderTopColor",
  "borderBottomColor",
  "boxShadow",
  "outlineStyle",
  "outlineColor",
  "outlineWidth",
  "filter",
  "backdropFilter",
  "textDecorationLine",
  "fill",
  "stroke",
];

/** In-page: tag the visible clickables with `data-fa`, return their description. */
function collect({ selector, root }: { selector: string; root: string | null }): Omit<FeedbackRow, "cssPress" | "jsPress" | "focus" | "hover" | "noisy">[] {
  document.querySelectorAll("[data-fa]").forEach((n) => n.removeAttribute("data-fa"));
  const scope: ParentNode = (root && document.querySelector(root)) || document;
  const visible = (el: HTMLElement): boolean => {
    if (el.closest('[inert], [aria-hidden="true"], [hidden]')) return false;
    for (let n = el.parentElement; n; n = n.parentElement) if (n.tagName === "DETAILS" && !(n as HTMLDetailsElement).open && !(el.tagName === "SUMMARY" && el.parentElement === n)) return false;
    if ((el as HTMLButtonElement).disabled || el.getAttribute("aria-disabled") === "true" || el.closest("fieldset:disabled")) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    let o = 1;
    for (let n: Element | null = el; n && n.nodeType === 1; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.display === "none" || cs.visibility === "hidden" || cs.pointerEvents === "none") return false;
      o *= Number(cs.opacity);
    }
    return o > 0.05;
  };
  const found = new Set<HTMLElement>(Array.from(scope.querySelectorAll<HTMLElement>(selector)));
  // click handlers without a role: the topmost element that shows the pointer cursor and is no part of a clickable
  for (const el of Array.from(scope.querySelectorAll<HTMLElement>("div, li, tr, td, span, article, section, g, rect, path, circle, th, img, p, h2, h3"))) {
    if (el.closest(selector)) continue;
    if (getComputedStyle(el).cursor !== "pointer") continue;
    const up = el.parentElement;
    if (up && getComputedStyle(up).cursor === "pointer") continue;
    found.add(el);
  }
  const name = (el: Element): string =>
    (el.getAttribute("aria-label") || (el as HTMLElement).innerText || el.getAttribute("title") || el.tagName).trim().replace(/\s+/g, " ").slice(0, 48);
  const sel = (el: Element): string => {
    const t = el.getAttribute("data-testid");
    if (t) return `[data-testid="${t}"]`;
    if (el.id && !/^(:|radix|_r_)/.test(el.id)) return `#${el.id}`;
    const cls = (el.getAttribute("class") ?? "").split(/\s+/).filter(Boolean).slice(0, 4).join(".");
    return `${el.tagName.toLowerCase()}${cls ? `.${cls}` : ""}`;
  };
  const rows: Omit<FeedbackRow, "cssPress" | "jsPress" | "focus" | "hover" | "noisy">[] = [];
  let i = 0;
  for (const el of found) {
    if (!visible(el)) continue;
    // a checkbox / radio inside a label is judged through its label
    if (el.tagName === "INPUT" && el.closest("label")) continue;
    const r = el.getBoundingClientRect();
    const role = el.getAttribute("role");
    const marked = el.matches(selector);
    el.setAttribute("data-fa", String(i));
    rows.push({
      i,
      kind: `${el.tagName.toLowerCase()}${role ? `[role=${role}]` : ""}${marked ? "" : "·cursor"}`,
      name: name(el),
      sel: sel(el),
      w: Math.round(r.width),
      h: Math.round(r.height),
      focusable: el.tabIndex >= 0,
    });
    i++;
  }
  return rows;
}

/** In-page: the style signature of every tagged element (own box, pseudo-elements, first descendants that are not clickables themselves). */
function signatures({ props, key }: { props: string[]; key: string }): number {
  const w = window as unknown as { __fa: Record<string, string[]> };
  w.__fa ??= {};
  const sig = (el: Element, pseudo?: string): string => {
    const cs = getComputedStyle(el, pseudo);
    let s = "";
    for (const p of props) s += `${(cs as unknown as Record<string, string>)[p]}|`;
    return s;
  };
  const out: string[] = [];
  for (const el of Array.from(document.querySelectorAll<HTMLElement>("[data-fa]"))) {
    let s = sig(el) + sig(el, "::before") + sig(el, "::after");
    let n = 0;
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (c) => ((c as Element).hasAttribute("data-fa") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    while (walk.nextNode() && n < 24) {
      const c = walk.currentNode as Element;
      s += sig(c) + (n < 8 ? sig(c, "::before") + sig(c, "::after") : "");
      n++;
    }
    out[Number(el.dataset.fa)] = s;
  }
  w.__fa[key] = out;
  return out.length;
}

/** In-page: which tagged elements differ between two signature sets. */
function differs({ a, b }: { a: string; b: string }): boolean[] {
  const w = window as unknown as { __fa: Record<string, string[]> };
  const A = w.__fa[a] ?? [];
  const B = w.__fa[b] ?? [];
  return A.map((s, i) => s !== B[i]);
}

/**
 * In-page: every transition and every finite animation the state change started has finished (or 1.6 s passed). Endless loops
 * (spinners, tickers) are not waited for.
 */
async function settle(): Promise<void> {
  const raf = () => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
  await raf();
  const end = performance.now() + 1600;
  for (;;) {
    const open = document.getAnimations().filter((a) => {
      if (a.playState !== "running") return false;
      const t = a.effect?.getComputedTiming();
      return !!t && Number.isFinite(Number(t.endTime)) && Number(t.endTime) < 1500;
    });
    if (open.length === 0 || performance.now() > end) break;
    await Promise.race([Promise.all(open.map((a) => a.finished.catch(() => undefined))), new Promise((r) => setTimeout(r, 200))]);
  }
  await raf();
}

/** In-page: press every tagged element with a pointer of its own (the event does not bubble: no handler of the app's tree runs, nothing is clicked). */
function pressAll(kind: string): void {
  for (const el of Array.from(document.querySelectorAll<HTMLElement>("[data-fa]"))) {
    const r = el.getBoundingClientRect();
    el.dispatchEvent(
      new PointerEvent("pointerdown", { bubbles: false, cancelable: true, composed: false, pointerId: 1000 + Number(el.dataset.fa), pointerType: kind, isPrimary: true, button: 0, buttons: 1, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 }),
    );
  }
}
function releaseAll(kind: string): void {
  for (const el of Array.from(document.querySelectorAll<HTMLElement>("[data-fa]"))) {
    const init = { bubbles: true, pointerId: 1000 + Number(el.dataset.fa), pointerType: kind, isPrimary: true, button: 0 };
    window.dispatchEvent(new PointerEvent("pointerup", init));
    window.dispatchEvent(new PointerEvent("pointercancel", init));
  }
}

async function force(cdp: CDPSession, nodeIds: number[], classes: string[]): Promise<void> {
  for (const nodeId of nodeIds) await cdp.send("CSS.forcePseudoState", { nodeId, forcedPseudoClasses: classes });
}

export interface AuditOptions {
  /** limit the audit to one subtree (a dialog, a menu) */
  root?: string;
  /** pointer type of the scripted press, default by the page's primary pointer */
  pointer?: "mouse" | "touch";
  /** measure `:hover` too (pages that can hover) */
  hover?: boolean;
}

/** Audits the page as it stands. The page is left as it was (forced states cleared, pointers released). */
export async function auditFeedback(page: Page, opts: AuditOptions = {}): Promise<FeedbackRow[]> {
  const base = await page.evaluate(collect, { selector: CLICKABLE, root: opts.root ?? null });
  if (base.length === 0) return [];
  const pointer = opts.pointer ?? ((await page.evaluate(() => matchMedia("(pointer: coarse)").matches)) ? "touch" : "mouse");
  const cdp = await page.context().newCDPSession(page);
  try {
    await cdp.send("DOM.enable");
    await cdp.send("CSS.enable");
    const { root } = await cdp.send("DOM.getDocument", { depth: 0 });
    const ids: number[] = [];
    for (const row of base) {
      const { nodeId } = await cdp.send("DOM.querySelector", { nodeId: root.nodeId, selector: `[data-fa="${row.i}"]` });
      ids.push(nodeId);
    }
    const read = async (key: string): Promise<boolean[]> => {
      await page.evaluate(settle);
      await page.evaluate(signatures, { props: PROPS, key });
      return page.evaluate(differs, { a: "rest", b: key });
    };
    await page.evaluate(settle);
    await page.evaluate(signatures, { props: PROPS, key: "rest" });
    // control reading: what changes without any state at all
    await page.waitForTimeout(260);
    const noisy = await read("idle");
    await page.evaluate(signatures, { props: PROPS, key: "rest" });

    await force(cdp, ids, ["active"]);
    const cssPress = await read("active");
    await force(cdp, ids, ["focus-visible", "focus"]);
    const focus = await read("focus");
    let hover: boolean[] = base.map(() => false);
    if (opts.hover) {
      await force(cdp, ids, ["hover"]);
      hover = await read("hover");
    }
    await force(cdp, ids, []);
    await page.evaluate(settle);
    await page.evaluate(signatures, { props: PROPS, key: "rest" });

    await page.evaluate(pressAll, pointer);
    // the press runs in ≈ 110 ms (a spring of Motion a little longer): the held state is read once it stands
    await page.waitForTimeout(260);
    await page.evaluate(signatures, { props: PROPS, key: "down" });
    const jsPress = await page.evaluate(differs, { a: "rest", b: "down" });
    await page.evaluate(releaseAll, pointer);
    await page.evaluate(settle);

    return base.map((row, k) => ({ ...row, cssPress: !!cssPress[k], jsPress: !!jsPress[k], focus: !!focus[k], hover: !!hover[k], noisy: !!noisy[k] }));
  } finally {
    await cdp.detach().catch(() => undefined);
    await page.evaluate(() => document.querySelectorAll("[data-fa]").forEach((n) => n.removeAttribute("data-fa"))).catch(() => undefined);
  }
}

/** Scrolls the page top to bottom once (lazy cards mount, `Later` slots fill) and back. */
export async function mountAll(page: Page): Promise<void> {
  await page.evaluate(async () => {
    const step = Math.max(300, innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 200));
  });
}

/** The pages of the app (`/#<hash>`). */
export const FEEDBACK_PAGES = ["overview", "trades", "setups", "settings", "markt", "analyse", "risiko", "coach", "berichte", "labor", "wachstum", "community", "cockpit", "konto", "preise", "funktionen", "studio", "aktien", "plan"] as const;

export interface Gap {
  where: string;
  row: FeedbackRow;
  missing: ("press" | "focus" | "hover")[];
}

/** The rows without press feedback (either way), without focus feedback (focusable ones) or – when asked – without hover feedback. */
export function gapsOf(where: string, rows: FeedbackRow[], hover = false): Gap[] {
  const gaps: Gap[] = [];
  for (const row of rows) {
    if (row.noisy) continue;
    const missing: Gap["missing"] = [];
    if (!row.cssPress && !row.jsPress) missing.push("press");
    if (row.focusable && !row.focus) missing.push("focus");
    if (hover && !row.hover) missing.push("hover");
    if (missing.length) gaps.push({ where, row, missing });
  }
  return gaps;
}
