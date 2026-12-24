/**
 * The sales page under the entry gate (first visit only): what the journal does, shown with real screens of the app on example data. The
 * login / registration window above it stays exactly as it is; this chunk only adds what stands below the card.
 *
 * Honest by construction: the plan tags come from `minPlanFor`, the prices from the server's Stripe prices (`LIST_PRICES` until they are
 * there), the trial from the server – no invented numbers, no testimonials, no urgency.
 *
 * Design: the page ends with the card it began with – black, the slanted cut with the red edge, white paper (the login window above). On a
 * phone the pictures are the app's own phone screens, so their text is as large as in the app.
 *
 * Motion: the picture changes with the app's own slanted wipe and its red edge (`slantWipe`, the navigation), blocks enter with `Reveal`,
 * the key words get the marker of the page heads (`TactileHighlight`). Reduced motion: the picture is simply the new one.
 */
import { motion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { slantWipe } from "@/app/CommandNav";
import { formatMoney } from "@/billing/format";
import { LIST_PRICES, minPlanFor, monthlyOfYearly, PLAN_CATALOG } from "@/billing/plans";
import { useBilling, useTrialDays } from "@/billing/store";
import { cn } from "@/lib/cn";
import { TactileHighlight } from "@/motion/pulse/TactileHighlight";
import { Reveal } from "@/motion/Reveal";
import { useMediaQuery } from "@/motion/useMediaQuery";
import { useReducedFx } from "@/motion/useReducedFx";
import { goLabel } from "@/primitives/Go";
import { navigate } from "@/store/router";
import berichte from "./img/berichte.webp";
import berichteHandy from "./img/berichte-handy.webp";
import coach from "./img/coach.webp";
import coachHandy from "./img/coach-handy.webp";
import risiko from "./img/risiko.webp";
import risikoHandy from "./img/risiko-handy.webp";
import trades from "./img/trades.webp";
import tradesHandy from "./img/trades-handy.webp";
import { SHOWCASE as S, type TourId } from "./strings";
import "./showcase.css";

const IMG: Readonly<Record<TourId, string>> = { trades, coach, risiko, berichte };
const PHONE: Readonly<Record<TourId, string>> = { trades: tradesHandy, coach: coachHandy, risiko: risikoHandy, berichte: berichteHandy };
const SLANT = slantWipe();
const WIPE = { duration: 0.62, ease: [0.22, 1, 0.36, 1] as const };

function Shot({ id, eager = false }: { id: TourId; eager?: boolean }) {
  const item = S.tour.find((t) => t.id === id)!;
  return (
    <picture>
      <source media="(max-width: 640px)" srcSet={PHONE[id]} width={716} height={860} />
      <img className="gs-img" src={IMG[id]} alt={item.alt} width={1600} height={992} loading={eager ? "eager" : "lazy"} decoding="async" />
    </picture>
  );
}

/** The stage of the wide layout: the new picture wipes in on the slant over the old one, the red hairline runs on its edge. */
function Stage({ id, before }: { id: TourId; before: TourId | null }) {
  const reduced = useReducedFx();
  if (reduced || !before) return <Shot id={id} />;
  return (
    <>
      <Shot id={before} />
      <motion.div key={id} className="gs-pane" initial={{ transform: SLANT.from.panel }} animate={{ transform: SLANT.rest.panel }} transition={WIPE}>
        <motion.div className="gs-pane-in" initial={{ transform: SLANT.from.content }} animate={{ transform: SLANT.rest.content }} transition={WIPE}>
          <Shot id={id} />
        </motion.div>
        <motion.span className="gs-edge" aria-hidden="true" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ delay: 0.42, duration: 0.24 }} />
      </motion.div>
    </>
  );
}

const planTag = (id: TourId): string => {
  const f = S.tour.find((t) => t.id === id)!.feature;
  const plan = f ? minPlanFor(f) : "free";
  return plan === "free" ? S.inFree : S.from(PLAN_CATALOG[plan].name);
};

