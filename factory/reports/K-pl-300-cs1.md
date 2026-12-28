# K-pl-300-cs1 : report

3 case studies, 16 questions, all `draft`.

| Case | Company | Questions | Domains |
| --- | --- | --- | --- |
| pl300-cs1a-fourth-coffee | Fourth Coffee (coffee shops, Import, shared capacity, gateway) | 6 | prepare 1, model 3, visualize 1, manage 1 |
| pl300-cs1b-alpine-ski-house | Alpine Ski House (ski resorts, DirectQuery + Import, F8) | 5 | prepare 1, model 2, visualize 1, manage 1 |
| pl300-cs1c-humongous-insurance | Humongous Insurance (insurance, two source systems, F64, app, RLS) | 5 | prepare 1, model 1, visualize 1, manage 2 |

Types: single 5, dropdown 3, multi 2, yesno_statements 2, dragdrop 2, ordering 1, hotarea 1. Difficulty: 1 = 4, 2 = 8, 3 = 4.

## Not verified by running it

Nothing was run in Power BI Desktop or in the service. These results come from reasoning on the Learn pages:

- `pl300-cs1a-region-attainment`: result of REMOVEFILTERS ( Shop ) combined with VALUES ( Shop[Region] ) after a drillthrough on Shop[ShopName].
- `pl300-cs1a-target-by-context`: blank target for March 15, target repeated for each category.
- `pl300-cs1b-skier-days`: the values 4, 2, 3 and 3 were computed by hand from the sample rows.
- `pl300-cs1c-open-claims`: the three choices and the effect of each distractor.
- `pl300-cs1b-service-zone`: Learn says that an overly complex step causes an error in DirectQuery, but doesn't give the exact message. The stem paraphrases it.

## Doubts

- `pl300-cs1c-company-average`: Learn says that people who belong to no role "typically" see no data. This is used only in the explanation of a wrong option.
- `pl300-cs1b-access-plan` is coded 4.2.1 (workspace roles), although its third prompt (sharing link) belongs to 4.2.2.
- `pl300-cs1c-governance-features` is coded 4.2.6, although its four targets also cover 3.2.9 (export), 4.1.7 (endorsement) and 4.2.2/4.2.3 (Build).

## Duplicates

`dups.py pl-300 0.45 60`: one pair with this batch, `pl300-cs1c-governance-features` and `pl300-3b-sync-or-filter-scope` (0.55). Only the standard drag and drop wording is common, so nothing was replaced. Close subjects with a different decision: `pl300-4a-gw-type-per-scenario` (gateway type) and `pl300-4b-lab-encrypted-export` (one target of the governance question). The cs2, cs3 and cs4 batches had no file when the check was run.

## Learn pages

No site refused access. Two addresses returned 404 and weren't used: `power-bi/create-reports/desktop-slicers-sync` and `power-bi/collaborate-share/service-paginated-subscriptions`.

## French terms

- journée-skieur (skier day): business term of the case, not a Power BI term.
- taux de réalisation (attainment rate), table de synthèse (summary table), mode Double (Dual), jointure externe complète (full outer).
