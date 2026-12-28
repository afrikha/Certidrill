A correct report can still be hard to use: months in alphabetical order, a page that is unreadable on a phone, a chart that a screen reader can't describe, data that is 30 minutes old. This chapter covers the settings that solve these problems, with the limits and prerequisites that exam questions rely on.

<!-- section: sorting | objectives: 3.2.5 -->
## Apply sorting to visuals

To sort a visual: **More options (...) > Sort axis**, then the field and the direction. In a table, select a column header; **Shift** + select adds a second sort column. Some visuals have no sort option, for example the treemap, the gauge, the card, the scatter chart and the filled map.

A text column sorts alphabetically: April, August, December. To get the calendar order everywhere, set the order **in the model**:

1. In Report view, select `Date[Month Name]`.
2. **Column tools > Sort by column** > `Date[Month Number]`.
3. Hide `Month Number` if readers don't need it.

The setting applies to every visual, slicer and report based on the model.

Conditions:

- Both columns are at the same level of detail, in the same table.
- Each value of the sorted column matches **exactly one** value of the sort column. `January 2026` sorted by a month number from 1 to 12 mixes the years: use a `YearMonth` number such as 202601.
- The sort column has the right type: month numbers stored as text give 1, 10, 11, 2.
- A column marked as a key column ignores its sort order.

> **Exam trap.** "Month Name can't be sorted by Date": each month name matches many dates. The sort column must have one value per month, such as the month number.

If you can't change the model, add the sort field to the **Tooltip** well of the visual, then select it in **Sort axis**: this fixes one visual only.

<!-- section: group-layer | objectives: 3.2.7 -->
## Group and layer visuals

The **Selection** pane (View > Selection) lists all objects of the page and has two tabs:

| Tab | What it sets |
| --- | --- |
| **Layer order** | Which object is in front of the others when they overlap |
| **Tab order** | The order in which the keyboard and screen readers go through the page |

- **Group**: select several objects with **Ctrl**, then **Format > Group**. The group moves, resizes, hides and shows as one object, and can have its own background color. Groups can be nested.
- **Hide**: the eye icon. Hiding a group hides all its objects. A hidden slicer still filters the page.
- **Rename**: double-click the name. Clear names make bookmarks and the tab order easier to manage.
- To align: **Format > Align** (edges, center, distribute evenly), **Snap to grid**, gridlines and smart guides. **Lock objects** prevents accidental moves.

> **Exam trap.** "Move five visuals together and hide them with one click" = group. "Bring the logo in front of the chart" = layer order. "Read the title before the chart" = tab order.

<!-- section: export-settings | objectives: 3.2.9 -->
## Configure export settings

The author chooses, in the report settings (Desktop: **File > Options and settings > Options > Current file > Report settings > Export data**), what readers can export from the visuals:

| Report setting | Reader can export |
| --- | --- |
| Summarized data | What the visual shows, aggregated |
| Summarized and underlying data | Also the detail rows of the model |
| None | Nothing |

The **tenant settings** of the administrator win over the report setting.

| Format | Maximum | Notes |
| --- | --- | --- |
| `.csv` | 30,000 rows | No total rows, no sensitivity label. The only format in Power BI Desktop |
| `.xlsx` | 150,000 rows | For a matrix with the current layout, 150,000 data intersections |
| `.xlsx` with a live connection | 500,000 rows | Summarized data; takes the label of the semantic model |

| Option | Result |
| --- | --- |
| **Data with current layout** | Keeps the look of the table or matrix, in Excel |
| **Summarized data** | Same data, as a flat table |
| **Underlying data** | Rows without the aggregation; may require **Build** permission on the semantic model |

With DirectQuery, an export is limited to 16 MB of uncompressed data. Underlying data isn't available if the visual shows items with no data, or if the tables have no unique key. Row-level security always applies to the export.

> **Exam trap.** "Readers must be able to export the figures of the chart, but not the transactions" = **Summarized data** only. More rows than these limits, or a formatted list = paginated report.

<!-- section: mobile | objectives: 3.2.10 -->
## Design reports for mobile devices

A phone held upright shows the **mobile layout** of a page, if it exists; on its side, or in a browser, it shows the normal page. The layout is used by the Power BI mobile apps only.

1. **View > Mobile layout** (or the switch at the bottom of the page), in Desktop or in the service.
2. Select **Auto-create** for a first version, or drag visuals from the **Page visuals** pane.
3. Move, resize and reformat for the phone.
4. Publish the report: both layouts go together.

| Fact | Consequence |
| --- | --- |
| Only the visuals of the page are available | You can leave some out, but not add a visual that exists only on the phone |
| A format changed in the mobile layout is disconnected from the desktop layout | The font can be smaller on the phone without any effect on the desktop |
| Auto-create replaces the existing mobile layout | Use it first, then adjust |
| Slicer selections come from the web layout | Set the default values there |
| Bookmarks work with hidden visuals | Place the hidden visuals too |

