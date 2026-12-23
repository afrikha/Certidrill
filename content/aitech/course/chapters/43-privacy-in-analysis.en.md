An assistant makes it easy to analyze a file of customers, patients or employees. It also makes it easy to send that file to the wrong place, to combine harmless columns into a portrait of a person, or to publish a table in which a single employee is recognizable. This chapter covers two questions. Is this analysis acceptable for the people described in the data? And which controls keep their data from being exposed? Chapter 32 treats the protection of corporate data in general (approved tools, retention, access rights); here we follow personal data through one analysis.

<!-- section: is-it-acceptable | objectives: 4.3.1 -->
## Before the analysis: is this use acceptable?

Being able to open a file doesn't give the right to use it for everything. Cisco's Responsible AI principles ask that the use of personal data be **permitted, purpose-aligned, proportional and fair**. These four words make a good checklist.

| Question | Example of a problem |
| --- | --- |
| **Permitted**: is there a valid authorization for this use? | A partner supplied the data for billing only |
| **Purpose**: is it the purpose for which the data was collected? | Badge records kept for building security are used to rate employees |
| **Proportional**: is each column needed for the question? | The date of birth is included to count orders by region |
| **Fair**: could the result harm a group or a person without good reason? | A score places all residents of one district last |

If one answer is no or unknown, the next step isn't a technical control. It is a question to the person responsible for privacy or for the data. Masking the names doesn't turn a forbidden use into a permitted one. The exact rules depend on the country and the sector.

Personal data isn't only the name. NIST includes any information **linked or linkable** to a person: a customer number, a device address, a position, a medical result. **Sensitive** subjects, such as health or finances, call for more care, because their exposure does more harm.

<!-- section: inference-bias-decisions | objectives: 4.3.1 -->
## Inference, bias and decisions about people

AI adds three concerns to an ordinary analysis.

**Inference.** A model can deduce a fact that nobody supplied. Purchases may suggest a pregnancy; absences on fixed days may suggest a treatment. The deduction is about a person even though no column contains it. It may also be wrong and still harm them. Before asking for a deduction, apply the four questions above to its *result*.

**Bias of the data set.** The file reflects past decisions and past gaps. If a company promoted few women, a model trained on its promotions can repeat the pattern. Removing the column "gender" isn't enough when other columns carry the same information, such as a part-time contract or the name of a school. Compare the results between groups, and check that each group has enough rows. Chapter 31 explains the mitigation.

**Automatic decisions.** A summary for a manager and a list of employees to dismiss don't have the same weight. The more the result affects a person, the more it needs a human who can understand it, question it and refuse it, and a way for the person concerned to object. Look at the errors among the people whom the decision affects: a model can be right for 90 % of the staff and wrong for most of the employees it marks.

**Transparency** applies to all three: tell people, as appropriate, that AI is used in the analysis and for what purpose, and tell the readers of the report how the figures were obtained.

> **Exam trap.** "The data is internal, so there is no privacy issue" is false. An internal team without a need for it is already an unauthorized audience, and an internal use can go against the purpose announced to people.

<!-- section: what-identifies | objectives: 4.3.1, 4.3.2 -->
## What identifies a person

Three kinds of columns must be recognized before any masking:

- **Direct identifiers** point to one person: name, e-mail address, employee number.
- **Indirect identifiers** are harmless alone but identify together: age, postal code, job, date of hire.
- **Free text** may contain anything: "Ms. Rossi called again about her surgery."

Look at this extract, from which the names have been removed:

```text
site      job                 age   sick_days
Lyon      Technician          34    3
Lyon      Technician          36    5
Lyon      Site director       58    41
Porto     Technician          35    2
```

Everyone in the company knows who directs the Lyon site, and now knows that this person was absent for 41 days. The combination "site + job" was enough. With an **outside source**, such as a public profile or a staff list, even more rows could be recognized.

So the question isn't "are the names gone?" but "**can someone, with what they already know, find a person again?**" The answer depends on who receives the data. The same table can be acceptable for two authorized people and unacceptable on a shared site.

<!-- section: reduce-the-data | objectives: 4.3.2 -->
## Reduce what the data reveals

The first control is **minimization**: use only the columns, rows and period that the question requires. Data that isn't in the file can't leak from it. Only then come the other techniques.

| Technique | What it does | What remains |
| --- | --- | --- |
| Remove the column | The name disappears | Indirect identifiers |
| Mask | `4417-2210` becomes `XXXX-XXXX` | Indirect identifiers; the link between two rows of one person is lost |
| Replace by a code (**pseudonym**) | "Rossi" becomes `P-0381` everywhere | The rows of one person can be linked; whoever has the key finds the name |
| Generalize | Age 58 becomes "50 and over" | Less detail for the analysis |
| Suppress | Small groups or rare rows are left out | The total may allow them to be recalculated |
| Aggregate | One line per department instead of one per person | Small groups can still be recognized |
| Add noise | Small random changes are made to the values | Each row is slightly false; the results lose precision |
| Synthetic data | A model creates fictional rows that resemble the real ones | Some information about real people may still leak; unusual cases may be badly reproduced |