/** Wide: a list of tabs beside one stage. Narrow: every step with its own picture, nothing hidden behind a tap. */
function Tour() {
  const wide = useMediaQuery("(min-width: 1024px)");
  const [state, setState] = useState<{ id: TourId; before: TourId | null }>({ id: S.tour[0].id, before: null });
  const base = useId();
  const list = useRef<HTMLDivElement>(null);
  const pick = (id: TourId) => setState((s) => (s.id === id ? s : { id, before: s.id }));
  const onKey = (e: KeyboardEvent) => {
    const i = S.tour.findIndex((t) => t.id === state.id);
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    const to = e.key === "Home" ? 0 : e.key === "End" ? S.tour.length - 1 : step ? (i + step + S.tour.length) % S.tour.length : -1;
    if (to < 0) return;
    e.preventDefault();
    pick(S.tour[to]!.id);
    list.current?.querySelectorAll<HTMLElement>("[role=tab]")[to]?.focus();
  };

  if (!wide)
    return (
      <ol className="gs-steps">
        {S.tour.map((t) => (
          <Reveal as="li" key={t.id} className="gs-step">
            <span className="gs-tag">{planTag(t.id)}</span>
            <h3 className="gs-h3">{t.title}</h3>
            <p className="gs-p">{t.text}</p>
            <div className="gs-stage">
              <Shot id={t.id} />
            </div>
          </Reveal>
        ))}
      </ol>
    );

  return (
    <Reveal className="gs-tour">
      <div ref={list} role="tablist" aria-label={S.tourLabel} aria-orientation="vertical" className="gs-tabs" onKeyDown={onKey}>
        {S.tour.map((t) => {
          const on = t.id === state.id;
          return (
            <button key={t.id} type="button" role="tab" id={`${base}-${t.id}`} aria-selected={on} aria-controls={`${base}-panel`} tabIndex={on ? 0 : -1} className="gs-tab" onClick={() => pick(t.id)} data-testid={`showcase-tab-${t.id}`}>
              {on && <motion.span layoutId={`${base}-mark`} className="gs-mark" aria-hidden="true" />}
              <span className="gs-h3">{t.title}</span>
              <span className="gs-p">{t.text}</span>
              <span className="gs-tag">{planTag(t.id)}</span>
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-${state.id}`} className="gs-stage" data-testid="showcase-stage" data-shot={state.id}>
        <Stage id={state.id} before={state.before} />
      </div>
    </Reveal>
  );
}

function Head({ children, lead }: { children: ReactNode; lead?: string }) {
  return (
    <Reveal className="gs-head">
      <h2 className="gs-h2">{children}</h2>
      {lead && <p className="gs-lead">{lead}</p>}
    </Reveal>
  );
}

function Prices({ onStart }: { onStart: () => void }) {
  const prices = useBilling((s) => s.config?.prices);
  const trial = useTrialDays();
  const paid = (p: "pro" | "premium") => {
    const year = prices?.[p]?.year?.amount ?? LIST_PRICES[p].year;
    return { name: PLAN_CATALOG[p].name, price: formatMoney(monthlyOfYearly(year)), note: S.perMonth(formatMoney(year)) };
  };
  const rows = [
    { name: PLAN_CATALOG.free.name, price: formatMoney(0), note: S.freeNote },
    paid("pro"),
    paid("premium"),
  ];
  return (
    <section className="gs-section" aria-label={S.priceLabel}>
      <Reveal className="gs-card">
        <div className="gs-dark">
          <h2 className="gs-h2">{S.priceTitle}</h2>
          {trial > 0 && <p className="gs-lead">{S.trial(trial)}</p>}
        </div>
        <div className="gs-paper">
          <ul className="gs-rows">
            {rows.map((r) => (
              <li key={r.name}>
                <span className="gs-h3">{r.name}</span>
                <span className="gs-money">{r.price}</span>
                <span className="gs-p">{r.note}</span>
              </li>
            ))}
          </ul>
          <button type="button" className="gs-start" onClick={onStart} data-testid="showcase-start">
            {S.start}
          </button>
          <button type="button" className="gs-more" onClick={() => navigate("preise")} data-testid="showcase-prices">
            {goLabel(`${S.prices} →`)}
          </button>
        </div>
      </Reveal>
    </section>
  );
}

export function Showcase({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedFx();
  const start = () => {
    const page = root.current?.closest<HTMLElement>("[data-gate]");
    page?.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    page?.querySelector<HTMLInputElement>('form input:not([type="checkbox"])')?.focus({ preventScroll: true });
  };
  return (
    <div ref={root} id="was-es-kann" className={cn("gs", className)} data-testid="gate-showcase">
      <section className="gs-section" aria-label={S.tourLabel}>
        <Head lead={S.lead}>
          {S.title[0]}
          <TactileHighlight tone="signal" playOnView tab={false}>
            {S.title[1]}
          </TactileHighlight>
          {S.title[2]}
        </Head>
        <Tour />
        <p className="gs-source">{S.source}</p>
      </section>
      <section className="gs-section gs-not" aria-label={S.notTitle}>
        <Head>{S.notTitle}</Head>
        <Reveal as="ul" className="gs-notes">
          {S.not.map((n) => (
            <li key={n.title}>
              <h3 className="gs-h3">{n.title}</h3>
              <p className="gs-p">{n.text}</p>
            </li>
          ))}
        </Reveal>
      </section>
      <Prices onStart={start} />
    </div>
  );
}
