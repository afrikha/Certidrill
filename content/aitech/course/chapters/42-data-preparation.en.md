Real files are rarely ready to use. The same customer appears twice, a date can be read in two ways, a column of prices contains the word "unknown". Data preparation turns such a file into one that an analysis or a model can use. An AI assistant can suggest the checks and write the rules. But a wrong rule damages every row in a second, and the result looks clean. This chapter follows the four tasks named by the exam; chapter 41 explained how to look for the defects.

<!-- section: automate-with-rules | objectives: 4.2.1, 4.2.2 -->
## What to automate, and how

| Task | Question it answers | Example |
| --- | --- | --- |
| Quality check | Does the data respect our rules? | Every order has a customer number |
| Cleaning | What do we do with what breaks them? | Merge two records of the same customer |
| Formatting | Is the same thing always written the same way? | `04/03/2026` becomes `2026-03-04` |
| Transformation | Is the data in the shape the next step needs? | Order lines become one total per month |

There are two ways to use a language model here, and they don't carry the same risk.

- **The model writes the rule; a program applies it.** The assistant reads a sample and proposes: "convert this column to a number, set aside the rows that fail". A person reviews the rule once. It then treats every row in the same way.
- **The model rewrites the data itself.** Each row passes through the model. This helps with free text, for example to sort customer comments by subject. But the model may skip a row, change a digit or invent a missing value, and two runs may differ.

For dates, amounts and identifiers, prefer the first way: the rule can be read, tested and repeated. Keep the second for text that no simple rule can treat, and check a sample by hand.

> **Exam tip.** If 200,000 amounts must be converted in the same way every night, with a trace, a reviewed rule executed by a program meets both constraints. Asking the model to retype the table meets neither.

<!-- section: quality-checks | objectives: 4.2.1 -->
## Quality checks

A check compares the data with an expectation. The assistant can propose expectations from a sample, but the sample may already contain the error: if all the prices it sees are wrong, the rule will accept wrong prices. So the business confirms the rules.

Consider this extract of an order file.

```text
row  order_id  customer  order_date  amount    unit  country
1    A-1001    00417     03/04/2026  1,250.00  EUR   FR
2    A-1002    00392     04/04/2026  1.480,50  EUR   Germany
3    A-1003              04/04/2026  310.00    EUR   DE
4    A-1001    00417     03/04/2026  1,250.00  EUR   FR
5    A-1004    00417     31/04/2026  -95.00    EUR   FR
6    A-1005    417       05/04/2026  88.00     EUR   France
```

| Check | What it finds here |
| --- | --- |
| **Completeness**: are required values present? | Row 3 has no customer |
| **Uniqueness**: does each order appear once? | Rows 1 and 4 have the same identifier |
| **Validity**: is the value possible and well formed? | April has no 31st day (row 5) |
| **Range**: is the value within the expected limits? | A negative amount in row 5: error, or refund? |
| **Consistency**: is the same thing written the same way? | `DE` and `Germany`; `00417` and `417`; two styles of decimals |
| **Accuracy**: does the value match reality? | Nothing in the file can tell |

A value can be present, unique, well formed and **false**: the order of row 1 may in truth be 1,520.00. Only a comparison with another source, such as the invoice, shows it.

What happens when a check fails also has to be decided in advance:

| Reaction | Use it when |
| --- | --- |
| Stop the whole job | The file can't be trusted, for example half of the usual rows are missing |
| Set the row aside for a person | A few rows fail and the others are usable |
| Accept and flag | The defect doesn't affect this use |

<!-- section: duplicates-and-missing | objectives: 4.2.1 -->
## Cleaning: duplicates and missing values

**Duplicates.** Rows 1 and 4 are identical in every column, including the order number: keeping one of them is safe if the system creates each number once. Other cases need more care.

- *Same content, different identifier*: two orders of 88.00 on the same day by the same customer may be two real purchases. Identical values don't prove a duplicate; look at the identifier.
- *Same identifier, different content*: two versions of one order. Decide which one is right, for example the most recent, and don't let the tool keep "the first one" by default.
- *Nearly the same*: "J. Martin, 12 Hill St" and "Jean Martin, 12 Hill Street". A model can propose such pairs. Merging two different people is hard to undo, so a person confirms the doubtful ones.

**Missing values.** First find out how "missing" is written: an empty cell, `N/A`, `-1`, `0`, `9999`. Then ask **why** the value is missing.

| Choice | Suitable when | Risk |
| --- | --- | --- |
| Leave it empty | The next step accepts missing values | A tool may ignore these rows without telling you |
| Delete the row | Few rows, no link between the absence and the subject studied | The remaining rows may no longer represent everybody |
| Fill with "unknown" | The column is a category | The new category must be explained |
| Fill with the mean or the median | A number, few gaps, a model that needs a complete table | The values look measured, but they are estimated; the spread is reduced |

Four known values are 10, 12, 14 and 64. Their mean is 25, their median 13. Filling a gap with 25 gives a value higher than three of the four known ones. With extreme values, the median is more cautious.

Filling a gap is called **imputation**. Add a column that marks the filled rows: the fact that a value was missing is often informative. If the customers who don't give their income are mainly those in difficulty, neither deletion nor the average is neutral.

