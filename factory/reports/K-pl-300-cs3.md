# K-pl-300-cs3 — case studies PL-300, prefix `pl300-cs3` (2026-12-28)

3 case studies, 17 questions (6 + 6 + 5), `0 problem(s)` with `CERT=pl-300 npx tsx factory/validate.ts --prefix pl300-cs3`.

| Case | Industry, architecture | Objectives |
| --- | --- | --- |
| `pl300-cs3a-southridge-cinemas` | Cinemas; Import from Azure SQL, app with two audiences | 1.3.8, 2.2.1, 2.2.2, 3.2.5, 3.3.5, 4.1.2 |
| `pl300-cs3b-lucerne-publishing` | Book publisher; shared model, live connections, RLS | 1.3.6, 2.1.1, 2.1.3, 2.2.7, 3.2.8, 4.2.3 |
| `pl300-cs3c-city-power-light` | Electricity network; one DirectQuery model and one Import model | 1.3.4, 2.1.3, 2.2.1, 3.2.10, 4.1.9 |

Types: 6 single, 5 dropdown, 2 multi, 2 ordering, 2 Yes/No statements.

## Sources
Microsoft Learn pages (en-us) only, read on 2026-12-28. No site refused access; two guessed URLs returned 404 and were replaced or dropped. No practice assessment or question site opened.

## Replaced after comparison with cs1 and cs2
- `pl300-cs3a-same-weekday` (same decision as `pl300-cs2b-same-weekday`) -> `pl300-cs3a-nearly-full-showings`.
- `pl300-cs3a-report-interactions` (same decision as `pl300-cs2b-page-features`) -> `pl300-cs3a-start-hour-axis`.
- Close pairs left by `dups.py` share only the wording of the stem ("You need to create the measure..."); the decisions differ.

## Not stated as such on a Learn page (to review)
- No DAX or M was run in Power BI Desktop. The results of the wrong expressions (`MAX`, `IF`, `SUM` in a row context, `RELATEDTABLE`) are deduced from the function pages.
- `pl300-cs3a-start-hour-axis`: that a continuous axis keeps the numeric order in spite of Sort by column is deduced from the axis page ("smooth scale").
- `pl300-cs3a-staff-costs-page`: that an audience can't hide a single page is deduced from the app page, which describes the show/hide icon per workspace item.
- `pl300-cs3c-index-by-cause`: the effect of the Both direction on the denominator is deduced from the filter propagation rules.

## Doubts
- The live connection page says both that calculated columns can be created and that modeling is disabled. No question depends on it: the requirement is that the analysts configure nothing.
- Geographic filter: Learn requires place names in English and a single column per category; both are in the case.

## French terms
New: jointure externe gauche (Left outer), jointure interne (Inner), extraction entre rapports (cross-report drillthrough), transition de contexte (context transition), URL d'image (Image URL), Continu / Catégoriel (Continuous / Categorical), marque éditoriale (imprint), séance (showing), indice d'interruption (interruption index). The labels « Code-barres (Barcode) » and « Lieu (Place) » weren't checked on a fr-fr page.
