# K-pl-300-cs4 — 2 case studies, 10 questions (EN + FR), 2026-12-28

Validator: 0 problem. Types: 4 single, 3 dropdown, 2 ordering, 1 multi. Everything is `draft`.

| Case | Industry, architecture | Questions |
| --- | --- | --- |
| `pl300-cs4a-trey-research` | Air quality; CSV files on a file share, gateway, Import, guests, public website | failed-measurements 1.2.3, exceedances 2.2.1, limit-colors 3.1.5, app-access 4.2.4, public-website 4.1.5 |
| `pl300-cs4b-first-up-consultants` | Consulting; Azure SQL + SharePoint Online, Import, Pro workspace and F64 | amount-in-euros 1.3.8, smaller-timesheet 2.3.1, audit-card 2.2.2, client-selection 3.2.3, reach-consultants 4.1.1 |

Sources: Microsoft Learn pages in `references`, fetched in en-us. No site refused access; a few guessed URLs returned 404. No practice assessment or question site opened.

## From general knowledge, not quoted on a page read
- failed-measurements: entering `null` in the Replace Errors dialog (Learn shows a number), and "the new type turns ERR into a cell error".
- smaller-timesheet: dropping the time of SubmittedAt lowers the number of distinct values (the data reduction page only speaks of high cardinality in general).
- amount-in-euros: a multiplication by null returns null.
- client-selection: a table can't really be highlighted; Highlight is only a wrong option there.
- No DAX or M was run in Power BI Desktop.

## Doubts
- app-access: Learn says that users without a role "typically" see no data once a model has roles. The answer relies on it.
- app-access: Learn warns that guests in a security group may not be matched by RLS. The case doesn't say how the contacts are added to the role.
- The pollutant limits are data of the scenario, not a legal reference.
- The two cases have no Yes/No statements question.

## Close pairs
`dups.py` at 0.45: `cs4a-exceedances` with `cs1c-open-claims` and `cs3a-occupancy-rate`. Only the stem wording is close (the case holds the data); the decisions differ (count of station-days above a limit / open items on a date / seats counted per showing). Kept.
Two planned cases were dropped before writing because cs1 to cs3 already tested their decisions.

## French terms
New: dépassement (exceedance), incorporation sécurisée (secure embed), mode de licence (license mode), Site web ou portail (Website or portal), Remplir > Bas (Fill > Down), Mettre en évidence (Highlight), Filtrer (Filter), Aucun (None). The French button labels weren't checked on fr-fr pages in this task.
