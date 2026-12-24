/**
 * Druck-Rückmeldung für ALLES Anklickbare (Runde 15) – eine Stelle statt eines Zoos von Einzelfällen.
 *
 * Ein Zuhörer am Fenster: liegt der Zeiger (Finger, Maus, Stift) oder die Leertaste / Eingabetaste auf einem anklickbaren Element,
 * sinkt es leicht ein (`scale`, ≈ 110 ms) und federt beim Loslassen zurück (eine Feder als CSS-`linear()`-Kurve, ein kleiner
 * Überschwinger). Die Tiefe richtet sich nach der Größe: kleine Chips und Symbolknöpfe 0,94 · Knöpfe, Reiter, Zeilen 0,97 · Karten und
 * breite Zeilen 0,985. Text-Links im Fließtext (`display: inline`, dort wirkt keine Skalierung) und „Bewegung reduzieren“ antworten
 * mit einem kurzen Wechsel der Deckkraft statt mit Bewegung; ebenso Formen in einem SVG (ihr Skalierungs-Ursprung ist die Zeichenfläche).
 *
 * Alles läuft als EINE Web-Animation je Druck auf der einzelnen Eigenschaft `scale` (bzw. `opacity`): im Compositor, ohne
 * React-Zustand, ohne Stil-Neuberechnung der Seite, ohne Layout – das `transform` des Elements (Motion, Tailwind) bleibt unberührt.
 * Elemente, die ihren Druck selbst spielen (Motion `whileTap` schreibt `transform: scale(…)` in den Stil), lässt der Zuhörer nach
 * dem ersten Bild in Ruhe – nichts sinkt doppelt.
 *
 * Abschalten für ein Element (und alles darin): `data-press="off"`. Ein Element ohne Rolle anmelden: `data-press`.
 */
import { springCurve } from "@/app/cssEasing";
import { motionMode, motionReduced } from "@/motion/profile";
import { pressScale } from "@/motion/tokens";

/** What takes a press. Rows and cards that only carry a click handler show the pointer cursor (`cursor-pointer`) or opt in with `data-press`. */
export const PRESS_SELECTOR =
  'button, a[href], summary, [role="button"], [role="tab"], [role="menuitem"], [role="menuitemradio"], [role="menuitemcheckbox"], [role="switch"], [role="checkbox"], [role="radio"], [role="option"], [role="link"], label:has(input[type="checkbox"], input[type="radio"]), input[type="checkbox"], input[type="radio"], [data-press], .cursor-pointer';
/** Never pressed: disabled controls and everything opted out. */
export const PRESS_OFF = ':disabled, [aria-disabled="true"], [data-press="off"], [data-press="off"] *, fieldset:disabled *, [role="slider"], [role="slider"] *';
/** Typing targets inside a clickable (a field in a row): the press belongs to the field, not to the row. */
const TYPING = 'input:not([type="checkbox"], [type="radio"], [type="button"], [type="submit"]), textarea, select, [contenteditable="true"]';

/** Sink: short and decided. Release: a spring with one small overshoot (ζ ≈ 0.57), ≈ 0.3 s. */
export const PRESS_IN_MS = 110;
export const PRESS_IN_EASE = "cubic-bezier(0.2, 0, 0, 1)";
export const PRESS_SPRING = { stiffness: 700, damping: 30, mass: 1 } as const;
export const PRESS_OUT = springCurve(PRESS_SPRING, 20);
/** A tap shorter than this still shows the whole sink before it springs back. */
export const PRESS_MIN_MS = 80;
/** Finger on a card or wide row: the press waits this long, so a scroll that starts on it does not make the list flicker (as native lists do). */
export const PRESS_TOUCH_DELAY_MS = 70;
/** How long a held press looks for a second player of the same press (Motion `whileTap`), ms. */
export const PRESS_WATCH_MS = 600;
/** Deckkraft statt Bewegung: Text-Links, „Bewegung reduzieren“. */
export const PRESS_DIM = 0.62;
export const PRESS_DIM_MS = 90;

