/**
 * `src/motion/pressFeedback.ts` – the one press answer of everything clickable (Runde 15): tiers by size, opacity instead of
 * movement for inline links / reduced motion, no press for backdrops, disabled controls, sliders and typing fields; one Web
 * Animation per press on `scale`, released by a spring; a tap shorter than the sink still shows it.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useMotionPref } from "@/motion/profile";
import {
  installPressFeedback,
  PRESS_DIM,
  PRESS_IN_MS,
  PRESS_MIN_MS,
  PRESS_OUT,
  PRESS_TOUCH_DELAY_MS,
  pressPlan,
  pressTarget,
  pressTier,
  TIER_SCALE,
} from "@/motion/pressFeedback";

const VIEW = { vw: 1692, vh: 978, inline: false, reduced: false };

describe("pressTier / pressPlan", () => {
  it("sorts boxes into chip, control and surface", () => {
    expect(pressTier(36, 36)).toBe("chip"); // icon button
    expect(pressTier(77, 32)).toBe("chip"); // filter chip
    expect(pressTier(44, 44)).toBe("chip");
    expect(pressTier(122, 44)).toBe("control"); // button
    expect(pressTier(91, 44)).toBe("control"); // tab
    expect(pressTier(297, 232)).toBe("surface"); // card
    expect(pressTier(690, 52)).toBe("surface"); // wide row (≥ 520)
    expect(pressTier(368, 44)).toBe("control"); // list row below 56 px
    expect(pressTier(369, 56)).toBe("surface");
  });

  it("keeps the depths of the family: 0.94 chips, 0.97 controls, 0.985 surfaces", () => {
    expect(TIER_SCALE).toEqual({ chip: 0.94, control: 0.97, surface: 0.985 });
    expect(pressPlan({ ...VIEW, w: 36, h: 36 })).toEqual({ prop: "scale", to: 0.94, tier: "chip" });
    expect(pressPlan({ ...VIEW, w: 122, h: 44 })).toEqual({ prop: "scale", to: 0.97, tier: "control" });
    expect(pressPlan({ ...VIEW, w: 416, h: 147 })).toEqual({ prop: "scale", to: 0.985, tier: "surface" });
  });

  it("answers with opacity instead of movement: inline links and reduced motion", () => {
    expect(pressPlan({ ...VIEW, w: 120, h: 16, inline: true })).toEqual({ prop: "opacity", to: PRESS_DIM, tier: "control" });
    expect(pressPlan({ ...VIEW, w: 122, h: 44, reduced: true })?.prop).toBe("opacity");
  });

  it("never shrinks a surface that fills most of the screen (a backdrop), nor an empty box", () => {
    expect(pressPlan({ ...VIEW, w: 1692, h: 978 })).toBeNull();
    expect(pressPlan({ w: 390, h: 500, vw: 390, vh: 844, inline: false, reduced: false })).toBeNull();
    expect(pressPlan({ ...VIEW, w: 0, h: 20 })).toBeNull();
    expect(pressPlan({ ...VIEW, w: 1230, h: 56 })?.tier).toBe("surface");
  });

  it("releases on a spring with one small overshoot that ends at rest", () => {
    expect(PRESS_OUT.easing.startsWith("linear(0,")).toBe(true);
    expect(PRESS_OUT.easing.endsWith(", 1)")).toBe(true);
    const stops = PRESS_OUT.easing.slice(7, -1).split(", ").map(Number);
    expect(Math.max(...stops)).toBeGreaterThan(1);
    expect(Math.max(...stops)).toBeLessThan(1.2);
    expect(PRESS_OUT.ms).toBeGreaterThan(150);
    expect(PRESS_OUT.ms).toBeLessThan(450);
    expect(PRESS_IN_MS).toBeGreaterThanOrEqual(90);
    expect(PRESS_IN_MS).toBeLessThanOrEqual(140);
  });
});

describe("pressTarget", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });
  const html = (s: string) => {
    document.body.innerHTML = s;
    return (id: string) => document.getElementById(id)!;
  };

  it("finds the nearest clickable from anything inside it", () => {
    const $ = html('<div role="button" id="card"><span id="t">Titel</span><button id="inner"><i id="icon"></i></button></div><a href="#x" id="a"><b id="b">x</b></a><p id="p">Text</p>');
    expect(pressTarget($("t"))).toBe($("card"));
    expect(pressTarget($("icon"))).toBe($("inner"));
    expect(pressTarget($("b"))).toBe($("a"));
    expect(pressTarget($("p"))).toBeNull();
    expect(pressTarget(null)).toBeNull();
    expect(pressTarget(document)).toBeNull();
  });

  it("takes rows with only a click handler by their cursor class or `data-press`", () => {
    const $ = html('<table><tr class="cursor-pointer" id="row"><td id="cell">1</td></tr></table><div data-press id="opt"><span id="s">x</span></div>');
    expect(pressTarget($("cell"))).toBe($("row"));
    expect(pressTarget($("s"))).toBe($("opt"));
  });

  it("leaves out disabled controls, opted-out subtrees, sliders and typing fields inside a clickable", () => {
    const $ = html(
      '<button disabled id="d"><span id="ds">x</span></button><div role="button" aria-disabled="true" id="ad"></div>' +
        '<div data-press="off"><button id="off"></button></div><div role="slider" class="cursor-pointer" id="sl"><span id="th"></span></div>' +
        '<div role="button" id="rowf"><input id="field" type="text" /><input id="check" type="checkbox" /></div><fieldset disabled><a href="#" id="fa">x</a></fieldset>',
    );
    for (const id of ["d", "ds", "ad", "off", "sl", "th", "field", "fa"]) expect(pressTarget($(id)), id).toBeNull();
    // a checkbox inside a row answers itself (its own small press), not the row
    expect(pressTarget($("check"))).toBe($("check"));
  });

  it("presses the label of a checkbox, not the label of a text field", () => {
    const $ = html('<label id="l1"><input type="checkbox" /><span id="s1">An</span></label><label id="l2"><span id="s2">Name</span><input type="text" /></label>');
    expect(pressTarget($("s1"))).toBe($("l1"));
    expect(pressTarget($("s2"))).toBeNull();
  });
});

describe("installPressFeedback", () => {
  interface Fake {
    keyframes: Record<string, string>[];
    opts: KeyframeAnimationOptions;
    id: string;
    cancel: ReturnType<typeof vi.fn>;
    finished: Promise<void>;
    finish(): void;
  }
  let anims: Fake[] = [];
  let off: () => void = () => undefined;

  function button(w: number, h: number, tag = "button"): HTMLElement {
    const el = document.createElement(tag);
    el.getBoundingClientRect = () => ({ width: w, height: h, left: 0, top: 0, right: w, bottom: h, x: 0, y: 0, toJSON: () => ({}) });
    (el as unknown as { animate: unknown }).animate = (keyframes: Record<string, string>[], opts: KeyframeAnimationOptions) => {
      let finish = () => undefined as void;
      const a: Fake = { keyframes, opts, id: "", cancel: vi.fn(), finished: new Promise<void>((r) => (finish = r)), finish: () => finish() };
      anims.push(a);
      return a;
    };
    document.body.append(el);
    return el;
  }
  const pointer = (type: string, el: EventTarget, init: Record<string, unknown> = {}) => {
    const e = new Event(type, { bubbles: true });
    Object.assign(e, { pointerId: 1, button: 0, isPrimary: true, pointerType: "mouse", ...init });
    el.dispatchEvent(e);
  };

  beforeEach(() => {
    vi.useFakeTimers();
    anims = [];
    Object.defineProperty(window, "innerWidth", { value: 1692, configurable: true });
    Object.defineProperty(window, "innerHeight", { value: 978, configurable: true });
    useMotionPref.setState({ mode: "system" });
    off = installPressFeedback();
  });
  afterEach(() => {
    off();
    vi.useRealTimers();
    document.body.innerHTML = "";
  });

  it("sinks a button to 0.97 on pointerdown and springs back on pointerup", async () => {
    const el = button(122, 44);
    pointer("pointerdown", el);
    expect(anims).toHaveLength(1);
    expect(anims[0]!.keyframes).toEqual([{ scale: "0.97" }]);
    expect(anims[0]!.opts).toMatchObject({ duration: PRESS_IN_MS, fill: "forwards" });
    expect(anims[0]!.id).toBe("press");
    vi.advanceTimersByTime(200);
    pointer("pointerup", window);
    expect(anims).toHaveLength(2);
    expect(anims[1]!.keyframes).toEqual([{ scale: "1" }]);
    expect(anims[1]!.opts).toMatchObject({ duration: PRESS_OUT.ms, easing: PRESS_OUT.easing });
    // at rest again nothing of the press is left on the element
    anims[1]!.finish();
    await anims[1]!.finished;
    await Promise.resolve();
    expect(anims[0]!.cancel).toHaveBeenCalled();
    expect(anims[1]!.cancel).toHaveBeenCalled();
  });

  it("a tap shorter than the sink still shows the whole press", () => {
    const el = button(36, 36);
    pointer("pointerdown", el);
    expect(anims[0]!.keyframes).toEqual([{ scale: "0.94" }]);
    vi.advanceTimersByTime(20);
    pointer("pointerup", window);
    expect(anims).toHaveLength(1);
    vi.advanceTimersByTime(PRESS_MIN_MS);
    expect(anims).toHaveLength(2);
  });

  it("finger on a card: the press waits; a scroll (pointercancel) shows none, a quick tap shows it", () => {
    const card = button(416, 147);
    pointer("pointerdown", card, { pointerType: "touch" });
    expect(anims).toHaveLength(0);
    pointer("pointercancel", window, { pointerType: "touch" });
    vi.advanceTimersByTime(500);
    expect(anims).toHaveLength(0);

    pointer("pointerdown", card, { pointerType: "touch", pointerId: 2 });
    vi.advanceTimersByTime(PRESS_TOUCH_DELAY_MS);
    expect(anims).toHaveLength(1);
    expect(anims[0]!.keyframes).toEqual([{ scale: "0.985" }]);
    pointer("pointerup", window, { pointerId: 2 });

    pointer("pointerdown", card, { pointerType: "touch", pointerId: 3 });
    pointer("pointerup", window, { pointerId: 3 });
    expect(anims.filter((a) => a.id === "press")).toHaveLength(2);
  });

  it("reduced motion: the opacity changes, nothing moves", () => {
    useMotionPref.setState({ mode: "reduced" });
    const el = button(122, 44);
    pointer("pointerdown", el);
    expect(anims[0]!.keyframes).toEqual([{ opacity: String(PRESS_DIM) }]);
    pointer("pointerup", window);
  });

  it("ignores the secondary button, disabled controls and anything that is not clickable", () => {
    const el = button(122, 44);
    pointer("pointerdown", el, { button: 2 });
    (el as HTMLButtonElement).disabled = true;
    pointer("pointerdown", el);
    pointer("pointerdown", button(200, 40, "p"));
    expect(anims).toHaveLength(0);
  });

  it("answers the keyboard: Space holds until keyup, Enter pulses", () => {
    const el = button(122, 44);
    const key = (type: string, k: string, repeat = false) => {
      const e = new Event(type, { bubbles: true });
      Object.assign(e, { key: k, repeat });
      el.dispatchEvent(e);
    };
    key("keydown", " ");
    key("keydown", " ", true);
    expect(anims).toHaveLength(1);
    vi.advanceTimersByTime(200);
    key("keyup", " ");
    expect(anims).toHaveLength(2);
    key("keydown", "Enter");
    expect(anims).toHaveLength(3);
    vi.advanceTimersByTime(PRESS_MIN_MS);
    expect(anims).toHaveLength(4);
    key("keydown", "a");
    expect(anims).toHaveLength(4);
  });

  it("each pointer has its own press (two fingers on two buttons)", () => {
    const a = button(122, 44);
    const b = button(122, 44);
    pointer("pointerdown", a, { pointerId: 7 });
    pointer("pointerdown", b, { pointerId: 8 });
    vi.advanceTimersByTime(200);
    pointer("pointerup", window, { pointerId: 7 });
    expect(anims.map((x) => x.id)).toEqual(["press", "press", "press-up"]);
    pointer("pointerup", window, { pointerId: 8 });
    expect(anims).toHaveLength(4);
  });
});
