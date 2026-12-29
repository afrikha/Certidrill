Before you shape the data, look at it: empty cells, impossible values, duplicates, texts in a numeric column. Power Query measures these problems with its profiling tools and corrects them with a few commands. Exam questions show a profile or an error message and ask which tool to enable, which command to apply, or in which order.

<!-- section: profiling-tools | objectives: 1.2.1 -->
## Evaluate the data with the profiling tools

In the Power Query Editor, the options are on the **View** tab, **Data preview** group.

| Tool | What it shows | Use it to |
| --- | --- | --- |
| **Column quality** | Percentage of **Valid**, **Error** and **Empty** values (also **Unknown** and **Unexpected error**) | Find columns with errors or missing values |
| **Column distribution** | Bar chart of the frequency of values, with the counts of **distinct** and **unique** values | Find a key candidate, a constant column, an unexpected number of categories |
| **Column profile** | For the selected column: **column statistics** and a detailed **value distribution** | Read the minimum, maximum and average, and spot outliers |

**By default, profiling reads only the first 1,000 rows.** Select **Column profiling based on top 1000 rows** in the status bar, at the lower-left corner, to switch to **Column profiling based on entire data set**. The full analysis is more accurate and slower.

**Distinct** and **unique** are not synonyms. For the values A, A, B, C:

| Count | Result | Meaning |
| --- | --- | --- |
| Distinct | 3 | Number of different values: A, B, C |
| Unique | 2 | Values that appear exactly once: B, C |

A column can be the key of a dimension table if, on the entire data set, its distinct count equals its row count, its unique count too, and it has no empty value.

| Requirement | Answer |
| --- | --- |
| "Identify the percentage of empty values in each column" | Column quality |
| "Check that every value of CustomerID appears once" | Column distribution (or Column profile), on the entire data set |
| "Find the minimum, maximum and standard deviation of a column" | Column profile |
| "Obtain these statistics as a table for all columns" | The M function `Table.Profile` |

> **Exam trap.** Column quality shows 100 % valid, but the refresh reports errors in a table of 50,000 rows. The errors are beyond row 1,000: switch the profiling to the entire data set **before** you conclude that a column is clean or unique.

<!-- section: column-statistics | objectives: 1.2.1 -->
## Read statistics and column properties

The column statistics depend on the data type. For every column: number of rows, errors, empty values, distinct and unique values, minimum and maximum. For a numeric column, also the average, the standard deviation, and the number of zeros, odd and even values.

| What you see | Probable problem | Reaction |
| --- | --- | --- |
| Row count lower than the source | Filter, or load limited by an earlier step | Review the applied steps |
| Maximum far from the average (`Quantity` = 9,999) | Typing error or placeholder value | Check with the business, then replace or filter |
| Minimum of -1 in a price or target column | Code used by the source for "unknown" | Replace the value |
| Distinct count of 1 | Constant column | Remove it |
| More categories than expected ("France", "FRANCE", `"France "`) | Case and spaces | Clean the text |
| Minimum and maximum of a date in text order | Column typed as Text | Change the data type |

The value distribution chart is interactive: right-click a bar to filter on that value, exclude it or replace it. The **...** menu copies the statistics or groups the chart, for example by text length, which quickly reveals codes of the wrong length.

Column properties also matter: the icon on the left of the header shows the data type (`ABC123` for **Any**), and the **Applied Steps** pane shows what has already been changed. Statistics are only meaningful once the type is right: a number typed as Text has no average.

> **Exam tip.** Profiling only reads: it adds no step to the query and doesn't change the model. If a question asks to correct the data, an answer that only enables column quality isn't enough.

<!-- section: fix-values | objectives: 1.2.2 -->
## Resolve unexpected and null values

`null` means "no value". It differs from an empty text and from zero.

| Need | Command |
| --- | --- |
| Correct a wrong value everywhere in a column | **Replace Values** |
| Give a value to missing data | **Replace Values**, with `null` in **Value To Find** |
| Repeat the last value over the empty rows below (merged cells in Excel) | **Fill > Down** |
| Take the next value further down | **Fill > Up** |
| Remove rows with a missing value in one column | **Remove Empty** in the filter menu of the column |
| Remove title rows or footer rows of an export | **Remove Top Rows**, **Remove Bottom Rows** |
| Use the first data row as column names | **Use First Row as Headers** |

Rules that decide the answers:

- **Replace Values** in a **text** column replaces the search string wherever it occurs inside the cells. To replace only complete values, select **Match entire cell contents** in the advanced options. In a column of another type, the entire value is always compared.
- **Fill** works only on `null`. If the cells contain empty text, first replace the empty text with `null`, then fill.
- **Remove Empty** removes both `null` and blank text.
- In M, an arithmetic operation with `null` returns `null`: `[Price] + [Freight]` is empty when the freight is missing.

Replacing `null` with 0 is a business decision. With freight amounts of 10, 20 and `null`:

| Choice | Average |
| --- | --- |
| Keep `null` | 15 (the missing value is ignored) |
| Replace with 0 | 10 (the missing value counts as an order without freight) |

Replace with 0 only when the missing value really means zero.

> **Exam trap.** For an export where the region appears only on the first line of each block, "Replace null with the region name" would need one step per region. **Fill Down** handles every block with one step, on the condition that the empty cells are `null`.

<!-- section: duplicates-text | objectives: 1.2.2 -->
## Resolve inconsistencies and duplicates

Most inconsistencies in text columns are corrected in **Transform > Format**:

| Problem | Command | M function |
| --- | --- | --- |
| Spaces before or after the text | **Trim** | `Text.Trim` |
| Invisible control characters, such as line breaks | **Clean** | `Text.Clean` |
| Mixed case | **UPPERCASE**, **lowercase**, **Capitalize Each Word** | `Text.Upper`, `Text.Lower`, `Text.Proper` |
| "FR", "Fr.", "France" for one country | **Replace Values**, or a merge with a mapping table | `Table.ReplaceValue` |

**Remove Duplicates** (**Home > Remove Rows**) compares the **selected** columns: select one column to keep one row per key, or all columns to remove only the rows that are fully identical. **Keep Duplicates** does the opposite and shows the rows to investigate.

Power Query and the model don't compare text in the same way:

| | Power Query | Power BI model |
| --- | --- | --- |
| Case | Sensitive: "abc" and "ABC" are different | Not sensitive: they are the same value |
| Trailing spaces | Kept | Ignored |
| Leading spaces | Kept | Kept |

As a result, a product code can look unique in Power Query and still be refused on the "one" side of a relationship after the load. The correct order is:

1. **Trim** and **Clean** the key.
2. Convert it to a single case.
3. **Remove Duplicates**.
4. Create the relationship.

> **Exam trap.** Remove Duplicates doesn't guarantee that the **first** row is kept, even after a sort. To keep the latest row of each customer, group by customer with the maximum date and find the matching row, instead of relying on "sort, then remove duplicates".

<!-- section: step-cell-errors | objectives: 1.2.3 -->
## Distinguish step errors from cell errors

| | Step-level error | Cell-level error |
| --- | --- | --- |
| Appearance | Yellow pane in place of the data | `Error` in some cells |
| Effect | The query can't load | The query loads; the affected values are missing |
| Typical causes | Source not found, column renamed or deleted, `Formula.Firewall` | Failed type conversion, operation between incompatible types |
| Correction | Fix the step or the source setting | Replace, remove or avoid the errors |

Every error has a **reason** (`DataSource.NotFound`, `Expression.Error`, `DataFormat.Error`...), a **message** and a **detail**. Click in the white space next to the word `Error` to read them; clicking the word itself drills into the error and adds a step.

Commands for cell errors:

| Need | Command |
| --- | --- |
| Give a fixed value to the cells in error | **Transform > Replace Values > Replace Errors** |
| Delete the rows in error | **Home > Remove Rows > Remove Errors** |
| List the rows in error for an audit | **Home > Keep Rows > Keep Errors**, in a separate query |
| Use another column when a value is in error | Custom column with `try ... otherwise` |

```text
try [Standard Rate] otherwise [Special Rate]
```

The most frequent case is a numeric column that contains "N/A". Two correct solutions exist: replace "N/A" with `null` **before** the Changed Type step, or replace the errors **after** it.

> **Exam trap.** After the type change, the cell contains an error, no longer the text "N/A": **Replace Values** on "N/A" then finds nothing, and only **Replace Errors** works. And if the row must stay in the totals of other columns, Remove Errors is wrong, because it deletes the whole row.

<!-- section: import-errors | objectives: 1.2.3 -->
## Resolve data import errors

| Message or symptom | Cause | Solution |
| --- | --- | --- |
| `DataSource.NotFound`, "Couldn't find file" | File moved, or path that doesn't exist on this computer | Change the source, or use a shared location; check the permissions |
| "The column 'X' of the table wasn't found" | Column renamed or deleted in the source, but named in a step | Correct or remove the step that names it |
| "We couldn't find any data formatted as a table" (Excel) | The sheet has no usable table | Format the range as a table in Excel (Ctrl+T), then import it again |
| "Timeout expired" (database) | The query takes longer than the source allows | Fewer rows and columns, or several smaller queries combined in Power Query |
| Blank columns from SQL Server | Type not interpreted correctly | Convert at the source, for example `CAST(PostalCode AS varchar(10))` |
| New columns of a CSV file are missing | The number of columns is fixed in the Source step (`Columns=5`) | Change this number in the Source step |
| Rows or columns missing from an Excel sheet | Wrong dimensions stored in the file | Open and save the file again in Excel |
| Dates in error, or day and month reversed | Date text in another regional format | **Change Type > Using Locale** |
| `Formula.Firewall` | Privacy levels, or a query that mixes a source and a reference | Compatible privacy levels, or rebuild the combination |
| "We cannot return a value of type..." | The column still contains lists, records or tables | Expand or remove the column |

To limit future errors, name only the columns you need. **Remove Other Columns** keeps the query working when the source gains a column, and filters written for a type (dates, numbers) are safer than positions in the file.

If a scheduled refresh fails in the service, open the refresh history of the semantic model and read the message: it tells you whether the cause is the data, the credentials or the gateway. After **four** consecutive failures, Power BI disables the schedule: correct the cause, then enable it again.

> **Exam trap.** The automatic **Changed Type** step names every column of the file. If a supplier renames one column, the refresh fails at that step even if your report never uses that column. Remove the unused columns from the Changed Type step, or delete it and set the types after you have chosen the columns.

<!-- section: key-points -->
## Key points

- Column quality = valid, error, empty; column distribution = distinct and unique; column profile = statistics of one column.
- Profiling reads the first 1,000 rows unless you select the entire data set.
- `null`, empty text and 0 are three different values; Fill works only on `null`.
- Power Query is case-sensitive, the model isn't: normalize a key (trim, case) before you remove the duplicates.
- A step error stops the load; a cell error lets the query load with missing values.
- Replace "N/A" before the type change, or use Replace Errors after it.
- A renamed column, a moved file and a wrong locale are the three classic import errors; read the reason and the message first.
