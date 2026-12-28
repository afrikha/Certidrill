Once the data is clean, you give it the shape the model needs: the right type for each column, useful columns, the right level of detail, one row per observation. PL-300 often shows a table before and after, and asks for the transformation or the order of the steps. Read the target table first: it usually gives the answer away.

<!-- section: data-types | objectives: 1.3.1 -->
## Select the right data type

| Type | Choose it for | Remember |
| --- | --- | --- |
| **Whole Number** | Quantities, integer keys | 64-bit integer |
| **Decimal Number** | Measurements, rates, scientific values | Floating point, 15 digits of precision: small rounding differences |
| **Fixed decimal number** | Amounts of money | Always 4 decimal places, exact, no floating-point errors |
| **Percentage** | Rates in the editor | A Decimal Number with a display format |
| **Date**, **Time**, **Date/Time** | Moments | In the model, all three are stored as Date/Time |
| **Date/Time/Timezone** | Time stamps with an offset | Becomes Date/Time on load |
| **Duration** | Elapsed time | Becomes Decimal Number on load |
| **Text** | Names, and codes that aren't calculated: postal code, phone number | Keeps leading zeros |
| **True/False** | Flags | Set it explicitly |
| **Binary** | Content of files | Not supported in the model: remove the column |
| **Any** | Nothing: the column has no defined type | Avoid it in the output of a query: always define a type |

Three reasons to set types with care:

- **Commands depend on the type.** Year, month or "is in the previous 3 months" are only available on a date column.
- **Relationships and DAX depend on the type.** Both columns of a relationship should have the same type, and time intelligence needs a date column.
- **Size depends on the precision.** A Date/Time column with seconds has many distinct values. If the analysis stops at the day, convert it to **Date**; if the hour matters, split it into a date column and a time column.

> **Exam trap.** Formatting a Date/Time column as a date in the model doesn't remove the time: the relationship with the date table still compares the hidden time, and most rows find no match. Change the type to **Date** in Power Query.

> **Exam trap.** A TRUE/FALSE column left as **Any** looks right in Power BI Desktop, then shows -1 and 0 after a refresh in the service. Set the type to **True/False**.

<!-- section: detection-locale | objectives: 1.3.1 -->
## Control type detection and the locale

For a database, Power Query reads the types from the source. For files (CSV, Excel, text), it guesses from the **first 200 rows** and adds two steps, **Promoted Headers** and **Changed Type**.

A column that contains only whole numbers in the first 200 rows and "12.50" or "N/A" further down is therefore typed as Whole Number, with wrong or failed conversions later. Correct the type in the Changed Type step, or turn detection off in **Options > Data Load > Type Detection**, globally or for the current file.

You change a type with the icon in the column header, with **Data Type** on the Home or Transform tab, or with **Change Type** in the context menu.

The conversion of text into dates or numbers follows the **locale** of the file: 03/04/2026 is April 3 in France and March 4 in the United States. For a file produced in another country, don't change the whole report. Select **Change Type > Using Locale**, then the type and the locale **of the source**:

```text
Table.TransformColumnTypes(Source, {{"OrderDate", type date}}, "en-GB")
```

> **Exam trap.** The locale to select is the one in which the file was **written**, not the one of the report readers. If the automatic Changed Type step has already converted the column, remove that column from the step first: an error can't be converted back to a date.

<!-- section: add-columns | objectives: 1.3.2 -->
## Create columns

The **Add Column** tab keeps the original column and adds a new one; the same command on the **Transform** tab replaces the original.

| Need | Command |
| --- | --- |
| Extract the year, the month name, the start of the month | **Date** on a date column |
| Give a few examples and let Power Query find the logic | **Column From Examples** |
| If / then / else rules without code | **Conditional Column** |
| Any formula in M | **Custom Column** |
| A number for each row | **Index Column** (starts at 0 by default, or 1, or a custom start and increment) |
| Apply the same logic to several tables | **Invoke Custom Function** |

**Column From Examples** uses only the first 100 rows of the preview. If they aren't representative, filter or sort temporarily, create the column, then remove the temporary step.

**Conditional Column** tests its clauses **from top to bottom** and stops at the first one that is true. To classify revenue, start with the highest threshold:

