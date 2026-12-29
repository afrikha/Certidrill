# K-pl-300-sr1 — 6 PL-300 Yes/No series (18 questions), 2026-12-28

Validator: `24 files, 0 problem(s)`. Answers: 7 Yes, 11 No.

| Series | Objective | Answers 1-2-3 |
| --- | --- | --- |
| `pl300-sr1-item-code` | 1.3.2 | N Y N |
| `pl300-sr1-net-price` | 1.2.2 | N Y N |
| `pl300-sr1-category-share` | 2.2.2 | Y N N |
| `pl300-sr1-reset-slicers` | 3.2.1 | N Y N |
| `pl300-sr1-top-five` | 3.1.6 | N Y Y |
| `pl300-sr1-refresh-no-gateway` | 4.1.8 | N N Y |

## Deviations
- Six series for four domains: "prepare" and "visualize" have two each. All the objectives are different.
- Two first versions were replaced. `executives-rls` (4.2.4) tested the same decision as the technicians' part of `pl300-cs4a-app-access` (`dups.py` didn't list this pair). `unsold-products` (2.2.1) was close in theme to `pl300-sr2-inactive-customers`.

## Close to other questions, kept
- `net-price-1` uses the same fact as `pl300-1a-null-or-zero-average` (AVERAGE ignores blanks, counts zeros), but asks to judge a transformation against several requirements.
- `refresh-no-gateway-3` relies on SharePoint Online needing no gateway, like `pl300-1a-sharepoint-workbook` (choice of connector) and `pl300-4a-gw-models-that-need-one`.
- `top-five-3` is listed by `dups.py` with `pl300-2b-stat-rank-always-one`: different decision (visual filter on a rank, not VALUES or ALL). The other listed pairs are inside one series.

## Not verified in the product
Nothing was run in Power BI Desktop or in the service. To review first:
- `item-code`: the zero-based start index of **Range**, and the removal of the original column by **Split Column**, are deduced from Learn examples and the support page.
- `category-share-3`: that `ALL(Sales)` also clears the Date filters follows example 1 of the Learn page on ALL.
- `top-five`: the labels of the Top N filter aren't described step by step on Learn. Top N at the visual level only comes from the page on the embedded API.
- `net-price-3`: "Replace Errors finds nothing" is deduced from the M specification (a subtraction with null returns null).
- `refresh-no-gateway-3`: OAuth2 comes from the page on OneDrive for work or school links, applied here to a SharePoint library.
- `refresh-no-gateway-2`: Learn describes dataflows (Gen1) as legacy; the question depends only on their need for a gateway.

## French terms used
Effacer tous les segments (Clear all slicers; Learn fr-fr alternates between "filtres" and "segments"), Extraire > Plage (Range), Ajouter une colonne (Add Column), colonne personnalisée (custom column), Fractionner la colonne > Par délimiteur, N premiers (Top N), Filtrage de base (Basic filtering), Filtres sur ce visuel, Filtres sur cette page, signet (bookmark), Données / Affichage (Data / Display), Remplacer les valeurs (Replace Values), Remplacer les erreurs (Replace Errors), Mises à jour automatiques (Automatic updates), passerelle de données (data gateway), flux de données (dataflow).

## Sources
Microsoft Learn and support.microsoft.com only. No site refused access. No practice assessment, sample question or third-party question site opened.
