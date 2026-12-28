Once each query is clean, you decide which tables the model receives: facts, dimensions, the keys that link them, and the helper queries that must stay out. Exam questions describe source tables and ask for the right combination command, join kind, key or load setting.

<!-- section: facts-dimensions | objectives: 1.3.6 -->
## Create fact tables and dimension tables

A star schema separates what you count from what you filter by:

| | Fact table | Dimension table |
| --- | --- | --- |
| Stores | Events or observations: orders, stock balances, exchange rates | Business entities: products, customers, stores, dates |
| Columns | Dimension keys and numeric values | One unique key and descriptive attributes |
| Role in a visual | Summarize | Filter and group |
| Rows | Many, growing | Relatively few |
| Side of the relationship | Many | One |

No property marks a table as fact or dimension: the relationship's cardinality does. The values of the dimension keys set the **grain** of the fact table. A target table whose `Date` column holds only the first day of each month is at month grain. Every row of a fact table must have the same grain.

Files and exports are often denormalized: one wide table repeats the customer and product details on each sales line. To split it in Power Query:

1. Right-click the wide query and select **Reference**; name the new query `Product`.
2. Keep only the product columns (**Choose columns**).
3. Select the key column, then **Remove rows** > **Remove duplicates**.
4. Repeat for the other dimensions.
5. In a last reference named `Sales`, keep the keys and the numeric columns.
6. Disable the load of the original wide query.

Other designs to recognize:

| Situation | Design |
| --- | --- |
| Product, Subcategory and Category in three source tables (snowflake) | Merge them into one `Product` table: fewer tables, shorter filter paths, and a hierarchy becomes possible |
| Order number needed for filtering, with no other attribute | Degenerate dimension: keep the column in the fact table |
| Many small attributes with few values (order status, delivery status) | Junk dimension: one table with every combination and an index key |
| Table that holds only keys (salesperson and region) | Factless fact table, used as a bridging table |
| History of a customer's region must be kept (slowly changing dimension, SCD, type 2) | Load versions prepared by a data warehouse, with a surrogate key per version |

> **Exam trap.** Refreshing a dimension overwrites the old values: that is SCD type 1. Power Query can't detect and store versions by itself, so type 2 needs an upstream system such as a data warehouse.

A hierarchy can't use columns from several tables. "Report authors need a Category > Subcategory > Product hierarchy" therefore means flattening the snowflake into one table.

<!-- section: reference-duplicate | objectives: 1.3.7 -->
## Reference or duplicate a query

Both commands are in the context menu of the **Queries** pane:

| | Reference | Duplicate |
| --- | --- | --- |
| Result | A new query whose source is the output of the first one | An independent copy of all the steps |
| Later change in the original | Passed on to the new query | Not passed on |
| Use it when | Several tables share the same preparation steps | You want to change or test the early steps without touching the original |
| Risk | A change in the base query can break every query that depends on it | The same logic is maintained in several places |

In M, a reference is only the name of the other query:

```text
let
    Source = SalesClean,
    KeptColumns = Table.SelectColumns(Source, {"ProductID", "Product", "Category"}),
    UniqueProducts = Table.Distinct(KeptColumns, {"ProductID"})
in
    UniqueProducts
```

> **Exam trap.** A reference doesn't reuse a stored result. If `Query2`, `Query3` and `Query4` reference `Query1`, the steps of `Query1` run three times during a refresh, even when its load is disabled. `Table.Buffer` doesn't help, because its buffer lives only inside one query execution.

| Requirement | Answer |
| --- | --- |
| Avoid repeating the same cleaning steps in five queries | Reference |
| Experiment without any effect on the current query | Duplicate |
| Heavy shared transformations, slow refresh, overloaded source | Move the base query to a dataflow (Dataflow Gen2, or a legacy dataflow) and connect the queries to it |

<!-- section: merge-append | objectives: 1.3.8 -->
## Merge and append queries

**Append** stacks rows; **merge** adds columns by matching values. Both are on the **Home** tab, **Combine** group, and both offer **as new**, which creates a new query instead of changing the selected one.

| Requirement | Command |
| --- | --- |
| One table from twelve monthly files with the same columns | Append |
| Online sales and store sales in a single fact table | Append |
| Add the category name to `Product` from another table | Merge |
| Find the orders whose customer doesn't exist | Merge, left anti |

Append matches columns **by name**, not by position. A column missing from one table is filled with `null`. `CustomerID` and `Customer ID` therefore give two half-empty columns: rename before you append.

For a merge, the first table selected is the left one. Join kinds:

| Join kind | Rows kept |
| --- | --- |
| Left outer | All rows of the left table, matching rows of the right |
| Right outer | All rows of the right table, matching rows of the left |
| Full outer | All rows of both tables |
| Inner | Only the matching rows |
| Left anti | Only the left rows without a match |
| Right anti | Only the right rows without a match |

Rules that decide questions:

- The matching columns need the same **data type**, but not the same name.
- To match on several columns, hold **Ctrl** and select them **in the same order** in both tables.
- The result is one column of nested tables: **expand** it to bring in the columns, or aggregate it.
- If the right table has several matches for one left row, expanding creates several rows, and the totals are inflated. Remove duplicates in the right table first.

```text
Merged = Table.NestedJoin(Sales, {"ProductID"}, Product, {"ProductID"}, "Product", JoinKind.LeftOuter),
Expanded = Table.ExpandTableColumn(Merged, "Product", {"Category"})
```

**Fuzzy matching** (**Use fuzzy matching to perform the merge**) handles typing errors such as "Contso" for "Contoso". It works only on text columns. The **similarity threshold** goes from 0.00 to 1.00, with a default of 0.80; 1.00 is the same as an exact match. A transformation table (`From`, `To`) maps values that aren't similar at all.

> **Exam trap.** "Add the rows of" means append; "look up a value in" means merge. Merging a dimension into the fact table to get its attributes is usually wrong too: load both tables and create a relationship.

<!-- section: relationship-keys | objectives: 1.3.9 -->
## Identify and create keys for relationships

A model relationship links **one** column to **one** column. The column on the "one" side must hold unique values: if a refresh brings a duplicate, the whole refresh fails.

| Situation | Solution |
| --- | --- |
| The dimension has a unique column (`ProductID`) | Use it as the key |
| Uniqueness needs two columns (`StoreID` and `RegionID`) | Create one key column in both tables by merging the two columns with a separator |
| No unique column | Add an **index column** (surrogate key) to the dimension, then merge the dimension into the fact query to bring the index there |
| Several versions of the same customer (SCD type 2) | Surrogate key per version; the business key isn't unique any more |
| Key repeated in the dimension by mistake | Remove the duplicates, after checking which row to keep |
| Neither table has unique values | Create a table of the distinct keys and relate both tables to it |

The composite key, built the same way on both sides (`&` needs two text columns, so change the types first):

```text
WithKey = Table.AddColumn(Source, "StoreKey", each [RegionID] & "|" & [StoreID], type text)
```

Before you create the relationship, check that:

- both columns have the same data type, a whole number if possible;
- a date/time column has lost its time portion, otherwise few values match the date table;
- text keys were trimmed and written in one consistent case;
- the key column isn't loaded if no relationship, calculation or visual uses it.

> **Exam trap.** Power Query is case-sensitive, but the engine that stores the model isn't. `ab12` and `AB12` both survive **Remove duplicates**, then count as the same value in the model, where the relationship no longer finds unique values. Apply **UPPERCASE** or **lowercase** before removing duplicates.

<!-- section: configure-load | objectives: 1.3.10 -->
## Configure data loading for queries

Two settings, in the context menu of a query or in its **Properties**:

| Setting | If you clear it |
| --- | --- |
| **Enable load** | The query isn't loaded to the model as a table. It still runs when a loaded query needs it |
| **Include in report refresh** | The table stays in the model, but its data isn't updated when the report is refreshed |

| Requirement | Answer |
| --- | --- |
| Staging query used only by a merge or an append | Clear **Enable load** |
| Reduce the model size and the number of tables that report authors see | Clear **Enable load** on helper queries |
| Reference table that never changes, slow source | Clear **Include in report refresh** |
| Table needed for relationships but not for authors | Load it, then hide it in the model |

> **Exam trap.** A query excluded from refresh in Power BI Desktop is also excluded from the automatic refresh in the Power BI service. If one table shows old data after a successful scheduled refresh, check **Include in report refresh**.

Hiding and not loading are different: a hidden table still takes memory and can be used by relationships and measures; a query that isn't loaded doesn't exist in the model.

<!-- section: key-points -->
## Key points

- Facts hold keys and values at one consistent grain; dimensions hold a unique key and attributes. Flatten snowflakes.
- Reference = linked, one place to maintain; duplicate = independent copy. A referenced query runs again for each dependent query.
- Append adds rows and matches on column names; merge adds columns and matches on values.
- Left anti finds the rows without a match; a duplicate in the right table multiplies rows.
- One relationship uses one column: concatenate composite keys, or add an index column and merge it into the fact.
- Clear **Enable load** for helper queries, and **Include in report refresh** for data that never changes.
