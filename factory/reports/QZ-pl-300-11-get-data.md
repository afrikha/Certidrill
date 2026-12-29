# QZ-pl-300-11-get-data — end-of-chapter quiz, 2026-12-28

Checker: 0 problem, 0 warning. 10 questions: 1.1.1 (01, 07), 1.1.2 (05, 08), 1.1.3 (02, 04, 10), 1.1.4 (03, 06, 09). Types: single 6, dropdown 1, ordering 1, yesno_statements 1, dragdrop 1.

## Sources
Microsoft Learn pages (en-us), all fetched on 2026-12-28; no site refused access.

## Course sentence to correct
- Chapter 11, storage modes, exam trap: "you can change a table from DirectQuery to Import, but **never back**". The page "Table Storage Mode in Power BI Semantic Models" now names two exceptions: Power BI web modeling and live editing in Power BI Desktop, where the version history can reverse the change. "DirectQuery in Power BI" also says that tables added through a DirectQuery-capable connection "can switch between DirectQuery, Import, and Dual". Suggested: "in a local Power BI Desktop file, you can't change it back". No quiz question depends on it.

## Not verified on a fetched page (to review)
- 05: Windows = the Active Directory account of the session, Database = a login created in SQL Server. The connector page only lists the authentication kinds.
- 06: order deduced from the parameters pages; not run in the service. The need to refresh an Import model after a parameter change isn't written on the page.
- 10: the 1 GB limit on shared capacity comes from the chapter; the refresh page only mentions models "larger than 1 GB". The refresh intervals are computed (7 slots from 08:00 to 20:00; 24 h / 48 = 30 min).
- No menu was tested in Power BI Desktop.

## Close to the mock exam, on purpose different
- 10 and `pl300-1a-mode-per-scenario`: here the refresh quota and the capacity of the workspace decide (a lakehouse source with the answer Import).
- 07 uses "Make changes to this model" (composite model), which the profile leaves to DP-600 but the chapter teaches.
