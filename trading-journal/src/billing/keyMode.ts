/**
 * V15 Testmodus – the mode of the build's Stripe PUBLISHABLE key (`VITE_STRIPE_PUBLISHABLE_KEY`, public by design). Light module (no
 * Stripe.js, no React): the store asks it whether a purchase the server opened only for Stripe's sandbox may start in this browser.
 * `pk_test_…` → `test`, `pk_live_…` → `live`, nothing / anything else → `null` (no embedded fields; the order hands over to Checkout).
 */
export type KeyMode = "test" | "live" | null;

export function publishableKeyMode(raw: string | undefined = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY): KeyMode {
  const k = raw?.trim() ?? "";
  const m = /^pk_(test|live)_[A-Za-z0-9]{10,}$/.exec(k);
  return m ? (m[1] as "test" | "live") : null;
}
