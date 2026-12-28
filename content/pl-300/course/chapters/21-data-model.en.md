A good model gives correct totals and is easy for report authors to use. Exam questions show a few tables and a wrong result, or a requirement such as "analyze by order date and by ship date", and ask which property, relationship setting or table to change.

<!-- section: table-column-properties | objectives: 2.1.1 -->
## Configure table and column properties

Properties are set in the **Properties** pane of the Model view, or in the **Column tools** and **Table tools** ribbons. In the Model view, hold **Ctrl** to select several objects and change a common property once.

| Requirement | Property |
| --- | --- |
| Months appear as April, August, December | **Sort by column**: sort `Month` by `Month Number` |
| `Year`, `Unit Price` or `Customer ID` is summed in visuals | **Summarization** (Summarize by): **Don't summarize**, or Average for a rate |
| A map puts "CA" in Canada instead of California | **Data category**: State or Province |
| Keys and technical columns clutter the **Data** pane | **Is hidden**: Yes |
| Authors don't know what a field means | **Description**, shown as a tooltip in the **Data** pane |
| 60 measures in one long list | **Display folder**; `Finance\Currencies` creates a subfolder, `;` puts the field in two folders |
| The refresh must fail if a key is missing | **Is nullable**: No |
| Show amounts with a currency symbol or as a percentage | **Format** (the stored value doesn't change) |

Points to remember:

- Sort by column needs **one** sort value for each value of the sorted column. `January` can be sorted by `1`, but not by `202601`, `202701`..., which returns an error. To sort `Jan 2026`, use a column such as `202601`.
- A numeric column with the ∑ symbol creates an **implicit measure** when it is dropped into a visual. **Explicit measures** are written in DAX. The model property **Discourage implicit measures** removes the symbol and forces authors to use measures.
- A table that holds only measures: create it with **Enter data**, move the measures there, then hide its single column.

> **Exam trap.** Hiding a column isn't security. A hidden column can still be used in measures, relationships and queries on the model. To restrict rows, use row-level security (RLS).

<!-- section: role-playing-dimensions | objectives: 2.1.2 -->
## Implement role-playing dimensions

A **role-playing dimension** filters the same facts in several ways: a date table for order date, ship date and delivery date; an airport table for departure and arrival. Two tables can have only **one active relationship**. The others are inactive (dashed line) and don't filter anything by default.

| | One dimension, inactive relationships | One dimension table per role |
| --- | --- | --- |
| Design | `Date` active on `OrderDate`, inactive on `ShipDate` | `Date` and `Ship Date`, both with an active relationship |
| Measures | One extra measure per role, with `USERELATIONSHIP` | The same measure works for every role |
| Order date and ship date in the same visual | Not possible as separate filters | Possible |
| Model size | Smaller | Slightly larger |
| Choose it when | Only a few measures use the second role | Users filter or group by both roles at once, or RLS must apply through the role |

```text
Orders Shipped =
CALCULATE (
    COUNTROWS ( Sales ),
    USERELATIONSHIP ( Sales[ShipDate], 'Date'[Date] )
)
```

To create the second table, use a calculated table for an Import model, or a query that references the first one:

```text
Ship Date = 'Date'
```

Then create the active relationship and rename the columns (`Ship Year`, `Ship Month`), so that visual titles stay clear. The copy has the columns only: formats, descriptions and hierarchies must be set again.

> **Exam trap.** `USERELATIONSHIP` doesn't create a relationship. The inactive relationship must already exist in the model, otherwise the measure returns an error. And row-level security filters pass only through **active** relationships.

<!-- section: relationships | objectives: 2.1.3 -->
## Define cardinality and cross-filter direction

Power BI Desktop detects relationships when data is loaded, mainly from column names, and proposes a cardinality from the current values. Check the result: a column that is unique today may not be tomorrow.

| Cardinality | Use | Possible directions |
| --- | --- | --- |
| Many-to-one / one-to-many | The normal case: dimension key (unique) to fact key | Single or Both |
| One-to-one | Two tables with the same unique key. Usually better merged into one table in Power Query | Both only |
| Many-to-many | Neither column is unique, for example targets stored by product category | Single (either way) or Both |

**Single** direction means that filters go from the "one" side to the "many" side: `Product` filters `Sales`. **Both** also lets `Sales` filter `Product`. Prefer Single: bidirectional relationships slow down queries and can create ambiguous filter paths.

| Requirement | Answer |
| --- | --- |
| Filter facts by dimension attributes | Many-to-one, Single |
| A customer has several accounts, an account several customers | Bridging table with two one-to-many relationships, one of them set to Both |
| A slicer must show only the products that have sales | Keep Single; add a visual-level filter on the slicer: `[Total Quantity]` is not blank |
| One measure must count the countries that bought a product | `CROSSFILTER ( ..., BOTH )` inside that measure |
| Error "One of the columns must have unique values" | Remove the duplicates of the dimension key, or add a table of distinct keys |
| Same total repeated on every row of a visual | The filter doesn't reach the fact table: relationship missing, inactive or in the wrong direction |

```text
Different Countries Sold =
CALCULATE (
    DISTINCTCOUNT ( Customer[Country] ),
    CROSSFILTER ( Customer[CustomerKey], Sales[CustomerKey], BOTH )
)
```

A relationship doesn't enforce integrity. If `Sales` contains a `ProductID` that doesn't exist in `Product`, the sales appear under **(Blank)**: repair the dimension instead of hiding the row. With a many-to-many relationship, no blank row is added, so grouping by the dimension leaves these sales out without a warning, and `RELATED` can't be used.

> **Exam trap.** "Set the cross-filter direction to Both" is often a wrong option that would work but slows the model down. Choose it only for a bridging table; for a slicer or one measure, a visual filter or `CROSSFILTER` is the better answer.

<!-- section: date-table | objectives: 2.1.4 -->
## Create a common date table

A **common date table** filters all the fact tables at once: sales, budget and stock share the same year and month. Its requirements:

- a column of type **Date** or **Date/time**, with unique values and no blanks;
- no missing dates between the first and the last one;
- full years (calendar or fiscal);
- if the column is Date/time, the same time on every row.

| Method | When |
| --- | --- |
| Table from the source | The data warehouse already has a date dimension; also for DirectQuery models |
| Power Query, or a shared dataflow | One definition for several models |
| `CALENDAR ( start, end )` | You choose the range |
| `CALENDARAUTO ( [month] )` | The range covers every date of the model, in full years; the parameter is the last month of the fiscal year |
| Auto date/time | Quick exploration only |

```text
Date =
ADDCOLUMNS (
    CALENDARAUTO (),
    "Year", YEAR ( [Date] ),
    "Month Number", MONTH ( [Date] ),
    "Month", FORMAT ( [Date], "mmmm" )
)
```

Then: **Mark as date table** and select the date column, sort `Month` by `Month Number`, relate the date column to each fact table, and hide the date columns of the facts.

**Auto date/time** creates one hidden table for each date column. It is on by default, uses calendar years only, can't filter two fact tables with one selection, and increases the model size. Turn it off in **Options** > **Data Load** once you have a date table.

> **Exam trap.** Marking is required for classic time intelligence functions when the relationship uses a whole-number key such as `20261231`. If a time intelligence measure returns wrong values with such a key, mark the date table. Marking a table also removes the automatic date hierarchies: visuals built on them must be fixed.

Learn now recommends **calendar-based time intelligence**, which supports 4-4-5 and other calendars, but the feature is still in preview.

<!-- section: calculated-columns-tables | objectives: 2.1.5 -->
## Choose calculated columns and calculated tables

| | Power Query column | Calculated column | Calculated table | Measure |
| --- | --- | --- | --- | --- |
| Language | M | DAX | DAX | DAX |
| Computed | At refresh, before loading | At refresh, after loading | At refresh, after loading | When a visual asks for it |
| Stored in the model | Yes | Yes | Yes | No |
| Reacts to slicers | No | No | No | Yes |
| Usable in a slicer, on an axis or in a relationship | Yes | Yes | Yes | No |

| Requirement | Answer |
| --- | --- |
| Slicer on price bands (Low, Medium, High) computed for each row | Column, in Power Query if the source has what you need |
| Classify each customer from the total of their sales | Calculated column: it needs the relationship and an aggregation |
| Ratio that must be right at every level of a matrix | Measure |
| Copy of `Date` for a second role | Calculated table |
| Date table when no source provides one | Calculated table |
| Union, or list of distinct values, of tables already loaded | Calculated table |
| Static grouping available for several models | Power Query, or the source |

Prefer Power Query to a calculated column when both can do the work: calculated columns usually compress less well and lengthen the refresh.

> **Exam trap.** A calculated column doesn't react to the user's filters, because its values are computed at refresh. "The percentage must change with the slicer" always means a measure. "Users must slice by the result" always means a column.

<!-- section: key-points -->
## Key points

- Sort by column, Don't summarize, Data category and Is hidden fix most display problems without DAX.
- One active relationship between two tables: `USERELATIONSHIP` for a few measures, one table per role for simultaneous filters or RLS.
- Many-to-one with Single direction is the default choice; Both for bridging tables; one-to-one is always Both.
- Date table: unique, contiguous dates in full years, marked as date table, shared by all facts.
- Columns are computed at refresh and can be used in slicers; measures are computed at query time and react to them.