```text
if [Revenue] >= 100000 then "Large"
else if [Revenue] >= 10000 then "Medium"
else "Small"
```

In the opposite order, 250,000 would satisfy ">= 10,000" first and be classified as "Medium".

In M, keywords and function names are case-sensitive, and `&` joins only texts: `"Order " & [OrderID]` fails when `OrderID` is a number. Convert it with `Text.From([OrderID])`, or change its type first.

In Power BI Desktop, the Custom Column and Conditional Column dialogs don't set a type: the new column is **Any**. Add a type step.

> **Exam tip.** A row-by-row column that depends only on its own row can be created in Power Query or in DAX. When both appear in the options, prefer Power Query (or the source): the column is compressed like the others, and doesn't add to the calculations of the model.

<!-- section: transform-columns | objectives: 1.3.2 -->
## Transform columns

| Need | Command |
| --- | --- |
| "Paris, France" into two columns | **Split Column > By Delimiter**, into columns |
| "red;blue;green" into three rows | **Split Column > By Delimiter**, advanced options, split into **Rows** |
| A code whose parts have fixed lengths | **Split Column > By Number of Characters** or **By Positions** |
| First name and last name in one column | Select both, then **Merge Columns** with a separator |
| The part before "@" in an email address | **Extract > Text Before Delimiter** |
| Remove a prefix | **Replace Values** with nothing |
| Round, multiply, take the absolute value | **Transform > Number Column** |
| Keep only the useful columns | **Choose Columns** or **Remove Other Columns** |

For a split, choose where: at the **left-most** delimiter, at the **right-most**, or at **each occurrence**. "1001 Main Street Store" split at each space gives four columns; split at the left-most space, it gives the number and the full name.

Splitting into rows repeats the other columns. If the row also carries an amount, the amount is repeated too, and its total becomes wrong: put the split values in their own table with the key.

Keep the steps in an efficient order: filter the rows and choose the columns first, sort and other expensive operations last. The first steps then have a better chance of folding, and each later step processes less data. To know whether a step folds, right-click it in **Applied Steps**: if **View Native Query** is available, the source runs it.

<!-- section: group-rows | objectives: 1.3.3 -->
## Group and aggregate rows

**Group By** (Home or Transform tab) returns one row per combination of the chosen columns. **Basic** mode has one grouping column and one result; **Advanced** mode accepts several of both.

| Operation | Result |
| --- | --- |
| Sum, Average, Median, Min, Max | Aggregate of one column |
| Count Rows | Number of rows of the group |
| Count Distinct Rows | Number of different rows of the group |
| All Rows | A nested table with every row of the group |

**Count distinct values** and **Percentile** exist only in Power Query Online. Only the grouping columns and the results remain: every other column disappears.

```text
Table.Group(
    Sales,
    {"Country", "Channel"},
    {
        {"Total units", each List.Sum([Units]), type number},
        {"Details", each _, type table}
    }
)
```

**All Rows** answers "find the best product of each country while keeping its details". Add a custom column on the nested table, then expand the record it returns:

```text
Table.Max([Details], "Units")
```

Grouping is also a way to reduce a model: sales per day and per product instead of per receipt line. The price is the detail, which no report can show any more.

> **Exam trap.** Aggregates that don't add up can't be recalculated from a grouped table. The average of daily averages isn't the average, and distinct customers per day don't add up to distinct customers per month. If the report needs these values at several levels, keep the detail and write a measure.

<!-- section: reshape | objectives: 1.3.4 -->
## Pivot, unpivot, and transpose

| Transformation | Effect | Typical request |
| --- | --- | --- |
| **Unpivot** | Columns become rows: **Attribute** and **Value** | "One column per month" to be used on a time axis |
| **Pivot** | The values of one column become columns, with an aggregation | "One row per property" to be turned into one row per product |
| **Transpose** | Rows become columns and the reverse | Table stored sideways |

An Excel budget with the columns `Product`, `Jan`, `Feb`, `Mar` can't be filtered by month. After unpivoting, it has the columns `Product`, `Attribute` and `Value`, renamed `Month` and `Budget`. Three commands give the same result today and a different one after a refresh:

