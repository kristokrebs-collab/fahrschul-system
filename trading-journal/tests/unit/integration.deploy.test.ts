/**
 * Deploy configuration (P14): `netlify.toml` at the repo root (functions directory, the Binance proxy rewrites before the
 * SPA fallbacks, the CSP with exactly the hosts the browser talks to, security headers, Node 22), every function routed
 * under `/api/v1` or scheduled in code, `.env.example` naming every variable the client and the functions read, the CI
 * workflow running the gate (e2e on pull requests with Playwright's own Chromium) and `SETUP.md` covering every
 * migration, variable and scheduled function.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// vitest runs from trading-journal/
const root = process.cwd();
const toml = readFileSync(join(root, "../netlify.toml"), "utf8");
const ci = readFileSync(join(root, "../.github/workflows/ci.yml"), "utf8");
const setup = readFileSync(join(root, "SETUP.md"), "utf8");
const envExample = readFileSync(join(root, ".env.example"), "utf8");
const fnDir = join(root, "netlify/functions");
const functions = readdirSync(fnDir).filter((f) => f.endsWith(".mts"));

const csp = /Content-Security-Policy = "([^"]+)"/.exec(toml)?.[1] ?? "";
const directive = (name: string) => (csp.split(";").map((d) => d.trim()).find((d) => d.startsWith(`${name} `)) ?? "").split(/\s+/).slice(1);

describe("netlify.toml", () => {
  it("builds both editions from trading-journal with Node 22 and deploys the functions", () => {
    expect(toml).toMatch(/base = "trading-journal"/);
    expect(toml).toMatch(/command = "npm ci && npm run build && npm run build:share"/);
    expect(toml).toMatch(/NODE_VERSION = "22"/);
    expect(toml).toMatch(/\[functions\]\s+directory = "netlify\/functions"/);
  });

  it("keeps the Binance proxy rewrites before the SPA fallbacks", () => {
    const proxy = toml.indexOf('from = "/api/binance/fapi/v1/klines"');
    const share = toml.indexOf('from = "/teilen/*"');
    const spa = toml.indexOf('from = "/*"');
    expect(proxy).toBeGreaterThan(0);
    for (const p of ["futures/data/*", "fapi/v1/time", "fapi/v1/premiumIndex", "fapi/v1/ticker/24hr", "fapi/v1/openInterest", "fapi/v1/fundingRate", "fapi/v1/markPriceKlines", "fapi/v1/depth"]) expect(toml).toContain(`from = "/api/binance/${p}"`);
    expect(proxy).toBeLessThan(share);
    expect(share).toBeLessThan(spa);
  });

  it("unknown assets / icons / OCR files / API routes are an honest 404 (not the app's HTML with 200), the files exist, the manifest has its media type", () => {
    const spa = toml.indexOf('from = "/*"');
    for (const from of ["/assets/*", "/teilen/assets/*", "/icons/*", "/ocr/*", "/api/*"]) {
      const at = toml.indexOf(`from = "${from}"`);
      expect(at, from).toBeGreaterThan(0);
      expect(at, `${from} before the catch-all`).toBeLessThan(spa);
      expect(toml.slice(at, at + 120), from).toMatch(/to = "\/404\.html"\s+status = 404/);
    }
    // the Binance proxy (forced) still comes before the /api/* 404, so it keeps answering
    expect(toml.indexOf('from = "/api/binance/fapi/v1/klines"')).toBeLessThan(toml.indexOf('from = "/api/*"'));
    expect(readFileSync(join(root, "public/404.html"), "utf8")).toMatch(/Diese Seite gibt es nicht/);
    expect(readFileSync(join(root, "public/robots.txt"), "utf8")).toMatch(/Disallow: \/api\//);
    expect(toml).toMatch(/for = "\/manifest\.webmanifest"\s+\[headers\.values\]\s+Content-Type = "application\/manifest\+json"/);
  });

  it("CSP: same origin, the public market feeds and Supabase (https + wss, storage images); nothing inline; frames only Stripe's card fields", () => {
    expect(directive("default-src")).toEqual(["'self'"]);
    // the local screenshot reader (tesseract.js) compiles WebAssembly; Paket V: Stripe.js for the payment window's card fields (loaded only when it
    // opens with a publishable key) – nothing else beyond 'self'
    expect(directive("script-src")).toEqual(["'self'", "'wasm-unsafe-eval'", "https://js.stripe.com"]);
    expect(directive("frame-src")).toEqual(["https://js.stripe.com", "https://hooks.stripe.com"]);
    expect(directive("connect-src")).toContain("https://api.stripe.com");
    expect(directive("connect-src")).toEqual(expect.arrayContaining(["'self'", "https://fapi.binance.com", "wss://fstream.binance.com", "https://*.supabase.co", "wss://*.supabase.co"]));
    // the Labor's last-resort SPOT candles (labelled "Spot, nicht Futures"): exactly this one extra market-data host
    expect(directive("connect-src")).toContain("https://data-api.binance.vision");
    // V15: Stripe's CSP advice – the card fields / 3-D Secure show images from *.stripe.com: images only, never a script or a frame
    expect(directive("img-src")).toEqual(["'self'", "data:", "blob:", "https://*.supabase.co", "https://*.stripe.com"]);
    expect(directive("worker-src")).toEqual(["'self'", "blob:"]);
    expect(directive("frame-ancestors")).toEqual(["'none'"]);
    expect(directive("object-src")).toEqual(["'none'"]);
    // Bitunix / Anthropic are server-side only; of Stripe exactly the three hosts of Stripe.js (the one wildcard is the image rule above)
    expect(csp).not.toMatch(/bitunix|anthropic/i);
    expect(csp.match(/\*\.stripe/g)).toHaveLength(1);
    expect([...csp.matchAll(/https:\/\/[a-z.]*stripe\.com/g)].map((m) => m[0]).sort()).toEqual(["https://api.stripe.com", "https://hooks.stripe.com", "https://js.stripe.com", "https://js.stripe.com"]);
    expect(toml).toMatch(/Strict-Transport-Security = "max-age=63072000; includeSubDomains"/);
    // the microphone is allowed for the app itself only: the assistant's voice input (F74) and the voice note (F31) need it, and
    // `microphone=()` would switch it off for the whole page (Launch-Audit D1); camera and location stay off
    // Paket V: `payment` for the app and Stripe's frames only
    expect(toml).toMatch(/Permissions-Policy = "camera=\(\), microphone=\(self\), geolocation=\(\), payment=\(self \\"https:\/\/js\.stripe\.com\\"\)"/);
  });

  it("the self-hosted OCR files are cached for good (their version is in the path) and never come from a third party", () => {
    expect(toml).toMatch(/for = "\/ocr\/\*"\s+\[headers\.values\]\s+Cache-Control = "public, max-age=31536000, immutable"/);
    // no CDN anywhere in the policy: language data, worker and core are same-origin (`connect-src 'self'` covers the fetches)
    expect(csp).not.toMatch(/jsdelivr|unpkg|cdnjs|projectnaptha/);
  });

  it("every function is routed under /api/v1 or scheduled in its code, and the toml names the schedules", () => {
    expect(functions.length).toBeGreaterThan(20);
    for (const f of functions) {
      const src = readFileSync(join(fnDir, f), "utf8");
      const cfg = /export const config[^=]*=\s*(\{[\s\S]*?\});/.exec(src)?.[1] ?? "";
      const scheduled = /schedule:\s*"([^"]+)"/.exec(cfg)?.[1];
      if (scheduled) {
        expect(toml, `${f} schedule in netlify.toml`).toContain(f.replace(/\.mts$/, ""));
        continue;
      }
      const paths = [...cfg.matchAll(/"(\/[^"]+)"/g)].map((m) => m[1]!);
      expect(paths.length, `${f} has a path`).toBeGreaterThan(0);
      for (const p of paths) expect(p, f).toMatch(/^\/api\/v1\//);
    }
  });
});

describe(".env.example", () => {
  it("names every variable the client build and the functions read", () => {
    const names = new Set<string>();
    const scan = (dir: string) => {
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        const u = join(dir, e.name);
        if (e.isDirectory()) scan(u);
        else if (/\.(m?ts|tsx)$/.test(e.name)) {
          const src = readFileSync(u, "utf8");
          for (const m of src.matchAll(/import\.meta\.env\.(VITE_[A-Z_]+)/g)) names.add(m[1]!);
          for (const m of src.matchAll(/\b(?:env|optional|required|num|bool|flag)\w*\(\s*"([A-Z][A-Z0-9_]{3,})"/g)) names.add(m[1]!);
          for (const m of src.matchAll(/"((?:STRIPE|SUPABASE|EXCHANGE|REFERRAL|TRIAL|SYNC|LOG|SITE|ANTHROPIC|COACH)_[A-Z0-9_]+)"/g)) names.add(m[1]!);
        }
      }
    };
    scan(join(root, "src"));
    scan(fnDir);
    expect(names.size).toBeGreaterThan(15);
    const listed = new Set([...envExample.matchAll(/^([A-Z][A-Z0-9_]+)=/gm)].map((m) => m[1]!));
    const missing = [...names].filter((n) => !listed.has(n));
    expect(missing, `missing in .env.example: ${missing.join(", ")}`).toEqual([]);
    // client values are public, server values never carry the VITE_ prefix
    for (const n of listed) if (/SECRET|ENC_KEY|API_KEY/.test(n)) expect(n.startsWith("VITE_"), n).toBe(false);
  });
});

describe("CI workflow", () => {
  it("runs the gate in trading-journal on Node 22; e2e on pull requests with Playwright's own Chromium", () => {
    expect(ci).toMatch(/working-directory: trading-journal/);
    expect(ci).toMatch(/node-version: 22/);
    for (const step of ["npm ci", "npm run typecheck", "npm run lint", "npm test", "npm run build", "npm run budget", "npm run build:share"]) {
      expect(ci, step).toContain(`- run: ${step}\n`);
    }
    const e2e = ci.slice(ci.indexOf("\n  e2e:"));
    expect(e2e).toMatch(/if: github\.event_name == 'pull_request'/);
    expect(e2e).toContain("npx playwright install --with-deps chromium");
    expect(e2e).toContain("npx playwright test --project=mobile --project=desktop");
    // the pinned container browser is never assumed in CI
    expect(ci).not.toMatch(/^\s*PW_CHROMIUM:/m);
  });
});

describe("SETUP.md", () => {
  it("walks through every migration in order, every variable of .env.example and the scheduled functions", () => {
    const migrations = readdirSync(join(root, "supabase/migrations")).filter((f) => f.endsWith(".sql")).sort();
    expect(migrations.length).toBeGreaterThanOrEqual(4);
    const at = migrations.map((m) => setup.indexOf(m));
    for (const [i, m] of migrations.entries()) expect(at[i], m).toBeGreaterThan(0);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
    for (const m of envExample.matchAll(/^([A-Z][A-Z0-9_]+)=/gm)) {
      const name = m[1]!;
      // the Stripe price ids are listed as `_MONTHLY` / `_YEARLY` pairs, the Hyblock ones as `HYBLOCK_*`
      const stem = name.replace(/_(MONTHLY|YEARLY)$/, "").replace(/^HYBLOCK_.*/, "HYBLOCK_");
      expect(setup, name).toContain(stem);
    }
    for (const f of ["exchange-sync-cron", "backup-nightly", "social-aggregate", "/api/v1/stripe/webhook", "dryRun=1"]) expect(setup).toContain(f);
  });
});
