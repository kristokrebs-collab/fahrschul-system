import type { Feature } from "@/billing/types";

/** German copy of the entry gate (Konto-Pflicht, `src/cloud/gate.ts`). */
export const GATE = {
  word: "Trade Journal",
  lead: "Kostenlos starten – ein Konto, dein Journal auf allen Geräten.",
  signup: "Konto erstellen",
  pricingLink: "Preise ansehen",
  moreLabel: "Mehr",
  tourLink: "Was das Journal kann",
  /** Shown when this browser already holds a local journal: nothing is lost, the first sign-in asks what to do with it. */
  localNote: "Dein Journal in diesem Browser bleibt erhalten. Nach der Anmeldung entscheidest du, ob es ins Konto übernommen wird.",
} as const;

export type TourId = "trades" | "coach" | "risiko" | "berichte";

interface TourItem {
  id: TourId;
  title: string;
  text: string;
  /** The gated feature behind it (its cheapest plan is the tag); absent = in Free. */
  feature?: Feature;
  alt: string;
}

const TOUR: readonly [TourItem, ...TourItem[]] = [
  {
    id: "trades",
    title: "Trades eintragen",
    text: "Von Hand, per CSV oder aus einem Screenshot der Börse. Du prüfst die gelesenen Werte, bevor etwas gespeichert wird.",
    alt: "Trade-Liste mit Datum, Richtung, Setup, Ein- und Ausstieg, Ergebnis in USDT und R",
  },
  {
    id: "coach",
    title: "Teure Fehler finden",
    text: "Der Coach rechnet aus deinen eigenen Trades aus, welcher Regelverstoß dich diese Woche wie viel gekostet hat.",
    feature: "coach",
    alt: "Coach mit Trading-Score 72 von 100 und der Lektion der Woche: Regelverstoß kostete 2,30 R",
  },
  {
    id: "risiko",
    title: "Grenzen einhalten",
    text: "Tagesverlust, Drawdown und offenes Risiko stehen neben deinen eigenen Limits, bevor du den nächsten Trade eingehst.",
    feature: "riskLive",
    alt: "Risiko-Seite mit Tagesverlust, Wochenverlust, Drawdown und offenem Risiko gegen die eigenen Limits",
  },
  {
    id: "berichte",
    title: "Die Woche auswerten",
    text: "Berichte für Tag, Woche, Monat, Quartal und Jahr: Ergebnis, Win-Rate, Profit-Faktor und die Fehler dahinter.",
    feature: "reports",
    alt: "Wochenbericht mit Ergebnis, Win-Rate, Profit-Faktor, Drawdown und Kapitalkurve",
  },
];

/** The sales page under the gate (`Showcase.tsx`). */
export const SHOWCASE = {
  title: ["Sieh, welche ", "Fehler", " dich Geld kosten."] as const,
  lead: "Trage deine Trades ein. Das Journal rechnet aus, welche Setups sich lohnen, welche Regelbrüche teuer waren und wo dein Risiko steht.",
  tourLabel: "Was das Journal kann",
  tour: TOUR,
  inFree: "In Free enthalten",
  from: (plan: string) => `Ab ${plan}`,
  source: "Aufnahmen aus der App mit Beispieldaten.",
  notTitle: "Was es nicht tut",
  not: [
    { title: "Keine Kursprognosen", text: "Backtests und Simulationen rechnen mit vergangenen Kerzen. Was früher funktioniert hat, muss morgen nicht funktionieren." },
    { title: "Keine Orders", text: "Das Journal liest und rechnet. Es eröffnet, ändert und schließt keine Position an deiner Börse." },
    { title: "Kein Festhalten", text: "Deine Trades kannst du jederzeit als CSV oder JSON exportieren, auch in Free." },
  ],
  priceLabel: "Preise",
  priceTitle: "Starte mit 0 €.",
  trial: (days: number) => `Pro und Premium kannst du ${days} Tage kostenlos testen und jederzeit zum Laufzeitende kündigen.`,
  freeNote: "für immer",
  perMonth: (year: string) => `pro Monat, ${year} im Jahr, inkl.\u00a0USt.`,
  start: "Kostenlos starten",
  prices: "Alle Tarife vergleichen",
} as const;
