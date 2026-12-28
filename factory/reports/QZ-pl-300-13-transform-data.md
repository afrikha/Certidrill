# QZ-pl-300-13-transform-data — quiz of chapter 13 (EN + FR), 2026-12-28

`check-quiz.ts pl-300 13-transform-data`: 0 problem, 0 warning. Types: single 5, dropdown 2, yesno_statements 2, ordering 1. Objectives: 1.3.1 (04, 07), 1.3.2 (02, 06), 1.3.3 (05, 10), 1.3.4 (01, 08), 1.3.5 (03, 09).

## Not seen as such on a fetched page
- 03: "Remove Bottom Rows in the combined query removes only one row" is deduced from the way Combine Files works (the function is applied file by file, then the rows are expanded).
- 04: the label **In the Previous** (chapter 13 names this filter; the Learn page shows the date filters only in a screenshot). French label to check in Power BI Desktop.
- 06: the results of the two splits (names Code.1, Code.2) follow the Learn naming rule; not run.
- 07: Learn shows the error for a day above 12; the silent inversion of `04/11/2026` is deduced from the month/day/year reading.
- 08: the sequence follows the recipe of the chapter, checked by hand on the table of the stem; not run. After the merge, the header of the region column contains the separator (`|Region`): the stem says that the columns are renamed afterwards.
- 09, 10: row counts and totals computed by hand. No M code was run in Power BI Desktop.

## Doubts avoided
No question depends on the number of rows read by the type detection (200 or 1,000 depending on the Learn page).

## Close to mock-exam questions, but another decision
- 09 / `pl300-1b-json-repeated-freight`: two independent lists multiplied, instead of an order-level amount repeated.
- 10 / `pl300-1b-group-average-levels`: the distinct count imposes the subscriber in the grouping columns.

## Chapter and mock-exam questions
No error found in the chapter or in the mock-exam questions read.
