DAX questions show a short measure to read, complete or correct. The expected skill is to know in which filter context an expression runs, and which function changes that context. The examples use `Sales`, `Inventory`, `Product`, `Customer` and a marked `Date` table.

<!-- section: aggregation-measures | objectives: 2.2.1 -->
## Create single aggregation measures

A measure returns one value for the current **filter context**: the slicers, the filters, and the row and column headers of the visual.

```text
Total Sales = SUM ( Sales[SalesAmount] )
Orders = DISTINCTCOUNT ( Sales[OrderNumber] )
Sales Lines = COUNTROWS ( Sales )
Average Price = AVERAGE ( Sales[UnitPrice] )
Revenue = SUMX ( Sales, Sales[Quantity] * Sales[UnitPrice] )
Margin % = DIVIDE ( [Total Sales] - [Total Cost], [Total Sales] )
```

| Function | Counts or computes |
| --- | --- |
| `COUNT ( column )` | Rows where the column isn't blank (numbers, dates, text) |
| `COUNTA ( column )` | Same, and also accepts TRUE/FALSE |
| `COUNTROWS ( table )` | Rows of the table; the best choice for counting rows |
| `DISTINCTCOUNT ( column )` | Distinct values, **blank included** |
| `DISTINCTCOUNTNOBLANK ( column )` | Distinct values without the blank |
| `SUMX`, `AVERAGEX`, `MINX`, `MAXX` | An expression evaluated for each row of a table, then aggregated |

`DIVIDE` returns blank when the denominator is zero or blank, or the third argument if you give one. Leave blank rather than 0 in most measures: visuals hide blank rows, whereas a 0 forces them to show every customer or product.

> **Exam trap.** `SUM ( Sales[Quantity] ) * SUM ( Sales[UnitPrice] )` multiplies two totals and is wrong at every level above the single row. A calculation per row needs `SUMX`. In the same way, a distinct count total isn't the sum of its rows: an order with two categories counts once in the total.

<!-- section: calculate | objectives: 2.2.2 -->
## Use CALCULATE

`CALCULATE ( expression, filter1, filter2... )` evaluates an expression in a **modified** filter context. All the filters apply together (AND).

```text
Blue Sales = CALCULATE ( [Total Sales], 'Product'[Color] = "Blue" )

Blue Sales Kept =
CALCULATE ( [Total Sales], KEEPFILTERS ( 'Product'[Color] = "Blue" ) )

Category Share =
DIVIDE (
    [Total Sales],
    CALCULATE ( [Total Sales], REMOVEFILTERS ( 'Product'[Category] ) )
)

Sales in Large Months =
CALCULATE (
    [Total Sales],
    FILTER ( VALUES ( 'Date'[Year Month] ), [Total Sales] > 100000 )
)
```

| Need | Write |
| --- | --- |
| Force a value, whatever the user selected on that column | `column = value`: **replaces** the filter on that column |
| Add a condition and keep the user's selection | `KEEPFILTERS ( ... )`: intersects |
| Denominator of a share of total | `REMOVEFILTERS ( column or table )`, or `ALL` |
| Ignore every filter of a table except one column | `ALLEXCEPT ( table, column )` |
| Condition on a measure | `FILTER ( VALUES ( column ), [Measure] > x )` |
| Use an inactive relationship | `USERELATIONSHIP ( column1, column2 )` |

In a table visual by color, `Blue Sales` shows the blue total on **every** row, because the filter of the row is replaced. `Blue Sales Kept` shows a value on the Blue row only.

**Context transition**: in a row context (a calculated column or an iterator), `CALCULATE` turns the current row into a filter. A measure called there does so automatically. Without it, `SUM ( Sales[SalesAmount] )` in a calculated column of `Customer` returns the same grand total on every row.

> **Exam trap.** A Boolean filter such as `[Total Sales] > 100000` returns an error, because it can't reference a measure. Use `FILTER`, on the values of one column rather than on a whole table.

<!-- section: time-intelligence | objectives: 2.2.3 -->
## Implement time intelligence measures

Classic time intelligence functions need a date table that is contiguous and marked, and they take its date column as argument.

