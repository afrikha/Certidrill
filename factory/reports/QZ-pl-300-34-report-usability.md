# QZ-pl-300-34-report-usability — quiz PL-300, chapter 34, 2026-12-28

`check-quiz.ts`: 0 problem, 0 warning. 10 questions, EN + FR, `draft`. Types: single 4, yes/no 2, drop-down 2, hot area 1, multi 1. Objectives: 3.2.5 (1), 3.2.7 (1), 3.2.9 (1), 3.2.10 (1), 3.2.11 (2), 3.2.12 (2), 3.2.13 (2).

## Sources
Learn pages read with WebFetch on 2026-12-28: sort by column, change the sort of a chart, group visuals, gridlines and z-order, export data, Build permission, mobile layout (overview, view, format), personalize visuals, accessibility, automatic page refresh, row-level security. No access refused. Nothing tested in Power BI Desktop, the service or the mobile app.

## Deduced, to review
- 34-05: a page without a mobile layout opens in the app in its normal version. Learn says that the apps can open any page and that the optimized view displays when it exists.
- 34-07: "minimum intervals of 5 seconds" is also stated for the PPU workspace; Learn says that PPU behaves like a dedicated capacity.
- 34-10: about 2,000 queries = 10 visuals x 200 screens, with the formula of the Learn page. The model limit of one change detection measure is on the page.
- 34-08: combines the perspective with row-level security, which another chapter teaches.

## Chapter 34: no wrong sentence found; two could be more precise
- Export table: underlying data "**may** require Build permission". The Build permission page is firm: users need Build to export underlying data, and with Read only they can still export summarized data. The export page says "might".
- Personalize visuals: "nor on phones". Learn adds that tablets are supported, and that a personal bookmark saved in the service is respected on phones.

## Learn pages that disagree (not used)
- Sort by column: "must have unique values" against "exactly one matching value".
- Waterfall chart: listed as not sortable on the sort page, but its own page shows how to sort it. The chapter doesn't name it.
