# QZ-gcp-adp-21-analyze-visualize — report

File: `content/gcp-adp/quizzes/21-analyze-visualize.yaml` (10 questions, English only). Check: 0 problem(s), 0 warning(s).

## Verified (WebFetch, 2026-12-01)
- Query syntax: `HAVING` filters GROUP BY/aggregation results; `QUALIFY` filters window-function results and needs a window function in `QUALIFY` or `SELECT` (Q1, Q6, Q9).
- Mathematical functions: `SAFE_DIVIDE` returns NULL on error; `IEEE_DIVIDE` returns ±inf/NaN; `DIV` errors on zero (Q5).
- Notebooks and programmatic analysis tools: SQL cell output saved as a DataFrame named after the cell title; `SELECT * FROM {df}` reuses a previous result (Q4).
- Building LookML dashboards (Q3); Adding and editing user-defined dashboard filters — Tiles To Update / field per tile (Q7); Compare Looker and Data Studio (Q8); relationship (default `many_to_one`, order→user example) (Q10); Measure types (`count` takes no `sql`, `count_distinct`) (Q2).

## Doubts / not verified
- Q6 relies on `QUALIFY` working with a `WHERE` clause present (the page doesn't say whether `WHERE`/`GROUP BY`/`HAVING` is still required; all options include `WHERE`, so the answer holds either way).
- Q8: Looker reaching a Google Sheets file is presented as "loading data and developer work"; the comparison page doesn't discuss Sheets. The fact that Data Studio can use a Looker semantic model (Looker connector) is not offered as an option because it wasn't verified.
- Q9: window-function behaviour of `LAG` over gaps is standard SQL; not re-fetched on the window-function page.

## Chapter vs current docs
- The comparison page doesn't say "formerly Looker Studio"; the profile states the rename (2026-04-10), consistent with the chapter.
- No chapter error found. Overlap with the bank: Q8 touches the same Looker-vs-Data-Studio split as `gcpadp-2b-cmp-looker-requirements-multi` / `-sheets-blend-adhoc`, but combines two requests in one scenario.
