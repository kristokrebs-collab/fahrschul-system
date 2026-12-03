# Animationen-Matrix – alle 177 Inventarpunkte

Stand: 2026-10-31, nach Runde 10 (Zweig `claude/dreamy-dirac-uwi1be`, Commit `7b7d81d`); fortgeschrieben am 2026-11-08 für Runde 12, Paket C (Abschnitt „Runde 12 – Paket C“ unten, die Zeilen 27, 35, 55 und 129 und die Zusatzpunkte Z2, Z7 bis Z9) und Paket F2 (Frost: Abschnitt „Runde 12 – Paket F2“ und die Zusatzpunkte Z11 bis Z13). Der Nutzer hat im Master-Prompt verlangt:
„Jeder der 177 Inventarpunkte muss einzeln geprüft und dokumentiert werden.“ Diese Datei ist die Antwort: eine Zeile je Nummer, geprüft gegen den Code in
`trading-journal/` (Pfade unten sind relativ dazu), ohne Beschönigung. Wo etwas nicht belegt werden konnte, steht das in der Zeile und am Ende der Datei.

Die Vollständigkeit (alle 177 Nummern genau einmal, jeder Status aus der erlaubten Liste) prüft `tests/unit/docs.animationenMatrix.test.ts`. Der Test sagt
nichts darüber, ob eine Zeile inhaltlich stimmt; das kann nur der Blick in den genannten Code.

## Zusammenfassung

| Status | Punkte | Bedeutung |
|---|---|---|
| vorhanden | 44 | war schon da, Runde 9 und 10 haben es nicht verändert |
| wiederhergestellt/verbessert | 23 | existierte, ist durch Runde 9 oder 10 besser (siehe Hinweis zum Wort „wiederhergestellt“ unten) |
| neu eingebaut | 21 | gab es nicht, ist in Runde 9 bis 12 dazugekommen (teils sinngemäß, die Zeile sagt es) |
| bewusst nicht | 65 | passt nicht zu einem Trading-Journal, würde Lesbarkeit, Leistung oder die Startseite verletzen, oder braucht Dienste, Videos und WebGL |
| offen | 3 | sinnvoll, noch nicht gebaut |
| nicht prüfbar | 21 | Quelle R: die Originaldatei lag nie vor und im Code steht kein Nachbau unter diesem Namen |
| **zusammen** | **177** | |

In der App sind 88 von 177 Punkten (44 schon vorher, 23 verbessert, 21 neu). 65 sind begründet nicht gebaut,
3 sind offen, 21 lassen sich ohne die Originale nicht beurteilen. (Runde 12 holt zwei Punkte aus „nicht prüfbar“ in „neu eingebaut“: 27 Radial Share und 129 Thinking Orbs – beide gab es schon seit Runde 11, die Zeilen waren veraltet.)

Nach Quelle (V = Code oder Technik-Anleitung im Skill-Bestand, R = nur referenziert, N = nur Konzept/Titel):

| Quelle | Punkte | vorhanden | wiederhergestellt/verbessert | neu eingebaut | bewusst nicht | offen | nicht prüfbar |
|---|---|---|---|---|---|---|---|
| V | 123 | 25 | 19 | 17 | 59 | 3 | 0 |
| R | 46 | 19 | 4 | 2 | 0 | 0 | 21 |
| N | 8 | 0 | 0 | 2 | 6 | 0 | 0 |

Zu Quelle R (Zahlen mit dem Stand von Runde 12): Im Bestand liegt von der Sammlung `pulse-motion` nur `motion-graphics`, `fintech-glass` und `relay-lime`; die übrigen Vorlagen-Dateien (in
`INVENTAR.md` aufgeführt) sind nicht mehr da. Wo die App einen Port aus früheren Runden hat (`src/motion/pulse/*`, README dort), steht der Port als
Beleg und die Zeile heißt „vorhanden“. Ein Abgleich mit der Vorlage selbst war nicht möglich. Wo es weder Vorlage noch Port gibt, heißt die Zeile „nicht prüfbar“.

## Wie die Tabelle zu lesen ist

- **Status** (nur diese Werte): `vorhanden`, `wiederhergestellt/verbessert`, `neu eingebaut`, `bewusst nicht`, `offen`, `nicht prüfbar`.
- **Hinweis zu „wiederhergestellt“:** Belegbar ist nur „verbessert“. In keinem Fall habe ich nachweisen können, dass eine Animation entfernt und dann zurückgeholt wurde
  (Befund im Abschnitt „Frühere Animationen“). Der Wert heißt so, weil der Auftrag ihn so vorgibt.
- **Sinngemäß** in einer Begründung heißt: die App hat eine leichtere oder andere Form derselben Idee, nicht die Technik der Vorlage. **Ohne Vorlage gedeutet** heißt: der Name steht im
  Inventar, eine Beschreibung gibt es nicht, die Zeile ist meine Lesart.
- **Stelle im Code:** Datei oder Komponente, in der es steht; „–“ heißt, es gibt nichts. Jede Zeile mit `vorhanden`, `wiederhergestellt/verbessert` oder `neu eingebaut` nennt eine Stelle.
- **Entscheidung:** `bleibt` (so lassen), `bleibt (nur reiche Seiten)` (nur unter `[data-rich]`, siehe Leitplanken), `nicht bauen`, `später bauen`, `Original anfordern`.
- Zusammengehörende Punkte (Button-Familie 9 bis 19, Text 65 bis 81, Video 138 bis 148) haben je eine eigene Zeile, die Begründung verweist teils auf die erste.
- Doppelte Namen im Inventar bleiben doppelt: 32 und 121 (Orbiting Avatars), 58 und 108 (Sticky Stacking Cards), 19 und 115 (Magnetic Hover), 22 und 175 (Theme Toggle), 5 und 42 (Sprach-Auswahl).

Belege für Runde 9 und 10 (Commits im Zweig). Die Zuordnung folgt der Reihenfolge der Commits: ab `2e8982f` (`data-rich`) ist Runde 10, die Commits davor vom selben Tag sind Runde 9; die Commits selbst tragen keine Rundennummer.

| Stufe | Commit | Inhalt |
|---|---|---|
| Runde 9 | `d4c6e4c` | Buttons auf ein kleines System (`Button`, `chipClass`), „Mehr anzeigen“ (`Fold`) |
| Runde 9 | `a7fda14`, `862801f`, `cbe81b6` | kurzes Trade-Formular, Navigation in vier Gruppen mit Seitenleiste ab 768 px, Feinschliff |
| Runde 9 | `79d2716` | Aktien › Branchen-Trend mit Fächer-Canvas (10.000 Pfade aus einer Labor-Datei) |
| Runde 10 | `2e8982f`, `d1fcddd` | `data-rich` auf allen Seiten außer Übersicht und Cockpit, CSS-Budget 52 KiB |
| Runde 10 | `560adde`, `79b7c5f` | reiche Seiten: Seitenlicht, Geisterwort, Titelwörter, Karten-Tilt, Diagonalwelle, Leerzustands-Bilder |
| Runde 10 | `78a4fd7`, `d6477e2` | Bedienelemente: Button-Zustände, Glanz, Rollen, Magnet, Chip-Häkchen, Suchfeld-×, Kopieren, Schritt-Feld, Toast-Staffel |
| Runde 10 | `fb6c458` | Diagramme, Zahlen, Listen: Monte-Carlo-Fächer als Canvas, `CountText`, `Rows`, `ChartPlaceholder` |
| Runde 10 | `3b77e4c` | Markt › Einordnung: Karte „Top-Trader: Netto Long/Short“ |
| Runde 10 | `da7bbfc` | Rahmen: Seitenleiste mit Blick über die Seite, Zeichnen der Symbole, untere Leiste, Menü als Blatt, Burger, Kurs als Zählwerk, Sonne/Mond |

## Offen und sinnvoll (nach Nutzen für den Nutzer)

1. **10.000 Läufe im Analyse-Monte-Carlo** (Zusatzpunkt 4): die App rechnet dort 2.000 Läufe; 10.000 × 250 Trades blieben unter der Zellgrenze `MC_CELL_CAP` (4 Mio.), Laufzeit auf Handys wäre vorher zu messen.
2. **Logo als Pfad, der sich zeichnet** (Nr. 83, Zusatzpunkt 2): braucht zuerst einen Entwurf, denn das Kopfzeilen-Logo ist das Schriftzeichen ₿; die Navigationssymbole zeichnen sich schon.
3. **Gleiten in Listen nach Löschen oder Sortieren** auf weiteren reichen Seiten (`LayoutCascade` statt der entfernten App-Gruppe, Commit `9266b0b`): nur gezielt und mit Messung, denn die Gruppe wurde wegen ihrer Messkosten abgeschafft (Tablet-Seitenwechsel p95 38 bis 61 auf 13 bis 15 ms).
4. **Rand-Lauf an der einen Hervorhebung je Seite** (Nr. 17): `Button run` ist gebaut, wird aber an keiner Stelle gesetzt.
5. **Bildzoom in der Screenshot-Kachel** (Nr. 56): ein leichter Zoom im Rahmen, passend zum Wechsel von grau zu Farbe.
6. **Hover-Decode für ein bis zwei Navigationswörter** (Nr. 75): `TextScramble scrambleOnHover` kann es schon.
7. **Originale nachliefern**, falls einer der 23 Punkte „nicht prüfbar“ gewünscht ist (zuerst 1, 27, 128, 129, 153): ohne Vorlage ließe sich nichts ehrlich nachbauen.

## Leitplanken

- **Startseite (Übersicht) und Cockpit bleiben unverändert** in Inhalt und Aussehen. Der Rahmen (Seitenleiste, untere Leiste, Menü, Kopfzeile) darf sich ändern.
  Laut `src/app/README.md` („Bewegung im Rahmen“, Pixelvergleich) war das Cockpit nach Runde 10 in allen vier Ansichten (dunkel und hell, mobil und Desktop) im Inhalt pixelgleich;
  bei der Übersicht weichen nur Live-Zellen ab (Kurs, 24-h-Linie, Order-Flow, Countdown). Ich habe diesen Vergleich für die Matrix nicht neu gemessen.
- **`data-rich`:** `PageHost` setzt das Attribut auf jede Seiten-Ebene außer Übersicht und Cockpit (`isRichPage` in `src/motion/rich.ts`, `RichContext` für Portale). Neue reiche Effekte stehen in
  CSS als `[data-rich] …` oder in Komponenten, die nur dort eingebunden sind (`useRich()` / `useRichFx()`; Bausteine, die auch auf der Übersicht stehen, fragen den DOM erst im Effekt,
  `isRich(el)` in `src/chart/rich.ts`). Sheets und Dialoge liegen außerhalb der Seite und bekommen die reichen Feinheiten nicht. Zeilen mit „nur reiche Seiten“ folgen dieser Regel.
- **Budgets** (`scripts/bundleBudget.mjs`, KiB gzip): JS-Erstladung 800, CSS-Erstladung 52 (seit Runde 12, Paket C: 52,5; gemessen 52,1), ein Lazy-Chunk 120, Haupt-Chunk `index` 575. Für Runde 10 galt je Auftrag höchstens +4 KiB Erstlade-JS und
  +1,5 KiB CSS; alles Größere ist ein eigener Lazy-Chunk (`PageAura`, `EmptyArt`, `TraderNetCard`). Ich habe kein neues Build gemessen.
- **Reduced Motion:** `useReducedFx()` und `MotionRoot` (`reducedMotion="user"`) zeigen den Endzustand sofort; `src/styles/base.css` setzt CSS-Dauern auf nahe null; Schleifen starten nicht
  (`tests/e2e/motion-global.spec.ts`, `tests/e2e/shell-motion.spec.ts`). Mit `html[data-safe-fx]` (Samsung Internet oder `?safefx=1`) entfallen Weichzeichner und `backdrop-filter`.
- **Weitere Regeln, die in „bewusst nicht“ den Ausschlag geben:** nur `transform`, `opacity`, `filter`, `clip-path`; keine Dauerschleife ohne Pause außerhalb des Bildes oder bei verdecktem Tab (`useIdleGate`);
  nichts verdeckt Zahlen; kein Layout-Springen (`tests/e2e/layout-shift.spec.ts`); Tippflächen mindestens 44 px (`tests/e2e/hitbox.ts`); Hauptaktionen („Trade eintragen“, Speichern, Bezahlen, Löschen) behalten Form
  und Wirkung (`fx={false}`); keine erfundenen Zahlen (Zahlenbänder zeigen nur echte Werte); keine neuen Abhängigkeiten.

## Zusatzpunkte des Nutzers