| Command | You select | A new column `Apr` appears |
| --- | --- | --- |
| **Unpivot Other Columns** | The columns to **keep** (`Product`) | It is unpivoted |
| **Unpivot Columns** | The month columns | It is unpivoted too |
| **Unpivot Only Selected Columns** | The month columns | It stays a separate column |

```text
Table.UnpivotOtherColumns(Budget, {"Product"}, "Month", "Budget")
```

To **pivot**, select the column whose values become the headers, then **Pivot Column**, and choose the values column. The default aggregation is Sum for numbers. For text, open the advanced options and select **Don't Aggregate**.

> **Exam trap.** With **Don't Aggregate**, the error "There were too many elements in the enumeration to complete the operation" means that several rows exist for the same combination of row and column. Choose an aggregation, or add a column that makes each row distinct (an index within the group).

**Transpose** loses the column headers, and names the new columns `Column1`, `Column2`... To keep the headers, first select **Use Headers as First Row**, then transpose, then **Use First Row as Headers**.

A classic ordering question is an Excel table with **two header rows**, the year in merged cells and the quarter below:

1. Make sure that both header rows are data rows (**Use Headers as First Row** if needed).
2. **Transpose**: the two header rows become two columns.
3. **Fill Down** the year column.
4. **Merge** the year and quarter columns, with a separator.
5. **Transpose** again.
6. **Use First Row as Headers**.
7. **Unpivot Other Columns**, keeping the region.
8. **Split** the Attribute column by the separator into Year and Quarter, then set the types.

<!-- section: semi-structured | objectives: 1.3.5 -->
## Convert semi-structured data to a table

JSON, XML and API responses contain nested values. Power Query shows them as links, and each kind has its own action:

| Value in the cell | Meaning | Action |
| --- | --- | --- |
| **Record** | One object with named fields | Expand: fields become **columns** |
| **List** | Several values in sequence | **To Table**, or **Expand to New Rows**: items become **rows** |
| **Table** | Nested table | Expand: choose the columns |
| **Binary** | Content of a file | Combine files, or open it with the right connector |

The **JSON** connector detects the tables and flattens simple files automatically. When the result is still a list of records, the manual order is:

1. **To Table** converts the list into a column of records.
2. The **expand** icon of the column lists the fields: select only the useful ones, and clear **Use original column name as prefix** if the names are already clear.
3. For a field that contains a list, **Expand to New Rows**.
4. Set the data types: expanded columns are often **Any**.

```text
let
    Source = Json.Document(File.Contents("C:\Data\orders.json")),
    OrdersTable = Table.FromList(Source, Splitter.SplitByNothing(), {"Order"}),
    ExpandedOrder = Table.ExpandRecordColumn(OrdersTable, "Order", {"id", "customer", "lines"}),
    ExpandedLines = Table.ExpandListColumn(ExpandedOrder, "lines")
in
    ExpandedLines
```

Special cases:

- **JSON text inside a database column**: **Transform > Parse > JSON** turns each text into a record; then expand it. The same menu parses XML into tables.
- **JSON Lines file** (one object per line): the JSON connector refuses it. Read it as lines of text, parse each line as JSON, then expand.
- **Many files with the same structure**: use the Folder connector and **Combine Files**. Change the steps in the **Transform Sample File** query: they apply to every file.
- **Web page or text without a clear table**: extract the table **using examples**, by typing a few of the expected values.

> **Exam trap.** Expanding a list to new rows repeats the order-level columns on each line. If `Freight` belongs to the order, its sum is multiplied by the number of lines. Keep two tables: orders, one row per order, and order lines, linked by the order key.

<!-- section: key-points -->
## Key points

- Fixed decimal number for money, Text for codes with leading zeros, Date rather than Date/Time when the time isn't needed.
- For files, the type is guessed from the first 200 rows; **Using Locale** takes the locale of the source file.
- Add Column creates, Transform replaces. Conditional clauses are read from top to bottom.
- Split into rows for several values in one cell; split at the left-most delimiter to keep the rest whole.
- Group By keeps only the grouping columns and the results; All Rows keeps the detail in a nested table.
- Unpivot Other Columns adapts to new month columns; Unpivot Only Selected Columns ignores them.
- Pivot without aggregation requires a single value per combination; Transpose loses the headers unless you demote them first.
- Record gives columns, List gives rows.