```text
Sales YTD = TOTALYTD ( [Total Sales], 'Date'[Date] )
Sales FYTD = TOTALYTD ( [Total Sales], 'Date'[Date], "6/30" )
Sales PY = CALCULATE ( [Total Sales], SAMEPERIODLASTYEAR ( 'Date'[Date] ) )

Sales YoY % =
VAR PriorYear = [Sales PY]
RETURN
    DIVIDE ( [Total Sales] - PriorYear, PriorYear )

Sales Rolling 3M =
CALCULATE (
    [Total Sales],
    DATESINPERIOD ( 'Date'[Date], MAX ( 'Date'[Date] ), -3, MONTH )
)
```

| Requirement | Function |
| --- | --- |
| Running total since the start of the year, quarter or month | `TOTALYTD`, `TOTALQTD`, `TOTALMTD`, or `CALCULATE` with `DATESYTD`, `DATESQTD`, `DATESMTD` |
| Fiscal year ending on June 30 | Last argument of `TOTALYTD` or `DATESYTD`: `"6/30"` |
| Same period one year earlier | `SAMEPERIODLASTYEAR`, the same as `DATEADD ( dates, -1, YEAR )` |
| Same days shifted by n days, months, quarters or years | `DATEADD` |
| The **whole** previous month, quarter or year | `PARALLELPERIOD`, `PREVIOUSMONTH`, `PREVIOUSQUARTER`, `PREVIOUSYEAR` |
| Last n months up to a date | `DATESINPERIOD` |

> **Exam trap.** With June 10 to 21 selected, `DATEADD ( 'Date'[Date], 1, MONTH )` returns July 10 to 21, but `PARALLELPERIOD ( 'Date'[Date], 1, MONTH )` returns all of July. "Compare with the full previous month" is `PARALLELPERIOD` or `PREVIOUSMONTH`, not `DATEADD`.

<!-- section: statistical-functions | objectives: 2.2.4 -->
## Use basic statistical functions

| Requirement | Function |
| --- | --- |
| Typical value that a few very large orders don't distort | `MEDIAN` |
| Arithmetic mean; blanks are ignored, zeros count | `AVERAGE` |
| Average of a calculation per customer, per day... | `AVERAGEX ( VALUES ( Customer[CustomerKey] ), [Total Sales] )` |
| Spread of values, data is a sample | `STDEV.S`, `VAR.S` |
| Spread of values, data is the whole population | `STDEV.P`, `VAR.P` |
| Value under which 90 % of the deliveries fall | `PERCENTILE.INC ( Sales[DeliveryDays], 0.9 )` |
| Position of a product | `RANKX` |

```text
Product Rank =
RANKX ( ALL ( 'Product'[Product] ), [Total Sales], , DESC, Dense )
```

`RANKX` ranks in descending order by default. `Skip` (default) leaves a gap after a tie (1, 2, 2, 4); `Dense` doesn't (1, 2, 2, 3).

> **Exam trap.** Without `ALL`, `RANKX` compares each product with itself only, because the visual already filters the table to one product: every rank is 1.

<!-- section: semi-additive | objectives: 2.2.5 -->
## Create semi-additive measures

A stock level or an account balance can be added up across products and stores, but **not across dates**: the stock of March isn't the sum of its 31 daily values. A **semi-additive** measure sums over the other dimensions and takes one date of the period.

```text
Stock on Last Date =
CALCULATE ( SUM ( Inventory[Quantity] ), LASTDATE ( 'Date'[Date] ) )

Stock Month End =
CLOSINGBALANCEMONTH ( SUM ( Inventory[Quantity] ), 'Date'[Date] )

Last Known Stock =
LASTNONBLANKVALUE ( 'Date'[Date], SUM ( Inventory[Quantity] ) )

Average Daily Stock =
AVERAGEX ( VALUES ( 'Date'[Date] ), CALCULATE ( SUM ( Inventory[Quantity] ) ) )
```

| Requirement | Function |
| --- | --- |
| Value on the last date of the period | `LASTDATE` in `CALCULATE` |
| Value at the end or start of the month, quarter or year | `CLOSINGBALANCEMONTH`, `OPENINGBALANCEMONTH` and their QUARTER and YEAR versions |
| Last date that has data (no stock count on weekends, month in progress) | `LASTNONBLANKVALUE`, or `LASTNONBLANK` in `CALCULATE` |
| Average level over the period | `AVERAGEX` over the dates |

> **Exam trap.** `LASTDATE ( 'Date'[Date] )` returns the last date of the **date table** in the context. If the stock wasn't counted that day, the measure is blank. "The most recent available value" points to `LASTNONBLANKVALUE`.

<!-- section: quick-measures | objectives: 2.2.6 -->
## Create a quick measure