> **Exam trap.** "Make the report easier to read on a phone without changing the desktop version" = mobile layout. Not a second report, nor a smaller canvas. The layout is defined **per page**.

<!-- section: personalize | objectives: 3.2.11 -->
## Let readers personalize visuals

With **Personalize visuals**, a reader can change the visual type, replace a measure or a dimension, add or remove a legend and change the aggregation, in the reading view and without edit permission. The report itself doesn't change.

| Scope | Where |
| --- | --- |
| Whole report | Report settings > **Personalize visuals** (Desktop or service) |
| One page | Format pane of the page > **Personalize visual** |
| One visual | **General > Header icons > Icons > Personalize visual** |

- A reader saves the result in a **personal bookmark**; without one, the exploration isn't kept. **Reset to default** removes everything.
- To limit the fields offered, create a **perspective** in the model, then select it as the **Report-reader perspective** in the page format. A perspective simplifies; it doesn't secure.
- Not available in Publish to web, nor on phones. Personalized visuals aren't captured by an export to PDF or PowerPoint.

> **Exam trap.** "Readers want another chart type or another measure, authors don't want 10 variants of the page" = Personalize visuals. To filter only, a slicer is enough.

<!-- section: accessibility | objectives: 3.2.12 -->
## Design for accessibility

Keyboard navigation, screen reader support, high contrast colors, focus mode and the **Show data** table (`Alt+Shift+F11`) are built in. The author must configure the rest:

| Need | Setting |
| --- | --- |
| A screen reader describes the visual | **Alt text** (General), 250 characters at most. The title and type are read already: describe the insight |
| The description follows the data | Alt text with **fx** and a DAX measure |
| Logical path with the keyboard | **Selection** pane > **Tab order** |
| Ignore decorative shapes and images | Hide them from the tab order |
| Lines recognizable without color | **Markers** with a different shape per series |
| Readable text | Contrast ratio of at least 4.5:1 between text and background |
| Color vision deficiency | Accessible theme; avoid red with green; add an icon or a label to the color |

Also check these points:

- Clear titles and axis labels, without jargon or acronyms.
- No important information in a tooltip only: it is hard to reach without a mouse, and a screen reader doesn't read a report page tooltip.
- The same place and the same style for the slicers on every page.
- A deliberate sort order: the **Show data** table uses it.
- No sound or video that starts by itself.

> **Exam trap.** The tab order and the layer order are independent. Moving a visual to the front doesn't change when the keyboard reaches it.

<!-- section: page-refresh | objectives: 3.2.13 -->
## Configure automatic page refresh

**Automatic page refresh** makes an open page query the source again at an interval. The **Page refresh** card of the page format appears only if the model has a source queried live, such as **DirectQuery**. A pure Import model doesn't support it: it depends on the refresh of the semantic model.

| Type | How it works | Load |
| --- | --- | --- |
| **Fixed interval** | All visuals of the page are refreshed at each interval | Visuals x readers, at each interval |
| **Change detection** | A measure is evaluated at an interval; the visuals are refreshed only when its value changes | One query until a change occurs |

A change detection measure is unique in the model: for example the count of rows, or the maximum of the last update date.

| Where | Fixed interval | Change detection |
| --- | --- | --- |
| Power BI Desktop | From 1 second | Yes |
| Shared capacity (Pro workspace) | 30 minutes at least | No |
| Fabric F, Premium P or PPU, DirectQuery | From 1 second, according to the administrator | Yes, if the administrator allows it |
| Direct Lake on such a capacity | From 1 second, according to the administrator | No |

On a dedicated capacity, the administrator turns each type on or off and sets a minimum: 5 minutes by default for the fixed interval, 5 seconds by default for the evaluation of the measure. A shorter interval in the report is raised to this minimum.

- The setting is made **per page**.
- Choose an interval longer than the time of the queries, and close to the rate at which data arrives. Power BI doesn't start a refresh before the previous one is finished. Measure with Performance analyzer.
- Refresh queries don't use the cache.

> **Exam trap.** "Set to 10 seconds in Desktop, but refreshed every 30 minutes once published": the workspace is on shared capacity. If the workspace has a capacity, look at the administrator's minimum interval.

<!-- section: key-points -->
## Key points

- **Sort by column** in the model, with one sort value per displayed value; the tooltip trick fixes a single visual.
- Selection pane: **Layer order** for overlaps, **Tab order** for the keyboard; group to move and hide together.
- Export: 30,000 rows in csv, 150,000 in xlsx, 500,000 with a live connection; the tenant setting wins over the report setting.
- Mobile layout: per page, same visuals, independent format, published with the report.
- Personalize visuals: report, page or visual; perspective to reduce the fields; personal bookmark to save.
- Accessibility: alt text (250 characters), tab order, markers, 4.5:1 contrast, no information by color or tooltip alone.
- Automatic page refresh: DirectQuery, not Import; 30 minutes on shared capacity; change detection needs a dedicated capacity or PPU.
