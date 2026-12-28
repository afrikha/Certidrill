A report is read by clicking: a selection filters the other visuals, a button opens a page, a tooltip gives the detail. Exam questions describe the behavior that readers expect and ask which feature gives it, and above all which option must be on or off for it to work.

<!-- section: choose-feature | objectives: 3.2.1, 3.2.2, 3.2.4, 3.2.8 -->
## Which feature for which behavior

| Requirement | Feature |
| --- | --- |
| Detail of one item on another page, filtered on that item | **Drillthrough** |
| Go from Year to Quarter to Month inside one visual | **Drill down** in a hierarchy |
| Small extra detail on hover, without leaving the page | **Report page tooltip** |
| Switch between a chart and a table at the same place | **Bookmarks** on buttons |
| Return to a prepared state of filters | **Bookmark** with **Data** on |
| Move between pages with buttons that follow the page names | **Page navigator** |
| One selection of year applied on several pages | **Sync slicers** |
| A selection that must not change a given visual | **Edit interactions** > None |

> **Exam trap.** Drill **down** stays in the visual and needs a hierarchy. Drill**through** changes page and needs a field in the drillthrough well of the target page.

<!-- section: bookmarks | objectives: 3.2.1 -->
## Configure bookmarks

A **report bookmark** captures the state of a page: current page, filters, slicers, selection in the visuals, sort order, drill level, visibility of objects, focus or spotlight. Open **View > Bookmarks**, prepare the page, then select **Add**. After a change, use **More options (...) > Update**: a bookmark doesn't follow later changes by itself.

The options of the bookmark decide what it restores:

| Option | On | Off |
| --- | --- | --- |
| **Data** | Restores filters and slicers | Keeps the reader's current filters |
| **Display** | Restores which visuals are visible, and the spotlight | Visibility doesn't change |
| **Current page** | Goes to the page where the bookmark was created | Applies to the page being viewed |
| **All visuals** / **Selected visuals** | Every visual of the page | Only the visuals selected when the bookmark was created or updated |

Typical case, a chart/table switch:

1. Put the chart and the table at the same place.
2. In the **Selection** pane, hide the table; add the bookmark "Chart".
3. Hide the chart, show the table; add the bookmark "Table".
4. On both bookmarks, turn **Data** off, and choose **Selected visuals** if other objects of the page must stay as they are.
5. Add two buttons with the **Bookmark** action, or a bookmark navigator.

> **Exam trap.** "When users switch from the chart to the table, their slicer choices are lost": the bookmark was saved with **Data** on. Turn it off.

- A **reset filters** button = a bookmark of the page with no selection, **Data** on. For slicers only, a **Clear all slicers** button is enough.
- **Bookmark groups** (select several, More options > Group) organize the list and feed a bookmark navigator. **View** plays the bookmarks as a slide show; from a bookmark inside a group, only that group is played.
- A bookmark doesn't store the **position** of the visuals. Adding a slicer to a page after the bookmark was created clears that slicer when the bookmark is applied.

**Personal bookmarks** are created by readers in the Power BI service, without edit permission: at most 20 per report and 2,000 across all reports, not grouped, and one can become the reader's default view. They expire after six months.

<!-- section: tooltips | objectives: 3.2.2 -->
## Create custom tooltips

| Type | Content | Where to set it |
| --- | --- | --- |
| Visual tooltip (default) | Fields of the visual, plus those in the **Tooltip** well | Build visual pane; **General > Tooltips** for the look |
| Report page tooltip | A small report page, filtered on the data point | A page set as a tooltip |
| Help tooltip | Text or page that explains the visual, from an icon in the header | **General > Header icons > Help tooltip** |

If one more value is enough, drag the measure to the **Tooltip** well: no page to create.

To create a **report page tooltip**:

1. Add a page. In **Format > Page information**, turn on the use as a tooltip.
2. In **Canvas settings**, choose the **Tooltip** type (320 x 240 pixels). Set the page view to **Actual size** to see the real size.
3. Add the visuals.
4. Drag the fields that trigger it to **Tooltip fields**. Every visual that uses one of these fields shows the page automatically.
5. Hide the page.

To force a page on one visual, or to choose when two pages match: **General > Tooltips > Type: Report page**, then select the **Page**. **Auto** returns to the automatic choice.

Limits: a report page tooltip isn't interactive (no slicer, button or scroll), a screen reader doesn't read its content, it doesn't work on dashboard tiles, and R and Python visuals don't appear in it. Tables and matrices have no **Tooltip** well, but accept a report page tooltip.

> **Exam trap.** The tooltip page exists but the default tooltip appears: the page isn't set as a tooltip, or the field in **Tooltip fields** isn't in the visual, or it has another aggregation there (Sum on one side, Average on the other).

<!-- section: interactions | objectives: 3.2.3 -->
## Edit interactions between visuals

By default, a selection in one visual acts on all the others of the page. In Desktop, select the **source** visual, then **Format > Edit interactions**; icons appear on the other visuals:

| Icon | Effect on the target visual |
| --- | --- |
| **Filter** | Shows only the data of the selection |
| **Highlight** | Keeps all the data, dims what isn't selected |
| **None** | Doesn't react |

- Line charts, scatter charts and maps can only be **filtered**, not highlighted.
- The setting is made per pair and in one direction: to isolate A and B from each other, set None on B from A, then on A from B.
- It works for slicers too: a slicer can leave one card untouched, for example a card with the total of the company.
- Drilling down in a visual doesn't filter the others by default. To change this: **Format > Apply drill down filters to > Entire page** (in the service: **Visual interactions > Drilling filters other visuals**).

> **Exam trap.** To see the share of the selection within the total bar, choose **Highlight**. To see only the values of the selection, with an axis that adapts, choose **Filter**.

<!-- section: sync-slicers | objectives: 3.2.6 -->
## Configure sync slicers

A slicer acts on its own page only. To extend it: **View > Sync slicers**, select the slicer, then check the pages.

| Column | Checked |
| --- | --- |
| **Sync** | The selection filters this page and is shared with the other synced pages |
| **Visible** | The slicer appears on this page |

**Sync** on and **Visible** off filters a page without showing the slicer there: useful to save space, but tell the reader, for example with a dynamic title.

Under **Advanced options**, a **group name** links separate slicers: the slicers with the same name share their selection (**Sync filter changes**) or their field (**Sync field changes**). This suits two slicers based on different tables.

> **Exam trap.** All pages must be filtered by the same value, with nothing to choose for the reader: a **Filters on all pages** filter is simpler. The reader must choose, on some pages only: sync slicers.

<!-- section: navigation | objectives: 3.2.4 -->
## Configure navigation

Buttons, shapes and images have an **Action** card:

| Action type | Effect |
| --- | --- |
| **Back** | Returns to the previous page |
| **Page navigation** | Opens a page of the report |
| **Bookmark** | Applies a bookmark |
| **Drill through** | Opens a drillthrough page, filtered on the selection |
| **Web URL** | Opens a web page |
| **Apply all slicers**, **Clear all slicers** | Act on all slicers of the page |

A **navigator** (Insert > Buttons > Navigator) creates a whole set of buttons:

- **Page navigator**: one button per page, with the page names and order. It updates when you add, rename, move or delete a page. Hidden pages and tooltip pages can be left out.
- **Bookmark navigator**: one button per bookmark, or per bookmark of a chosen group. **Allow deselection** adds a neutral state.

A button destination can be conditional: use **fx** on **Destination** with a text field or measure that returns the exact page name. One button and a single-select slicer can then replace many buttons.

Buttons have a format per state (default, on hover, on press, disabled, loading). In Desktop, press **Ctrl** and select to test a button; readers just select it.

> **Exam trap.** "The navigation must follow new and renamed pages without maintenance" = page navigator, not a row of buttons with the Page navigation action.

<!-- section: drillthrough | objectives: 3.2.8 -->
## Configure drillthrough

1. Create the detail page.
2. In the **Drillthrough** section of the Visualizations pane, add the field to the well, for example `Product[Product Name]`. Several fields are possible.
3. Power BI adds a **Back** button to the page.
4. Build the visuals; hide the page.

The reader right-clicks a data point of a visual that contains this field, then selects **Drill through** and the page. The target page receives the value of the point, and the filters of the source page are passed on too.

| Need | Solution |
| --- | --- |
| Make drillthrough visible for users who don't right-click | Button with the **Drill through** action and a destination. It is disabled until one data point is selected |
| Start from the tooltip | **Actions** in the tooltip of the visual |
| Go to a page of another report | **Cross-report drillthrough** |

For **cross-report drillthrough**, both reports are published to the same workspace, the option is enabled in the settings of the **target** report, and the fields have the same names and types in both models. It works in the Power BI service only, not between two files in Desktop.

If the page is missing from the menu, check that:

- the field in the well is really in the source visual, and not another column with the same content;
- the field isn't aggregated (Sum, Count) in the source visual;
- for a button, a data point is selected.

> **Exam trap.** A drillthrough page is interactive, a tooltip page isn't. "Users must be able to filter or export the detail" = drillthrough.

<!-- section: key-points -->
## Key points

- Bookmark: **Data** = filters and slicers, **Display** = visibility, **Current page** = navigation. Turn **Data** off for a visual switch.
- Personal bookmarks: created by readers, 20 per report.
- Tooltip page: type Tooltip, use as a tooltip on, field in **Tooltip fields**, page hidden, no interaction.
- Edit interactions: from the source visual, Filter, Highlight or None on each target.
- Sync slicers: **Sync** applies the filter, **Visible** shows the slicer; the two are independent.
- Page navigator and bookmark navigator update by themselves.
- Drillthrough: field in the well of the target page, right-click or button, Back button added automatically; between reports, same workspace and same field names.
