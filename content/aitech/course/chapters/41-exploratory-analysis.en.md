Exploratory data analysis (EDA) is the first serious look at a data set: what it contains, how the values are spread, what looks wrong and which relations deserve a closer study. An AI assistant makes this first look much faster, because a person can ask in plain language and get a summary, a chart or a piece of analysis code. It doesn't know how the data was collected, and it can present a coincidence as an explanation. This chapter shows what to delegate, what to check, and which conclusions the data doesn't support. Chapter 42 then repairs the data; chapter 43 deals with personal data.

<!-- section: role-of-eda | objectives: 4.1.1 -->
## What exploration is for

The statistics handbook of NIST describes EDA as an approach, not a fixed list of techniques. It aims to uncover the structure of a data set, find the important variables, detect outliers and test assumptions.

Exploration comes **before** a conclusion or a model. It produces better questions, a list of defects and a few hypotheses to test.

Take a case that runs through this chapter. A logistics company has six depots. A manager asks: "Why are our deliveries late?" An analyst receives an export of one quarter of deliveries and may use an approved assistant.

| Step | What the assistant does well | What stays with the analyst |
| --- | --- | --- |
| Frame the question | Proposes sub-questions and useful columns | Decides what "late" means for the business |
| First profile | Lists types, missing values, minimum, maximum, distinct values | Compares them with what is known of the business |
| Charts and summaries | Suggests a chart, writes the code that draws it | Checks that the chart answers the question |
| Unusual values | Flags them quickly | Finds out what caused them |
| Relations | Computes them for many pairs of columns | Judges whether one thing causes the other |
| Report | Drafts the text | Answers for the conclusions |

In short, the assistant **proposes and accelerates**; the person who knows the data **interprets and decides**.

<!-- section: asking-the-assistant | objectives: 4.1.1 -->
## Asking for an analysis you can check

A language model generates text. It can state an average that it never calculated, with the same assurance as a correct one. When a figure matters, it must come from a calculation run on the data: by a tool the assistant calls, or by code that the analyst can read and run again.

Two situations look alike in a chat window:

| Situation | Can the figure be trusted? |
| --- | --- |
| Rows are pasted into the prompt and the model answers directly "the average is 41 minutes" | Not without checking: nothing shows that a calculation took place |
| The assistant writes code, runs it on the file, shows the code and the result | The calculation can be repeated. The analyst still checks that the code uses the right rows and columns |

Correct code can still answer the wrong question: it may count cancelled deliveries, for example.

Also ask **how much of the file** was used. If the file is larger than what the model can receive (chapter 13), the answer may rest on the first rows only. A file sorted by date would then show a single week, and the "trend of the quarter" would be false.

A useful request gives the context that isn't in the file:

```text
Context: one row = one delivery, July to September, six depots.
delay_min = minutes after the promised time; negative = early.
Task: profile each column (type, missing values, distinct values,
minimum, maximum). List anything that looks wrong. Don't correct
anything and don't explain causes. Show the code you ran and the
number of rows it read.
```

The last sentences matter most: they forbid silent corrections and make the result verifiable.

> **Exam tip.** To verify a figure, repeat the calculation: rerun the code, compare it with a known total, or compute it on a few rows by hand. Asking the same assistant "are you sure?" produces another generated answer, not evidence.

<!-- section: reading-a-profile | objectives: 4.1.1 -->
## Reading a first profile

Here is the profile of the delivery file. The order system says that 12,455 deliveries took place.

```text
rows read: 12,480
column       type     missing   distinct   min    max
delivery_id  text           0     12,455   -      -
depot        text           0          7   -      -
delay_min    number         0        412   -35    9999
rating       number     9,360          5   1      5
```

Nothing here is an error message, yet every line raises a question:

- **delivery_id**: 12,480 rows but 12,455 distinct values, so 25 rows repeat an identifier already present. The number of distinct values matches the order system: repeated rows are likely. Look at them before removing anything.
- **depot**: seven values for six depots. A name is probably written in two ways, or a closed depot is still there.
- **delay_min**: 9,999 minutes is almost seven days. It may be a code that means "unknown". The negative values are normal here, because the context says that they mean "early".
- **rating**: 9,360 of 12,480 values are missing, which is 75 %. The average rating describes the quarter of the deliveries that received a rating, not all customers.

The assistant can find the 9,999. Only someone who knows the system, or its documentation, can say that it is a code. That is why the output of this step is a list of **questions to the owner of the data**, not a cleaned file.

<!-- section: distributions | objectives: 4.1.1 -->
## Distributions: look beyond the average

A distribution shows how often each value occurs. A **histogram** draws it: the range is cut into equal intervals, and each bar counts the values inside one. It shows the center, the spread, a long tail, unusual values and several peaks.

Nine deliveries have these delays, in minutes:

```text
22  24  25  26  27  28  30  31  237
```

The **mean** is 450 / 9 = 50 minutes. The **median**, the value in the middle once they are sorted, is 27. No ordinary delivery was close to 50 minutes: a single value pulled the mean up. When a few extreme values stretch one side, the median gives a better idea of a typical case.