Choose according to the need. To follow the same patient over several visits, masking is unsuitable, because it cuts the link: use a code. To count visits by month, no identifier is needed at all: remove it.

**A pseudonym is reversible.** The table that links codes to names must be kept in a separate place, with its own access rights. Whoever has both files has the names. Even without the key, the other columns may identify the person: in the extract above, replacing the director's name by `P-0112` would protect nothing.

A code calculated from the identifier without a secret isn't safe either. If the method is known and employee numbers have six digits, a computer can calculate the codes of the million possible numbers and compare. Use random codes instead.

> **Exam trap.** Replacing names with codes doesn't make the data free of any rule. The case usually gives the clue: a table of codes still exists, or a rare job and a small site remain in the file.

<!-- section: small-groups | objectives: 4.3.2 -->
## Small groups: the leak in the final table

A report often shows only totals and averages, and is then considered safe. It isn't always.

```text
Average monthly pay by department (EUR)
department   people   average
Sales        42       3,100
Logistics    35       2,700
Legal        1        6,200
```

The average of the Legal department is the pay of one person. The usual control is a **minimum group size** fixed by the policy: no figure is shown below it. There is no universal number.

Three weaknesses remain, even with a threshold:

- **Subtraction from a total.** If the table hides one department but shows the total of 60 people and the other two groups of 35 and 22, the hidden group has 60 − 57 = 3 people. Hide further cells until neither a row nor a column gives the value back, even in several steps, or combine small departments.
- **Two versions of a report.** In March, five people earn 4,000 on average: 20,000 in total. One leaves. In April, the four others, whose pay has not changed, earn 3,900 on average: 15,600. The person who left earned 4,400. Each report respected a minimum of four people; together they reveal a salary. The same applies when an assistant answers one question after another.
- **A group where everybody is the same.** "The 8 people of the night team all reported stress." Nobody is singled out, but the answer of each one is known.

<!-- section: controls-along-the-way | objectives: 4.3.2 -->
## Where an assistant exposes data, and the control for each place

In an AI-assisted analysis, data leaves the file by more paths than the final answer. OWASP counts the arguments sent to tools, the passages retrieved and the logs among the places where data can be disclosed.

| Place | Exposure | Control |
| --- | --- | --- |
| File sent to the assistant | Complete rows leave for an external service | Approved tool; only the necessary columns; codes prepared **before** sending |
| Prompt | An example with a real name is pasted | Fictional example, or the description of the columns |
| Free text column | Names inside comments | Automatic detection, then a check by a person on a sample |
| Generated code | Real values copied into a script, then shared | Review; read the data from a protected file |
| Logs and history | The rows remain after the analysis | Limited retention, restricted access, masking in logs |
| Chart or report | Labels, small groups, hidden sheets in the attached file | Minimum group size; export only the visible table |
| Shared conversation | A colleague receives the file with the link | Share the result, not the conversation |

A good way to work avoids many of these paths: give the assistant the **structure** of the table (column names, types, a few invented rows), let it write the code, and run this code in the protected environment. The model never sees the real rows. Check that the result shown to it isn't itself a list of people.

The order matters too. Masking the *answer* of the assistant comes too late if the original file has already left for an external service. An instruction such as "don't reveal names" isn't an access control: the model has received the names, and may still repeat them.

Automatic detection of personal data misses cases: a nickname, a spelling mistake, "the only pharmacist in the village". Combine several controls: reduce, mask, limit access, check the result before publication, delete copies when the work is finished.

Take a complete case. A hospital wants to know why appointments are missed. The file has names, phone numbers, dates of birth, postal codes, a comment column and the attendance. The question needs the age group, the distance and the day. So the team removes names, phone numbers and comments, turns the date of birth into an age group and the postal code into a distance, and uses a random code to count repeated absences. The table of codes stays with the hospital's records team. The published result shows no group below the minimum size. Each decision comes from the question, not from a general wish to "hide everything".

> **Exam tip.** Find **where** the data would be exposed in the case, then choose the control that acts there and early enough: before sending, inside the tool, in the logs, or at publication.

<!-- section: key-points -->
## Key points

- Four questions first: permitted, purpose, proportional, fair. No technique repairs a forbidden use.
- AI can infer a sensitive fact that no column contains.
- Removing the names isn't enough: indirect identifiers combine, and free text contains names.
- Minimize first. Then choose according to the need: remove, code, generalize, aggregate.
- A pseudonym can be reversed with its key, and sometimes without it.
- Small groups, subtraction and successive reports can reveal a person in a table of totals.
- Protect the file before it is sent, not only the answer; think of the logs, the code and shared conversations.
