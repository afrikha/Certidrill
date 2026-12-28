A slow report has one of three causes: the model holds too much data, a measure or a relationship is expensive, or the page asks for too much at once. The exam expects you to reduce the model first, then to measure before you change anything.

<!-- section: remove-rows-columns | objectives: 2.3.1 -->
## Remove unnecessary rows and columns

An Import model is compressed column by column. Columns with **many different values** (high cardinality) take the most space: identifiers, free text, timestamps. A smaller model refreshes faster, uses less capacity memory and answers faster. In shared capacity (Pro), a model is limited to 1 GB.

A column is useful only if it serves **reporting** (shown, filtered, grouped or summarized) or the **model structure** (relationship, calculation, sort, security role). Remove the others in Power Query: it is easy to add a column back later, and harder to remove one once reports use it.

| Finding | Action |
| --- | --- |
| Row GUID, comments or "last modified" timestamp that no report uses | Remove the column (**vertical filtering**) |
| Ten years of sales, reports on the last three years | Filter the rows by date in Power Query, with a parameter or a relative period (**horizontal filtering**) |
| A model for one region, source with all regions | Filter by entity, with a parameter |
| `OrderDateTime`, reports by day | Change the type to Date, or split into a date column and a time column |
| Order number `SO123456` | Remove the `SO` prefix, change to whole number, set **Don't summarize** |
| Calculated columns in DAX that Power Query could compute | Move them to Power Query, or to the source |
| Staging queries loaded as tables | Clear **Enable load** |
| Hidden date tables for each date column that isn't on the "many" side of a relationship | Turn off **Auto date/time**, use one date table |

Whole numbers are better than text: they can be stored with **value encoding**, whereas text always needs a dictionary (**hash encoding**), which costs memory and a lookup for each query.

To find the candidates, use **Show column statistics** in the quick queries of DAX query view: it returns the number of distinct values, the minimum and the maximum of each column.

> **Exam trap.** Hiding a column or a table in the model doesn't reduce its size, and a filter in the report doesn't either. Only what isn't loaded is saved: remove columns and filter rows in Power Query, before the load.

> **Exam trap.** Before you remove a column, check the relationships, the measures, the row-level security roles and the **Sort by column** settings. `Month Number` appears in no visual, but removing it breaks the order of the months.

<!-- section: performance-analyzer | objectives: 2.3.2 -->
## Find slow visuals with Performance Analyzer

**Performance Analyzer** records how long each visual of the page takes. In Power BI Desktop, it is on the **Optimize** ribbon. It is also available in the Power BI service, when you edit a report, from the **View** menu.

1. Open the pane and select **Start recording**.
2. Select **Refresh visuals**, or interact with the page: change a slicer, apply a filter.
3. Find the slowest visuals and expand them.
4. Select **Copy query**, or **Run in DAX query view** (Desktop only).
5. Select **Stop**, and **Export** to keep the results in a `.json` file.

| Dominant duration | Meaning | What to do |
| --- | --- | --- |
| **DAX query** | The model takes time to answer | Improve the measure, the relationships or the model size |
| **Direct query** | The external source takes time (DirectQuery tables) | Optimize the source, use Import, or reduce the queries |
| **Visual display** | The visual takes time to draw, images and geocoding included | Fewer data points, a Top N filter, another visual |
| **Other** | Preparation, or waiting for the other visuals | Fewer visuals on the page |

To reduce the number of queries, use the presets of the **Optimize** ribbon. **Query reduction** turns off cross-highlighting and cross-filtering and adds an **Apply** button to the filter pane: it is made for DirectQuery. **Interactivity** is the default and suits Import. **Pause visuals** stops the queries while you edit the page. Move the details to a drillthrough page or a tooltip page, so that they are queried only on demand.

> **Exam trap.** If **Other** dominates, rewriting the DAX changes nothing: the visual is waiting for its turn. The answer is to reduce the number of visuals. If **Visual display** dominates, the DAX isn't the cause either.

<!-- section: dax-query-view | objectives: 2.3.2 -->
## Analyze measures and relationships in DAX query view

**DAX query view** runs queries on the model without creating a visual. A query needs `EVALUATE`, which returns a table; `DEFINE` is optional and creates measures that exist only in the query. You can compare two versions of a measure before you touch the model:

