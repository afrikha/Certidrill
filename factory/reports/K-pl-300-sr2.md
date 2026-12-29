# K-pl-300-sr2 — 5 Yes/No series, PL-300 (2026-12-28)

| Series | Domain, objective | Answers |
| --- | --- | --- |
| pl300-sr2-customer-summary | prepare, 1.3.3 | No, Yes, Yes |
| pl300-sr2-previous-year-total | model, 2.2.3 | Yes, No, No |
| pl300-sr2-running-total-live | visualize, 3.1.11 | Yes, No, Yes |
| pl300-sr2-two-reports-managers | manage, 4.1.5 | No, Yes, No |
| pl300-sr2-age-bands | visualize, 3.3.2 | No, Yes, No |

Sources: Learn pages (en-us) read on 2026-12-28; every reference of the questions was fetched. No site refused access; one guessed URL returned 404. No practice assessment or question site opened.

## Not seen as such on a fetched page (to review)
- Nothing was run in Power BI Desktop: neither the DAX measures nor the Power Query steps.
- running-total-live-1, -2: Learn says that a report with a live connection can have visual calculations and that the axis defaults to the first one (ROWS for many visuals); the result in this exact matrix is deduced.
- two-reports-managers-2: "the link opens the report of the workspace itself, so saved changes are visible at once". Learn only says it the other way round, for apps (the workspace is the staging area until the app is updated).
- customer-summary-3: Learn names the choice "expand or aggregate" (Desktop only, not in Power Query Online) but doesn't list the aggregations offered for each column type. The question says "count" and "sum", without a menu label.
- age-bands-3: Learn lists the uses of a measure as "value in a visual and visual-level filter"; that it can't be an axis category is deduced.

## Doubts
- Learn's live connection page allows calculated columns and tables in the report, another page doesn't (already noted in C-pl-300-1). No question depends on it.

## Deviations
- Five series for four domains: visualize has two, on different objectives.
- `factory/dups.py`: the pairs above 0.45 are inside a series, plus customer-summary-1 / 1b-group-last-order (0.50, same table, but that question asks for the aggregations and this one for the grouping columns). Kept.
- A first model series (customers without a purchase) tested the same decision as `pl300-sr1-unsold-products`. It was deleted and replaced with `previous-year-total` (whole previous year on month rows). The nearest question, `pl300-2b-ti-whole-previous-month`, uses PARALLELPERIOD at month level.

## French terms
Agréger (Aggregate), icône de développement (expand icon), mesure au niveau du rapport (report-level measure), Personnes spécifiques (Specific people), Gérer l'accès (Manage access), taille de compartiment (Bin size). The French labels of Aggregate and of the link settings weren't checked in the product.
