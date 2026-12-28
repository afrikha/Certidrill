# QZ-pl-300-31-create-reports — end-of-chapter quiz, 2026-12-28

10 questions, EN + FR, checker: 0 problem, 0 warning. Types: single 6, dropdown 2, yesno_statements 1, multi 1. Objectives: 3.1.1 (1, 7), 3.1.2 (3), 3.1.4 (5, 10), 3.1.5 (6), 3.1.6 (4, 8), 3.1.9 (2), 3.1.10 (9).

## Sources
Learn pages fetched on 2026-12-28: visualizations overview, KPI, ribbon, area, small multiples, axes, themes, custom theme JSON, visual style presets, conditional table formatting, format filters, slicers, page settings, paginated report visual, paginated reports FAQ and guidance, email subscriptions, row-level security. No access refused. Nothing was run in Power BI Desktop.

## To correct
1. **Mock-exam question `pl300-3a-thm-keep-conditional-rules`: option b may also be right.** The style presets page (updated 2026-11-18) separates two resets: **Reset all style settings to default** (format only; keeps conditional formatting, actions, custom labels) and **Reset all settings to default** (removes them too). Option b, "reset all the formatting of the visual to default", can be read as the first one, which meets the requirement. Suggestion: name the command, "select **Reset all settings to default**".
2. **Chapter 31, section themes (EN + FR)**: "Use **Reset to default** on the visual to return to the theme. That reset also removes conditional formatting rules and button actions." Out of date for the same reason. Suggestion: "Use **Reset all style settings to default** to return to the theme and keep conditional formatting and actions; **Reset all settings to default** removes them too."
3. **Chapter 31, section paginated-reports (addition)**: **Auto-apply filters** of the paginated report visual is off by default, so the visual doesn't follow the slicers until it is turned on. The same Learn page also says that cross-filtering updates the visual automatically (contradiction). The bank question `pl300-3a-pgr-embed-visual` doesn't mention it.

## Deduced, not quoted from a page
- Q6: the limits 100,000 and 37,000 are computed from the documented definition of Percent.
- Q7: the drawbacks of the line and 100% stacked charts (standard behavior of these visuals); Learn says of area charts "can show cumulative totals when stacked".
- Q8, s1: the RLS page says that only roles restrict a Viewer, Build permission included; that a report filter doesn't is deduced.
- Q10: results derived from the precedence and inheritance rules of the style presets page; French values of the lists (« Points », « Tirets ») not checked in the product.

## Dates to watch
- Q&A visual: Learn's overview says "scheduled for deprecation in December 2026"; the profile says February 2027. Not used in the quiz.
- Small multiples page: still gives a 2 x 2 default grid; the chapter (depends on the base theme) is more precise.

Q10 uses neither reset command, so it stays valid whatever is decided for points 1 and 2.
