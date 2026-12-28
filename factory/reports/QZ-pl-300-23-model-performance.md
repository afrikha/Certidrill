# QZ-pl-300-23-model-performance — end-of-chapter quiz, 2026-12-28

10 questions, EN + FR, checker: 0 problem, 0 warning. Types: single 7, yesno_statements 1, dragdrop 1, dropdown 1. Objectives: 2.3.1 (1, 5, 7), 2.3.2 (2, 4, 8, 9), 2.3.3 (3, 6, 10).

## Sources
Learn pages fetched on 2026-12-28: data reduction for Import modeling, auto date/time, Performance Analyzer, Optimize ribbon, DAX query view, data profiling tools, Group by, table storage mode, avoid FILTER as a filter argument. No access refused. Nothing was run in Power BI Desktop.

## Deduced, not quoted from a page
- Q7: "about 2.9 million rows" is computed (one row per day, 2019 to 9999); Learn gives the rule, not the figure.
- Q9: `FILTER ( ALL ( column ), … )` as the equivalent of a plain Boolean filter comes from DAX knowledge; the page documents the `KEEPFILTERS` case and the ban on measures in a Boolean filter.
- Q10: results reasoned by hand from the filter context.
- French names of the quick queries (« Définir avec des références et évaluer », « Définir et évaluer »…) not checked in the French product.

## Chapter and mock exam
- Chapter 23, imprecise: it says that automatic hidden date tables exist for each date column. Learn: no table for a date column on the "many" side of a relationship. No question depends on this wording (Q7 uses a column without a relationship).
- No other error found in the chapter or in the mock-exam questions of these objectives.
