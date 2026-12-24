/**
 * What this deployment cannot deliver right now (`BillingConfig.missingServices`): the price page, the tariff details and the upgrade sheet
 * sell nothing that needs one of these. Only the names of the services leave the server – no variable, no value.
 */
import type { Service } from "../../../src/billing/contract";
import { mailConfig } from "./alertWatch/mail";
import { twilioConfig } from "./alerts/twilio";
import { envBool, isProduction } from "./env";
import { encryptionConfigured } from "./exchanges/store";
import { secUserAgent } from "./sec";

const secReady = (): boolean => {
  try {
    return !!secUserAgent();
  } catch {
    return false;
  }
};

export function missingServices(): Service[] {
  const ready: Record<Service, boolean> = {
    exchange: encryptionConfigured(),
    // Netlify runs scheduled functions on the published production deploy only
    background: isProduction() && envBool("SYNC_CRON_ENABLED", true) && envBool("ALERTS_CRON_ENABLED", true),
    mail: !!mailConfig(),
    // calls need the caller id AND the number check (Twilio Verify)
    phone: !!twilioConfig()?.verifySid,
    sec: secReady(),
  };
  return (Object.keys(ready) as Service[]).filter((s) => !ready[s]);
}
