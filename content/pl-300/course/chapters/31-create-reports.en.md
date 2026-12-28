A report turns the semantic model into answers. Exam questions describe what the reader must see (a trend, a rank, a part of a total, a page to print) and ask which visual, which format setting, which filter level or which report type meets the requirement with the least effort.

<!-- section: choose-visual | objectives: 3.1.1 -->
## Select an appropriate visual

Start from the question the reader asks, not from the data type.

| Requirement | Visual |
| --- | --- |
| Compare values across categories, long category names | Bar chart |
| Compare values across a few periods | Column chart |
| Show a trend over continuous time | Line chart |
| Show the magnitude of change over time, cumulative when stacked | Area chart |
| Compare two measures with different value ranges (sales and margin %) | Combo chart, with a secondary Y axis |
| Show which category ranks first in each period, and how ranks change | Ribbon chart |
| Explain how increases and decreases lead from a start value to a final value | Waterfall chart |
| Show the parts of a whole with a small number of categories | Pie or donut chart |
| Show the parts of a whole with many categories or a hierarchy | Treemap |
| Show the loss between the sequential stages of a process | Funnel chart |
| Show the correlation between two numeric values; a third one as bubble size | Scatter (bubble) chart |
| Read exact values, one row per item | Table |
| Cross two dimensions, expand and collapse a hierarchy, show subtotals | Matrix |
| Highlight one or several key figures | Card |
| Show progress toward a target, with a trend | KPI |
| Show progress of one value toward a goal on a dial | Gauge |
| Split a total by any dimension, in any order | Decomposition tree |
| Find what drives a metric up or down | Key influencers |
| Compare the same chart for each region, side by side | Small multiples |

A **KPI** visual needs three things: a value, a trend axis and a target. Sort by the trend axis **before** you convert the visual to a KPI: a KPI has no sort option.

**Small multiples** split a bar, column, line or area chart into a grid by a field. The axes are synchronized; the grid goes up to 6 x 6, and the rest loads as you scroll. The default grid depends on the base theme: 1 x 4 or 4 x 1, depending on the orientation, with **Fluent 2** (new reports); 2 x 2 with the Classic themes. You can change the rows and columns in the **Small multiples** card.

**Maps**: a filled map shades regions, a bubble map sizes points, a shape map (preview) compares custom regions (floor plans, sales territories) from a TopoJSON or GeoJSON file. The Bing maps visuals are scheduled for deprecation, without a firm date: choose Azure Maps for new reports. An administrator can disable the Azure Maps visual in the tenant.

> **Exam trap.** Waterfall and funnel both show steps. A waterfall explains positive **and** negative contributions to a total; a funnel shows a quantity that shrinks from stage to stage.

Built-in visuals come first. A custom visual comes from Microsoft AppSource or from your own development, it doesn't always support export or bookmarks, and Copilot doesn't use it.

<!-- section: format-visuals | objectives: 3.1.2 -->
## Format and configure visuals

In the **Format visual** pane, the **Visual** tab holds what is specific to the type (axes, legend, data labels, colors), and the **General** tab holds what all visuals share (properties, title, effects, header icons, tooltips, alt text).

| Requirement | Setting |
| --- | --- |
| Values spread over several orders of magnitude | Y axis > Range > **Logarithmic** (no zero, no mix of positive and negative values) |
| Lowest rank at the top of a line chart | Y axis > Range > **Invert range** |
| Same scale on two charts | Y axis > Range: fixed **Minimum** and **Maximum** |
| Full numbers instead of 1.2M | **Display units**: None (most visuals use Auto) |
| Exact values on the bars, less space | Turn on **Data labels**, turn off the axis |
| Months or products without sales must appear | Field menu > **Show items with no data** |
| Totals recalculated or hidden in a matrix | Subtotals and grand total settings |

By default, a visual omits the rows and columns whose measure is blank. **Show items with no data** brings them back, but it also blocks the export of underlying data for that visual.

To reuse a format, save it as a **style preset** (Format visual > **Style presets** > Add style preset): every visual of the same type can apply it, and one preset can become the default. Style presets are stored in the custom theme of the report.

When the same property is set in several places, the first one in this list wins:

1. The format set on the visual itself.
2. The named style preset applied to the visual.
3. The base visual style of the visual type.
4. The base theme of the report.

