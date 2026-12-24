/**
 * Only what the server can deliver is sold: `missingServices()` (server) → `offerOf()` → highlights, comparison, details. And the production
 * check behind it: Netlify hands a function its deploy in `Netlify.context`, never `CONTEXT` in the environment (a build variable).
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Service } from "@/billing/contract";
import { featureOffered, highlightsFor, limitOffered, offerOf } from "@/billing/plans";
import { deployInfo, isProduction } from "../../netlify/functions/_lib/env";
import { gatesOpen } from "../../netlify/functions/_lib/plan";
import { missingServices } from "../../netlify/functions/_lib/services";

const NAMES = ["EXCHANGE_ENC_KEY_V1", "RESEND_API_KEY", "ALERT_FROM", "TWILIO_ACCOUNT_SID", "TWILIO_AUTH_TOKEN", "TWILIO_FROM", "TWILIO_VERIFY_SERVICE_SID", "SEC_USER_AGENT", "SYNC_CRON_ENABLED", "ALERTS_CRON_ENABLED", "STRIPE_SECRET_KEY", "ALLOW_UNGATED", "CONTEXT"];
const deploy = (context: string | null) => vi.stubGlobal("Netlify", context ? { context: { deploy: { context, id: "d1" } } } : { context: null });

beforeEach(() => NAMES.forEach((n) => vi.stubEnv(n, "")));
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("production check", () => {
  it("reads the deploy context of the request, not a CONTEXT variable (which does not exist at runtime)", () => {
    deploy("production");
    expect(isProduction()).toBe(true);
    expect(deployInfo()).toEqual({ context: "production", id: "d1" });
    // no Stripe on the production deploy: the paid functions stay CLOSED
    expect(gatesOpen()).toBe(false);
    deploy("deploy-preview");
    expect(isProduction()).toBe(false);
    deploy(null);
    expect(isProduction()).toBe(false);
  });
});

describe("missingServices", () => {
  it("nothing set up → every service is missing", () => {
    expect(missingServices()).toEqual(["exchange", "background", "mail", "phone", "sec"]);
  });

  it("everything set up on production → none; on a preview the schedule is missing", () => {
    vi.stubEnv("EXCHANGE_ENC_KEY_V1", Buffer.alloc(32, 7).toString("base64"));
    vi.stubEnv("RESEND_API_KEY", "re_x");
    vi.stubEnv("ALERT_FROM", "Alarm <alarm@example.org>");
    vi.stubEnv("TWILIO_ACCOUNT_SID", `AC${"0".repeat(32)}`);
    vi.stubEnv("TWILIO_AUTH_TOKEN", "t");
    vi.stubEnv("TWILIO_FROM", "+4915112345678");
    vi.stubEnv("TWILIO_VERIFY_SERVICE_SID", `VA${"0".repeat(32)}`);
    vi.stubEnv("SEC_USER_AGENT", "Journal GmbH kontakt@journal-test.de");
    deploy("production");
    expect(missingServices()).toEqual([]);
    deploy("deploy-preview");
    expect(missingServices()).toEqual(["background"]);
    deploy("production");
    vi.stubEnv("SYNC_CRON_ENABLED", "0");
    expect(missingServices()).toEqual(["background"]);
  });
});

describe("what is sold", () => {
  const offer = (...missingServices: Service[]) => offerOf({ coachAi: true, missingServices });

  it("no config / nothing missing → the catalog as it is", () => {
    expect(highlightsFor("pro", offerOf(null))[0]).toBe("Bitunix-Sync – Trades kommen automatisch");
    expect(offerOf(null).coachAi).toBe(false);
    expect(highlightsFor("premium", offer())).toContain("5 Bitunix-Verbindungen · 20 GB Screenshots");
  });

  it("no encryption key → no exchange anywhere, and no empty highlight in its place", () => {
    const o = offer("exchange");
    expect(["exchangeConnections", "backgroundSyncConnections"].some((k) => limitOffered(k as "exchangeConnections", o))).toBe(false);
    expect(featureOffered("exchangeSync", o)).toBe(false);
    for (const p of ["free", "pro", "premium", "team"] as const) {
      const h = highlightsFor(p, o);
      expect(h).toHaveLength(4);
      expect(new Set(h).size).toBe(4);
      expect(h.join(" ")).not.toMatch(/Bitunix|1 Börse/);
    }
  });

  it("no schedule (preview) → the connection by hand stays, the automatic one goes", () => {
    const o = offer("background");
    expect(limitOffered("exchangeConnections", o)).toBe(true);
    expect(featureOffered("exchangeSync", o)).toBe(false);
    expect(limitOffered("backgroundSyncConnections", o)).toBe(false);
  });

  it("mail / phone / SEC missing → alarm channels, calls and the stock analysis are not promised", () => {
    expect(limitOffered("alertChannels", offer("mail"))).toBe(false);
    expect(limitOffered("phoneCallsPerMonth", offer("phone"))).toBe(false);
    expect(featureOffered("stockAnalysis", offer("sec"))).toBe(false);
    expect(featureOffered("coach", offer("exchange", "background", "mail", "phone", "sec"))).toBe(true);
  });
});