```text
DEFINE
    MEASURE Sales[Growth New] =
        VAR PriorYear = CALCULATE ( [Total Sales], SAMEPERIODLASTYEAR ( 'Date'[Date] ) )
        RETURN
            DIVIDE ( [Total Sales] - PriorYear, PriorYear )
EVALUATE
SUMMARIZECOLUMNS (
    'Product'[Category],
    "Current version", [Growth],
    "New version", [Growth New]
)
ORDER BY 'Product'[Category]
```

If the results match, select **Update model: Overwrite measure** above the definition, or **Update model with changes**.

| Quick query (context menu of the **Data** pane) | Use |
| --- | --- |
| **Evaluate** | Result of a measure |
| **Define with references and evaluate** | Formula of the measure and of all the measures it calls |
| **Show top 100 rows**, **Show column statistics** | Content and cardinality of a table |
| **Define all measures in the model** | Read or search all the formulas |

What to look for:

| Expensive pattern | Better |
| --- | --- |
| The same expression evaluated twice | A variable (`VAR`), evaluated once |
| `FILTER ( 'Product', 'Product'[Color] = "Red" )` in `CALCULATE` | Boolean filter: `'Product'[Color] = "Red"`, with `KEEPFILTERS` to keep the user's selection |
| Blank replaced by 0 in a measure | Return blank, so that visuals don't display every combination |
| `IFERROR` or `ISERROR` | `DIVIDE`, or clean data in Power Query |
| Relationship with direction Both | Single, and `CROSSFILTER` in the one measure that needs it |
| Many-to-many relationship | One-to-many through a dimension or a bridging table |
| Chain of snowflake tables | One flattened dimension |

One-to-many relationships are the fastest. Many-to-many designs with a bridging table come next, then relationships with many-to-many cardinality.

> **Exam tip.** The tools are complementary: Performance Analyzer tells **which** visual is slow and gives its query; DAX query view lets you run that query, change the measure and check the result.

<!-- section: reduce-granularity | objectives: 2.3.3 -->
## Reduce granularity

When nobody reads the detail, load **summarized** data: it is often the most effective reduction. In Power Query, use **Group by** on the fact query, with the dimension keys as grouping columns and aggregations for the values.

| Source grain | Grouping | Effect |
| --- | --- | --- |
| Order line | Date, customer, product | Large reduction; order number is lost |
| Order line | Month, customer, product | Even larger reduction; daily analysis is lost |
| One sensor reading per second | Hour and sensor, with sum, count, minimum and maximum | Seconds are lost |

Rules:

- The grain must stay at least as fine as the **most detailed** report requirement. "Reports by week" excludes a load by month.
- For a monthly grain, keep a **date** column with the first day of the month, so that the relationship with the date table still works.
- Load what can be added up again: the sum and the number of rows, rather than an average. An average of averages is wrong, and a distinct count can't be recomputed from grouped rows.
- Removing a dimension key from the grouping is another way to raise the grain, if no report uses that dimension.

```text
MonthlySales = Table.Group(
    Source,
    {"MonthStart", "ProductID", "StoreID"},
    {
        {"SalesAmount", each List.Sum([SalesAmount]), type number},
        {"OrderLines", each Table.RowCount(_), Int64.Type}
    }
)
```

| Requirement | Answer |
| --- | --- |
| Trends by month, no detail needed | Group by month in Power Query or in the source |
| Trends by month, and the order lines on demand | Summarized Import table, plus the detail table in DirectQuery, shown on a drillthrough page |
| Smaller model, all the details still needed | Don't change the grain: remove columns and old rows, optimize types |

> **Exam trap.** Summarizing in a visual or in a measure doesn't reduce granularity: all the rows are already in the model. Granularity is reduced before the load, in Power Query or in the source, and the lost detail can't be recovered in the report.

<!-- section: key-points -->
## Key points

- Remove unused columns first, starting with those with many distinct values; then filter old rows; both in Power Query.
- Hidden isn't removed: hidden columns still take memory.
- Performance Analyzer: DAX query = model or measure; Visual display = drawing; Other = too many visuals; Direct query = source.
- DAX query view: test a new version of a measure with `DEFINE MEASURE`, then update the model.
- Variables, Boolean filters, blank results and single-direction one-to-many relationships are the usual corrections.
- Reduce granularity with **Group by**, never coarser than the detail that reports need, and keep additive values.