| Nr. | Punkt | Stand | Belege und Grenzen |
|---|---|---|---|
| Z1 | Einklappbare Sidebar | erledigt | Ab 768 px steht die Seitenleiste (`src/app/Sidebar.tsx`): Fuß-Knopf „Seitenleiste einklappen / ausklappen“ (`SIDEBAR_STRINGS`), Wahl `auto`, `open`, `closed` in `uiStore.sidebar` (je Browser gemerkt), Gruppenköpfe falten ihre Zeilen. Runde 10 lässt die schmale Leiste bei Maus, Fokus oder Berührung über die Seite „blicken“ (`src/app/useSidebarPeek.ts`, `src/styles/shell-motion.css`). Tests: `tests/unit/app.sidebar.test.tsx`, `tests/unit/app.shellMotion.test.tsx`, `tests/e2e/shell-motion.spec.ts`. |
| Z2 | Sequenzielle SVG-Logo-Animation | teilweise | Gezeichnet werden die **Navigationssymbole** der Seitenleiste (Runde 12 neu gefasst, Messung im Abschnitt „Runde 12 – Paket C“): einmal je **Seitenaufruf** (vorher je Sitzung), erst wenn die Intro-Bühne weg ist (vorher lief sie darunter, unsichtbar), die Zeilen blenden von oben nach unten 80 ms versetzt mit je 420 ms ein (Paket S, Nutzerwunsch „etwas stärker“: 14 px Weg, minimaler Weichzeichner), die **Glyphen zeichnen strikt nacheinander** (ein Glyph ist fertig, bevor der nächste startet: 80 ms je Glyph, die Striche eines Glyphs teilen sich den Platz; `sidebarSequence` und `applySidebarSequence` in `src/app/shellFx.ts`, `sb-draw` in `src/styles/shell-motion.css`, `pathLength="1"`). Nicht bei Hover, Seitenwechsel oder erneutem Rendern; mit „weniger Bewegung“ steht alles sofort da. Die untere Leiste zeichnet das Symbol beim Wechsel neu (0,46 s). Das Kopfzeilen-Logo ist das Schriftzeichen ₿ und kein Pfad; dafür zeichnet die Logo-Sequenz (`src/app/logoSeq.ts`) seine Striche nacheinander. Offen: ein Logo als Pfad (Nr. 83). |
| Z3 | Frühere Animationen wiederherstellen | Befund: nichts ersatzlos entfernt | Siehe Abschnitt „Frühere Animationen“: sechs belegte Abschaltungen oder Vereinfachungen, überwiegend aus Leistungsgründen und meist mit Messwert im Commit; keine gelöschte Animation. |
| Z4 | 10.000-Pfade-Simulation (Canvas) | teilweise | **Anzeige ja:** `FanChart` in `src/views/aktien/branchen/charts.tsx` (Aktien › Branchen-Trend › „Ergebnis eines Laufs prüfen“) zeigt 10.000 simulierte Pfade aus einer `megatest.json` des Python-Labors als Canvas: Bänder 5, 25, 50, 75, 95 % aus allen Pfaden, nur eine Stichprobe als Linien, Log-Skala, Einzeichnen von links, Fadenkreuz. Die App rechnet die Pfade nicht selbst (die Karte sagt es). **In der App gerechnet:** Analyse › Monte Carlo mit 2.000 Läufen (`MC_RUNS` in `src/domain/analytics/montecarlo.ts`, `src/views/analyse/MonteCarloCard.tsx`, Fächer-Canvas `fanDraw.ts` mit 120 Linien); die Zeile der Karte nennt ehrlich „2000 Läufe“. Offen: 10.000 Läufe in der App. |
| Z5 | Wal-/Top-Trader-Anzeige | erledigt | Übersicht: Karte `src/views/overview/TopTraderCard.tsx` und die Plakette im Long-Signal (`TraderNetSection.tsx`). Runde 10: große Karte „Top-Trader: Netto Long/Short“ auf Markt › Einordnung (`src/views/markt/TraderNetCard.tsx`, Canvas `TraderNetPlot.tsx`: Fläche um die Nulllinie, Preislinie, Pfeil am letzten Umschlag, Ring, Fadenkreuz, Zeitraum-Umschalter; Tests `tests/unit/views.markt.traderNet.test.tsx`, `tests/e2e/trader-net-markt.spec.ts`). Ehrlich benannt: Es sind die Top-Trader-Konten der Börse Binance (obere 20 % nach Einsatz), **keine On-Chain-Wale**; in der Oberfläche heißt es „Top-Trader (Binance)“, „Wale“ steht nur im Hilfesatz (verneint) und als Suchwort im Funktionsfinder (`src/app/features.ts`). Der Verlauf reicht rund 30 Tage zurück. |
| Z6 | Quick Reply Pills (im Inventar bei Nr. 95 genannt, ohne eigene Nummer) | vorhanden | Antwort-Pillen im Coach-Chat (`src/views/coach/ChatCard.tsx`, `suggestQuestions`, Folgefragen). |
| Z7 | Ladezustände im Stil des Voice Ring | zurückgenommen (Rücknahme R3, Runde 12) | Die Variante `ring` (`ringMath.ts`, `VoiceRingCanvas.tsx`, Dev-Seite `dev/ring.*`) ist wieder entfernt: der Nutzer fand die Lader vorher hochwertiger. Jeder Einbauort zeigt wieder das Punktbild von `cd8655d4`: Coach-Chat und Assistent nur `TextShimmer` „Coach denkt …“ (`CoachStream.tsx`), Zeitmaschine `calc` mit „Rechnet“ (`TimeMachineCard.tsx`), Top-Trader-Karte `search` (`TraderNetCard.tsx`), Screenshot-Import `calc` / `plan` (`ExtractSheet.tsx`, `OcrImportSheet.tsx`). Tests wieder wie vorher: `tests/unit/motion.fx.test.tsx`, `tests/unit/views.timemachine.test.tsx`, `tests/unit/views.markt.traderNetWal.test.tsx`; `tests/unit/motion.ring.test.tsx` ist mit dem Code gegangen. |
| Z8 | Teilen-Fächer nach „Share Button Animation“ | erledigt | Siehe Zeile 27. Unverändert bleibt das behobene Scroll- und Schließverhalten (der Fächer geht zu, sobald sich der Auslöser um mehr als 1 px bewegt; ein Scroll, der ihn stehen lässt, schließt nicht). Neu in Runde 12: ein Zeiger, der beim Öffnen noch auf dem Auslöser ruht, wählt nichts (die Chips fliegen unter ihm hervor; Hover wählt erst nach 360 ms), und der Fokus, der von selbst in den Fächer springt, zählt nicht als Wahl – die Beschriftung fragt „Kanal wählen“, bis eine Taste oder der Zeiger wählt. Tests: `tests/unit/motion.radialShare.test.tsx` (23), `tests/e2e/interaktionen.spec.ts` „Radial Share“ (6 je Projekt). |
| Z9 | Suche nach Tätigkeiten | erledigt | Die Suche (Seitenleiste „Seiten suchen“, Menü-Finder, Seite „Funktionen“, globale Suche mit `/`) antwortet auf „Trade suchen“ (→ das Suchfeld der Trade-Liste, der Cursor steht darin), „Screenshot finden“ (→ Bild-Originale und Hashes), „Alarm konfigurieren“ (→ Alarme & Zustellprotokoll), „Simulation öffnen“ (→ Zeitmaschine) – jeweils als erster Treffer. Dafür: Absichten in `src/app/features.ts`, Anker `trades-search` auf dem Suchfeld (`TradeFilters.tsx`), eine zu allgemeine Absicht der Seite „Handelsplan“ entschärft (`pageTargets.ts`). Das Suchfeld ist bereits eine Glas-/Clay-Fläche (`.sf-box`: Blur, innere Lichter und Schatten, 12 px Radius). `/` öffnet die globale Suche mit dem Cursor im Feld, Escape leert und schließt sie (beides gab es schon). Tests: `tests/unit/app.searchTasks.test.ts`, `tests/e2e/funktionsfinder.spec.ts` (GOALS), `tests/e2e/suche-aufgaben.spec.ts`. |
| Z10 | „Flip“-Erklärung (Runde 12, Paket W) | nur noch Text (Rücknahme R4) | Feld „Was ist ein Flip?“ oben in der Top-Trader-Karte (`src/views/markt/FlipExplainer.tsx`, Lazy-Chunk): Überschrift und Definition, der Flip-Satz aus dem Verlauf der Karte („Flip am … erstmals netto Short, Preis seit dem Flip …“, sonst „Kein Flip …“ oder der ehrliche Leerzustand), Quelle · Kohorte · Messzeit, Einordnung, „Wie lese ich das?“, „Bei Flip benachrichtigen“. **Entfernt:** der eigene Echtdaten-Chart, die Schema-Spalte (drei erfundene, mit Catmull-Rom geglättete Kurven) und die Legende des Charts – samt aller Bewegung des Felds. Der Chart der Karte selbst (`TraderNetPlot`) ist unverändert wie vor W. Platz neu gemessen (`flipExplainerReserve.ts`, `MarktView.tsx`). Belege: `tests/unit/views.markt.flipExplainer.test.tsx`, `tests/e2e/flip-explainer.spec.ts` (CLS ≤ 0,02). |
| Z11 | Journal-Karte im Milchglas-Look mit Riesenwort „REVIEW“ (Runde 12, Paket F2; ohne eigene Nummer im Inventar) | erledigt, mit echten Daten | Berichte › „Einträge durchgehen“ (`src/views/berichte/JournalCard.tsx`, Modell `src/domain/reports/entries.ts`, Stil `src/views/berichte/frost.css` als Lazy-CSS): Pille „Eintrag 06 von 12“ (Index aus der echten Liste des Zeitraums), Umriss-Ziffer, Setup- und Tag-Chips aus dem Trade, R und Netto aus den gespeicherten Werten (Verlust rot, ohne Stopp kein R und der Satz dazu), Review-Stand; das Riesenwort steht gepunktet (Doto) als Pseudo-Inhalt hinter der Karte und wird von ihr überlappt. **Bewegung** (einmal): Wort steigt in 0,9 s (ease-out), Karte federt mit leichtem Überschwinger ein (0,8 s), ein Schritt tauscht den Eintrag mit 18 px Versatz (0,38 s, ease-out); Reduced Motion = Endzustand sofort. Blättern: Knöpfe (44 px), ← → Home End, Wischen (`swipeStep`), kein Umlauf. Belege: `tests/unit/frost.domain.test.ts`, `tests/unit/views.frost.test.tsx`, `tests/e2e/frost-f2.spec.ts`, `docs/audit/img-frost/`. Grenze: Chip „Plan vorher / Stopp gehalten“ des Prototyps gibt es nicht – die App speichert keinen Zeitpunkt des Plans. |
| Z12 | „Heute abschließen“ mit Haken-Knopf, Ring, Haptik und Ton (Runde 12, Paket F2; ohne eigene Nummer im Inventar) | erledigt, mit dem Wochenabschluss zusammengelegt | `src/views/berichte/CloseRitual.tsx` (ein Baustein für Tag und Woche), `DayCloseCard.tsx`, `domain/growth/dayClose.ts`: der Haken zeichnet sich (0,45 s), ein Ring verlässt den Knopf (0,8 s) **nur wenn der Abschluss erledigt war**, die sieben Wochenpunkte federn (`fr-pop`). Vibration und Ton sind dieselbe Einstellung wie in Einstellungen › Bewegung (`processFeedback.ts`) und **aus**. Belohnt wird nur Prozess (Wächter-Test); Reduced Motion: kein Ring, keine Vibration. Belege: `tests/unit/psych.guard.test.ts` Block 6, `tests/unit/frost.domain.test.ts`, `tests/unit/views.frost.test.tsx`, `tests/e2e/frost-f2.spec.ts`. Grenze: nicht auf einem echten Gerät gespürt (Vibration gegen eine nachgebaute Schnittstelle geprüft). |
| Z13 | „Frag dein Journal“: Suchleiste, Schimmer, drei Karten aus der Mitte (Runde 12, Paket F2; ohne eigene Nummer) | erledigt, verdichtet (Rücknahme R3) | `src/views/berichte/AskJournalCard.tsx` (Lazy-Chunk), Auswertung `src/domain/ask` und `src/domain/coach/nlq/audit.ts`, Fragetypen in `docs/FRAG-DEIN-JOURNAL.md`. Seit der Rücknahme steht die Leiste offen (kein einzelner Punkt mitten in einer leeren Fläche), die Bühne reserviert keine Leerfläche mehr (Karte so dicht wie die übrigen Berichte-Karten, Reserve 328 / 242 px), der Lader ist nur die kleine Schimmerzeile „Durchsuche n Trades …“ während einer laufenden Antwort. **Bewegung (Runde 13, Paket B):** kein Schimmer und keine eingebaute Pause mehr – die Antwort steht, sobald sie gerechnet ist; der Lader (`ThinkingOrb` „search“, 18 px, mit „Durchsuche n Trades …“) existiert nur während eines offenen Laufs und wird erst nach 160 ms sichtbar. Die Leiste wächst beim ersten Blick aus ihrem Punkt (0,7 s Feder), die drei Karten fahren 45 ms versetzt aus der Mitte auf (0,62 s), außen leicht geneigt; Reduced Motion: Überblenden (0,2 s) ohne Weg. Belege: `tests/unit/ask.test.ts`, `tests/unit/views.frost.test.tsx`, `tests/e2e/frost-f2.spec.ts`. |
| Z14 | Teilen-Fächer 1:1 nach „Share Button Animation“ (Runde 13) | erledigt | `src/motion/RadialShare.tsx`, `radialLayout.ts`, `vorbild2.ts` (`shareFan`). **Gemessen am Nachbau** (Playwright, Telefon 390 px, je Bild mitgeschrieben): Pille → Nabe steht nach 187 ms (Vorbild 175–220; Feder k 670 / c 44), Scheiben 48 px auf r = 92,1 px (1,92 Ø), 46° Teilung, 90 % des Wegs nach 454 / 504 / 554 ms (Staffel 50 ms, Vorbild 51–53), Überschwingen 3,3–3,4 % (Vorbild 3,3–3,6); Wahl: Druck 0,83, Ring 1,0 → 1,45, Flut vom Klickpunkt, Beschriftung „Kopiere …“ +72 ms (+63), Einsammeln +373 (+363), Nabe +571 (+563), Ergebnis „Bericht kopiert“ +772 (+763), Flut zurück +905 (+897), Haken +1006 (+997) – die gemessenen Zeiten zählen ab dem Drücken, das Vorbild ab dem Klick (≈ 20 ms später). Die gewählte Scheibe fährt ohne Überschwingen in die Mitte. **Abweichungen:** unsere Ziele sind keine Marken (Kopieren, Bild/Datei, Link, PDF, Weitergeben) – Farben aus `--palette-1…5`, nicht Markenfarben; die Scheiben sind dunkel (unser Thema) mit dem Glas-Rand statt weiß; ein weicher Grund unter dem Fächer, weil er über einer Seite aufgeht (das Video hat eine leere Bühne); Ziele, die ein eigenes Fenster öffnen (Link → Teilen-Blatt, PDF → Druck, Weitergeben → System), schließen den Fächer nach der Flut, statt „kopiert“ zu sagen; Schließen (✕, außen, Esc, Tab) und der Rückweg zur Pille fehlen im Video: kurze Umkehr des Auffächerns (160 ms, 25 ms Staffel). Erfolg nur, wenn das Ziel `true` meldet; Fehler sagt „Hat nicht geklappt“ und der Toast des Ziels nennt den Grund. |
| Z15 | Löschknopf 1:1 nach „Delete Button – The Bin Eats The Label“ (Runde 13) | erledigt, hinter der Bestätigung | `src/motion/BinDelete.tsx`, `vorbild2.ts` (`binEat`), eingebaut in Trade-Editor, Trade-Detail, Setup-Editor, Import („Alles ersetzen“). **Sicherheitsregel:** der Eimer frisst erst nach der Bestätigung (Halten 1,2 s oder „Ja, löschen“); der Spinner ist das echte Löschen (mindestens 415 ms, nie ein gespielter Erfolg); ein Fehler bringt die Pille zurück und der Aufrufer sagt warum; verlässt die Pille die Seite vor dem Spinner, wird das bestätigte Löschen trotzdem ausgeführt (genau einmal). **Gemessen** (Trade-Detail, 390 px): Druck 0,973 → 1,02, Deckel 40° (Feder k 700 / c 42), Buchstaben 85 ms gestaffelt, je 580 ms Flug, Spinner ab +2063 ms (Vorbild +1925 bei 6 Buchstaben; „Löschen“ hat 7: +85 → 2010), Ring schließt nach dem Löschen ab +2516 (Spinner 453 ms, Mindestdauer 415), Fehlerlauf (Speicher lehnt nach 600 ms ab): Spinner +2049, zurück zur Pille +2650 = 601 ms später. **Abweichungen:** Rot (Signal/Danger-Verlauf, weißer Text ≥ 4,5 : 1) statt Lila; nach Erfolg schließt unser Dialog (das Element ist weg) – den Rückweg zur Pille gibt es nur, wo der Knopf bleibt (Fehler). Rückgängig (`TrashHost`) unverändert: es gilt weiter für Screenshots/Entwürfe; Trades hatten nie ein Rückgängig. |
| Z16 | Glas-Rezept für Navigation, Knöpfe und Schalter (Runde 13) | erledigt | Siehe Abschnitt „Runde 13 – Paket G“. Weichzeichner nur auf kleinen Flächen (Glas-Pille am Handy, „Inhalt“-Streifen gar nicht (ab Runde 13a: deckende Tönung, weil der Weichzeichner über die ganze Breite jedes Öffnen auf der Seite neu malen ließ – Auswahllisten auf 2-Kern-Rechnern ohne GPU über 200 ms), Seitenleiste nur beim Blick); gemessen auf der Übersicht 390 px (Chromium, Telefon-Projekt): Weichzeichner-Fläche 7,3 % des Bildschirms (nur die Glas-Pille, wie vorher), **keine langen Aufgaben** (> 50 ms) beim Drücken des Segment-Reglers, beim erneuten Tippen auf den aktiven Reiter der Leiste und beim Scrollen (vorher ebenso 0). Der Wechsel Gesamt/Makro/Scalp erzeugt 94–145 ms lange Aufgaben – vorher wie nachher gleich, es ist das Neurechnen der Übersicht, keine Animation. Zahlen in Knöpfen werden nie weichgezeichnet. Budgets: Erstladung JS 661,8 / 800 KiB, CSS 52,5 / 52,5 KiB (52,497; Grenze nicht angehoben). |

## Runde 12 – Paket C: Seitenleiste, Ladezustände, Teilen, Suche

Stand 2026-11-08. Quelle der Aufträge: Launch-Audit-Auftrag (Abschnitte 4, 5, 7) und die Aufnahmen des Nutzers: „Glassy SideBar V5“ (Instagram), „Share Button Animation“ (Instagram), „Voice Ring“ (libraries.dev, Chrome). Von den Aufnahmen ist nur das **Verhalten** übernommen, kein Quelltext (Näheres in `docs/KOMPONENTEN-QUELLEN.md`).

**Warum der Nutzer die Einblend-Folge der Seitenleiste nicht gesehen hat** (gemessen mit Playwright/Chromium 1440 × 900, jedes Bild der Seitenleiste mitgeschrieben; die Maschine rendert ohne GPU, daher nur etwa 20 Bilder je Sekunde, die Zeiten selbst sind die der Animationen):

| Zeit nach dem Laden | vorher (Stand `13bbb7d`) | nachher |
|---|---|---|
| 0,65 s | Seitenleiste da, `data-draw="run"`, Intro-Bühne deckt die App (`data-intro-covered`) | Seitenleiste da, `data-draw="wait"`, Zeilen unsichtbar, keine Animation läuft |
| 0,7 s bis 2,2 s | Welle und Zeichnen laufen **unter der Bühne** | wartet |
| 3,1 s | `data-draw` weg, Sitzungs-Flag `tj2-sb-draw` gesetzt – in dieser Sitzung nie wieder | wartet noch |
| 5,2 s | Bühne hebt sich: die Seitenleiste steht fertig da, nichts war zu sehen | Bühne hebt sich, `data-draw="run"` startet im selben Augenblick |
| 5,3 s bis 6,6 s | – | Zeilen blenden von oben nach unten ein, Glyph für Glyph gezeichnet |
| 7,4 s | – | `data-draw` weg, alles ruht gezeichnet |

Ursache: Die Seitenleiste las die Phase des Intros einmal beim Aufbau (`useState`-Start). Beim ersten Rendern steht die Phase noch auf „off“ – `IntroHost`, der letzte Knoten der Hülle, setzt „stage“ erst in seinem Layout-Effekt –, also startete die Folge sofort und war unter der Bühne unsichtbar und verbraucht. Behoben durch `introCoversApp` / `introPendingAtBoot` (`src/intro/introBoot.ts`): die Folge wartet, solange die Bühne die App deckt **oder gleich decken wird** (einmal entschieden, bevor das Intro sein Sitzungs-Flag schreibt), und solange der Tab verborgen ist. Zweite Ursache: Die Symbole zeichneten nicht nacheinander (640 ms je Strich, 46 ms Versatz: etwa 14 Symbole gleichzeitig). Jetzt hat jedes Glyph seinen eigenen Platz (`sidebarSequence`, rein und getestet). Dritte Ursache: „einmal je Sitzung“ – ein Neuladen im selben Tab zeigte nichts mehr; jetzt **einmal je Seitenaufruf** (Modulzustand: kein Neustart bei Hover, Seitenwechsel, erneutem Rendern oder Größenwechsel über 768 px). Ausfallsicher: nach 20 s Wartezeit zeigt die Leiste ihre Zeilen einfach, mit „weniger Bewegung“ steht alles sofort da.

Messung der Folge (nachher, Reihenfolge und Takt): Zeilen 80 ms versetzt, je 420 ms (Paket S; vorher 52 / 300); 19 Glyphs, 80 ms je Glyph, Glyph n + 1 beginnt erst, wenn Glyph n fertig ist (deklarierte Zeiten der laufenden Animationen und die Bilder des Browsers, `tests/e2e/sidebar-sequenz.spec.ts`). Die Feder des Aktiv-Indikators (`spring.layout`) ist unverändert. Die untere Glas-Leiste am Handy bleibt; ihre Symbole kommen weiterhin von links nach rechts (30 ms Versatz, `stagger.cards`), einmal je Sitzung – jetzt mit einem Test.

Was sich geändert hat (Datei | früher | geändert | Funktion | visuell | mobile | Tastatur | Test):

| Datei | früher | geändert | Funktion | visuell | mobile | Tastatur | Test |
|---|---|---|---|---|---|---|---|
| `src/app/Sidebar.tsx`, `src/app/shellFx.ts`, `src/intro/introBoot.ts`, `src/styles/shell-motion.css` | Folge startete bei Mount, unter der Bühne; Flag je Sitzung; Symbole überlappten | wartet auf die sichtbare App, einmal je Seitenaufruf, strikte Glyph-Folge aus reiner Zeitleiste | Reihenfolge, Einmaligkeit, Warten auf die Bühne und auf den Tab | Zeilen 80 ms / 420 ms, Glyphs 80 ms, Glanz am Ende jedes Glyphs | nur ab 768 px (Handy: untere Leiste unverändert) | – | `tests/unit/app.sidebarSequence.test.tsx`, `tests/e2e/sidebar-sequenz.spec.ts` |
| `src/app/Sidebar.tsx`, `src/app/SidebarParts.tsx` | `aria-label` auf Zeilen, kein Tooltip | `title` an Zeilen und Fußknöpfen, solange die Namen nicht offen sind | Tooltip und Name für Icon-only-Zustände | nativer Tooltip | Langdruck öffnet die Namen wie zuvor | Fokus öffnet die Namen wie zuvor | `tests/unit/app.sidebarSequence.test.tsx` |
| `src/motion/ThinkingOrb.tsx` | drei Punktbilder | (Variante `ring` – mit der Rücknahme R3 wieder entfernt) | Ladezustand ohne Dauerschleife, ohne Layoutsprung | Punktkugel / Wolke / Kreisbahn wie in `cd8655d4` | gleich | – | `tests/unit/motion.fx.test.tsx` |
| `src/motion/fx/CoachStream.tsx`, `TimeMachineCard.tsx`, `TraderNetCard.tsx`, `ExtractSheet.tsx`, `OcrImportSheet.tsx` | `TextShimmer` allein / Punktbild | (Ring – zurückgenommen, R3: wieder das Punktbild bzw. der Schimmer von vorher) | siehe Z7 | siehe Z7 | gleich | – | die genannten Unit- und E2E-Tests |
| `src/motion/RadialShare.tsx`, `radialLayout.ts` (`captionSide`), `RadialShareButton.tsx`, `ExportCard.tsx` | dunkle Chips, Wort im Auslöser | Glas-Chips, Kreuz im Auslöser, Beschriftung mit `detail` je Ziel, Zeiger-Schonfrist | siehe Z8 | Chip-Drehung beim Auffächern (Feder `spring.pop`) | Touch und Klemmung am Rand unverändert | Pfeile, Home, End, Esc, Tab unverändert | `tests/unit/motion.radialShare.test.tsx`, `tests/e2e/interaktionen.spec.ts` |
| `src/app/features.ts`, `pageTargets.ts`, `TradeFilters.tsx` | „Trade suchen“ führte zur Seite Handelsplan, „Simulation öffnen“ zu „Branchen-Papier“ | Absichten ergänzt, Feldanker | siehe Z9 | – | Menü-Finder am Handy | `/`, Esc | `tests/unit/app.searchTasks.test.ts`, `tests/e2e/suche-aufgaben.spec.ts` |