export type PressTier = "chip" | "control" | "surface";
export interface PressPlan {
  prop: "scale" | "opacity";
  /** factor on the resting value */
  to: number;
  tier: PressTier;
}

/** Pure: the tier of a box. Small = chips, dots, icon buttons; surface = cards, tiles, wide rows; everything else a control. */
export function pressTier(w: number, h: number): PressTier {
  if (Math.max(w, h) <= 48 || (h <= 34 && w <= 96)) return "chip";
  if (h >= 120 || (w >= 280 && h >= 56) || w >= 520) return "surface";
  return "control";
}

export const TIER_SCALE: Record<PressTier, number> = { chip: 0.94, control: pressScale.label, surface: pressScale.surface };

/**
 * Pure: how a box answers a press. `null` = not at all: a surface that fills most of the screen (a backdrop that closes a
 * window is a button too – it must not shrink).
 */
export function pressPlan(box: { w: number; h: number; vw: number; vh: number; inline: boolean; reduced: boolean }): PressPlan | null {
  const { w, h, vw, vh } = box;
  if (w <= 0 || h <= 0) return null;
  if (w * h > vw * vh * 0.45) return null;
  const tier = pressTier(w, h);
  if (box.reduced || box.inline) return { prop: "opacity", to: PRESS_DIM, tier };
  return { prop: "scale", to: TIER_SCALE[tier], tier };
}

/** Pure: the element under a press target – the nearest clickable that is not switched off; a typing target inside it keeps the press for itself. */
export function pressTarget(target: EventTarget | null): HTMLElement | null {
  if (!target || typeof (target as Element).closest !== "function") return null;
  const t = target as Element;
  const el = t.closest<HTMLElement>(PRESS_SELECTOR);
  if (!el || el.matches(PRESS_OFF)) return null;
  const field = t.closest(TYPING);
  if (field && el.contains(field)) return null;
  return el;
}

interface Press {
  el: HTMLElement;
  plan: PressPlan;
  base: number;
  down: Animation | null;
  at: number;
  wait: number;
  gone: boolean;
}

const live = new Map<number, Press>();
const KEY = -1;

const now = (): number => (typeof performance === "undefined" ? Date.now() : performance.now());

function reducedNow(): boolean {
  const device = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  return motionReduced(motionMode(), device);
}

function sink(p: Press): void {
  if (p.gone || typeof p.el.animate !== "function") return;
  const reducedOrDim = p.plan.prop === "opacity";
  p.at = now();
  p.down = p.el.animate([{ [p.plan.prop]: String(p.base * p.plan.to) }], {
    duration: reducedOrDim ? PRESS_DIM_MS : PRESS_IN_MS,
    easing: reducedOrDim ? "ease-out" : PRESS_IN_EASE,
    fill: "forwards",
  });
  p.down.id = "press";
  if (reducedOrDim) return;
  // someone else already plays this press (Motion `whileTap` writes an inline scale – within its first frames, later on a busy
  // main thread): step back as soon as it shows, for as long as the press is held
  const mine = p.down;
  const watch = () => {
    if (p.down !== mine) return;
    if (/scale/.test(p.el.style.transform)) {
      mine.cancel();
      p.down = null;
    } else if (now() - p.at < PRESS_WATCH_MS) requestAnimationFrame(watch);
  };
  requestAnimationFrame(watch);
}

