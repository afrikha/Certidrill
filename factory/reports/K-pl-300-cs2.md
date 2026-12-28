# K-pl-300-cs2 — PL-300 case studies, 2026-12-28

3 case studies, 15 questions, all `draft`. Validator: `18 files, 0 problem(s)`.

| Case study | Industry and architecture | Objectives |
| --- | --- | --- |
| `pl300-cs2a-adatum-wind` | Wind farms: CSV files in Data Lake Storage, Import, shared capacity, Pro licenses | 1.2.2, 1.3.2, 2.2.1, 3.3.2, 4.1.6 |
| `pl300-cs2b-fabrikam-museums` | Museums: shared Import model with two security roles, F64, Azure SQL door sensors | 1.3.3, 2.2.3, 3.2.8, 3.1.5, 4.2.4 |
| `pl300-cs2c-proseware-terminals` | Container terminal: two DirectQuery models on Azure SQL, F64 | 1.1.2, 2.1.3, 2.2.2, 3.1.2, 4.1.6 |

Types: 7 single, 3 drop-down, 2 multi, 1 statements, 1 hot area, 1 drag and drop. Difficulty: 5 easy, 7 medium, 3 hard.

## Sources
Learn pages fetched on 2026-12-28 (en-us, some fr-fr for the terms). No site refused access; some guessed URLs returned 404. No practice assessment or question site opened.

## Not run or not seen literally on a page
- No DAX or M code was run in Power BI Desktop.
- `cs2c-on-time-rate`: "BLANK is treated as 0 with every comparison operator except `==`" is on the DAX operators page. The behavior on a DirectQuery source (SQL NULL) wasn't tested. The expected answer stays right in both cases, only the reasons given for options b and d depend on it.
- `cs2b-role-effects`, statement 2: Learn says that roles are additive; that a table without a filter in one of the roles is fully visible is deduced from it.
- `cs2c-yard-alerts`: Learn gives the interval of the tiles (15 minutes to weekly) and says that it is set in the semantic model settings. The exact label of the section wasn't seen, so the option doesn't quote one.
- `cs2a-power-curve`: list groups (option b) aren't extended with new values: general product knowledge.
- `cs2b-busy-slots`: the arguments against the treemap and the chart legends are general knowledge of the visuals.

## Doubts
- **To fix in cs3**: `cs3a-same-weekday` tests the same decision with the same answer as `cs2b-same-weekday` (DATEADD, -364, DAY). `dups.py` doesn't list this pair. By the task rule, cs3 (later task id) replaces its question.
- `cs2b-page-features` is close to `cs3a-report-interactions` (tooltip, sync slicers). cs2 has the earlier task id, so it was kept. The difference is the cross-report drillthrough. All the other close pairs of `dups.py` involving cs2 share only the standard wording of the stems.
- Case C and cs1b (Alpine Ski House) both use DirectQuery on Azure SQL, but no decision is shared.

## French terms used (English at first mention in each question)
Intégrité référentielle supposée (Assume referential integrity); authentification unique (SSO); valeur maximale, valeur cible (Maximum value, Target value of the gauge); Inclure mes modifications (Include my changes); Après l'actualisation des données (After data refresh); compartiment (bin); extraction entre rapports (cross-report drillthrough; Learn fr-fr also writes « exploration inter-rapports »); info-bulle de page de rapport; synchronisation des segments; navigateur de pages (page navigator); Appliquer le filtre de sécurité dans les deux directions.
