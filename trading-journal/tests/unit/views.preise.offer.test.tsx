/** The whole price page with services missing: no component may promise the exchange sync from the raw catalog (the hero did, 24.12.2026). */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : /\.tsx?$/.test(e.name) ? [join(dir, e.name)] : []));

describe("what is sold is read through highlightsFor", () => {
  it("no view reads the catalog's highlights directly", () => {
    const raw = [...files("src/views/preise"), ...files("src/billing"), ...files("src/app/gate")].filter((f) => !f.endsWith(join("billing", "plans.ts")) && /\.highlights\b/.test(readFileSync(f, "utf8")));
    expect(raw).toEqual([]);
  });
});
