PL-300, Microsoft Power BI Data Analyst, is the exam of the Microsoft Certified: Power BI Data Analyst Associate certification. It targets the analyst who prepares data with Power Query, models it, writes DAX measures, designs reports, and shares and secures them in the Power BI service. Questions test judgement: several features would work, and one constraint (effort, model size, least privilege) makes one of them the right answer.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Duration | 100 minutes |
| Questions | Not published for this exam; Microsoft says most exams have 40 to 60 |
| Passing score | 700 on a scale of 1 to 1,000 |
| Wrong answers | No negative points: always answer |
| Documentation | Microsoft Learn is available during associate exams, on the same clock |
| Skills measured | Study guide dated April 20, 2026 |
| Validity | One year, renewable for free with an online assessment on Microsoft Learn |
| Retake | 24 hours after a first failure, longer after the next ones |

The four domains:

| Domain | Weight |
| --- | --- |
| Prepare the data | 25 to 30 % |
| Model the data | 25 to 30 % |
| Visualize and analyze the data | 25 to 30 % |
| Manage and secure Power BI | 15 to 20 % |

The first three weigh the same: a candidate who builds reports every day but never opens the Power Query Editor or the workspace settings leaves many points behind.

Microsoft doesn't publish the question formats of an exam. The exam page only says that it may include interactive components. Prepare for single choice (the most frequent format in our mock exams), DAX or Power Query code to complete with drop-down lists, several answers, Yes/No statements, drag and drop, ordering of steps, and possibly a case study or a series in which the same scenario comes back with a different solution each time. You can't take a break in the middle of such a series. A multi-part question usually gives one point per correct part.

Most questions cover generally available features; a commonly used preview feature can appear. The exam is offered in French, among other languages. If it isn't available in your preferred language, you can request 30 extra minutes. The exam sandbox (`aka.ms/examdemo`) lets you try the interface.

> **Exam tip.** Microsoft Learn is open, but every search costs minutes. Use it to confirm one value or one option name, never to learn a topic during the exam. If you take a break, the clock keeps running and you can't go back to the questions you have already seen.

<!-- section: reading-questions -->
## Reading a question

A typical stem has 3 to 6 sentences with named objects: "You have a Power BI semantic model that contains a table named Sales... You need to... The solution must minimize the size of the model. What should you do?" Locate three things: **where** you are (Power Query Editor, model, report, service), **who** is acting and with which role, and the **constraint** at the end.

| Words in the question | Think of |
| --- | --- |
| "reduce the size of the model" | Remove columns and rows, or group rows, in Power Query, before the load |
| "month columns", "one column per year in the source" | Unpivot other columns |
| "add the rows of several files with the same columns" | Append queries, or Combine files on a folder |
| "add columns from another table" | Merge queries |
| "near real time", "the data can't be copied" | DirectQuery |
| "large Delta tables in a Fabric lakehouse" | Direct Lake |
| "change the server name between test and production" | Power Query parameter |
| "reuse the existing model", "single source of truth" | Live connection to the shared semantic model, with the Build permission |
| "users see only their region" | Row-level security (RLS), with users who are Viewers |
| "details of the selected item on another page" | Drillthrough |
| "print or export every row, page by page" | Paginated report |
| "running total on this visual only" | Visual calculation |
| "scheduled refresh from an on-premises server" | On-premises data gateway |
| "official, reviewed content" | Certified, not Promoted |

Read the code completely in completion questions. In DAX, the words around the blank (`CALCULATE`, a date column, a filter) exclude most options; in M, the function name tells you what the step does (`Table.UnpivotOtherColumns`, `Table.Group`).

<!-- section: confusing-pairs -->
## Features that are easy to confuse

| Don't confuse | With | Difference |
| --- | --- | --- |
| Power Query column | DAX calculated column | The first is computed during the query, before the load; the second after the load, in the model |
| Calculated column | Measure | A column stores one value per row; a measure is evaluated in the filter context of each visual and stores nothing |
| Merge | Append | Merge adds columns by matching keys; append stacks rows |
| Duplicate | Reference | A duplicate is an independent copy of the steps; a reference starts from the result of the other query |
| Distinct | Unique | In column distribution, distinct counts the different values; unique counts the values that appear only once |
| Import | DirectQuery | Import copies the data and needs a refresh; DirectQuery queries the source at each interaction |
| DirectQuery | Direct Lake | DirectQuery sends queries to a source; Direct Lake loads columns of Delta tables from OneLake into memory |
| Single cross-filter direction | Both | Single filters from the "one" side to the "many" side; Both also filters back, at a cost in performance and ambiguity |
| Measure | Visual calculation | A measure belongs to the model and is reusable; a visual calculation lives in one visual |
| Workspace role | App audience | A role gives access to the workspace where content is built; an audience receives the published app |
| Viewer role | Build permission | Viewer reads the content; Build lets a user create new reports on the semantic model |
| Promoted | Certified | Anyone with write permission on the workspace can promote; only the reviewers authorized by the administrator can certify |
| Standard gateway | Personal gateway | Standard is shared and supports DirectQuery and live connections; personal serves one user and refreshes Import models only |

> **Exam trap.** RLS restricts only users with the Viewer role (or with read access through an app or a share). A workspace Admin, Member or Contributor sees every row, even when added to an RLS role. If a question says that a Contributor sees too much, change the workspace role, not the DAX filter.

Some features are in transition at the end of 2026. Power BI Q&A goes away in February 2027: don't choose it for a new need. The standalone Copilot and the Copilot of apps are retiring, while the Copilot pane in reports stays. Copilot needs a paid Fabric capacity (F2 or higher) or Power BI Premium (P1 or higher); trial capacities aren't supported. Older texts say "dataset": the current term is **semantic model**.

<!-- section: study-plan -->
## A study plan that works

1. Install Power BI Desktop (free) and keep it open while you read: almost every section corresponds to a dialog box you can open.
2. Read the chapters in order. Preparing data comes first because a wrong shape or data type makes the model and the DAX harder.
3. Practice on deliberately bad data: an Excel sheet with one column per month, a CSV file with dates in another regional format, a folder of monthly files, a JSON file with nested lists. Profile, clean and reshape each one.
4. Build a star schema with a date table, then write by hand about fifteen measures: `SUM`, `DISTINCTCOUNT`, `DIVIDE`, `CALCULATE` with one and two filters, year to date, same period last year, and a closing balance.
5. Create one complete report: bookmarks, a drillthrough page, a tooltip page, synced slicers, a mobile layout, tab order and alt text.
6. Publish to a workspace, define an RLS role and test it, publish an app, and open every tab of the semantic model settings (credentials, parameters, gateway, refresh). This domain is easy to neglect when you only build reports.
7. After each domain, take a mock exam, read every explanation, and reread the sections linked to your mistakes.
8. Book the exam when three mock exams in a row are at 800 or more on questions you haven't seen before.