function start(id: number, hit: HTMLElement, touch: boolean): void {
  release(id);
  // an invisible native checkbox / radio over its drawn box: the box around it answers
  const el = hit.tagName === "INPUT" && hit.parentElement && getComputedStyle(hit).opacity === "0" ? hit.parentElement : hit;
  const r = el.getBoundingClientRect();
  const cs = getComputedStyle(el);
  const plan = pressPlan({ w: r.width, h: r.height, vw: window.innerWidth, vh: window.innerHeight, inline: cs.display === "inline" || !("offsetWidth" in el), reduced: reducedNow() });
  if (!plan) return;
  const rest = plan.prop === "scale" ? parseFloat(cs.scale) : parseFloat(cs.opacity);
  const p: Press = { el, plan, base: Number.isFinite(rest) ? rest : 1, down: null, at: now(), wait: 0, gone: false };
  live.set(id, p);
  if (touch && plan.tier === "surface" && plan.prop === "scale") p.wait = window.setTimeout(() => ((p.wait = 0), sink(p)), PRESS_TOUCH_DELAY_MS);
  else sink(p);
}

function rise(p: Press): void {
  const down = p.down;
  if (!down) return;
  p.down = null;
  const dim = p.plan.prop === "opacity";
  const up = p.el.animate([{ [p.plan.prop]: String(p.base) }], { duration: dim ? PRESS_DIM_MS * 2 : PRESS_OUT.ms, easing: dim ? "ease-out" : PRESS_OUT.easing, fill: "forwards" });
  up.id = "press-up";
  const done = () => {
    down.cancel();
    up.cancel();
  };
  up.finished.then(done, () => down.cancel());
}

function release(id: number, cancelled = false): void {
  const p = live.get(id);
  if (!p) return;
  live.delete(id);
  if (p.wait) {
    // the finger left before the delayed press began: a tap still gets its whole press, a scroll gets none
    clearTimeout(p.wait);
    p.wait = 0;
    if (cancelled) {
      p.gone = true;
      return;
    }
    sink(p);
  }
  const held = now() - p.at;
  if (held >= PRESS_MIN_MS || cancelled) rise(p);
  else setTimeout(() => rise(p), PRESS_MIN_MS - held);
}

function onDown(e: PointerEvent): void {
  if (e.button !== 0 || e.isPrimary === false) return;
  const el = pressTarget(e.target);
  if (el) start(e.pointerId, el, e.pointerType === "touch");
}

function onKeyDown(e: KeyboardEvent): void {
  if (e.repeat || (e.key !== " " && e.key !== "Enter")) return;
  const t = e.target as Element | null;
  if (!t || typeof t.matches !== "function" || !t.matches(PRESS_SELECTOR) || t.matches(PRESS_OFF)) return;
  start(KEY, t as HTMLElement, false);
  // Enter clicks on the way down: the press is a pulse; Space clicks on the way up and is released by `keyup`
  if (e.key === "Enter") release(KEY);
}

let installed = false;

/** Installs the listeners once (capture phase, passive: nothing here can delay a click or a scroll). Returns the uninstaller (tests). */
export function installPressFeedback(target: Window = window): () => void {
  if (installed) return () => undefined;
  installed = true;
  const up = (e: PointerEvent) => release(e.pointerId);
  const cancel = (e: PointerEvent) => release(e.pointerId, true);
  const keyUp = (e: KeyboardEvent) => {
    if (e.key === " ") release(KEY);
  };
  const all = () => {
    for (const id of [...live.keys()]) release(id, true);
  };
  const o = { capture: true, passive: true } as const;
  target.addEventListener("pointerdown", onDown, o);
  target.addEventListener("pointerup", up, o);
  target.addEventListener("pointercancel", cancel, o);
  target.addEventListener("keydown", onKeyDown, o);
  target.addEventListener("keyup", keyUp, o);
  target.addEventListener("blur", all);
  return () => {
    target.removeEventListener("pointerdown", onDown, o);
    target.removeEventListener("pointerup", up, o);
    target.removeEventListener("pointercancel", cancel, o);
    target.removeEventListener("keydown", onKeyDown, o);
    target.removeEventListener("keyup", keyUp, o);
    target.removeEventListener("blur", all);
    all();
    installed = false;
  };
}