<!-- section: themes | objectives: 3.1.4 -->
## Apply and customize a theme

A **report theme** sets the colors, fonts and default formats of the whole report. The custom theme sits on top of the base theme that Microsoft manages.

| Task | Command |
| --- | --- |
| Apply a built-in or organizational theme | **Design** ribbon > **Themes** gallery (in the service: **View > Theme**) |
| Change colors, text, visual, page and filter pane defaults without code | **Design > Customize theme** |
| Reuse the theme in another report | **Design > Download theme**, then **Import theme** in the other report |
| Set properties that the pane doesn't offer | Edit the theme JSON file, then import it |
| Remove the custom theme | **Reset to default** in the gallery |

A theme file is a JSON document: a name, plus only the properties that you want to change:

```json
{
  "name": "Contoso",
  "dataColors": ["#1F4E79", "#2E8B57", "#C55A11", "#7F7F7F"],
  "background": "#FFFFFF",
  "foreground": "#252423",
  "tableAccent": "#1F4E79",
  "good": "#2E8B57",
  "neutral": "#D9B300",
  "bad": "#C00000"
}
```

What decides most questions:

- **A theme doesn't override a visual formatted by hand.** To return to the theme, use **Reset all style settings to default** on the visual: conditional formatting rules and button actions are kept. **Reset all settings to default** removes them too.
- Pick **theme colors** in the color picker: they follow a change of theme. A color picked in **More colors** stays fixed.
- Applying or importing a theme replaces the previous custom theme and its customizations.
- Data colors are assigned in the order in which the series appear, so the same region can have two colors on two visuals. Assign the color in the Format pane, or drive it with a measure.
- **Organizational themes** (preview) are uploaded by an administrator in the admin portal and appear in every author's gallery.

> **Exam trap.** "Apply the corporate colors to 20 existing reports with the least effort" = one theme, imported from a file or picked among the organizational themes in each report. Not a template (.pbit), which only serves new reports.

<!-- section: conditional-formatting | objectives: 3.1.5 -->
## Apply conditional formatting

In a table or a matrix, open the field menu > **Conditional formatting**: background color, font color, data bars, icons or web URL. In other visuals, select **fx** next to the property. In a matrix, it applies to values, subtotals and totals, never to row or column headers.

| Format style | Use it when |
| --- | --- |
| **Gradient** | A continuous scale from minimum to maximum, with an optional center color |
| **Rules** | Fixed thresholds: red below 0, green from 0 |
| **Field value** | A column or a measure returns the color (name, hex, RGB, HSL) or the URL |

The field that decides the format can differ from the formatted field: color the product name according to its margin. For a text status, write a measure that returns the color and choose **Field value**:

```text
Status Color =
SWITCH (
    SELECTEDVALUE ( Orders[Status] ),
    "Accepted", "#2E8B57",
    "Declined", "#C00000",
    "#7F7F7F"
)
```

The measure must return **text**. The same style feeds a **dynamic title** (General > Title > fx): the measure must also return text, because a number or a date isn't accepted.

```text
Sales Title =
"Sales for " & SELECTEDVALUE ( 'Date'[Year], "all years" )
```

> **Exam trap.** In a rule on a percentage field, enter `0.25` and choose **Number**. **Percent** means a percentage of the range between the lowest and the highest value shown, so the thresholds move with the data.

If the data contains `NaN`, gradients with automatic bounds and percent rules fail: use `DIVIDE` in the measure.

<!-- section: filters-slicers | objectives: 3.1.6 -->
## Apply slicing and filtering

The **Filters** pane has three levels:

| Level | Scope |
| --- | --- |
| **Filters on this visual** | One visual. Contains every field of the visual automatically; measures are allowed; **Top N** is available |
| **Filters on this page** | All visuals of the page |
| **Filters on all pages** | The whole report, pages added later included |

You can filter a visual by a field that it doesn't show. Each filter card offers **Basic filtering**, **Advanced filtering**, and for dates relative date or relative time. Relative time filters work in UTC.

Control what readers can do:

- **Lock filter**: visible, not editable. **Hide filter**: invisible in the pane and in the filter icon of the visual.
- The eye icon next to **Filters** hides the whole pane from readers; the filters still apply.
- Report settings can stop readers from changing the filter type, or from saving their filters. By default, a reader's choices persist from one visit to the next; **Reset to default** returns to the author's state.

