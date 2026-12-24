/**
 * Starts the market provider right after the journal has hydrated and follows the two settings
 * that select the provider namespace: `settings.market.symbol` → `setSymbol`, `settings.hyblock.timeframe`
 * → `setPeriod` (Plan 4.1). Pure store wiring, no React – `main.tsx` calls it once.
 */
import { gateApplies } from "@/cloud/gate";
import { hasAuthCallback, hasStoredSession } from "@/cloud/hint";
import { useCloudSession } from "@/cloud/session";
import { setPeriod, setSymbol, startMarket, stopMarket } from "@/market";
import { useJournal } from "@/store/journalStore";
import { useShareRoute } from "@/store/router";

export function bootMarket(): () => void {
  let { settings } = useJournal.getState();
  startMarket(settings);
  const unsubscribe = useJournal.subscribe((state) => {
    if (state.settings === settings) return;
    const prev = settings;
    settings = state.settings;
    const symbol = settings.market.symbol || "BINANCE:BTCUSDT";
    const period = settings.hyblock.timeframe || "1h";
    if (symbol !== (prev.market.symbol || "BINANCE:BTCUSDT")) setSymbol(symbol);
    else if (period !== (prev.hyblock.timeframe || "1h")) setPeriod(period);
  });
  return () => {
    unsubscribe();
    stopMarket();
  };
}

/**
 * Behind the account requirement (`src/cloud/gate.ts`) the market starts with the app, not with the login page: a signed-out visitor
 * reads a form and a price list – no reason to send their IP address to an exchange (≈ 25 requests per visit before 24.12.2026), nor to pay
 * for the data. A login that is being restored, a mail link and the share view start at once, as before.
 */
export function bootMarketWithApp(): void {
  if (!gateApplies() || hasStoredSession() || hasAuthCallback() || useShareRoute.getState().token !== null) return void bootMarket();
  let started = false;
  const tryStart = () => {
    if (started || (useCloudSession.getState().phase !== "signedIn" && useShareRoute.getState().token === null)) return;
    started = true;
    offSession();
    offShare();
    bootMarket();
  };
  const offSession = useCloudSession.subscribe(tryStart);
  const offShare = useShareRoute.subscribe(tryStart);
}
