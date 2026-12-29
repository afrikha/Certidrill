# QZ-pl-300-32-copilot-visual-calculations — notes (2026-12-28)

`content/pl-300/quizzes/32-copilot-visual-calculations.yaml`: 10 questions, `draft`. Checker: 0 problem, 0 warning.
Objectives: 3.1.3 (q2, q8), 3.1.7 (q5, q6), 3.1.8 (q3, q7), 3.1.11 (q1, q4, q9, q10). Types: single 4, dropdown 2, multi 1, yes/no 1, ordering 1, drag and drop 1.

## Sources
Learn pages fetched on 2026-12-28 (en-us, plus two fr-fr pages for the terms): visual calculations (overview, create), calculation options, RUNNINGSUM, MOVINGAVERAGE, PREVIOUS, COLLAPSE, DATESYTD, Copilot (overview, reports overview, create reports, Desktop, narrative, prompts, evaluate data), smart narrative. No site refused access.

## Chapter: to complete
- **Q&A switch**: Learn ("Create and Edit Power BI Reports with Copilot", November 20, 2026) still says to turn on the Q&A feature switch of the model to create or edit reports with Copilot. The chapter doesn't mention it (already noted in C-pl-300-3). q6 and q7 don't depend on it: q7 says that all the prerequisites are met, and in q6 only s2 (Yes) assumes it.
- **Reset**: the chapter only gives the synonyms. Learn also accepts an integer or a column (`1` = `HIGHESTPARENT`, `-1` = `LOWESTPARENT`). Not needed for the quiz.
- No wrong sentence found in the chapter, and no wrong mock-exam question found.

## Deduced, to review
- q4: `PREVIOUS ( [Requests], ROWS )` leaves out the optional `steps` argument, as the example of the DAX reference does. Not run in Power BI Desktop.
- q10: the values were computed by hand from the partition table of the overview page (relative reset: Area level restarts by Country). Not run.
- q9: that a measure follows a slicer and that a calculated column doesn't is on the calculation options page; the exact result of the calculated column isn't described.
- q8, request 3: "read access is enough for a summary in the Copilot pane" is on the overview page; that the summary isn't seen by other readers is deduced.

## Avoided
Implicit measures disabled by a calculation group, exports of visual calculations, filters on visual calculations, standalone Copilot, Prep data for AI (preview).