Choose a **slicer** when the filter must be visible and used often on the canvas:

| Requirement | Slicer |
| --- | --- |
| A few choices, as buttons with images | Button slicer |
| A list or a dropdown with a hierarchy and labels | List slicer |
| A range of dates or numbers | Slicer, **Between** style |
| "Last 30 days", always current | Slicer, relative date or **Date picker** |
| Free text, contains or starts with | Input slicer |
| Exactly one value | **Single select** on |

With many slicers on DirectQuery, each click sends queries. Add an **Apply all slicers** button (Insert > Buttons): the visuals update once. It controls all slicers of the page, but not the Filters pane, which has its own **Apply** button in the **Query reduction** options.

> **Exam trap.** A filter or a slicer isn't security. Hiding or locking a filter doesn't protect the data: use row-level security.

Hiding a slicer doesn't stop it either: it still filters the page. **Publish to web** doesn't show the Filters pane, so plan slicers there.

<!-- section: page-settings | objectives: 3.1.9 -->
## Configure the report page

Select an empty area of the canvas, then open the **Format** pane:

| Card | What it sets |
| --- | --- |
| **Page information** | Name, use as a tooltip, landing page |
| **Canvas settings** | Type (16:9, 4:3, Letter, Tooltip, Custom), size and vertical alignment |
| **Canvas background** | Color or image of the page itself |
| **Wallpaper** | Color or image of the area around and behind the page |
| **Filters pane**, **Filter cards** | Look of the Filters pane on this page |

**Page view** (View tab) only changes how the page is displayed: **Fit to page** (default), **Fit to width** or **Actual size**. It doesn't change the dimensions of the canvas.

- **Landing page**: right-click the tab > **Set as landing page**. One page per report, and it can be a hidden page. Without it, the report opens on the page that was active when it was saved or published.
- **Hide page**: keeps drillthrough and tooltip pages out of the navigation. It isn't a security feature.
- A default page size can be set in the theme file; it applies to new pages only.

> **Exam trap.** Wallpaper isn't included in an export to PDF: white text on a dark wallpaper becomes unreadable. Put the dark color on the canvas background.

<!-- section: paginated-reports | objectives: 3.1.10 -->
## Choose when to use a paginated report

| | Power BI report (.pbix) | Paginated report (.rdl) |
| --- | --- | --- |
| Made for | Exploration, interactivity | Printing, PDF, exact layout |
| Long table | Scroll bar, only visible rows are printed | Expands over as many pages as needed, headings repeated |
| Tool | Power BI Desktop, Power BI service | Power BI Report Builder |
| Data | Semantic model | Semantic model or direct queries to a supported source, stored procedures included |
| Export formats | Excel or CSV per visual, PDF, PowerPoint | Excel, Word, PowerPoint, PDF, CSV, XML, MHTML |
| Typical case | Sales analysis | Invoices, statements, operational lists, mail merge |

Clues in the stem that point to a paginated report: "print all rows", "page headers and footers", "pixel-perfect", "one invoice per customer", "export to Word", "existing SSRS reports".

- No Premium capacity is required: paginated reports follow the same license rules as Power BI reports. Publishing to a shared workspace needs Pro or PPU, and at least the Contributor role.
- To keep interactivity **and** a printable list, add the **paginated report visual** to a Power BI report: fields of the semantic model feed the parameters of the paginated report. This visual does need a capacity: publish the report to a workspace on a **Premium or F64+ capacity**. It isn't rendered in subscriptions or exports of the Power BI report, and an app must also contain the paginated report.

<!-- section: key-points -->
## Key points

- Trend = line, rank over time = ribbon, positive and negative contributions = waterfall, stages = funnel, correlation = scatter, target with a trend = KPI.
- Format on the visual wins over the style preset, which wins over the theme. **Reset all style settings to default** gives the visual back to the theme.
- Conditional formatting: gradient, rules or field value; color and title measures must return text; percentages in rules are decimals with **Number**.
- Visual, page and report filters; lock = visible but fixed, hide = invisible. Neither is security.
- **Apply all slicers** reduces queries for slicers only.
- Page view changes the display, canvas settings change the size.
- Print every row, exact layout, Word export: paginated report made in Power BI Report Builder.