Nicht geändert und nicht angefasst (Auftrag): Anmelde-Sheet, Bezahlfenster und Kaufstrecke (Paket B), Aufbau von Startseite und Cockpit, „Trade eintragen“. Offen: keine Messung auf einem echten Gerät (nur Chromium ohne GPU). Der Ring ist mit der Rücknahme R3 wieder entfernt.

## Runde 12 – Paket F2: Frost (Journal-Karte, Heute abschließen, Frag dein Journal)

Stand 2026-11-08. Quelle: Prototyp der Schwester-Sitzung (`prototypes/trading-journal-frost/`: Konzept und Optik; dort Vanilla JS mit simulierten Daten – hier neu gebaut, mit echten Daten, in unseren Tokens). Die drei Karten stehen in Berichte, im Lazy-Chunk der Seite; die Erstladungs-CSS blieb bei 52,3 KiB (das Frost-CSS ist ein eigener Lazy-Stylesheet-Chunk, `BerichteView-*.css`), die Erstladungs-JS bei 656,9 KiB (die Fragenleiste ist ein eigener Chunk, `AskJournalCard-*.js`, 5,5 KiB gzip). Easing: Eintritt ease-out, Federn mit leichtem Überschwinger (`cubic-bezier(0.34, 1.3 – 1.56, 0.64, 1)` als Annäherung an `spring.pop` / `spring.enter`), nichts linear außer dem Schimmer-Verlauf; Reduced Motion setzt alle Dauern auf 0 (`base.css`), die JS-Pause des Schimmers entfällt (`useReducedFx`). Zeilen Z11 bis Z13 oben. Nicht angefasst: Startseite, Cockpit, „Trade eintragen“.

| Datei | früher | geändert | Funktion | visuell | mobile | Tastatur | Test |
|---|---|---|---|---|---|---|---|
| `src/views/berichte/JournalCard.tsx`, `src/domain/reports/entries.ts` | – (neu) | Journal-Karte mit Riesenwort | Index „n von m“, Chips, R, Review-Stand | Milchglas, Umriss-Ziffer, Wort hinter der Karte | Wischen, 44-px-Knöpfe, Karte 640 px hoch | ← → Home End | `frost.domain.test.ts`, `views.frost.test.tsx`, `frost-f2.spec.ts` |
| `src/views/berichte/CloseRitual.tsx`, `DayCloseCard.tsx`, `WeekCloseCard.tsx`, `src/domain/growth/dayClose.ts` | großer Knopf „Rückblick abschließen“ im Wochenabschluss | ein Abschluss-Ritus für Tag und Woche | Prozess-Liste, Haken-Knopf, Wochenpunkte, zwei Kanäle (aus) | Haken zeichnet sich, Ring nur bei erledigtem Prozess | Knopf 64 px | Tab, Enter | `psych.guard.test.ts`, `frost.domain.test.ts`, `views.frost.test.tsx`, `frost-f2.spec.ts` |
| `src/views/berichte/AskJournalCard.tsx`, `src/domain/ask/*`, `src/domain/coach/nlq/audit.ts` | – (neu; der Coach-Chat bleibt) | Suchleiste mit drei Karten | geschlossener Satz an Fragetypen, lokal, ohne Raten | Leiste aus der Mitte, Schimmer, Karten fahren auf | Karten untereinander | Enter, Tab | `ask.test.ts`, `views.frost.test.tsx`, `frost-f2.spec.ts` |
| `src/motion/processFeedback.ts` | fünf Prozess-Ereignisse | sechstes: `dayClose` | – | – | – | – | `psych.guard.test.ts` |

Offen: keine Messung auf einem echten Gerät; die Wirkung (Disziplin) ist nicht gemessen.

## Runde 12 – Rücknahme R: eingekreiste Stellen zurück ins Original

Stand 2026-11-08. Der Nutzer hat in der Deploy-Vorschau fünf Stellen eingekreist („ändert das bitte wieder ins Original“); alles nicht Eingekreiste bleibt (Seitenleisten-Folge, Übersicht/Cockpit, „Trade eintragen“, Strategiesuche F1, Berichte-Karten F2, Psychologie P, Einrichtungs-Assistent). Basis für „Original“: `4df73667` (vor Paket B), `cd8655d4` (vor Paket C), `f6232015` (vor Paket W).

| Punkt | zurück | bewusst behalten |
|---|---|---|
| R1 Anmelde-/Registrier-Sheet | Aussehen und Bewegung wie `4df73667`: kein Markenstreifen, keine Klinge (`AuthBlade.tsx` entfernt), keine Bestellkarte (`OrderContext.tsx` entfernt), keine Zusatzlinks und -zeilen; der Moduswechsel ist wieder das sofortige `AuthMorph`-Gleiten; Antwort auf „Erneut senden“ wieder als Toast | neutrale Registrier-Antwort (AUTH-03, Text im Mail-Schritt), `?order=` an jedem Mail-Link (AUTH-06), Offline-Hinweis, „E-Mail nicht bestätigt“ → Mail-Schritt, 60 s Wartezeit (Ratenlimit des Servers), Einrichtungs-Assistent; `MorphHeight` hält die Border-Box-Höhe (unsichtbarer Fix: ohne ihn lief das Blatt bei jedem Wechsel eine eigene Mini-Skalierung) |
| R2 Bestellfenster | wie `4df73667`: eine Spalte, keine Plan-Karte, kein Ablaufband, keine Zahlungsbühne (`PayStage.tsx` entfernt), Kaufknopf mit Orbs (`loader="orbs"`) | Pflichtangaben waren im alten Fenster schon da (Knopf „Zahlungspflichtig bestellen“, Preis, Verlängerung, Kündigung, Steuer); `PlanCardArt.tsx` bleibt nur für die Ergebnisseite (Preise-Seite nicht angefasst) |
| R3 Lader | Punktbilder von `cd8655d4` an allen Einbauorten; Voice-Ring-Code entfernt; „Frag dein Journal“ dicht (offene Leiste, keine reservierte Leerfläche, Lader nur während einer Antwort) | – |
| R4 Flip-Erklärung | eigener Chart, Schema-Spalte und Legende entfernt | Überschrift, Definition, Flip-Satz, Quelle/Kohorte/Messzeit, Einordnung, „Wie lese ich das?“, Alarm-Link |
| R6 Leerzustände | Kreisbahn nirgends mehr; statisches Punkte-∅ wo `pickArt` sie wählte | „Linie“ und „Punkte sammeln sich“ bleiben |

Glättung (Zusatz R7): in den Paketen C, W, B, S, F1, F2 und P kam genau eine glättende Kurve dazu – die Catmull-Rom-Kurven der Flip-Schema-Spalte (`smoothPath`); sie ist mit R4 weg. Alle übrigen Charts zeichnen gerade Segmente (Recharts ohne `type="monotone"`, Canvas mit `lineTo`). Die „Parabeln“ der Vorschau kamen aus erfundenen Daten: der synthetische Markt des Showrooms (R5: jetzt echte Marktdaten) und das Demo-Journal mit stetigem Plus (R7: streut jetzt unregelmäßig, Verlustphase, Ausreißer, weiter als Demo markiert).

## Runde 13 – Paket V: Anmeldung und Bezahlfenster 1:1 nach der Referenzaufnahme

Stand 2026-11-08. Der Nutzer verlangt einen 1:1-Nachbau von Aufbau und Bewegung zweier Aufnahmen (nur Schrift, Farben, Wortlaut eigen); gemessen in `docs/audit/V-VORBILD.md`, Tokens in `src/motion/vorbild.ts`.
Ersetzt R1/R2 für diese beiden Fenster (`AuthMorph.tsx`, `OrderSheet.tsx`, `PayButton.tsx` entfernt).

| Punkt | Bewegung | Werte |
|---|---|---|
| V1 Anmelden ↔ Registrieren | ein Lauf des dunklen Bands über die Karte, innere Ebene gegenläufig, harter Tausch im gedeckten Fenster, Einlauf gestaffelt | 900 ms `cubic-bezier(0.5,0.14,0.3,1)`; Tausch 342 / 387 ms; Text +20/+80/+140 ms, 14/12/10 px; Zeilen 45 ms; Fokuslinie +250; Knopf +270; Fuß +390; reduziert 150 ms Überblendung |
| V2 Kartenwende | CVC-Fokus dreht die Karte, Verlassen dreht zurück | 290 ms `cubic-bezier(0.3,0,0.3,1)`, Perspektive 3,6 × Kartenbreite |
| V2 Bestätigen | Formular aus, Karte in die Mitte, Ring, Glanz alle 500 ms, Puls; Erfolg erst nach Serverbestätigung | Formular 100 ms; Flug 300 ms `cubic-bezier(0.22,1,0.36,1)`, Skala 1,08; Ring 300 ms/Umdrehung; Fehler: Karte zurück 300 ms |



Gesucht wurde im ganzen Verlauf des Projekts (613 Commits mit `trading-journal`, 2026-09-30 bis 2026-10-31) mit den Suchworten animation, motion, Physik/physics, Pulse, entfernt, vereinfacht
(und englisch removed, dropped, simplif, no longer), außerdem nach gelöschten Dateien unter `src` und nach entfernten `@keyframes`-Zeilen. **Ergebnis: Keine Animation wurde ersatzlos gelöscht.**
Gelöscht wurden nur drei Dateien (`FeatureCard.tsx`, `overviewScenario.ts`, `signals/whale.ts`), keine davon eine Animation. Belegt sind folgende Abschaltungen oder Vereinfachungen:

| Commit (Datum) | Was | Art und Grund | Stand |
|---|---|---|---|
| `86b69dd` (2026-10-01) | Progressive Weichzeichner-Bänder unter Dock und Kopfzeile: Baustein `EdgeBlur` steht, die Bänder sind leer (`BOTTOM_BANDS`, `TOP_BANDS`) | nie eingeschaltet; „off for perf“, verlorene Frames im Scrollen 130 auf 58 (Nr. 142) | bewusst aus |
| `9266b0b`, `4031f9a` (2026-10-08) | App-weite `LayoutGroup` entfernt: ein `layout`-Element gleitet nicht mehr mit, wenn sich ein anderes verschiebt; Morphs bleiben, `LayoutCascade` gilt für Blätter, Dialoge, Einstellungen | Leistung: Tablet-Seitenwechsel p95 38 bis 61 auf 13 bis 15 ms | bewusst; gezielte Rückkehr offen (Liste oben, Punkt 3) |
| `ec8c61c`, `b1ab457`, `f9b392e`, `0646bf5` (2026-10-08) | Samsung-sichere Effekte (`html[data-safe-fx]`): kein Weichzeichner bei Eintritten und Seitenwechsel, kein `backdrop-filter`, kein maskierter Glanz am Kopfknopf, kein Rauschfilm, kein Toast-Glühen | nur bei Samsung Internet oder `?safefx=1`; sonst unverändert | bedingt, bewusst |
| `549cf28` (2026-10-08) | Die „24 Stunden“-Linie zeichnet sich nur noch einmal je Sitzung ein | vorher bei jeder Rückkehr zur Übersicht (Fehler) | behoben |
| `622a3d4` (2026-10-08) | Der rote Lesefortschritt der Kopfzeile folgt dem Scroll exakt statt mit Feder-Nachlauf | Umbau auf Scroll-Zeitleiste (Compositor) | bewusst |
| `da7bbfc` (2026-10-31) | Menü-Einblendung gestrafft: letzte Zeile nach 0,6 s statt bis 1,8 s; schmale Seitenleiste ohne Tooltips (die Namen kommen mit dem Blick) | Runde 10, Test `app.commandNav.test.tsx` absichtlich angepasst | bewusst |

Ohne sichtbare Änderung umgebaut: `62919ba` (Tempo-Weichzeichner der Kurs-Ziffern als vorgeweichte Kopie statt wachsendem Radius), `420cf6b` (Dock-Markierung gleitet auf dem Compositor statt als geteilter Layout-Morph).
`PageSwitch` wird von der Hülle nicht mehr benutzt (`PageHost` hat es ersetzt), bleibt aber im Barrel.

Grenzen: Auf das ursprüngliche Bundle, auf das Code-Kommentare verweisen („Bundle `Kw`“, „`i2`“, „`aT`“), hatte ich keinen Zugriff; ob dort eine Animation stand, die nie übernommen wurde, ist nicht prüfbar. Das
`dashboard.html` im Repo-Wurzelordner habe ich auftragsgemäß nicht angesehen.

## Runde 13 – Paket G: Glas für Navigation und Bedienelemente; „Share Button“ und „Delete Button“ 1:1

Stand 2026-11-09. Auftrag des Nutzers: (1) Navigation und (4) Knöpfe & Schalter bekommen einen Glas-Look und Bewegungen „ähnlich wie die Videos“
(alle bisherigen Referenzaufnahmen), dazu zwei Teile 1:1 nach Aufnahmen: der Teilen-Fächer (A) und der Löschknopf, dessen Eimer das Wort frisst (B).
Gemessen sind beide Aufnahmen in der Spezifikation der Sitzung (`vorbild2/SPEC.md`: jedes Originalbild mit Zeitstempel, Kurven per Least-Squares);
die Werte stehen in `src/motion/vorbild2.ts`. Nicht angefasst (Auftrag): Startseite/Übersicht und Cockpit im Aufbau, Karten, Blätter/Dialoge,
Aufbau und Ablauf des Trade-Editors, die Einblend-Folge der Seitenleiste.

**Ein Glas-Rezept** (Tokens in `src/styles/shell-motion.css`, dunkel und hell): `--gl-tint` (rgb(10 12 20 / 0,8)), `--gl-rim` (1-px-Rand, oben hell →
unten dunkel), `--gl-face` / `--gl-on` (Fläche, aktiv), `--gl-in` (dünne Innenkante), `--gl-glow` (Glühen nur am aktiven Element, im Signalrot),
`--gl-blur` (14 px, nur kleine Flächen). Klassen `.glass` (Fläche + Rand + Innenkante) und `.glass-on` (aktiv, mit Glühen).

