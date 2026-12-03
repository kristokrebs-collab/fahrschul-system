/** `goLabel` / `splitGo` (Runde 15): the trailing arrow of a label gets its own box (`.fx-go`), the text stays the label. */
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { goLabel, splitGo } from "@/primitives/Go";

describe("splitGo", () => {
  it("splits a trailing arrow off, keeping the space with the text", () => {
    expect(splitGo("Alle ansehen →")).toEqual(["Alle ansehen ", "→"]);
    expect(splitGo("Mehr›")).toEqual(["Mehr", "›"]);
    expect(splitGo("Öffnen ↗")).toEqual(["Öffnen ", "↗"]);
  });

  it("leaves labels without a trailing arrow alone", () => {
    expect(splitGo("Speichern")).toEqual(["Speichern", null]);
    expect(splitGo("A → B")).toEqual(["A → B", null]);
    expect(splitGo("")).toEqual(["", null]);
  });
});

describe("goLabel", () => {
  it("renders the same text with the arrow in a moving box", () => {
    const { container } = render(<button type="button">{goLabel("Alle ansehen →")}</button>);
    const button = container.querySelector("button")!;
    expect(button.textContent).toBe("Alle ansehen →");
    const arrow = button.querySelector(".fx-go")!;
    expect(arrow.textContent).toBe("→");
    expect(arrow.hasAttribute("aria-hidden")).toBe(false);
  });

  it("returns a plain label unchanged", () => {
    expect(goLabel("Speichern")).toBe("Speichern");
  });
});
