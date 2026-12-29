# QZ-pl-300-21-data-model — end-of-chapter quiz, 2026-12-28

10 questions, EN + FR, checker: 0 problem, 0 warning. Types: single 6, dropdown, multi, ordering, yesno_statements 1 each. Objectives: 2.1.1 (1, 6), 2.1.2 (4, 9), 2.1.3 (2, 10), 2.1.4 (3, 8), 2.1.5 (5, 7).

## Sources
Learn pages fetched on 2026-12-28: relationships, one-to-one, active/inactive and bidirectional guidance, star schema, date tables, sort by column, calculation options, Model view, Model explorer, CALENDAR, CALENDARAUTO, USERELATIONSHIP, TODAY. No access refused; one guessed URL returned 404 and was dropped. No DAX was run in Power BI Desktop.

## Course sentence to correct
- Chapter 21, section `date-table`, exam trap: "Marking is required for classic time intelligence functions when the relationship uses a whole-number key such as `20261231`." The date tables page (updated October 7, 2026) says that the table must be marked if you use the classic functions **or** if a relationship uses another type than date/time. Chapter 22 already says that the classic functions need a marked table. Same sentence in French. No question depends on it.

## Deduced, not quoted from a page
- Q5: `TODAY ()` in a calculated column keeps the date of the last refresh (from "calculated as part of the data refresh, and the results are stored").
- Q9: the order comes from the constraint "every visual correct, no measure in error". Learn's refactoring method removes the inactive relationship first, without this constraint.
- Q10: results derived from the propagation rules.
- Q1: that a hidden column isn't a security feature is said by the chapter; the star schema page only says that hidden fields can still be shown over a live connection.

## Doubts
- Q6: the sort by column page says both "unique values" and "exactly one matching value for each value" (already noted in C-pl-300-2). The expected answers are right under both wordings.
- « Est masqué » still not confirmed on a fr-fr page; the English label is given.