| Datei | früher | geändert | Bewegung / Werte | mobile | Tastatur / a11y | Test |
|---|---|---|---|---|---|---|
| `src/styles/shell-motion.css` (`.dock-glass`, `.dock-plate`) | Glas-Pille aus Einzelwerten | dieselbe Pille aus dem Rezept: Tönung, Verlaufsrand, Innenkante; die Platte mit Rand und rotem Glühen | Sprung der Platte unverändert (`spring.layout` k 380 / c 34, FLIP auf dem Compositor) – „der Sprung zum nächsten Punkt ist mega“ | Weichzeichner nur auf der kleinen Pille | 44-px-Ziele unverändert | `tests/unit/app.dockGlass.test.tsx`, `tests/e2e/shell-frame.spec.ts` |
| `src/app/Sidebar.tsx` (`.sb-mark`) | Platte `bg-white/[0.07]` | `.glass-on`: Verlaufsrand, Innenkante, Glühen | Gleiten und Dehnen unverändert; Einblend-Folge unverändert | – | Fokusringe der Zeilen unverändert sichtbar | `tests/e2e/shell-motion.spec.ts`, `tests/e2e/sidebar-sequenz.spec.ts` |
| `src/primitives/SectionNav.tsx` („Inhalt“) | deckender Streifen, aktiver Chip mit hellem Rand | Glas-Streifen (`.sn-glass`, deckende Tönung ohne Weichzeichner), eine Glas-Platte gleitet zum Chip des Abschnitts im Blick | 420 ms `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out, ohne Überschwingen); Erstplatzierung, Größenänderung, Schriftwechsel ohne Gleiten | ohne Weichzeichner (volle Breite über scrollender Seite) | eigener Fokusring je Chip; Reduced Motion springt | `tests/unit/primitives.sectionNav.test.tsx`, `tests/e2e/seiten-a.spec.ts` |
| `src/primitives/Button.tsx` | Sekundär: Fläche 5 %, Linie; Druck 0,96 | Sekundär `.glass`, Ghost mit Innenkante beim Hover, Primär mit leisem Glühen; Danger unverändert rot | Druck 0,97 und zurück auf `spring.press`; Laden (Spinner, Breite bleibt) und Erfolg (Haken zeichnet) wie bisher | – | Fokusring über dem Glas (`--ring-glow-btn`) | `tests/unit/primitives.button.test.tsx` |
| `src/primitives/Segmented.tsx`, `src/motion/Switch.tsx`, Kopf-Knöpfe (`Header.tsx`, `DisplayActions.tsx`, `AssistantButton.tsx`) | Daumen/Spur/Kachel mit Linie | `.glass` (Daumen auf `ink-750`, Spur, Kacheln); Daumen des Schalters mit Innenkante | Bewegungen unverändert (Daumen-Feder, Dehnung) | – | unverändert | `tests/unit/primitives.segmented.test.tsx` |
| `src/motion/RadialShare.tsx`, `radialLayout.ts` (A, 1:1) | Knopf bleibt Knopf, Glas-Chips 68 px Bogen, `spring.pop`, Wahl schließt sofort + Toast | die Pille wird zur Nabe, „+“ zeichnet und dreht zum ✕, fünf (bei uns 3–4) Scheiben auf dem gemessenen Halbkreis, Wahl spielt in der Komponente zu Ende | siehe Z14 | Klemmung/Drehung am Rand unverändert | Menü-Muster unverändert; Nabe ist ein Knopf außerhalb des Menüs; Live-Region | `tests/unit/motion.radialShare.test.tsx`, `tests/e2e/interaktionen.spec.ts` |
| `src/motion/BinDelete.tsx`, `HoldButton.tsx` (`useHoldPress`) (B, 1:1) | `HoldConfirm` mit Füllbalken und Haken | Löschpille mit Eimer: erst bestätigen (Halten oder „Ja, löschen“), dann frisst der Eimer das Wort, Scheibe + Spinner = echtes Löschen | siehe Z15 | 44 px auf Touch | Name „Löschen“ bleibt, `aria-busy`, Live-Region „Wird gelöscht …“ / „Gelöscht“ | `tests/unit/motion.binDelete.test.tsx`, `tests/unit/overlays.*.test.tsx`, `tests/e2e/trades.spec.ts` |

Belege: Vergleichsbögen Video | Nachbau `vorbild2/vergleich-a.png`, `vorbild2/vergleich-b.png`, Vorher/Nachher `glass/before/*.png`, `glass/after/*.png`
(1692 × 978 und 390 × 844, dunkel und hell) im Scratchpad der Sitzung.

## Runde 13 – Glass: echtes Liquid Glass und schräges Menü-Öffnen

Stand 2026-11-25. Wunsch des Nutzers: „echtes Liquid Glass“ statt nur Tönung mit Rand, und das Menü soll sich wieder „schräg, mit rotem Akzent“ öffnen.

**Herkunft der Schräge (ehrlich):** In der Git-Historie (alle Zweige, Suche nach `skew`, `polygon(`, `rotate`, Menü/Seitenleiste/Leiste/Blatt) gab es
nie ein Menü, das sich schräg öffnete. Schräg mit roter Haarlinie war nur die Anmeldung: `AuthBlade` (Paket B, `cb79aabd`, −14°, zurückgenommen in
`7728e201`) und das Band des Anmeldefensters (`src/cloud/ui/authBand.ts`, 13° quer / 9° hoch, rote Kante in `authWindow.css`). Das Menü ist also ein
**Nachbau** nach dieser Kante, kein wiederhergestellter Stand.

| Stelle | früher | jetzt | Werte | Reduced Motion |
|---|---|---|---|---|
| Menü ab 768 px (`CommandNav.tsx`, `slantWipe`) | gerader Wisch von links, 800 ms | Fläche `translateX · skewX(−13°)`, Inhalt exakt gegenläufig (kein Buchstabe neigt sich), rote Haarlinie auf der Kante | 440 ms, `cubic-bezier(0.22, 1, 0.36, 1)`; Akzent 620 ms (auf bis 18 %, weg bei 100 %); Gruppen 45 ms versetzt, Links darin 12 ms | kein Wisch, kein Akzent |
| Menü am Handy (Blatt „Mehr“) | steigt gerade | Oberkante 9° schräg (links voraus), wird beim Landen gerade; rote Haarlinie oben | Feder 280/32 wie zuvor | erscheint sofort |
| Seitenleiste aufklappen (`shell-motion.css`, `sb-slant`) | gerader Beschnitt | schräger Beschnitt (Kopf voraus, 8° – 13° wären breiter als die 192 px Weg), Kantenlinie leuchtet einmal rot | 440 ms, Akzent 620 ms | springt in den Endzustand |

Unverändert: die Einlauffolge der Seitenleiste beim ersten Laden, das Schließen (gerade, 280 ms), die angeheftete Seitenleiste.

**Liquid Glass** (Tokens und Klassen in `src/styles/shell-motion.css`, Linsen einmalig in `index.html`):

| Baustein | Umsetzung |
|---|---|
| Brechung | drei SVG-Filter `#lg` (Ruhe, Stärke 14), `#lg2` (gedrückt, 24), `#lgd` (mit rotem Farbsaum am Rand: Rot 22, Grün/Blau 14) aus EINER Verschiebungskarte (`feImage` + `feDisplacementMap`, auf das Element gestreckt), als `backdrop-filter: url(#…)`. Nur Chromium (`html[data-lg]`, `wantsLens` in `src/app/pwa.ts`; `?lg=0/1` erzwingt). |
| Rückfall | Safari/Firefox: Unschärfe + Tönung (`--gl-blur`, `.lg` 8 px). Samsung Internet (`data-safe-fx`), `prefers-reduced-transparency`, `prefers-contrast: more`, `forced-colors`: kein Filter, deckende Tönung. |
| Lichtkante | Licht von oben links: `--gl-rim` (kühler Spiegelglanz oben links, warmer Gegenglanz unten rechts = Randdispersion), `--gl-in` (helle Innenkante oben/links). |
| Dicke | innerer Schatten unten, inneres Licht oben (`--gl-in`). |
| Druck | `--gl-dn`: das Licht wandert an die Unterkante, 150 ms; die Linse wechselt auf `#lg2`. |
| Flächen mit Linse | Leiste am Handy (`.dock-glass`), Meldung und Tooltip (`.gl-float`), Suchfeld (`.sf-box`); `.lg` als Zusatzklasse für einzelne Knöpfe über Bildern. |
| nur Licht/Dicke/Druck (keine Linse) | Sekundär-Knopf (Dutzende je Seite auf glatten Karten: nichts zu brechen, aber je eine Hintergrund-Ebene – unter Last messbar langsamer, deshalb zurückgenommen), Kopf-Kacheln, Segmented-Daumen, Schalter (Daumen als Glasperle `.gl-bead`), Teilen-Scheiben, Griff der Blätter, Ghost/Primär/Danger (gedrückt). |
| bewusst ohne `backdrop-filter` | vollbreite Streifen und große Flächen: „Inhalt“-Streifen (`.sn-glass`), Kopfzeile, Blätter, das Vollbild-Menü; die Seitenleiste behält ihre Unschärfe nur während des Aufklappens. |

Belege (Scratchpad der Sitzung, `r13/glass/`): `vorher-nachher-*.png` (1692 × 978 und 390 × 844, dunkel und hell), `menue-oeffnen-streifen.png`,
`messung.tsv` (Bildabstände und Eingabe→Bild beim Öffnen von Blatt, Menü, Seitenleiste, Auswahlliste, Meldung – vorher gegen nachher).

## Die Matrix

Spalten: Nr · Name · Quelle · Status · Stelle im Code · Entscheidung · Begründung.

### A. Suchfelder, Eingaben, Formulare

| Nr | Name | Q | Status | Stelle im Code | Entscheidung | Begründung |
|---|---|---|---|---|---|---|
| 1 | Flip Search | R | nicht prüfbar | – | Original anfordern | Die Originaldatei lag nie vor und unter diesem Namen steht kein Code im Projekt; Suchen läuft über die Autocomplete-Suche (Nr. 2). |
| 2 | Autocomplete Search | R | vorhanden | `src/motion/pulse/Autocomplete.tsx` (Trades-Suche `src/views/trades/TradeFilters.tsx`, Symbolfeld `src/views/settings/SymbolField.tsx`) | bleibt | Gruppierte Vorschläge mit Tastatur und Zieh-Auswahl laufen an sechs Stellen (Port, Original nicht mehr im Bestand). |
| 3 | Selectable Chip Group | V | wiederhergestellt/verbessert | `src/primitives/chip.ts`, `src/styles/controls.css` (`.fx-chip`) | bleibt | Ein/Aus-Pillen (`chipClass`) gab es schon, Runde 10 fügt das aufspringende Häkchen-Abzeichen an der Ecke hinzu, ohne dass etwas im Fluss rückt. |
| 4 | Auto-Height Summary | V | vorhanden | `src/views/trades/AutoHeight.tsx` (genutzt in `src/overlays/TradeEditor.tsx`, `src/overlays/SignalSection.tsx`) | bleibt | Eine einzige Box federt ihre Höhe, der Inhalt darunter wird geschoben statt zu springen. |
| 5 | Morphing Language Selector | R | wiederhergestellt/verbessert | `src/motion/pulse/MorphSelect.tsx`, `src/styles/controls.css` | bleibt | Die Auswahllisten (27 Dateien) bekamen in Runde 10 gestaffelte Zeilen, einen gleitenden Marker und ein gezeichnetes Häkchen; die Öffnen-Logik blieb unberührt. |
| 6 | Uiverse Inputs | R | nicht prüfbar | – | Original anfordern | Der Uiverse-Katalog (lokaler Klon) lag nie vor; das eigene Feld `src/primitives/Input.tsx` (Fokusring, Puls, Lösch-×) lässt sich nicht gegen eine Vorlage prüfen. |
| 7 | Uiverse Forms | R | nicht prüfbar | – | Original anfordern | Keine Vorlage im Bestand; das Formularverhalten (Beschriftung, Schütteln bei Fehler) steht in `src/primitives/Field.tsx`, aber nicht als Abgleich. |
| 8 | Uiverse Toggles | R | nicht prüfbar | – | Original anfordern | Keine Vorlage im Bestand; der eigene Schalter `src/motion/Switch.tsx` (elastischer Daumen) ist nicht gegen sie geprüft. |

### B. Buttons

| Nr | Name | Q | Status | Stelle im Code | Entscheidung | Begründung |
|---|---|---|---|---|---|---|
| 9 | Liquid Metal Button | V | bewusst nicht | – | nicht bauen | Ein Metallverlauf auf dem Knopf widerspricht der ruhigen Nothing-Sprache und dem Papier-Theme (Kontrast); Hauptaktionen bleiben unverändert. |
| 10 | Sweep Shine Button | V | neu eingebaut | `src/primitives/Button.tsx`, `src/styles/controls.css` (`[data-fx~="shine"]`); älterer Glanz des Kopfknopfs: `src/styles/shiny-cta.css` | bleibt (nur reiche Seiten) | Ein Lichtstreifen läuft beim Überfahren über Primär- und Sekundärknöpfe (nur Maus, nur `[data-rich]`); Hauptaktionen sind mit `fx={false}` ausgenommen. |
| 11 | Halo Pill Button | V | neu eingebaut | `src/app/Dock.tsx` (`fab-halo`), `src/styles/shell-motion.css` | bleibt | Sinngemäß: die Mitte „Trade“ der unteren Leiste lässt höchstens achtmal je Seitenaufruf ein Halo atmen, Form und Aktion bleiben gleich. |
| 12 | Jewel Pill Button | V | bewusst nicht | – | nicht bauen | Ein glänzender Edelstein-Knopf würde neben „Trade eintragen“ als zweite Hauptaktion wirken und passt nicht zu einem nüchternen Journal. |
| 13 | Text Roll Button | V | neu eingebaut | `src/primitives/Button.tsx` (`btn-roll`), `src/styles/controls.css`; `src/primitives/CopyButton.tsx` | bleibt (nur reiche Seiten) | Sekundärknöpfe mit reinem Text rollen beim Überfahren in eine Kopie, und „Kopieren“ rollt zu „Kopiert“. |
| 14 | Rotating Arrow Chip | V | bewusst nicht | – | nicht bauen | Ein drehender Pfeil-Chip ließe schlichte Textlinks wie Hauptknöpfe aussehen; die Links der App bleiben Links. |
| 15 | Sliding Fill Button | V | bewusst nicht | – | nicht bauen | Der Farbwisch ist für Redaktionsseiten gedacht; hier hellt Hover nur die Fläche auf (Button-System, DESIGN.md Etappe 1c), und eine Füllung gibt es nur als Halte-Fortschritt in `src/motion/HoldButton.tsx`. |
| 16 | Hard Offset Shadow Button | V | bewusst nicht | – | nicht bauen | Ein harter Schlagschatten ist das Gegenteil von Haarlinien und flachen Flächen dieser Designsprache. |
| 17 | Animated Gradient Border | V | vorhanden | `src/primitives/BorderBeam.tsx` (18 Stellen, z. B. `src/primitives/Card.tsx`, `src/views/coach/TodayCard.tsx`) | bleibt | Eine Randlicht-Runde je Ereignis; die Option `run` am Button existiert, wird aber an keiner Stelle gesetzt. |
| 18 | Conic Spin Ring | V | vorhanden | `src/styles/shiny-cta.css` (Kopfknopf „Trade eintragen“, `src/app/NewTradeButton.tsx`) | bleibt | Die konische Kante dreht nur bei Hover und Fokus, im Ruhezustand läuft nichts. |
| 19 | Magnetic Hover Button | V | wiederhergestellt/verbessert | `src/primitives/Magnetic.tsx` (Kopfzeile, Dock, `NewTradeButton`), neu `src/motion/buttonMagnet.ts` | bleibt | Den Magnet gab es für die Hauptknöpfe; Runde 10 fügt den feinen Zug (höchstens 4 px) für große Primär- und Sekundärknöpfe reicher Seiten hinzu. |
| 20 | Button → Pay | V | neu eingebaut | `src/primitives/Button.tsx` (`status`, `.fx-check`), `src/primitives/useActionStatus.ts` | bleibt (nur reiche Seiten) | Laden, dann gezeichnetes Häkchen, dann zurück bei gleicher Größe; die Kreis-Verwandlung der Vorlage fehlt absichtlich, weil „Bezahlen“ seine Form behält (`fx={false}`). |
| 21 | Confetti Burst Button | V | wiederhergestellt/verbessert | `src/motion/Celebrate.tsx`, `src/motion/fx/celebrate.ts`; Auslöser z. B. `src/overlays/TradeEditor.tsx` | bleibt | Konfetti für Gewinn, Serie und Rekord gab es schon; Runde 10 fügt die kleine Stufe `mini` für Meilenstein-Toasts hinzu. |
| 22 | Theme Toggle | V | wiederhergestellt/verbessert | `src/app/CommandNav.tsx` (`GlyphTheme`), `src/app/themeTransition.ts` | bleibt | Hell/Dunkel gab es mit wachsendem Kreis; Runde 10 dreht Sonne und Mond ineinander und dehnt den Kreis auf 620 ms. |
| 23 | Replay Button | V | vorhanden | `src/intro/introStore.ts` (`replayIntro`: Logo-Klick, Einstellungen „Intro jetzt abspielen“); Replay-Knöpfe je Effekt in `dev/pulse-fx.tsx` | bleibt | Für Nutzer wiederholbar sind das Intro und die Trade-Wiedergabe; Replay-Knöpfe je Effekt gibt es nur in den Entwickler-Galerien. |
| 24 | Uiverse Buttons | R | nicht prüfbar | – | Original anfordern | Der Uiverse-Katalog lag nie vor; ein Abgleich mit dem Button-System (`src/primitives/Button.tsx`) ist nicht möglich. |
| 25 | Magic UI Buttons | R | nicht prüfbar | – | Original anfordern | Keine Vorlage im Bestand; der Eigenbau `BorderBeam` und der Kopfknopf `shiny-cta` sind nicht dagegen geprüft. |
| 26 | Hyper-Stack Buttons | R | nicht prüfbar | – | Original anfordern | Keine Vorlage im Bestand, daher kein Abgleich. |

### C. Teilen, Soziales

| Nr | Name | Q | Status | Stelle im Code | Entscheidung | Begründung |
|---|---|---|---|---|---|---|
| 27 | Radial Share | R | neu eingebaut | `src/motion/RadialShare.tsx`, `src/motion/radialLayout.ts` (Trade-Detail `src/social/ui/RadialShareButton.tsx`, Berichte `src/views/berichte/ExportCard.tsx`) | bleibt | Der frühere Eintrag („kein Radialmenü im Code“) war seit Runde 11 veraltet: der Fächer steht, mit Tastatur, Touch und Klemmung am Bildrand. Runde 12 überarbeitete ihn nach der Aufnahme „Share Button Animation“ (Instagram, Aufnahme des Nutzers – Verhalten, kein Quelltext); Runde 13 baut ihn danach 1:1 nach (Pille → Nabe mit ✕, gemessener Halbkreis, Flut, Einsammeln, Haken – Zusatzpunkt Z14). Die Vorlage der Quelle R lag nie vor; das Video ist die einzige Referenz. Das Fenster `ShareSheet.tsx` bleibt der Weg für „Link“. |
| 28 | Copy-to-Clipboard | V | wiederhergestellt/verbessert | `src/primitives/CopyButton.tsx` (u. a. `src/views/community/SharesCard.tsx`, `src/views/labor/PineCard.tsx`) | bleibt | Kopieren gab es als Einzellösungen, Runde 10 bündelt es: Symbol wird zum Häkchen, das Wort rollt, die Breite bleibt, ein Fehlschlag schüttelt. |
| 29 | Animated Contact Card | V | bewusst nicht | – | nicht bauen | Die App hat keine Kontaktkarte; ein Kartenzauber ohne Inhalt wäre bloße Zierde. |
| 30 | Overlapping Avatar Cluster | V | bewusst nicht | – | nicht bauen | Die Community zeigt Pseudonyme als Punktmuster (`src/social/ui/Monogram.tsx`) und keine Gesichter; ein Avatar-Haufen suggerierte Mitgliederzahlen. |
| 31 | Social Proof Pill | V | bewusst nicht | – | nicht bauen | Die Zahlenbänder zeigen nur echte Werte („nie erfundene Nutzerzahlen“, `src/views/preise/StatsMarquee.tsx`), eine Pille mit Gesichtern gäbe es nur mit erfundenen Daten. |
| 32 | Orbiting Avatars | V | bewusst nicht | – | nicht bauen | Der Ring der App (`src/motion/pulse/OrbitSpread.tsx`, Coach-Profil) kreist Eigenschaften statt Gesichter, Avatare gibt es nicht. |
| 33 | Motion Footer | R | vorhanden | `src/app/Footer.tsx` (`Marquee`, `DancingSvgWord`) | bleibt | Laufband mit Statistik und Umriss-Wortmarke stehen im Fuß; das Band pausiert außerhalb des Bildes. |

### D. Navigation, Menüs

| Nr | Name | Q | Status | Stelle im Code | Entscheidung | Begründung |
|---|---|---|---|---|---|---|
| 34 | Floating Pill Navigation | V | vorhanden | `src/app/Dock.tsx` | bleibt | Am Handy schwebt die Kapsel unten (mit Lupe am Mauszeiger); die Kopfzeile oben bleibt eine durchgehende Leiste. |
| 35 | Expanding Glass Capsule | V | neu eingebaut | `src/app/Sidebar.tsx`, `src/app/useSidebarPeek.ts`, `src/styles/shell-motion.css` | bleibt | Sinngemäß: die schmale Leiste öffnet sich bei Absicht über die Seite auf 256 px, ohne die Seite zu verschieben (Glas, solange sie offen über der Seite liegt). Runde 12: die Einblend-Folge beim Öffnen der Website (Zusatzpunkt Z2) läuft jetzt sichtbar und strikt nacheinander. |
| 36 | Burger Morph | V | neu eingebaut | `src/app/Burger.tsx`, `src/styles/shell-motion.css` | bleibt | Drei Balken werden zum Kreuz, solange das Menü offen ist (reines CSS auf `translate`/`rotate`). |
| 37 | Staggered Menu Overlay | V | wiederhergestellt/verbessert | `src/app/CommandNav.tsx` (`CONFIG.delays`) | bleibt | Die gestaffelte Einblendung gab es nach der Vorlage; Runde 10 strafft sie, die letzte Zeile startet nach 0,6 s statt 1,8 s. |
| 38 | Animated Navigation Drawer | V | wiederhergestellt/verbessert | `src/app/CommandNav.tsx` (schräger Wisch von links ab 768 px, `slantWipe`, `wipeMs` 440) | bleibt | Das Menü fährt ab 768 px als Fläche von links herein, mit Fokusfalle und Escape; seit Runde 13 mit schräger Kante (13°) und kurz aufleuchtender roter Haarlinie. |
| 39 | Mobile Bottom Sheet | V | wiederhergestellt/verbessert | `src/app/CommandNav.tsx` (Blatt am Handy, Ziehen am Kopf schließt), `src/motion/Sheet.tsx` | bleibt | Blätter von unten gab es für Editoren; Runde 10 macht auch „Mehr“ zu einem Blatt mit Ziehen zum Schließen. |
| 40 | Animated Dock | R | wiederhergestellt/verbessert | `src/app/Dock.tsx` | bleibt | Das Dock mit Lupe gab es; Runde 10 zeichnet das Symbol beim Wechsel neu und lässt die Mitte ab und zu glänzen. |
| 41 | Immersive Full-Screen Navigation | R | wiederhergestellt/verbessert | `src/app/CommandNav.tsx`, `src/motion/pulse/FullscreenWipe.tsx` | bleibt | Der schwarze Wisch mit gestaffelten Links stammt aus der Vorlage; Runde 10 straffte den Eintritt und gab dem Finder im Menü federnde Treffer mit gleitender Auswahl. |
| 42 | Morphing Language Menu | R | wiederhergestellt/verbessert | `src/motion/pulse/MorphSelect.tsx` | bleibt | Dieselbe Vorlage wie Nr. 5 und derselbe Baustein, mit den Runde-10-Verbesserungen dort beschrieben. |
| 43 | Auto-Cycling Index List | V | bewusst nicht | – | nicht bauen | Eine sich selbst weiterschaltende Liste lenkt von Zahlen ab, und es gibt keine Bildfolge, die sie begleiten würde. |
| 44 | Seamless Card Slider | V | bewusst nicht | – | nicht bauen | Ein Karussell versteckt Inhalt; Karten stehen im Raster, nur reine Textbänder laufen als `Marquee`. |
| 45 | Mobile Scroll-Snap Rail | V | bewusst nicht | – | nicht bauen | Tarifkarten stehen am Handy untereinander, damit der Vergleich ohne verstecktes Wischen sichtbar bleibt; eine einrastende Reihe gibt es nur in der Zeitleiste (`src/motion/pulse/MilestoneRail.tsx`). |
| 46 | Depth Carousel | V | bewusst nicht | – | nicht bauen | Drei bis sechs Produkte mit eigener Farbe gibt es hier nicht, und ein Karussell wäre für Journal-Daten das falsche Muster. |
| 47 | Background Color Crossfade | V | bewusst nicht | – | nicht bauen | Die Seitenfarbe folgt dem Theme, und Signalrot ist die einzige Akzentfarbe (DESIGN.md, Farbrollen); Farbwechsel je Karte wären ein zweites System. |

### E. Karten, Widgets

| Nr | Name | Q | Status | Stelle im Code | Entscheidung | Begründung |
|---|---|---|---|---|---|---|
| 48 | Liquid Glass Surface | V | bewusst nicht | – | nicht bauen | Weichzeichner hinter Flächen kostet Rechenzeit (Dock-Bänder bewusst aus, `src/app/BottomFade.tsx`) und fällt im Samsung-Modus weg; Karten bleiben bei Haarlinie und Schleier. |
| 49 | Frosted Glass UI | V | bewusst nicht | – | nicht bauen | Gleicher Grund wie Nr. 48; Text auf Daten-Karten soll nicht von einem Hintergrund abhängen. |
| 50 | Glass Chips | V | bewusst nicht | – | nicht bauen | Die Pillen sind flach (`chipClass`), Glas darauf brächte Kontrastprobleme im hellen Theme. |
| 51 | Glass Accent Badge | V | bewusst nicht | – | nicht bauen | `src/primitives/Badge.tsx` bleibt flach mit Tonfarbe; Glas würde Gewinn/Verlust-Töne verwässern. |
| 52 | Glass Numbered Panel | V | bewusst nicht | – | nicht bauen | Nummerierte Schritte gibt es im Handelsplan als einfache Leiste, ein Glaspanel brächte keinen Gewinn. |
| 53 | Glass Contact Card | V | bewusst nicht | – | nicht bauen | Keine Kontaktkarte in der App (siehe Nr. 29). |
| 54 | Media Card Hover | V | vorhanden | `src/journal/screenshots/ShotThumb.tsx`, `src/views/setups/SetupCard.tsx` | bleibt | Screenshots und Setup-Karten reagieren beim Überfahren (grau zu Farbe, Notch-Scheibe, leichte Neigung); Icon-Pille und Bildzoom der Vorlage fehlen (Nr. 55, 56). |
| 55 | Icon-to-Label Pill | V | vorhanden | `src/app/Dock.tsx` (`DOCK_CONFIG`, Beschriftung steigt auf), `src/app/Sidebar.tsx` (Namen beim Blick) | bleibt | Symbole zeigen ihren Namen erst bei Absicht, im Dock als aufsteigende Beschriftung, in der Seitenleiste mit dem Öffnen. Runde 12: in der schmalen Leiste tragen Zeilen und Fußknöpfe zusätzlich `aria-label` und Tooltip (`title`), der Tooltip nur, solange die Namen nicht offen sind (offen sagen es die Wörter selbst). |
| 56 | Image Zoom Card | V | offen | – | später bauen | Ein leichter Zoom im Rahmen der Screenshot-Kachel wäre eine natürliche Ergänzung zur Farbe beim Überfahren, ist aber nirgends gebaut. |
| 57 | Frosted Hover Veil | V | neu eingebaut | `src/primitives/Card.tsx` (Frost-Schleier, Zeile um 290) | bleibt (nur reiche Seiten) | Ein weicher Schleier und eine Lichtkante oben legen sich beim Überfahren mit der Maus auf die Karte (nur Deckkraft). |
| 58 | Sticky Stacking Cards | V | bewusst nicht | – | nicht bauen | Gestapelte, kleiner werdende Karten würden Zahlen verdecken, die man vergleichen will. |
| 59 | Draggable Widget Grid | R | vorhanden | `src/motion/pulse/WidgetGrid.tsx` (Cockpit „Anordnen“ `src/views/cockpit/CockpitView.tsx`, Markt-Kacheln `src/views/overview/MarketLive.tsx`) | bleibt | Halten zum Anheben, Ziehen, Werfen und Einrasten laufen im Cockpit, in den Markt-Kacheln und in der Regelliste. |
| 60 | Notched Project Card | R | vorhanden | `src/motion/pulse/NotchedFrame.tsx` (`src/views/setups/SetupCard.tsx`, `src/journal/screenshots/ShotThumb.tsx`) | bleibt | Karten mit Kerbe tragen Setups, Screenshots und Tarife. |
| 61 | Product Timeline | R | vorhanden | `src/motion/pulse/MilestoneRail.tsx` (`src/views/wachstum/GoalCard.tsx`, `src/journal/ui/FillsTimeline.tsx`) | bleibt | Die Leiste zeichnet sich Stück für Stück bei Zielen, Ausführungen und im Rundgang. |
| 62 | In-Page Product Mockup | V | bewusst nicht | – | nicht bauen | Die App ist das Produkt; ein nachgebautes Fenster als Bild gäbe es nur auf einer Werbeseite, die es hier nicht gibt. |
| 63 | Uiverse Cards | R | nicht prüfbar | – | Original anfordern | Der Uiverse-Katalog lag nie vor, die eigene `Card` (`src/primitives/Card.tsx`) ist nicht dagegen geprüft. |
| 64 | Cards Shuffle | N | bewusst nicht | – | nicht bauen | Nur der Titel eines Karussell-Bildes ist bekannt (`pulse-motion/references/motion-graphics.md`: „noch nicht gebaut“, Code nie gesehen); Karten austeilen gibt es (`CardSpread`), Mischen hätte keinen Zweck. |

### F. Text, Schrift

| Nr | Name | Q | Status | Stelle im Code | Entscheidung | Begründung |
|---|---|---|---|---|---|---|
| 65 | Staggered Blur Rise | V | vorhanden | `src/motion/Reveal.tsx`, `src/motion/Stagger.tsx` | bleibt | Karten und Dialoginhalte steigen aus leichter Unschärfe gestaffelt auf und enden bei `filter: none`. |
| 66 | Settle-Zoom Media | V | bewusst nicht | – | nicht bauen | Es gibt keine Hero-Bilder oder -Videos, die sich setzen könnten. |
| 67 | Animated Entrance System | V | vorhanden | `src/motion/Reveal.tsx` (`RevealGroup`), `src/motion/Stagger.tsx` | bleibt | Ein Vokabular für alle Eintritte; ohne Bewegung oder ohne Beobachter erscheint alles sofort, nie eine leere Seite. |
| 68 | Word-by-Word Blur | V | vorhanden | `src/views/setups/PageHeader.tsx` (`WORD_FROM`) | bleibt | Die Titelwörter steigen nacheinander aus 4 px Unschärfe auf. |
| 69 | Masked Line Pull-Up | V | neu eingebaut | `src/views/setups/PageHeader.tsx` (`PULL_CLIP`) | bleibt (nur reiche Seiten) | Auf reichen Seiten werden die Titelwörter aus einer Zeilenmaske hochgezogen. |
| 70 | Soft Word Rise | V | vorhanden | `src/views/setups/PageHeader.tsx`, `src/cloud/ui/AuthCard.tsx` | bleibt | Wörter heben sich 10 px auf `spring.enter`. |
| 71 | Character Cascade | V | vorhanden | `src/primitives/SplitText.tsx` (Abschnittstitel der Analyse), `src/motion/pulse/AsciiCascade.tsx` | bleibt | Buchstaben steigen einmal je Sitzung auf, Entschlüsseln gibt es für die Wortmarke. |
| 72 | Animated Shine Text | V | vorhanden | `src/motion/TextShimmer.tsx` | bleibt | Ein Lichtband läuft über kurze Ladetexte und pausiert außerhalb des Bildes. |
| 73 | Metallic Gradient Text | V | bewusst nicht | – | nicht bauen | Metallschrift senkt den Kontrast und passt nicht zur Plex- und Doto-Schrift der App. |
| 74 | Scramble Text | V | vorhanden | `src/motion/TextScramble.tsx` (16 Stellen, z. B. `src/views/overview/MarketPanel.tsx`) | bleibt | Entschlüsseln läuft an Stellen mit Aussage (Paar und Quelle, Codes, Vorschläge). |
| 75 | Hover Decode Text | V | offen | `src/motion/TextScramble.tsx` (Option `scrambleOnHover`, ungenutzt) | später bauen | Der Baustein kann es schon, aber keine Stelle schaltet es ein; sinnvoll nur für ein bis zwei Navigationswörter. |
| 76 | Typewriter Text | V | vorhanden | `src/motion/pulse/Typewriter.tsx`, `src/motion/fx/CoachStream.tsx` | bleibt | Getippt wird die Datenzeile im Intro, die Treffer-Zeile in Leerzuständen und die Antwort des Coaches. |
| 77 | Animated Caret | V | vorhanden | `src/motion/pulse/Typewriter.tsx`, `src/motion/fx/CoachStream.tsx` | bleibt | Der Cursor blinkt 500 ms an und 500 ms aus, ohne Zeilen umzubrechen; in der Coach-Antwort hört er nach dreimal auf. |
| 78 | Depth-of-Field Text | V | vorhanden | `src/motion/Reveal.tsx` (`REVEAL_FROM` mit Unschärfe), `src/views/setups/PageHeader.tsx` | bleibt | Texte und Karten werden beim Eintritt von unscharf zu scharf (ohne Unschärfe im Samsung-Modus). |
| 79 | Rotating Word Slot | V | bewusst nicht | – | nicht bauen | Wechselnde Wörter ohne Anlass lenken ab; echte Wertwechsel rollt schon `src/motion/TextRoll.tsx`. |
| 80 | Scroll Word Reveal | V | bewusst nicht | – | nicht bauen | Text, der sich erst beim Scrollen lesbar färbt, verschlechtert Lesbarkeit und Suchen im Text; die App hat keine Manifest-Absätze. |
| 81 | Scroll Character Reveal | V | bewusst nicht | – | nicht bauen | Gleicher Grund wie Nr. 80. |
| 82 | Giant Ghost Word | V | neu eingebaut | `src/motion/rich/PageAura.tsx`, `src/motion/rich/rich.css` (`ghost`, an 13 Seitenköpfen gesetzt) | bleibt (nur reiche Seiten) | Ein Geisterwort (7 % Tinte) steht ab 1100 px hinter der Kopfzeile; die Umriss-Wortmarke im Fuß (`DancingSvgWord`) gab es schon. |
| 83 | SVG Wordmark Assembly | V | offen | – | später bauen | Die Wortmarke im Kopf ist das Schriftzeichen ₿ und kein Pfad; gezeichnet werden nur die Navigationssymbole (Zusatzpunkt 2), ein aufgebautes Logo bräuchte erst einen Entwurf. |
| 84 | Count-Up Statistics | V | wiederhergestellt/verbessert | `src/motion/MotionNumber.tsx` (`countOnReveal`), `src/chart/CountText.tsx` | bleibt | Kennzahlen zählten schon beim ersten Sehen, Runde 10 zählt auch fertig formatierte Textzahlen und rollt bei Änderung. |
| 85 | Counter Preloader | V | bewusst nicht | – | nicht bauen | Ein Zählwerk als Ladebild wäre eine Verzögerung ohne Nutzen; Laden zeigt Platzhalter in Endgröße. |
| 86 | Number Roll / Odometer | V | wiederhergestellt/verbessert | `src/motion/RollingDigits.tsx`, `src/app/HeaderTicker.tsx` | bleibt | Den Zählwerk-Baustein gab es für den Live-Kurs; Runde 10 setzt auch den Kopfzeilen-Kurs darauf. |
| 87 | Words → Kinetic | V | neu eingebaut | `src/views/setups/PageHeader.tsx` (`PULL_CLIP`), `src/motion/fx/SplitFlap.tsx` | bleibt (nur reiche Seiten) | Sinngemäß: Wortzeilen schieben aus der Maske, in den Berichten klappen Zeichen wie eine Anzeigetafel. |
| 88 | Dancing Letters | R | vorhanden | `src/motion/pulse/DancingLetters.tsx` (Kopfzeile bei Hover, Fuß) | bleibt | Die Buchstaben der Wortmarke tanzen bei Hover. |
| 89 | Text ASCII Cascade | R | vorhanden | `src/motion/pulse/AsciiCascade.tsx` (Kopfzeile, `src/views/preise/PricingHero.tsx`, Intro) | bleibt | Die Wortmarke entschlüsselt sich ab dem ersten Zeichen. |
| 90 | Text Morphing | R | vorhanden | `src/motion/pulse/TextMorph.tsx` (`StatusPill`-Beschriftungen, `src/journal/filters/JournalFilterBar.tsx`) | bleibt | Beschriftungen gehen über statt zu springen. |
| 91 | Text Prism Split | R | vorhanden | `src/motion/pulse/TextPrism.tsx` (`src/views/overview/Hero.tsx`, `src/views/analyse/KennzahlenHero.tsx`) | bleibt | Das Prisma liegt nur mit Maus über der großen Netto-Zahl. |
| 92 | Pixel Text Fill | R | vorhanden | `src/motion/pulse/PixelTextFill.tsx` (`src/views/setups/LeadFill.tsx`) | bleibt | Seitenuntertitel füllen sich einmal je Sitzung mit rotem Funken. |
| 93 | Tactile Highlight | R | vorhanden | `src/motion/pulse/TactileHighlight.tsx` (13 Dateien) | bleibt | Schlüsselwörter bekommen eine Markierung mit Griff. |
| 94 | Text Animate | R | vorhanden | `src/motion/pulse/Typewriter.tsx` (Pack `text-animate`) | bleibt | Die getippte Zeile im Intro und in Leerzuständen stammt aus dieser Vorlage. |
| 95 | Glyph Portal | R | vorhanden | `src/motion/pulse/GlyphZoom.tsx`, `src/intro/portal.ts` (`src/social/ui/ShareSheet.tsx`, `src/views/cockpit/CockpitView.tsx`) | bleibt | Der Kameraflug in einen Buchstaben läuft im Intro, beim Teilen-Bild und bei neuen Cockpit-Widgets. |

### G. Scroll-Effekte, Seitenabschnitte

| Nr | Name | Q | Status | Stelle im Code | Entscheidung | Begründung |
|---|---|---|---|---|---|---|
| 96 | Viewport Staggered Reveal | V | wiederhergestellt/verbessert | `src/motion/Reveal.tsx` (52 Dateien, Runde 10: `wave`) | bleibt | Das Einblenden beim Sichtbarwerden gab es überall, Runde 10 gibt Kachelraster eine Diagonalwelle statt Zeile für Zeile. |
| 97 | Directional Corner Decoration | V | bewusst nicht | – | nicht bauen | Eckzierrat, der aus der Scrollrichtung hereinfährt, ist Dekoration ohne Aussage für Datenkarten. |
| 98 | Sticky Cinematic Stage | V | bewusst nicht | – | nicht bauen | Eine festgepinnte Bühne über viele Bildschirmhöhen kostet Rechenzeit und verhindert das schnelle Springen zwischen Abschnitten. |
| 99 | Split-Frame Parting | V | bewusst nicht | – | nicht bauen | Gehört zur Pinned-Bühne (Nr. 98) und hat ohne Fotos nichts, was sich teilen könnte. |
| 100 | Scroll Depth-of-Field | V | neu eingebaut | `src/motion/rich/core.css` (`.rich-depth`), `src/views/analyse/ui.tsx` | bleibt (nur reiche Seiten) | Abschnittstitel steigen beim Hereinscrollen 14 px auf und verlieren 2 px Unschärfe, rein über die Scroll-Zeitleiste ohne Skript. |
| 101 | Scroll Tint Transition | V | bewusst nicht | – | nicht bauen | Ein Farbwechsel des Hintergrunds je Abschnitt wäre ein zweites Farbsystem neben Hell/Dunkel. |
| 102 | Panel Slide-Over | V | bewusst nicht | – | nicht bauen | Seiten wechseln per Gleiten (`src/app/PageHost.tsx`); ein Hero-Panel, das sich über ein Bild schiebt, gibt es nicht. |
| 103 | Scattered Gallery | V | bewusst nicht | – | nicht bauen | Verstreute Bilder passen nicht zu Tabellen und Kennzahlen; Screenshots laufen im Reel (`src/journal/screenshots/ShotReel.tsx`). |
| 104 | Blend Outro | V | bewusst nicht | – | nicht bauen | Ein Überblendungs-Abspann am Seitenende hätte keinen Inhalt. |
| 105 | Pinned Heading | V | bewusst nicht | – | nicht bauen | Lange Seiten haben stattdessen die klebende Abschnittsleiste „Inhalt“ (`src/primitives/SectionNav.tsx`), die ohne gepinnte Überschrift auskommt. |
| 106 | Counter-Drifting Columns | V | bewusst nicht | – | nicht bauen | Gegenläufig driftende Spalten würden Zahlen beim Lesen bewegen. |
| 107 | Single-Element Parallax | V | bewusst nicht | – | nicht bauen | Scroll-Parallax bewegt Inhalt gegen den Blick; auf Daten-Seiten stört das. |
| 108 | Sticky Stacking Cards | V | bewusst nicht | – | nicht bauen | Doppelt zu Nr. 58, gleicher Grund. |
| 109 | Opposing Marquee Rows | V | bewusst nicht | – | nicht bauen | Einfache Laufbänder gibt es (`src/motion/pulse/Marquee.tsx`, Fuß, Preise, Community); gegenläufig und an den Scroll gekoppelt würden sie Ticker-Zahlen unlesbar machen. |
| 110 | 3D Tilted Text Crawl | V | bewusst nicht | – | nicht bauen | Ein schräg wegkriechender Text ist ein Film-Abspann und hat in einem Journal keinen Platz. |
| 111 | Parallax Strip Slider | R | vorhanden | `src/motion/pulse/StripWipe.tsx` (`src/views/markt/BoxChartCard.tsx`, `src/views/berichte/ReportHero.tsx`) | bleibt | Zehn Streifen lösen die alte Kurve beim Intervall- und Zeitraumwechsel ab. |
| 112 | Product Launch Hero | R | vorhanden | `src/motion/pulse/LaunchGrid.tsx` (`src/views/preise/PricingHero.tsx`, Rundgang) | bleibt | Der Aufbau mit Punktraster und fliegenden Karten steht auf Preise und im Einstieg. |
| 113 | Slanted Spread Hero | R | vorhanden | `src/motion/pulse/CardSpread.tsx` (`src/views/preise/PlanGrid.tsx`) | bleibt | Karten werden aus einem schrägen Stapel ins Raster ausgeteilt. |
| 114 | Reel Collage | R | vorhanden | `src/motion/pulse/ReelWindow.tsx` (`src/journal/screenshots/ShotReel.tsx`, `src/views/setups/StrategyBlock.tsx`) | bleibt | Harte Schnitte und eine zusammenklappende Zeile zeigen Screenshots und Beispiel-Setups. |

### H. 3D, Zeiger, besondere Interaktionen

| Nr | Name | Q | Status | Stelle im Code | Entscheidung | Begründung |
|---|---|---|---|---|---|---|
| 115 | Magnetic Hover | V | wiederhergestellt/verbessert | `src/primitives/Magnetic.tsx`, `src/motion/buttonMagnet.ts` | bleibt | Dieselbe Technik wie Nr. 19: Kopfzeile und Dock zogen schon, Runde 10 fügt den Zug für große Knöpfe reicher Seiten hinzu. |
| 116 | Pointer Parallax Layers | V | vorhanden | `src/primitives/HeroBackdrop.tsx` (Hero der Übersicht) | bleibt | Sinngemäß: Raster und Lichtfleck des Heros bewegen sich gegenläufig zum Zeiger; Foto-Ebenen gibt es nicht. |
| 117 | Spotlight Reveal | V | vorhanden | `src/primitives/Card.tsx`, `src/primitives/glowField.ts` | bleibt | Sinngemäß: ein Lichtfleck und ein Näherungsbogen folgen dem Zeiger über Karten (höchstens vier zugleich); eine Maske über zwei Bilder gibt es nicht. |
| 118 | Cursor Image Trail | V | bewusst nicht | – | nicht bauen | Eine Bilderspur hinter dem Zeiger hat keine Bilder, und sie würde Zahlen überdecken. |
| 119 | Exclusion Blend Cursor | V | bewusst nicht | – | nicht bauen | Ein Mischmodus über der ganzen Oberfläche kostet Rechenzeit und verändert Gewinn/Verlust-Farben. |
| 120 | Custom Cursor | V | bewusst nicht | – | nicht bauen | Ein eigener Zeiger ersetzt Systemverhalten und hilft weder Touch noch Screenreadern. |
| 121 | Orbiting Avatars | V | bewusst nicht | – | nicht bauen | Doppelt zu Nr. 32, gleicher Grund. |
| 122 | Sand Dissolve Transition | V | vorhanden | `src/motion/fx/DissolveOut.tsx` (`src/views/setups/ClassifyCard.tsx`, `src/exchanges/ui/SyncInbox.tsx`, `src/cloud/ui/PixelDissolve.tsx`) | bleibt | Sinngemäß: ein Pixelzerfall mit festen Zufallswerten statt SVG-Turbulenz, eingesetzt beim Entfernen von Zeilen und Karten, nicht als Bildwechsel. |
| 123 | Real 3D Model Hero | V | bewusst nicht | – | nicht bauen | Braucht WebGL und ein neues Paket, was Erstlade-Budget und Regel „keine neuen Abhängigkeiten“ verbieten; ein 3D-Objekt trüge keine Information. |
| 124 | Animated Shader Background | V | neu eingebaut | `src/motion/rich/PageAura.tsx`, `src/motion/rich/rich.css` | bleibt (nur reiche Seiten) | Sinngemäß ohne Shader: zwei sehr langsame Lichtflecke als CSS, die außerhalb des Bildes pausieren. |
| 125 | Pointer Chroma Blob | V | neu eingebaut | `src/motion/rich/PageAura.tsx` | bleibt (nur reiche Seiten) | Sinngemäß: ein Spotlight folgt der Maus hinter der Kopfzeile, ohne Farbbrechung und ohne WebGL. |
| 126 | Fluted Glass Shader | V | bewusst nicht | – | nicht bauen | Braucht einen Shader auf Bitmaps (schwer) und es gibt kein Bild, das er brechen könnte. |
| 127 | Cinematic Orbit Hero | R | vorhanden | `src/motion/pulse/OrbitSpread.tsx` (`src/views/coach/ProfileCard.tsx`), Intro | bleibt | Das Coach-Profil fächert sich zu einem Ring, den man mit ←/→ dreht. |
| 128 | Light and Depth | R | nicht prüfbar | – | Original anfordern | Original nie vorgelegen und kein Port mit diesem Namen im Code; was daran erinnert (Seitenlicht, Kartenkante), ist ohne Vorlage nicht zuordenbar. |
| 129 | Thinking Orbs | R | neu eingebaut | `src/motion/ThinkingOrb.tsx` (`ThinkingOrbCanvas.tsx`, `orbMath.ts`, `orbLoop.ts`) | bleibt | Der frühere Eintrag („kein Port im Code“) war seit Runde 11 veraltet: drei Punktbilder (Kugel, Wolke, Kreisbahn) als Ladezeichen, Referenz die Aufnahme „Thinking Orbs“ (libraries.dev, kein Quelltext). Der Voice Ring aus Runde 12 (Z7) ist mit der Rücknahme R3 wieder entfernt; alle Einbauorte zeigen die Punktbilder wie vorher. |
| 130 | Agent Trace | R | vorhanden | `src/motion/pulse/ScrubTimeline.tsx`, `src/chart/replay.ts`, `src/chart/EquityChart.tsx` | bleibt | Ziehbare Wiedergabe mit Spuren steht bei Kurve, Trades, Labor und Monte-Carlo-Läufen. |
| 131 | Glass Tilt | N | neu eingebaut | `src/primitives/Card.tsx` (`tilt`), `src/primitives/hoverTilt.ts` | bleibt (nur reiche Seiten) | Nur der Titel ist bekannt; sinngemäß neigt sich eine Karte um bis zu 3° zum Zeiger mit mitlaufendem Glanz (Glas gibt es nicht). |
| 132 | Globe Arcs | N | bewusst nicht | – | nicht bauen | Nur der Titel ist bekannt (Code nie gesehen), und die App hat keine Orts- oder Verbindungsdaten, die Bögen zeigen könnten. |
| 133 | Shape Morph | N | bewusst nicht | – | nicht bauen | Nur der Titel ist bekannt; eine Form, die sich verwandelt, trüge keine Aussage (Karte zu Dialog gibt es als `MorphCard`). |
| 134 | Grid Wave | N | neu eingebaut | `src/motion/Reveal.tsx` (`wave`), `src/motion/rich.ts` (`gridCell`), `src/motion/fx/HeatGridReveal.tsx` | bleibt (nur reiche Seiten) | Nur der Titel ist bekannt; sinngemäß laufen Kachelraster in einer Diagonalwelle ein, die Heatmap kaskadiert vom besten Feld. |
| 135 | Ribbon Twist | N | bewusst nicht | – | nicht bauen | Nur der Titel ist bekannt; ein verdrehtes Band ist reine Zierde. |
| 136 | Liquid Merge | N | bewusst nicht | – | nicht bauen | Nur der Titel ist bekannt; verschmelzende Tropfen haben keinen Datenbezug (der Flüssigkeitsmesser `LiquidGauge` zeigt Auslastung). |
| 137 | Phone Explode | N | bewusst nicht | – | nicht bauen | Nur der Titel ist bekannt; eine auseinanderfliegende Geräte-Zeichnung wäre ein Werbebild. |

### I. Video, Hintergründe, Motion Graphics

| Nr | Name | Q | Status | Stelle im Code | Entscheidung | Begründung |
|---|---|---|---|---|---|---|
| 138 | Cinematic Background Video | V | bewusst nicht | – | nicht bauen | Die App spielt kein Video; es würde Daten, Akku und Erstlade-Budget kosten und Zahlen hinterlegen. |
| 139 | Seamless Video Loop | V | bewusst nicht | – | nicht bauen | Setzt Hintergrundvideo voraus (Nr. 138). |
| 140 | Video Frame Art Direction | V | bewusst nicht | – | nicht bauen | Setzt Hintergrundvideo voraus (Nr. 138). |
| 141 | Edge Blend Scrim | V | vorhanden | `src/app/BottomFade.tsx` (Verlauf hinter dem Dock), Schatten der Kopfzeile in `src/app/Header.tsx` | bleibt | Sinngemäß: Verläufe schützen den Text unter Dock und Kopfzeile, ohne Video. |
| 142 | Progressive Bottom Blur | V | bewusst nicht | `src/app/BottomFade.tsx` (`EdgeBlur`, `BOTTOM_BANDS = []`), `src/app/Header.tsx` (`TOP_BANDS = []`) | nicht bauen | Der Baustein steht, die Bänder sind absichtlich leer (Leistung, „perf-01“: verlorene Frames im Scrollen 130 auf 58); er war seit dem ersten Commit (86b69dd) nie eingeschaltet. |
| 143 | Cursor Video Scrub | V | bewusst nicht | – | nicht bauen | Setzt Video voraus (Nr. 138). |
| 144 | Dual Video Scrub | V | bewusst nicht | – | nicht bauen | Setzt Video voraus (Nr. 138). |
| 145 | Scroll Video Scrub | V | bewusst nicht | – | nicht bauen | Setzt Video voraus (Nr. 138) und ist die schwerste Technik der Liste. |
| 146 | Boomerang Video | V | bewusst nicht | – | nicht bauen | Setzt Video voraus (Nr. 138). |
| 147 | Crossfade Video Switcher | V | bewusst nicht | – | nicht bauen | Setzt mehrere Videos voraus (Nr. 138). |
| 148 | Adaptive Text Tone | V | bewusst nicht | – | nicht bauen | Der Ton wechselt nur über Video; Schrift und Hintergrund folgen hier dem Theme (Hell/Dunkel). |
| 149 | Gradient → Flow | V | neu eingebaut | `src/motion/rich/PageAura.tsx`, `src/motion/rich/rich.css` | bleibt (nur reiche Seiten) | Sinngemäß: weich fließende Lichtflecke (26 und 34 s) hinter der Kopfzeile, nicht der Kegelverlauf der Vorlage. |
| 150 | Particles → Form | V | neu eingebaut | `src/motion/rich/EmptyArt.tsx` (`burst`), `src/motion/rich/art.css` | bleibt (nur reiche Seiten) | Sinngemäß: zwölf Punkte fliegen im Leerzustand zu einem Ring zusammen; ein Logo aus Partikeln gibt es nicht. |
| 151 | Rings → Orbit | V | bewusst nicht | – (Rücknahme R6: `orbit` aus `src/motion/rich/EmptyArt.tsx` entfernt) | nicht bauen | Die Kreisbahn in Leerzuständen („Noch kein Plan“, „Keine Muster“ …) hat der Nutzer eingekreist; wo `pickArt` sie wählte, steht jetzt das statische Punkte-∅ des EmptyState von vor `560adde5` (`dots`, kein laufendes Bild, gleiche 33-px-Flusshöhe). Das Coach-Profil (`OrbitSpread`) ist davon unberührt. |
| 152 | Line → Draw | V | wiederhergestellt/verbessert | `src/motion/fx/EquityDraw.tsx`, `src/primitives/Sparkline.tsx`, `src/motion/rich/EmptyArt.tsx` (`draw`) | bleibt | Linien zeichneten sich schon; Runde 10 fügt das Bild im Leerzustand und die atmende Platzhalter-Linie (`src/chart/ChartPlaceholder.tsx`) hinzu. |

### J. Weitere Designsysteme

| Nr | Name | Q | Status | Stelle im Code | Entscheidung | Begründung |
|---|---|---|---|---|---|---|
| 153 | Magic Primitives | R | nicht prüfbar | – | Original anfordern | Original nie vorgelegen und kein Port mit diesem Namen; ein Abgleich mit `BorderBeam` oder Rippeln wäre geraten. |
| 154 | Glass Look | R | nicht prüfbar | – | Original anfordern | Original nie vorgelegen. Seit Runde 13 haben Navigation, Knöpfe und Schalter ein eigenes Glas-Rezept (Zusatzpunkt Z16); Karten und Datenflächen bleiben ohne Glas (Nr. 48 bis 53). |
| 155 | Fintech Glass | V | bewusst nicht | – | nicht bauen | Ein Stil-Paket mit Glaskacheln und gedimmten Anfangswörtern, das neben der einen Designsprache (DESIGN.md) ein zweites System wäre. |
| 156 | Relay Lime | V | bewusst nicht | – | nicht bauen | Limettengelb als Handlungsfarbe widerspricht Signalrot als einziger Akzentfarbe (DESIGN.md, Farbrollen). |
| 157 | Air | R | nicht prüfbar | – | Original anfordern | Stil-Datei nie vorgelegen; als Stil ohnehin nicht Teil der einen Designsprache. |
| 158 | Apple España | R | nicht prüfbar | – | Original anfordern | Stil-Datei nie vorgelegen; als Stil ohnehin nicht Teil der einen Designsprache. |
| 159 | Apple Foldable | R | nicht prüfbar | – | Original anfordern | Stil-Datei nie vorgelegen; als Stil ohnehin nicht Teil der einen Designsprache. |
| 160 | Dala | R | nicht prüfbar | – | Original anfordern | Stil-Datei nie vorgelegen; als Stil ohnehin nicht Teil der einen Designsprache. |
| 161 | Factory | R | nicht prüfbar | – | Original anfordern | Stil-Datei nie vorgelegen; als Stil ohnehin nicht Teil der einen Designsprache. |
| 162 | Origin Financial | R | nicht prüfbar | – | Original anfordern | Stil-Datei nie vorgelegen; als Stil ohnehin nicht Teil der einen Designsprache. |
| 163 | Oryzo AI | R | nicht prüfbar | – | Original anfordern | Stil-Datei nie vorgelegen; als Stil ohnehin nicht Teil der einen Designsprache. |
| 164 | Slush | R | nicht prüfbar | – | Original anfordern | Stil-Datei nie vorgelegen; als Stil ohnehin nicht Teil der einen Designsprache. |
| 165 | Structured | R | nicht prüfbar | – | Original anfordern | Stil-Datei nie vorgelegen; als Stil ohnehin nicht Teil der einen Designsprache. |
| 166 | Superhuman | R | nicht prüfbar | – | Original anfordern | Stil-Datei nie vorgelegen; als Stil ohnehin nicht Teil der einen Designsprache. |

### K. Trading-Diagramme, Dashboard

| Nr | Name | Q | Status | Stelle im Code | Entscheidung | Begründung |
|---|---|---|---|---|---|---|
| 167 | Animated Fan Chart | V | wiederhergestellt/verbessert | `src/views/analyse/MonteCarloCard.tsx`, `src/views/analyse/fanDraw.ts`, `src/views/analyse/FanCursor.tsx`; Branchen-Trend `src/views/aktien/branchen/charts.tsx` | bleibt | Den Fächer gab es als Canvas; Runde 10 zeichnet auf reichen Seiten eine Szene (Bänder, 120 Linien, Median mit Glühen) und liest per Fadenkreuz ab. |
| 168 | Animated Percentile Bands | V | wiederhergestellt/verbessert | `src/views/analyse/fanDraw.ts`, `src/views/aktien/branchen/charts.tsx`, `src/views/timemachine/` (Fächer 90 und 50 %) | bleibt | Die Bänder 5, 25, 50, 75, 95 kommen aus allen Läufen und gab es im Fächer schon; Runde 10 malt sie auf reichen Seiten in die neue Canvas-Szene. |
| 169 | Chart Drawing Reveal | V | wiederhergestellt/verbessert | `src/chart/EquityChart.tsx`, `src/views/markt/TraderNetPlot.tsx`, `src/views/analyse/fanDraw.ts` | bleibt | Kurven wischen einmal von links ein; neu in Runde 10 sind Fächer und Top-Trader-Fläche. |
| 170 | Interactive Chart Crosshair | V | wiederhergestellt/verbessert | `src/views/analyse/FanCursor.tsx`, `src/views/markt/TraderNetPlot.tsx`, `src/views/aktien/branchen/charts.tsx` | bleibt | Fadenkreuz mit Zeiger, Touch und Pfeiltasten; Runde 10 ergänzt Fächer und Top-Trader-Karte. |
| 171 | Chart Hover Tooltip | V | vorhanden | `src/chart/tooltip.tsx` | bleibt | Ablesefeld mit Rand und Schatten an Kerzen und Kurven. |
| 172 | Animated Performance Counter | V | vorhanden | `src/views/overview/Hero.tsx` (`MotionNumber`, `TextPrism`) | bleibt | Die Netto-Zahl der Übersicht gleitet; die Startseite bleibt ohnehin unverändert. |
| 173 | Animated Status Stamp | V | neu eingebaut | `src/primitives/Badge.tsx` (`data-pill`), `src/styles/rich.css` | bleibt (nur reiche Seiten) | Ohne Vorlage gedeutet: Statuspillen rasten beim Erscheinen mit kleinem Überschwingen ein (0,88 zu 1,04 zu 1). |
| 174 | Staggered Dashboard Rows | V | wiederhergestellt/verbessert | `src/chart/rows.tsx` (`Rows`), `src/styles/rich.css`, `src/motion/Reveal.tsx` | bleibt | Karten stiegen schon gestaffelt auf; Runde 10 staffelt die ersten 12 Zeilen von Listen und Tabellen und hebt sie beim Überfahren. |
| 175 | Dashboard Theme Toggle | V | wiederhergestellt/verbessert | `src/app/CommandNav.tsx`, `src/app/ThemeCard.tsx`, `src/app/themeTransition.ts` | bleibt | Dasselbe wie Nr. 22 (Sonne/Mond, Kreis 620 ms). |
| 176 | Responsive Canvas Chart | V | wiederhergestellt/verbessert | `src/views/analyse/fanDraw.ts`, `src/views/markt/TraderNetPlot.tsx`, `src/views/aktien/branchen/charts.tsx` | bleibt | Canvas mit höchstens doppelter Pixeldichte, neu gemalt bei Größe und Theme; Runde 10 fügt zwei Flächen hinzu. |
| 177 | Simulation Approval Button | V | vorhanden | `src/views/labor/SideCards.tsx` (`ReferenceCard`, `celebrateRecord`) | bleibt | Ohne Vorlage gedeutet: „Als Vergleich übernehmen“ nach einem Labor-Lauf feiert die Übernahme mit Konfetti und Toast. |

## Frost F1 – „1.000 Varianten. Eine bleibt.“ (Zusatz, keiner der 177 Punkte)

Die Frost-Kristallisation des Prototyps (`prototypes/trading-journal-frost`, nur Konzept, simulierte Daten) ist im Labor als echte Strategiesuche gebaut; die Zeilen oben bleiben unverändert.

| Bewegung | Wo | Zustand |
|---|---|---|
| 1.000 Kurven werden gezeichnet, ein Scanner besucht jede Variante in ihrer echten Reihenfolge, der jeweils beste Score blitzt mint auf, der Rest tritt zurück (Eintritt ease-out, Austritt ease-in, nichts linear), die Siegerlinie wird dick und läuft gestrichelt in den Endtest-Bereich (20 %) | `src/views/labor/search/SearchCanvas.tsx`, `timeline.ts` (die Daten der Wiedergabe: `sceneOf`, `framePlan`, `flashSequence`) | neu eingebaut, Canvas ohne neue Abhängigkeit, eine endliche Wiedergabe von 7,2 s, kein Dauerloop |
| Fortschritt mit echter Zahl („412 von 1.000 geprüft“) | `StrategySearchSection.tsx` (`Busy`), Zahl aus dem Lab-Worker (`search-progress`) | neu eingebaut, höchstens ~8 Aktualisierungen je Sekunde |
| Ergebniskarte erscheint erst nach der Wiedergabe; Platz ist reserviert (Sichtbarkeit statt Einfügen, die Bühne hat feste Höhe) | `StrategySearchSection.tsx` | kein Layout-Sprung während der Wiedergabe |
| Reduced Motion (`useReducedFx`) und „Überspringen“: Endzustand sofort | `SearchCanvas.tsx` | geprüft in `tests/unit/views.labor.search.test.tsx` |

Belege, dass nichts erfunden ist: `tests/unit/views.labor.search.test.tsx` (die Szene hält dieselben Arrays wie das Ergebnis, die Blitze sind die Wechsel des laufenden Bestwerts, die gezeichneten Punkte liegen auf den Werten der Kurven). Die Wiedergabe zeigt eine fertig gerechnete Suche; sie ist eine Darstellung, kein Live-Rechnen.

## Runde 13 – Paket H: Scanner „Wer bricht aus?“ und die „Rechnung“ des Rechners (Zusatz, keiner der 177 Punkte)

Vorlage war der Prototyp `prototypes/scanner-risiko` (Konzept). Gebaut ist er mit den Tokens und Bausteinen der App; die Zeilen oben bleiben unverändert.
Bewusst NICHT übernommen: die 4,4 Sekunden lange Radar-Wiedergabe des Prototyps, die fertige Ergebnisse nacheinander „aufdeckt“ (eine vorgetäuschte
Rechenzeit), die Haptik (`navigator.vibrate`) und Mint als zweiter Akzent (erfüllt = Datenfarbe Grün, der eine rote Punkt bleibt Signalrot).

| Bewegung | Wo | Zustand |
|---|---|---|
| Zwölf Plätze bauen sich nacheinander auf (45 ms je Karte, ease-out, 14 px von unten); die Karte füllt sich, wenn IHRE Kerzen da sind (kein Abspielen) | `src/views/markt/breakout/breakout.css` (`bo-in`, `bo-fade`), `BreakoutSection.tsx` | neu eingebaut, nur CSS (opacity / transform), feste Kartenhöhe 232 px |
| Kürzel entschlüsselt sich einmal (`TextScramble`), die drei Gründe springen einzeln an (45 ms, Feder mit leichtem Überschwinger), der rote Punkt setzt sich auf den Schluss der Ausbruchskerze | `BreakoutSection.tsx`, `MiniCandles.tsx`, `breakout.css` (`bo-pop`) | neu eingebaut, vorhandener Baustein `src/motion/TextScramble.tsx` |
| Radar dreht nur, solange wirklich geladen wird; Zähler „Geprüft 7/12“ und „A+ / A“ laufen auf den echten Stand | `RadarSweep` (erklärte Ausnahme `radar-sweep`), `MotionNumber` | vorhandene Bausteine, kein Loop im Ruhezustand |
| Nach dem Lauf sortieren sich die Karten per Feder nach Note (`layout="position"`, `spring.layout`); was keinen Ausbruch hat, tritt zurück, die Karte mit den meisten Gründen bekommt Rand und Marke | `BreakoutSection.tsx`, `breakout.css` (`[data-done]`, `[data-best]`) | neu eingebaut, nur transform / opacity; keine Belohnung, kein Konfetti |
| Rechnung: Posten bauen sich nacheinander auf (45 ms), die Größe läuft mit `MotionNumber` auf den neuen Wert, Preisleiter und Hebel-Balken federn per transform | `src/views/risiko/CalcBill.tsx`, `bill.css` (`bl-in`) | neu eingebaut; feste Mindesthöhe (1096 px bei 390 px Breite, 722 px ab 640 px), der Platzhalter in `CalculatorCard.tsx` reserviert dieselbe |
| Reduzierte Bewegung (`prefers-reduced-motion` und die Einstellung „Reduziert“): Endzustand sofort, kein Sortierflug, kein Radar | `base.css` (Dauer 0), `useReducedFx` (`layout={false}`) | geprüft in `tests/e2e/breakout.spec.ts` („reduzierte Bewegung“) |

Layout: der Block hat in jedem Zustand dieselbe Höhe (`src/views/markt/breakout/reserve.ts`); `tests/e2e/layout-shift.spec.ts` misst den Lauf (Verschiebungen im Block ≤ 0,02, Höhe und alle zwölf Plätze unverändert) und das Nachladen der Rechnung.

## Was nicht belegt werden konnte

- **Die Originale der Quelle R** (46 Punkte, mit Port oder ohne): Die Dateien der Sammlung `pulse-motion` und der Kataloge (Uiverse, Magic UI, Hyper-Stack) liegen nicht im Bestand. Ein „vorhanden“ in R-Zeilen belegt nur, dass die App einen Port hat, nicht dass er der Vorlage gleicht.
- **Punkte, die nur als Titel bekannt sind** (Quelle N, 8 Punkte): Von „Glass → tilt“ bis „Phone → explode“ kennt auch `motion-graphics.md` nur die Titel eines Instagram-Bildes; Code und Werte der Vorlage wurden nie gesehen. Die Zeilen 131 und 134 sind deshalb sinngemäß gelesen, die übrigen sechs (64, 132, 133, 135 bis 137) stehen auf „bewusst nicht“.
- **Gedeutete Namen:** 173 (Animated Status Stamp) und 177 (Simulation Approval Button) stehen ohne Beschreibung im Inventar.
- **Pixelvergleich Übersicht und Cockpit, Budgets, Tests:** hier nicht neu gemessen, gebaut oder ausgeführt (ausgeführt wurde nur `tests/unit/docs.animationenMatrix.test.ts`); die Angaben stammen aus den READMEs und dem Budget-Skript im Zweig.
- **Echte Geräte:** Bewegung und Ruckeln auf Handy und Tablet sind nur über die Messwerte in den Commits belegt.

## Runde 13 – Paket B (Berichte: Review-Karte, Heute abschließen, Frag dein Journal)

Stand 2026-11-26. Maßstab war die Frost-Vorlage (Review-Karte, Tagesabschluss, „Frag dein Journal“); gebaut mit unseren Tokens (einfarbig, Signalrot als einziger Akzent, Gewinn / Verlust nur als Datenfarbe, erledigter Prozess wird **hell**, nicht grün). Alles im Lazy-CSS der Berichte-Seite (`src/views/berichte/frost.css`); Startseite, Cockpit und „Trade eintragen“ sind nicht berührt. Zeilen Z11 bis Z13 oben gelten weiter, mit diesen Änderungen:

- **Aufbau nacheinander (45 ms je Schritt):** ein Schalter für alle drei Karten – `useSeen` (`FrostPanel.tsx`) setzt `data-in`, sobald die Karte zum ersten Mal zu 10 % zu sehen ist (nicht beim Einhängen unter dem Falz); die Teile tragen `.fr-st` mit `--i`. Review-Karte: das Wort „REVIEW“ steigt Buchstabe für Buchstabe (0,9 s ease-out, 45 ms versetzt), danach die Karte (0,9 s Feder), dann ihre sieben Teile. „Heute abschließen“ / „Frag dein Journal“: Kopf, Zeile, Liste, Knopf, Punkte nacheinander.
- **Reduced Motion:** kein Weg, keine Staffel – ein kurzes Überblenden (0,2 s, `frost.css` letzter Block; überschreibt gezielt die 0-Dauer aus `base.css`).
- **Kein Lader ohne Arbeit:** die frühere halbe Sekunde „Schimmer“ vor der Antwort ist entfernt (keine vorgetäuschte Rechenzeit).
- **Hintergrund der Review-Karte:** je abgeschlossenem Trade ein Balken vom kumulierten Ergebnis davor zum Ergebnis danach (echte Zahlen, keine erfundenen Kerzen), der Eintrag auf dem Bildschirm ist der helle; beim Blättern blendet nur die Deckkraft um (0,4 s).
- Belege: `tests/unit/views.frost.test.tsx`, `tests/e2e/frost-f2.spec.ts`, `tests/e2e/berichte-funktion.spec.ts`, `tests/e2e/layout-shift.spec.ts` (Berichte). Grenze: Bewegung auf einem echten Tablet nicht gesehen, nur im Chromium der Testumgebung.

## Runde 14 – Glas-Fenster

Stand 2026-11-27. Alles, was aufklappt, ist dieselbe Glasfläche – und ein Schalter stellt das flache Aussehen wieder her.

- **Ein Baustein** (`src/styles/shell-motion.css`): `.glass-panel` (Milchglas: Unschärfe 22 px, Sättigung 160 %, Tönung 80 % dunkel / 90 % hell, Lichtkante oben, Schatten innen unten, dünner Lichtrand `--gl-rim`, weiches Farblicht aus dem Akzent 10 % / 6 %), `.glass-bar` (stehender Kopf / Fuß im Fenster), `.glass-chip` (Pille, Kachel), `.gp-mark` (verblasste Großziffer – nur beim Schritt des Einrichtungs-Assistenten und der Einführung). `data-gp="sm"` (Auswahlliste, Autocomplete, Suchfeld-Liste): in Chromium zusätzlich die Linse `#lgd`. `data-gp="full"` (Menü ab 768 px, bildschirmfüllend): dieselbe Fläche **ohne** Unschärfe, Tönung 97 % – eine vollflächige Unschärfe kostete beim Einwischen jedes Bild (gemessen Ø 95 ms je Bild statt 27).
- **Wo:** Menü (`CommandNav`, beide Rahmen; „Mehr“ am Handy ist dasselbe Blatt), Assistent und alle 40 Blätter (`motion/Sheet`), `MorphDialog`, Trade-Details, Suche (`GlobalSearch`), `MorphSelect`, `Autocomplete`, Liste des Suchfelds, die shadcn-Flächen in `src/ui` (Dialog, Popover, Select, Dropdown). Die Seitenleiste behält ihr Glas aus Runde 10 unverändert. Ein „Konto-Menü“ gibt es in der App nicht (Konto ist eine Seite). Anmelde-, Bezahl- und Bestellfenster gehören zu Paket GF2.
- **Öffnen / Schließen:** die Bewegung der Fenster bleibt (Blatt federt, Dialog wächst aus der Karte, Menü wischt schräg mit roter Haarlinie, Inhalte gestaffelt); neu ist nur das Farblicht, das beim Öffnen einmal ein Stück wandert (900 ms, sanft auslaufend; ohne Bewegung steht es). Suche mit Glas: statt des vollen roten Vorhangs (er schiene durch) läuft die rote Haarlinie des Menüs vor der Fläche her; flach bleibt der Vorhang.
- **Schalter „Glas-Look: Glas · Flach“** (Einstellungen › Darstellung, `src/motion/glass.ts`, `src/app/glassSync.ts`): `settings.glass` (`"on"` | `"off"`, fehlt = `"on"`) im Einstellungs-Speicher – wandert mit Sync, Backup und Import; ein Spiegel in `localStorage` (`tj2-glass`) setzt `html[data-glass]` vor dem ersten Bild. Alle Glas-Regeln stehen unter `html[data-glass="on"]` und ohne Ebene; die flachen Klassen der Fenster stehen unverändert im Markup, „Flach“ ist also genau das bisherige Aussehen. „off“ nimmt auch das Glas aus Runde 13 zurück: Rand, Fläche und Lichtkante von `.glass` wie davor, keine Linse (`data-lg` fällt weg), keine Perle am Schalter, Meldung und Tooltip deckend. Nicht exakt wie davor: der Tooltip war halb durchscheinend mit 4 px Unschärfe (jetzt deckend), der Griff eines Blatts behält seinen kleinen Glanz, und die Übergangsdauer der Knöpfe bleibt die neue.
- **Von selbst „Flach“:** `data-safe-fx` (Samsung Internet), `prefers-reduced-transparency`, `prefers-contrast: more`, `forced-colors`, kein `backdrop-filter` – die Wahl bleibt gespeichert, die Einstellung sagt es.
- **Lesbarkeit:** kleine graue Schrift (`text-faint`) wird auf Glas eine Stufe kräftiger (`--color-mute`). Gemessen am hellsten bzw. dunkelsten Bildpunkt der leeren Glasfläche über Trades, Übersicht und Einstellungen: dunkel `mute` ≥ 4,76 : 1, hell `mute` ≥ 6,14 : 1, Fließtext ≥ 11 : 1; axe ohne Befund (Assistent, Menü; hell und dunkel; 390 und 1440).
- **Messung** (eigener Build, Chromium ohne Grafikkarte, je 3 Läufe, Median; Eingabe → nächstes Bild / mittlere Bildzeit in den ersten 0,9 s), vorher (Basis `15d02515`) → Glas → Flach, 1692 × 978: Menü 192 → 88 → 88 ms / 38 → 27 → 27 ms (Glas hier ohne Unschärfe); Assistent 88 → 72 → 64 / 34 → 31 → 22; Tastenkürzel-Blatt 64 → 64 → 48 / 35 → 32 → 27; Trade-Details 176 → 120 → 80 / 48 → 45 → 34; Auswahlliste 144 → 96 → 120 / 49 → 38 → 38; Suche 56 → 72 → 80 / 29 → 32 → 26. 390 × 844: Menü 96 → 96 → 88 / 23 → 26 → 18; Assistent 88 → 72 → 80 / 17 → 19 → 18; Blatt 48 → 56 → 48 / 17 → 26 → 17; Trade-Details 128 → 104 → 128 / 20 → 31 → 18; Auswahlliste 96 → 96 → 88 / 26 → 26 → 18; Suche 56 → 48 → 48 / 17 → 21 → 19. Lesart: die Reaktion auf die Eingabe ist mit Glas nicht langsamer; die Bildzeit steigt am Handy bei Blatt und Trade-Details um 9–11 ms (Unschärfe unter einer bewegten Fläche, ohne Grafikkarte gerechnet). Die Streuung zwischen Läufen ist groß (einzelne Bilder 50–200 ms auch vorher).
- Belege: `tests/unit/motion.glass.test.ts`, `tests/e2e/glas-fenster.spec.ts`. Grenze: auf einem echten Gerät nicht gesehen; die Aufnahmen des Nutzers wurden in diesem Paket nicht erneut Bild für Bild ausgewertet.

## Runde 14 – Glas-Zahlung (Bezahlfenster, Anmeldefenster, Blätter der Kaufstrecke; Zusatz, keiner der 177 Punkte)

Stand 2026-11-27. Ablauf, Zeiten, Kurven und alle Pflichttexte der beiden Fenster sind **unverändert** (`src/motion/vorbild.ts`, `payMotion.ts`, `authBand.ts` nicht berührt): die Karte wendet bei der Prüfziffer (290 ms), fliegt in die Mitte (300 ms), „Bezahlt“ / „Testphase läuft“ steht nur nach der Bestätigung des Servers, der Fehlerfall fliegt zurück. Geändert ist das **Material**, und es ist **zuschaltbar**: jede Glas-Regel steht unter `html[data-glass="on"]` (Einstellung „Glas“ / „Flach“ aus dem Paket der Shell); ohne das Attribut und mit `"off"` sehen die Fenster aus wie vorher (Bildvergleich gegen den Stand davor: ruhende Zustände 0 abweichende Pixel).

- **Bezahlfenster (`payWindow.css`, Glas-Schicht am Dateiende):** das Fenster ist EINE schwebende Milchglas-Fläche – `backdrop-filter: blur(26px) saturate(1.6)` nur am Fensterkörper, nur im Querformat, nur solange es offen ist; die Abdunklung bleibt eine Volltonfläche. Links oben ist das Glas dünn (dort liegt die Karte, darunter ein weiches Licht in der Akzentfarbe), zum Text hin fast deckend. Die Formularseite ist eine ruhige Milchglas-Tafel im Glasrahmen, Übersicht und Felder tragen Lichtkante (`--gw-rim`) und Dicke (`--gw-in`). Auf dem Handy (ganzer Bildschirm) gibt es keinen Filter.
- **Zahlungskarte:** matt, anthrazit (wie eloxiertes Metall): feine Körnung aus einem kleinen SVG-Rauschen als Kachel (einmal gerastert – kein Filter, kein Blur zur Laufzeit), ein einziger weicher Lichtstreif, hauchdünne Lichtkante, dunkle Lippe als Dicke, geprägte Mono-Schrift (Schatten oben, Lichtkante unten); Rückseite mit mattem Magnetstreifen, matter Unterschrift- und Prüfziffer-Fläche. Der Glanz beim Autorisieren ist auf der matten Fläche breit und weich (20 % statt 85 % Weiß); Takt (alle 500 ms, 200 ms Lauf) wie gemessen. Marke weiter live aus dem Kartenfeld.
- **„Bezahlt“:** ein ruhiger Schein in der Erfolgsfarbe, der hinter der Karte hervorkommt (Fläche, Rand, Abrisslinie über dem Knopf); er blendet in 420 ms ein – keine Bewegung, kein Konfetti. Nur im Zustand `confirmed`.
- **Anmeldefenster (`authWindow.css`):** die Karte liegt in einem Rahmen aus Milchglas (`.aw-frame::before`, `blur(22px) saturate(1.6)`, mit Akzentlicht in einer Ecke – die einzige Unschärfe dieses Fensters außer der kleinen Schließen-Pille). Die Formularhälfte bleibt **deckend**: der schwebende Feldname in Akzentfarbe hat auf Papier 4,5 : 1 und auf jedem dunkleren Grund weniger. Das Band ist dunkles Glas (Glanz, schräger Lichtstreif, helle Innenkanten); der Band-Lauf (900 ms) ist unberührt.
- **Blätter der Kaufstrecke (`purchase.css`):** `.pay-glass` / `.pay-sheet` als Milchglas derselben Familie (18 / 22 px, Sättigung 150 / 160 %), Lichtkante oben.
- **Rückfälle:** `data-safe-fx` (Samsung Internet), kein `backdrop-filter`, weniger Transparenz, mehr Kontrast, erzwungene Farben → dieselben Flächen deckend, ohne Filter (stehen in der Glas-Schicht, auch wenn die App das Attribut dann zentral auf „off“ setzt). Reduced Motion: wie bisher Überblenden; die Glas-Schicht bringt keine Bewegung außer dem Einblenden des Scheins.
- **Mit der Glas-Schicht korrigiert (nur dort):** die Zeilen des Formulars stehen enger (`--pw-top-g`), damit Vertrauenszeile, Hinweis und „Tarif im Detail“ ohne Rollen in die Spalte passen (vorher unter dem Falz); „Heute fällig“ klebt am Fuß der Übersicht (vorher bei Testphase / Sitzen unter dem Falz); auf dem Handy steht der Status unter der gehobenen Karte (vorher lag der Haken auf der Karte); der Schließen-Knopf des Handy-Fensters ist in Tintenfarbe sichtbar.
- Belege: `tests/unit/billing.glassWindows.test.tsx` (17), `tests/e2e/kaufstrecke.spec.ts` („Bezahlfenster Glas / Flach“, axe dunkel + hell auf Glas), `tests/e2e/auth-b.spec.ts` („Glas / Flach“), `tests/e2e/showroom.spec.ts` (Fuß passt, Status unter der Karte, kein Schein im Fehlerfall). Grenze: auf einem echten Tablet nicht gesehen, nur im Chromium der Testumgebung; mit echtem Stripe-Schlüssel wurden die Felder nur geladen, fokussiert und leer abgeschickt (keine Kartennummer getippt, nichts an Stripe gesendet).

## Runde 15 – Rückmeldung aller Anklickbaren (Zusatz, keiner der 177 Punkte)

Stand 2026-12-03. Auftrag: „alles Andrückbare animieren“. Statt jedes Element einzeln anzufassen, gibt es **eine** Rückmeldungs-Familie; gemessen wird sie an berechneten Stilen, nicht an Klassennamen.

**Wie gemessen wurde** (`tests/e2e/feedbackAudit.ts`, Spec `tests/e2e/rueckmeldung-anklickbare.spec.ts`): Produktions-Build, alle 19 Seiten, dazu Menü, Suche, Trade-Editor, Trade-Details, Assistent, eine geöffnete Auswahlliste, das Tor (Konto erstellen) und ein Rechtstext. Anklickbar = `button`, `a[href]`, `summary`, Rollen `button · tab · menuitem · switch · checkbox · radio · option · link`, Beschriftung mit Kästchen, dazu alles, was nur über den Zeiger-Cursor als klickbar erkennbar ist (Zeilen, Formen im SVG). Je Element: Ändert sich der berechnete Stil (Element, `::before`/`::after`, erste Nachfahren) bei `:active` (per DevTools-Protokoll erzwungen), bei einem echten `pointerdown`, bei `:focus-visible`, bei `:hover` (erzwungen und – für Hover, den ein Skript spielt – mit einem Zeiger, der nacheinander jedes Element betritt)? Gelesen wird der fertige Zustand (alle angestoßenen Übergänge sind zu Ende). Die Schale (Seitenleiste, Kopfzeile) zählt auf jeder Seite mit.

| Ansicht | Anklickbare | ohne Druck-Rückmeldung vorher → nachher | ohne Fokus-Rückmeldung vorher → nachher | ohne Hover-Rückmeldung vorher → nachher |
|---|---|---|---|---|
| Galaxy Tab 1692×978 (Finger) | 2316 | 1580 → 0 | 0 → 0 | – (kein Zeiger) |
| Telefon 390×844 (Finger) | 1788 | 922 → 0 | 0 → 0 | – (kein Zeiger) |
| Desktop 1440×900 (Maus) | 2316 | 1523 → 0 | 0 → 0 | 638 → 8 (benannt in `HOVER_OPEN` der Spec: Text-Verweise ohne Fläche, die gewählte Listenzeile, eine Glas-Kachel bei „Flach“) |

**Lücken-Liste vorher (ohne Druck-Rückmeldung, größte Gruppen; Zahl = Vorkommen über alle Seiten, Galaxy Tab):**

| Datei | Selector | Typ | Anzahl |
|---|---|---|---|
| `src/app/Sidebar.tsx`, `SidebarParts.tsx` | `a.sb-row`, `[data-testid=sidebar-legal · sidebar-night · sidebar-user · sidebar-toggle]` | Navigationszeile, Symbolknopf, Schalter | 361 + 76 |
| `src/views/analyse/HeatmapCard.tsx` | `[data-testid=heat-cell]` | Kalender-/Rasterzelle | 168 |
| `src/primitives/SectionNav.tsx` | `button.relative.inline-flex.min-h-8` | Reiter der Abschnittsleiste | 72 |
| `src/views/labor/ui.tsx` | `button[role=radio].min-h-9.rounded-full` | Chip (Auswahl) | 69 |
| `src/views/funktionen/FeatureRow.tsx`, `src/app/FeatureLinks.tsx` | `button.inline-flex.gap-1.underline` | Text-Knopf mit Pfeil | 27 |
| `src/app/Header.tsx`, `DisplayActions.tsx`, `LocalModeBadge.tsx`, Assistent-Knopf | `button.tap…`, `[data-testid=assistant-button · local-badge]` | Kopfzeilen-Knöpfe | 73 |
| `src/app/CommandNav.tsx` | `a.cmdnav-link.glass-chip` | Menüeintrag | 19 |
| `src/views/termine/TermineCard.tsx`, `analyst/ThesisPanel.tsx` | `button.touch-hit.grid.w-full` | Zeile mit Klick | 15 |
| `src/views/markt/SimilarCard.tsx`, `TrendStructureCard.tsx` | `button.num.min-h-8.rounded-full` | Chip (Zeitebene) | 14 |
| `src/primitives/Fold.tsx` und einfache `<summary>` | `summary.cursor-pointer` | Aufklapper | 34 |
| `src/views/markt/breakout/BreakoutSection.tsx`, `funktionen/GroupTile.tsx`, `preise/PlanComparison.tsx`, `berichte/ArchiveCard.tsx`, `markt/SimilarCard.tsx` | `[data-testid=breakout-card · funktionen-tile · compare-group-toggle · report-archive-row · similar-hit]` | Karte / Zeile mit Klick | 51 |
| `src/views/insights/*` (EdgeScore, Mistakes, Discipline, Calendar) | `button.grid.min-h-11.w-full…`, `g.cursor-pointer`, `div[role=option]#heat-…` | Zeile, SVG-Form, Kalenderzelle | ≈ 330 |
| `src/cloud/ui/AuthFields.tsx` | `.aw-check` (unsichtbares Kästchen über dem gezeichneten) | Checkbox | 2 |

Das vollständige Inventar je Ansicht liegt als JSON beim Lauf (`FEEDBACK_DUMP=<Ordner>`).

**Die Familie (eine Stelle je Zustand):**

- **Druck – `src/motion/pressFeedback.ts`** (ein passiver Zuhörer am Fenster, in `main.tsx` eingehängt): das gedrückte Element sinkt per Web-Animation auf der Einzel-Eigenschaft `scale` ein (110 ms, `cubic-bezier(0.2, 0, 0, 1)`) und federt beim Loslassen zurück (Feder 700 / 30 als `linear()`-Kurve, ein kleiner Überschwinger, ≈ 0,3 s). Tiefe nach Größe: Chip / Symbolknopf 0,94 · Knopf, Reiter, Zeile 0,97 · Karte, breite Zeile 0,985. Ein Tipp, der kürzer ist als das Einsinken, zeigt trotzdem den ganzen Druck (mindestens 80 ms). Finger auf Karte / breiter Zeile: der Druck wartet 70 ms – beginnt ein Rollen, erscheint er gar nicht. Tastatur: Leertaste hält, Eingabetaste pulst. Text-Links im Fließtext, Formen im SVG und „Bewegung reduzieren“: Deckkraft 0,62 statt Bewegung. Nie: deaktivierte Elemente, Schieberegler, Tippfelder, Flächen über 45 % des Fensters (Abdunklung), `data-press="off"`. Spielt ein Element seinen Druck selbst (Motion `whileTap` schreibt `scale` in den Stil), tritt der Zuhörer in den ersten Bildern zurück – nichts sinkt doppelt. Kein React-Zustand, kein Layout, keine Stil-Neuberechnung der Seite.
- **Hover (nur Zeiger) – `controls.css`, Ebene `base`:** jede anklickbare Fläche bekommt eine Lichtkante oben und einen Hauch Schleier in der Tinte des Themas (`--gl-ink`); wer einen eigenen Schatten setzt, behält ihn. Schalter: die Perle wird matter. SVG-Formen: Deckkraft.
- **Fokus – `base.css`:** der Ring blendet weich ein (`fx-ring`, 160 ms; Knöpfe mit Ring-Schatten hatten ihren Übergang schon).
- **Hauptaktion – `primitives/Button.tsx` + `controls.css`:** Glas an: ein weicher Schein in der Akzentfarbe folgt dem Finger / Zeiger (`--lx`, `--ly` auf der Welle-Ebene); Glas aus: nur der ruhige Farbwechsel. Mit „Bewegung reduzieren“ quetscht der Knopf nicht mehr (vorher skalierte Motion trotzdem auf 0,97), die Deckkraft wechselt.
- **Pfeil am Ende – `primitives/Go.tsx` (`goLabel`) + `.fx-go`:** der Pfeil von „Alle ansehen →“, „Alle Trades mit dieser Grundlage →“, „Zum Einstiegs-Check →“, „Plan erstellen →“, der Verweise der Funktionen-Seite und des Menü-Finders rückt beim Überfahren 3 px, beim Drücken 4 px vor.
- **Doppeltipp:** `touch-action: manipulation` am Dokument (kein Doppeltipp-Zoom, kein Klickverzug), keine Textmarkierung auf `summary`, Rollen-Knöpfen, Optionen und Zeilen mit Klick.
- **Schon vorhanden und unverändert wiederverwendet:** Ladezustand ohne Breitenwechsel, Haken-Morph, einmaliges Schütteln (`Button`), gleitender Marker (`Segmented`, `SectionNav`), Daumen mit Feder und Druckverbreiterung (`Switch`), Haken zeichnet sich (`CheckboxRow`, `.fx-chip`), gleitende Hover-Platte (`HoverPill`, `hoverRect`).

**Geprüft:** `tests/e2e/rueckmeldung-anklickbare.spec.ts` (Galaxy Tab, Telefon, Desktop): alle Seiten und Flächen ohne Lücke bei Druck und Fokus; sechs Beispiele mit echtem Zeiger (Primärknopf, Chip, Karte, Segmented, Schalter, Menüeintrag) sinken auf die Tiefe ihrer Stufe und stehen danach wieder in Ruhe, mit „Bewegung reduzieren“ wechselt nur die Deckkraft, der Fokusring erscheint mit der Tastatur; ein kurzer Finger-Tipp spielt Druck und Rückfederung, Layoutverschiebung 0. `tests/unit/motion.pressFeedback.test.ts` (16), `tests/unit/primitives.go.test.tsx` (4). `tests/e2e/controls-inp.spec.ts` um zwei Fälle ergänzt (Stern, Schalter).

**Reaktionszeit (Event Timing, je drei Läufe, ms; gemessen während ein anderer Auftrag die Maschine mitbenutzte – die Streuung ist entsprechend):**

| Element [Ansicht] | vorher | nachher |
|---|---|---|
| Auswahlliste (Feld antippen) [desktop] | Median 80/72/104 · schlechteste 96/104/128 · längste Aufgabe 69/0/50 | Median 88/96/88 · schlechteste 104/120/136 · längste Aufgabe 59/66/60 |
| Button (Sekundär, groß) [desktop] | Median 56/72/72 · schlechteste 104/88/80 · längste Aufgabe 0/0/0 | Median 56/64/64 · schlechteste 96/80/80 · längste Aufgabe 0/0/0 |
| Chip (gewählt wechseln) [desktop] | Median 24/24/16 · schlechteste 88/96/104 · längste Aufgabe 0/0/0 | Median 72/56/56 · schlechteste 96/120/104 · längste Aufgabe 0/0/0 |
| Kopieren-Knopf [desktop] | Median 104/104/136 · schlechteste 160/136/168 · längste Aufgabe 0/0/0 | Median 120/136/120 · schlechteste 128/208/184 · längste Aufgabe 51/0/0 |
| Schalter [desktop] | Median 264/256/264 · schlechteste 344/392/288 · längste Aufgabe 123/78/73 | Median 312/264/256 · schlechteste 376/288/288 · längste Aufgabe 101/76/77 |
| Segmented (Grundlagen-Filter) [desktop] | Median 168/160/144 · schlechteste 200/200/192 · längste Aufgabe 52/0/0 | Median 160/160/160 · schlechteste 224/192/216 · längste Aufgabe 0/61/55 |
| Stern (Funktionen merken) [desktop] | Median 64/64/72 · schlechteste 72/104/104 · längste Aufgabe 0/0/0 | Median 64/72/96 · schlechteste 72/112/120 · längste Aufgabe 0/0/0 |
| Zeile zum Aufklappen (Preise, Fragen) [desktop] | Median 120/192/200 · schlechteste 216/224/256 · längste Aufgabe 0/0/0 | Median 200/200/224 · schlechteste 248/256/280 · längste Aufgabe 0/0/0 |
| Auswahlliste (Feld antippen) [tablet] | Median 104/88/88 · schlechteste 120/120/104 · längste Aufgabe 50/0/60 | Median 80/80/88 · schlechteste 120/96/96 · längste Aufgabe 66/62/0 |
| Button (Sekundär, groß) [tablet] | Median 128/96/88 · schlechteste 160/104/120 · längste Aufgabe 50/0/0 | Median 80/80/72 · schlechteste 88/88/80 · längste Aufgabe 0/0/0 |
| Chip (gewählt wechseln) [tablet] | Median 48/32/40 · schlechteste 224/104/112 · längste Aufgabe 78/0/0 | Median 64/64/72 · schlechteste 72/96/80 · längste Aufgabe 0/0/0 |
| Kopieren-Knopf [tablet] | Median 96/96/72 · schlechteste 144/104/144 · längste Aufgabe 56/0/0 | Median 80/88/80 · schlechteste 104/96/112 · längste Aufgabe 0/0/0 |
| Schalter [tablet] | Median 264/232/264 · schlechteste 280/264/296 · längste Aufgabe 95/58/63 | Median 248/248/272 · schlechteste 296/288/280 · längste Aufgabe 109/94/69 |
| Segmented (Grundlagen-Filter) [tablet] | Median 208/168/184 · schlechteste 344/208/256 · längste Aufgabe 146/52/83 | Median 176/160/168 · schlechteste 216/216/232 · längste Aufgabe 0/0/80 |
| Stern (Funktionen merken) [tablet] | Median 80/72/64 · schlechteste 80/96/80 · längste Aufgabe 0/0/0 | Median 80/80/80 · schlechteste 88/96/88 · längste Aufgabe 0/0/0 |
| Zeile zum Aufklappen (Preise, Fragen) [tablet] | Median 184/80/120 · schlechteste 280/248/184 · längste Aufgabe 0/0/0 | Median 88/80/80 · schlechteste 192/200/232 · längste Aufgabe 0/0/0 |

Lesart: vorher und nachher liegen im Rauschen beieinander; die schlechteste Reaktion der Elemente mit leichter Wirkung bleibt unter 200 ms. Beim Chip steigt der Median (Desktop 16–24 → 56–72 ms), weil der Druck jetzt schon beim `pointerdown` ein Bild zeichnet – vorher zeichnete erst der Klick. Über 200 ms liegen – **vorher wie nachher** – der erste Schalter der Einstellungen, der Grundlagen-Filter und die Fragen der Preise-Seite: die Zeit steckt in ihrer Wirkung (Neuaufbau der Karte), nicht im Druck; das ist offen und nicht Teil dieses Pakets.

**Bewusst nicht:** kein Konfetti, kein Dauer-Leuchten; kein Anheben (translate) beim Überfahren – Text bliebe sonst nicht pixelgenau stehen; keine Hover-Rückmeldung auf Touch-Geräten; Bezahl- und Anmelde-Logik unberührt (das Kästchen der Anmeldung antwortet über den globalen Druck). Erstlade-CSS 54,2 → 54,5 KiB (+0,3), Erstlade-JS 663,9 → 665,7 KiB.

**21st.dev-Vorbilder (Idee übernommen, nichts kopiert):** „Press Depth“ (ddoemonn) und „Tactile 3D Button“ (bidyut10) – sichtbares Einsinken nach Größe; „Magnetic Liquid Button“ (himansujha) – Licht am Zeiger; „Tweenly Elastic Switch“ / „Switch“ (kuratlielia) – Daumen dehnt sich beim Halten (bei uns vorhanden, bestätigt); „Animated Tabs“ (educalvolpz) – gleitender Marker (vorhanden); „Fluid Hover Highlight“ (educalvolpz) und „Shared Layout Background“ – gleitende Hover-Platte (vorhanden: `HoverPill`); „Chevron Button“ (abushaidislam7) – Pfeil-Bewegung, bei uns als ruhige 3–4 px; „Checkbox“ (pmalay694) – Haken zeichnet sich (vorhanden).
