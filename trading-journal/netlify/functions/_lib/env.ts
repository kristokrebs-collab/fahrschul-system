/**
 * Server environment (Wave-0 contract, owner P09). Netlify: mark every value as SECRET, scope "Functions", never use a
 * `VITE_` prefix (Vite would inline it into the client bundle). Names: see `.env.example`.
 * Reads `Netlify.env` (v2 runtime) and falls back to `process.env` (tests, `netlify dev`).
 */
import { HttpError } from "./http";

export const SERVER_ENV = [
  "SUPABASE_URL",
  "SUPABASE_SECRET_KEY",
  "STRIPE_SECRET_KEY",
  "STRIPE_WEBHOOK_SECRET",
  "STRIPE_PRICE_PRO_MONTHLY",
  "STRIPE_PRICE_PRO_YEARLY",
  "STRIPE_PRICE_PREMIUM_MONTHLY",
  "STRIPE_PRICE_PREMIUM_YEARLY",
  "STRIPE_PRICE_TEAM_MONTHLY",
  "STRIPE_PRICE_TEAM_YEARLY",
  "TRIAL_DAYS",
  "EXCHANGE_ENC_KEY_V1",
  "SITE_ORIGIN",
  "SYNC_CRON_ENABLED",
  "LOG_SAMPLE_RATE",
  "IP_HASH_PEPPER",
  "ANTHROPIC_API_KEY",
  "COACH_MODEL",
  "ROUTER_MODEL",
  "VISION_MODEL",
  "RESEND_API_KEY",
  "ALERT_FROM",
  "SEC_USER_AGENT",
  "BINANCE_EGRESS_IP",
  "BINANCE_SPOT_BASE",
  "BINANCE_FUTURES_BASE",
  "TV_MCP_CLIENT_ID",
  "TV_MCP_CLIENT_SECRET",
  "TV_MCP_URL",
  "TV_MCP_SCOPES",
  "TWILIO_ACCOUNT_SID",
  "TWILIO_AUTH_TOKEN",
  "TWILIO_FROM",
  "TWILIO_VERIFY_SERVICE_SID",
  "ALERT_PHONE_DAILY_MAX",
  "ALERT_PHONE_USER_DAILY_MAX",
  "ALERTS_CRON_ENABLED",
  "OPS_TOKEN",
  "KILL_SYNC",
  "KILL_CALLS",
  "KILL_AI",
  "KILL_CHECKOUT",
  "KILL_MAIL",
  "ALLOW_UNGATED",
  "AI_DAILY_MAX",
  "ALERT_SMS_DAILY_MAX",
  "PHONE_ALLOWED_COUNTRIES",
  "PHONE_HASH_KEY",
  "REFERRAL_HOLD_DAYS",
] as const;

/** Known names plus further key versions for rotation (`EXCHANGE_ENC_KEY_V2`, `IP_HASH_PEPPER_V2`, …). */
export type ServerEnvName = (typeof SERVER_ENV)[number] | `EXCHANGE_ENC_KEY_V${number}` | `IP_HASH_PEPPER_V${number}`;

type NetlifyEnvGlobal = { Netlify?: { env?: { get(name: string): string | undefined } } };

/** Raw value, `undefined` when unset or empty. */
export function envOptional(name: ServerEnvName): string | undefined {
  const fromNetlify = (globalThis as NetlifyEnvGlobal).Netlify?.env?.get(name);
  const v = fromNetlify ?? process.env[name];
  return v === undefined || v === "" ? undefined : v;
}

/** Required value; a missing one is a deploy mistake → 500 `server_misconfigured` (the name is logged, not returned). */
export function env(name: ServerEnvName): string {
  const v = envOptional(name);
  if (v === undefined) {
    console.error(`[fn] missing env ${name}`);
    throw new HttpError(500, "server_misconfigured", "Der Server ist nicht vollständig eingerichtet.");
  }
  return v;
}

/** Integer value or `fallback` when unset / not an integer. */
export function envInt(name: ServerEnvName, fallback: number): number {
  const v = envOptional(name);
  const n = v === undefined ? NaN : Number(v);
  return Number.isInteger(n) ? n : fallback;
}

/** Number value or `fallback`. */
export function envNumber(name: ServerEnvName, fallback: number): number {
  const v = envOptional(name);
  const n = v === undefined ? NaN : Number(v);
  return Number.isFinite(n) ? n : fallback;
}

/** "1" / "true" / "yes" / "on" → true, "0" / "false" / "no" / "off" → false, else `fallback`. */
export function envBool(name: ServerEnvName, fallback: boolean): boolean {
  const v = envOptional(name)?.trim().toLowerCase();
  if (v === "1" || v === "true" || v === "yes" || v === "on") return true;
  if (v === "0" || v === "false" || v === "no" || v === "off") return false;
  return fallback;
}

interface NetlifyDeployGlobal {
  Netlify?: { context?: { deploy?: { context?: string; id?: string } } | null };
}

/** The deploy this function belongs to (`production`, `deploy-preview`, `branch-deploy`, `dev`); `null` outside Netlify. */
export function deployInfo(): { context: string | null; id: string | null } {
  const d = (globalThis as NetlifyDeployGlobal).Netlify?.context?.deploy;
  const fromEnv = (globalThis as NetlifyEnvGlobal).Netlify?.env?.get("CONTEXT") ?? process.env.CONTEXT;
  return { context: d?.context ?? fromEnv ?? null, id: d?.id ?? process.env.DEPLOY_ID ?? null };
}

/**
 * True on the PRODUCTION deploy of Netlify (deploy previews, branch deploys, `netlify dev` and the tests are not). Gates that must fail
 * CLOSED in production (no Stripe configured, no pepper) look here; everywhere else the open "development" behaviour stays.
 * `CONTEXT` is a BUILD variable: at runtime a function only gets `URL`, `SITE_NAME` and `SITE_ID` (Netlify docs, checked 24.12.2026), so
 * the answer comes from the request context (`Netlify.context.deploy.context`) – with `CONTEXT` alone every one of those gates stayed open.
 */
export function isProduction(): boolean {
  return deployInfo().context === "production";
}
