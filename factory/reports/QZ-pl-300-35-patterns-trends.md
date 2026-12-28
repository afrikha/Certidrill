# QZ-pl-300-35-patterns-trends — quiz PL-300, chapter 35, 2026-12-28

`check-quiz.ts`: 0 problem, 0 warning. 10 questions, EN + FR, `draft`. Types: single 6, multi 2, yes/no 1, drop-down 1. Objectives: 3.3.1 (2), 3.3.2 (2), 3.3.3 (2), 3.3.4 (1), 3.3.5 (1), 3.3.6 (2).

## Sources
Learn pages read with WebFetch on 2026-12-28: insights (Analyze), grouping and binning, key influencers, decomposition tree, waterfall, Analytics pane, anomaly detection, Copilot (overview, reports, enablement, admin settings), and two content units of the training module "Perform analytics in Power BI" (outliers, clustering). No access refused; no assessment opened. Nothing tested in Power BI Desktop.

## Deduced, to review
- 35-10: the decomposition tree works with DirectQuery. Its page doesn't list DirectQuery among the unsupported scenarios, but doesn't say that it's supported either.
- 35-06: a lower confidence level gives a narrower area. General statistics, also in the chapter; the Learn page only names the setting.
- 35-08: clustering is documented only in the training module (June 2025). "Edit clusters doesn't let you choose the members" comes from the chapter; the unit only shows the name, field, description and number of clusters.
- 35-03: a page summary covers only the visuals of the page. The question states this behavior in its scenario.
- 35-09: a capacity administrator can override the tenant setting for Copilot, so the stem excludes it ("No capacity overrides the tenant settings").

## Chapter 35: no wrong sentence found; two additions suggested
- "It isn't available in these situations" (Analyze): Learn also lists models with object-level security, and categorical columns on the X-axis unless they are sorted by a scalar column. Without the second point, a learner could think that "Explain the increase" works between two products.
- Copilot prerequisites: the tenant setting is delegated to capacity administrators, who can turn Copilot on for their capacity even if it's off for the tenant.

## Not used because the reports list a doubt
Trend line on a scatter chart, percentile line in DirectQuery, Q&A, standalone Copilot.