Two peaks in a histogram often mean that two different groups are mixed. If city deliveries arrive after 20 minutes and rural ones after 70, the average of 45 describes neither. The right reaction is to split the data by group, not to report one number.

| What you want to see | Chart |
| --- | --- |
| How one numeric column is spread | Histogram |
| Compare a number between groups (delay by depot) | Box plots side by side |
| Whether two numeric columns move together | Scatter plot |
| A change over time | Line chart |

A box plot draws the median and the middle half of the values, from the lower quartile (25 % of the values are below it) to the upper quartile (75 % are below it). It shows quickly whether one depot is slower, or only less regular.

> **Exam trap.** An average that "looks normal" proves nothing about the data. Two depots can share the same average delay while one is always 30 minutes late and the other alternates between 0 and 60.

<!-- section: outliers | objectives: 4.1.1 -->
## Outliers: investigate before you delete

An **outlier** is a value far from the others. A common rule, used by box plots, places a limit at 1.5 times the distance between the quartiles. With a lower quartile of 24 minutes and an upper quartile of 32, the distance is 8. The limits are 24 − 12 = 12 and 32 + 12 = 44. A delay of 237 minutes is flagged.

Flagged doesn't mean wrong. The rule finds values to look at; it knows nothing about their cause.

| What the investigation finds | Reasonable action |
| --- | --- |
| Typing error, and the source gives the true value (237 for 23) | Correct it, and keep a trace |
| Code for "unknown" (9999) | Treat it as a missing value |
| Demonstrated error, true value not recoverable | Remove the value from the analysis, and say so |
| Real event (a road closed for four hours) | Keep it; report the median too, or study it apart |
| Cause unknown | Keep it, flag it, show the result with and without it |

NIST gives the same advice: an erroneous value is corrected or deleted, but an outlier shouldn't simply be deleted when nobody knows whether it is wrong. In fraud detection, maintenance or security, the unusual value is often what you are looking for. An assistant told to "clean the file" may remove it without a word.

<!-- section: relations-and-causes | objectives: 4.1.1 -->
## Relations: association isn't cause

A **correlation** says that two columns move together. A scatter plot or a coefficient can reveal it. Neither can prove that one causes the other. Before you accept a cause, look for four other explanations:

- **A third factor.** Sites with more technicians report more incidents. The technicians don't cause them: large sites have more of both.
- **The reverse direction.** Customers who call support often leave more. The calls may be the result of the problems that make them leave.
- **Chance.** An assistant that tests hundreds of pairs of columns will find some that move together by accident. A relation found this way is a hypothesis to test on **other** data.
- **A mixture of groups.** The total can hide, or even reverse, what happens inside each group.

Here is an example of the last case. A support center compares the tickets closed on the same day, with and without a new assistant:

| Tickets | With the assistant | Without it |
| --- | --- | --- |
| Simple | 360 of 400 (90 %) | 92 of 100 (92 %) |
| Complex | 40 of 100 (40 %) | 180 of 400 (45 %) |
| **All** | **400 of 500 (80 %)** | **272 of 500 (54.4 %)** |

The last line seems to prove a great success. Yet for each type of ticket, the result with the assistant is slightly lower. The assistant received mostly simple tickets; the mixture explains the gap.

What would support a cause? A controlled comparison, for example similar tickets distributed at random between the two methods.

> **Exam trap.** A generated report says "X leads to Y" after a correlation. Rewrite it as "X and Y are associated in this data", then propose a test.

<!-- section: what-is-missing | objectives: 4.1.1 -->
## What the file doesn't show

An assistant analyzes the rows it receives. It may notice a gap in the dates, but not a customer who was never recorded.

- **Who is missing?** A survey sent by e-mail says nothing about customers without an address. More rows from the same source don't correct this gap.
- **Who answered?** Very happy and very unhappy customers may answer more often than the others.
- **What changed?** A new way of recording delays can create a jump that no truck caused.
- **Which period?** One quarter can't show whether the same thing happens every year.

These questions concern **bias**: a systematic gap between the file and the reality it should describe. Chapter 31 covers the effect on people. During exploration, compare the shares in the file with known shares. If a region has 30 % of the customers but 4 % of the rows, conclusions about it are fragile, and a global average hides it. When each group's own rate is reliable, weight it by the group's **real** share: two groups of equal size, at 80 % and 40 %, give 60 %, even if the file, with nine rows in ten from the first, shows 76 %.

Finish by writing down the filters applied, the rows excluded and why, the code, and the hypotheses that failed. Another person must be able to obtain the same figures.

<!-- section: key-points -->
## Key points

- EDA comes before the conclusion or the model: understand the data, find defects, form hypotheses.
- The assistant profiles, draws and flags quickly; the analyst supplies the context, checks and decides.
- Get important figures from a calculation that can be repeated, and check how many rows it read.
- Mean far from median: look for extreme values or a long tail. Two peaks: look for mixed groups.
- Flag an outlier, find its cause, then decide. Never delete it only because it is unusual.
- Association isn't cause: think of a third factor, the reverse direction, chance and mixed groups.
- A total can say the opposite of each of its groups: compare similar cases.
- Missing people or periods don't appear in a profile. Ask how the data was collected.