> **Exam trap.** Zero isn't "missing". Replacing empty sales by 0 says that the shop sold nothing. If the shop simply didn't send its report, the average falls for no real reason.

<!-- section: formatting | objectives: 4.2.2 -->
## Formatting: one meaning, one way of writing

Formatting changes how a value is written, not what it means. The danger is to change the meaning without noticing.

| Element | Trap | Safe rule |
| --- | --- | --- |
| Date | `03/04/2026` is 3 April or March 4 | Find the format of the source, then write `2026-04-03` everywhere |
| Time | 09:00 in two offices isn't the same instant | Keep the time zone, or convert to one reference |
| Number | `1.480,50` and `1,480.50` are the same amount | Declare the separators of each source |
| Unit | 12 kg and 12 lb in the same column | Convert, and put the unit in the column name |
| Identifier | `00417` read as a number becomes `417` | Keep identifiers as text |
| Category | `FR`, `France`, `france` | Map every variant to one agreed list |

In row 5, 31 can't be a month, so this file seems to write the day first. That is a clue; the documentation of the source settles it. Don't let a tool guess the format row by row: `13/04` would be read with the day first and `03/04` with the month first, in the same column, without any error message.

Values that can't be converted need the same attention. Many tools can either stop with an error or replace the value by an empty one. In the second case, **count** the new empty values. If a price column had 12 gaps before the conversion and 640 after, the conversion failed on 628 rows.

<!-- section: transformation | objectives: 4.2.2 -->
## Transformation: the shape the next step needs

| Transformation | Purpose | Point to check |
| --- | --- | --- |
| Aggregate | One line per customer and month instead of one per order | The detail is lost: keep the source |
| Join | Add the customer's region to each order | The number of rows and the total before and after |
| Derive | Compute "days since the last order" | The definition is written down |
| Scale | Bring age (18 to 90) and income (0 to 200,000) to comparable ranges | Extreme values can crush the others |
| Encode | Turn categories into numbers for a model | Don't create an order that doesn't exist |

**Joining** hides a classic error. An order of 100 EUR is joined to a customer table in which this customer appears twice. The result has two rows for one order, and the revenue shows 200 EUR. No error appears. Before the join, check that the key is unique in the reference table; after it, compare the totals. Rows can also disappear: a join that keeps only the matches silently drops every order whose customer isn't in the table.

**Scaling** changes the range of the values. For example, 20 to 120 becomes 0 to 1. The value 70 becomes (70 − 20) / 100 = 0.5. It is useful for models that would otherwise give more weight to the column with the largest numbers.

**Encoding** must respect the nature of the category. "Small, medium, large" has an order, so 1, 2, 3 makes sense. "Red, blue, green" has none: with 1, 2, 3, a model may treat green as greater than red. Create one yes/no column per color instead.

<!-- section: split-before-learning | objectives: 4.2.1, 4.2.2 -->
## When a model will be tested: split first

If the prepared data will train a predictive model, part of the rows is kept aside to test it. The test is fair only if the model has learned nothing from those rows.

Some preparation steps **learn** something from the data: the mean used to fill a gap, the minimum and maximum used to scale, the choice of the most useful columns. Computed on all the rows, the result carries information from the test rows into the training. The score then looks better than the results on new data will be.

1. Split the rows into a training part and a test part.
2. Compute the fill value and the scaling limits, and choose the columns, on the **training part only**.
3. Apply these same values to the test part, and later to the new data in production.

With the limits 20 and 120 learned in training, a new value of 140 becomes 1.2. That is expected: if the limits were recomputed for each file, the same amount would mean something different every day.

Also check that copies of one record aren't present on both sides: the model would be tested on a row it has already seen.

> **Exam trap.** This rule concerns a model that will be evaluated. For a simple report on last quarter's sales, there is no test part to protect.

<!-- section: control-the-pipeline | objectives: 4.2.1, 4.2.2 -->
## Keep control of an automated preparation

- **Keep the raw file** unchanged. Every step writes a new version, so that a bad rule can be undone.
- **Count at each step**: 12,480 rows received, 25 duplicates removed, 40 set aside, 12,415 delivered. The numbers must add up.
- **Test the rules** on a small file whose correct result is known.
- **Record** which rule changed what, and who approved it.
- **Watch for change.** A supplier renames a column or switches to pounds, and yesterday's rule is wrong today. Run the checks on every new file.

The assistant can write these tests, but someone who knows the data supplies the expected results.

<!-- section: key-points -->
## Key points

- Let the assistant propose rules; let a program apply them; let a person who knows the data approve them.
- A value can pass every format check and still be false. Accuracy needs another source.
- Identical rows aren't always duplicates; look at the identifier.
- Ask why a value is missing before you delete, fill or leave it. Mark what you filled.
- Zero, 9999 and empty have different meanings.
- A wrong reading of dates, units, separators or leading zeros can change the meaning without an error.
- After a join, compare the rows and the totals: it can add rows or lose some.
- For a model that will be tested: split first, learn the fill values and limits on the training part only.
- Keep the raw file, count the rows, record the rules.