A **quick measure** writes the DAX for you. Right-click a field in the **Data** pane (or a value in a visual), select **New quick measure**, choose a calculation, then drag the fields.

| Category | Examples |
| --- | --- |
| Aggregate per category | Average, variance, maximum, minimum, weighted average per category |
| Filters | Filtered value, difference from filtered value, sales from new customers |
| Time intelligence | Year-to-date total, year-over-year change, rolling average |
| Totals | Running total, total for category (filters applied or not) |
| Mathematical operations | Division, percentage difference, correlation coefficient |
| Text | Star rating, concatenated list of values |

The result is an ordinary model measure: you can read and edit its formula, rename it, and use it in any visual. Limits: you must be able to modify the model, and time intelligence quick measures aren't available in **DirectQuery** mode.

> **Exam tip.** "With the least effort" or "without writing DAX", for a running total or a year-over-year change, points to a quick measure.

<!-- section: calculated-tables-columns | objectives: 2.2.7 -->
## Create calculated tables or columns

**New column** adds a column, evaluated row by row. **New table** takes any expression that returns a table.

```text
Price Band =
SWITCH (
    TRUE (),
    'Product'[ListPrice] < 50, "Low",
    'Product'[ListPrice] < 500, "Medium",
    "High"
)

Line Category = RELATED ( 'Product'[Category] )

Customer Class =
IF ( CALCULATE ( SUM ( Sales[SalesAmount] ) ) < 2500, "Low", "High" )

All Employees = UNION ( 'Employees North', 'Employees South' )

Sold Products = DISTINCT ( Sales[ProductKey] )

Monthly Sales =
SUMMARIZECOLUMNS ( 'Date'[Year], 'Date'[Month], "Sales", [Total Sales] )
```

- `RELATED` goes from the "many" side to the "one" side: a column of `Sales` reads `Product`. `RELATEDTABLE` goes the other way and returns rows: `COUNTROWS ( RELATEDTABLE ( Sales ) )` in `Product`.
- `UNION` combines columns by position, whereas a Power Query append uses names.
- Calculated tables and columns are recomputed at refresh. They take space in the model and don't react to slicers.

> **Exam trap.** In a calculated column, `Sales[Quantity] * Sales[UnitPrice]` works because there is a current row. The same formula in a measure returns an error: a measure has no row context, so use `SUMX`.

<!-- section: calculation-groups | objectives: 2.2.8 -->
## Create calculation groups

A **calculation group** applies the same logic to any measure: with 20 measures and the YTD, PY and YoY variants, 3 calculation items replace 60 measures. In the Model view, select **Calculation group**, accept **Discourage implicit measures**, and write one **calculation item** per variant. `SELECTEDMEASURE ()` stands for the measure in the visual.

```text
Current = SELECTEDMEASURE ()
YTD = CALCULATE ( SELECTEDMEASURE (), DATESYTD ( 'Date'[Date] ) )
PY = CALCULATE ( SELECTEDMEASURE (), SAMEPERIODLASTYEAR ( 'Date'[Date] ) )
```

- In a report, place the calculation group column on the columns of a matrix, or in a slicer.
- One item can be used in a measure: `CALCULATE ( [Orders], 'Time Intelligence'[Time Calculation] = "YTD" )`.
- To show an item as a percentage, turn on its **Dynamic format string** and enter `"#,##0.00%"`.
- With several groups, the **precedence** property decides the order: the highest is the outer expression. For a measure worth 10, "plus 2" (precedence 100) and "times 2" (precedence 200) give (10 + 2) × 2 = 24.

> **Exam trap.** Calculation items apply only to **explicit** measures. After you create a group, authors can't drop a numeric column into a visual as a value any more: they need a measure. Implicit measures that already exist in visuals continue to work, without the calculation items.

<!-- section: key-points -->
## Key points

- Row-level calculations use `SUMX`; safe ratios use `DIVIDE`; row counts use `COUNTROWS`.
- `CALCULATE` replaces the filter on the same column; `KEEPFILTERS` intersects; `REMOVEFILTERS` gives the denominator.
- `DATEADD` shifts the selection; `PARALLELPERIOD` returns full periods; a fiscal year end is an argument of `TOTALYTD`.
- Balances: `LASTDATE`, `CLOSINGBALANCEMONTH`, or `LASTNONBLANKVALUE` when the last day has no data.
- Quick measure = DAX generated from a dialog; calculation group = one logic for many explicit measures.
