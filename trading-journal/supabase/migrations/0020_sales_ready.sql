-- 0020_sales_ready.sql – Verkaufsprüfung 24.12.2026. Nach 0019 genau einmal ausführen. Ändert keine Daten, kann jederzeit eingespielt werden.
--
-- 1. consents.checkout_session_id: der Nachweis der Zustimmung verweist auch auf Bestellungen IN der App. Dort heißt der Vorgang bei Stripe
--    `seti_…` (Testphase, SetupIntent) oder `sub_…` (ohne Testphase); erlaubt war nur `cs_…` (Bezahlseite), der Verweis blieb darum leer.
-- 2. profiles.comp_plan: ein Tarif, den der Betreiber von Hand vergibt (eigenes Konto, Tester, Partner). Der tägliche Abgleich mit Stripe
--    rechnet `profiles.plan` neu aus und setzte einen von Hand eingetragenen Tarif auf Free zurück; `comp_plan` rechnet er mit ein.
--    Nutzer können die Spalte nicht schreiben: `authenticated` darf in `profiles` nur display_name, tz und privacy ändern (0001).

alter table public.consents drop constraint if exists consents_checkout_session_id_check;
alter table public.consents add constraint consents_checkout_session_id_check
  check (checkout_session_id is null or checkout_session_id ~ '^(cs|seti|sub)_');

alter table public.profiles add column if not exists comp_plan text
  constraint profiles_comp_plan_check check (comp_plan is null or comp_plan in ('pro', 'premium', 'team'));
comment on column public.profiles.comp_plan is 'Vom Betreiber vergebener Tarif (null = keiner). Danach plan und plan_status einmal mitsetzen, siehe SETUP.md.';
