Applications come and go, but data remain. If somebody can change them outside the application, or if a decision rests on a spreadsheet that one person understands, strong application controls are of little help. This chapter covers the database, the life of data, and the tools that users build or subscribe to by themselves.

<!-- section: database-controls | objectives: 4.2.1 -->
## Database controls

**Integrity rules** are enforced by the database whatever program writes to it. That is their value: an application check can be bypassed by another program, a rule in the database applies to all of them.

| Rule | Guarantees | Detects or prevents |
| --- | --- | --- |
| Primary key | Each row is unique and identified | Two customers with the same number |
| Referential integrity | A reference points to a row that exists | An order for a customer that was deleted |
| Domain or check constraint | The value belongs to an allowed set | A negative quantity, an unknown country code |
| Mandatory field | The value is present | A payment without a date |

> **Exam trap.** Referential integrity does not mean that the data are true. An order may point to an existing customer who is not the right one. Constraints guarantee consistency. Accuracy needs a comparison with the source.

**Normalization** stores each fact once, which avoids contradictory copies. Controlled redundancy may be accepted for speed, for example in a reporting database, if a process keeps the copies in agreement.

**Concurrency.** When two users change the same row, the second may erase the work of the first. Locks or version checks prevent this lost update. If each transaction holds what the other needs, the result is a deadlock, and the database normally cancels one of them. The question for the auditor: is the cancelled transaction reported and entered again?

**Transactions.** A transfer between two accounts must be done completely or not at all. A sound transaction is atomic, leaves the data consistent, is isolated from the others and survives a failure once confirmed.

**Transaction log.** It serves two purposes:

| Need | Mechanism |
| --- | --- |
| Cancel an incomplete transaction after a failure | Rollback with the log |
| Recover the work done since the last backup | Restore the backup, then replay the log |
| Know who changed what | Audit trail, if it records the user, the time and the values |

NIST lists rollback and journaling among the mechanisms that support transaction recovery (SP 800-53, CP-10). A log kept on the same disk as the database disappears with it. That is a frequent finding in recovery audits.

<!-- section: administrators-direct-changes | objectives: 4.2.1 -->
## Administrators and direct changes to data

A database administrator needs wide rights, so preventive controls reach their limit. The answer combines three elements:

1. **reduce**: named accounts, few administrators, rights suited to the task, no use of the built-in account in daily work;
2. **record**: log privileged activity and send it outside the reach of the administrator;
3. **review**: a person who is not a database administrator examines the log and follows up.

> **Exam trap.** Logging is not enough if the person being watched can erase or stop the log. Between "enable logging" and "send logs to a system the administrator cannot change, with independent review", choose the second.

**Direct change to production data**, with a script or a query tool, bypasses input checks, approval and often the audit trail. It can be legitimate, for example to repair data after a defect. It then needs:

- a request with a reason, approved by the **data owner**, not by the administrator alone;
- a script reviewed and tested by a second person;
- a copy of the values before and after;
- a named account, with rights granted for the time of the operation;
- a check of the result by the business, and a problem record if the cause may return.

A large number of such corrections is itself a finding. It shows a defect in the application that nobody treats. Look at the cause and not only at the paperwork.

To **test**, extract the changes recorded by the database for the period, then look for the approval of each change in a sample. Starting from the approval forms would show only the changes that people chose to declare.

Application accounts deserve the same care. The [OWASP Database Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html) recommends minimum rights for the account that an application uses, and separate databases and accounts for development, acceptance and production. An application that connects as the owner of the database turns a small flaw into a total loss.

<!-- section: data-life-cycle | objectives: 4.2.2 -->
## Data management from creation to disposal

| Stage | Control to look for | Question of the auditor |
| --- | --- | --- |
| Creation and collection | Purpose, owner, classification, validation at the source | Who answers for these data? |
| Use and sharing | Access according to need, agreement for transfers | Does each copy have the same protection? |
| Storage and maintenance | Quality rules, correction process, backup | How are errors found and corrected? |
| Archive | Retention period, readable format, access | Can we still read it in seven years? |
| Disposal | Authorization, suitable method, proof | Were the copies and backups considered? |

**Roles.** The **data owner** is a business manager who decides on classification, access, quality requirements and retention. The **data steward** takes care of definitions and quality in daily work. The **custodian**, usually IT, stores, protects and backs up. If IT decides alone who may see payroll data, the finding is about governance, not technology.

**Quality** has several dimensions, and each one is tested differently:

| Dimension | Test |
| --- | --- |
| Accuracy | Compare with a reliable source: contract, document, person |
| Completeness | Count expected and present records, look for empty fields |
| Consistency | Compare the same fact in two systems |
| Timeliness | Compare the date of the event with the date of recording |
| Uniqueness | Search for duplicates |
| Validity | Compare with formats and allowed values |

NIST uses close terms for personal data: accuracy, relevance, timeliness and completeness, checked throughout the life cycle, with correction or deletion of what is wrong (SP 800-53, SI-18).

> **Exam tip.** The best place to correct poor quality is the source. Cleaning a report every month treats the symptom.

**Retention.** Keeping too little breaks legal duties. Keeping too much increases cost, the effect of a data breach and privacy risk. A schedule sets a period for each category, with its reason. Destruction stops when a legal dispute, an investigation or an audit requires the data to be preserved. Disposal includes copies: exports, test databases, archives at suppliers. Backups that cannot be cleaned line by line need a documented expiry.

**Lineage** describes the path of a figure: source, transformations, destination. With it, an auditor can trace a number in a board report back to its transactions, and a manager can estimate the effect of a change. Without it, an error in an intermediate table may feed ten reports before anyone notices.

Before relying on a report produced by a system, check that it is complete and accurate: the source, the selection criteria, the date and the totals. An audit that uses a wrong extract reaches a wrong conclusion with great confidence.

<!-- section: user-built-tools | objectives: 4.2.3 -->
## Spreadsheets, low-code tools and unapproved services

Users build tools because they need an answer quickly. The risk is not the tool. It is a **business decision that depends on a tool without control**.

| Type | Particular risk | Proportionate control |
| --- | --- | --- |
| Spreadsheet | Formula overwritten, wrong range, several versions, no trace of changes | Inventory, protected formulas, input checks, version control, independent review, restricted folder |
| Low-code application or automation | Runs with the creator's rights, wide connectors, stops when the creator leaves | Approved environment, rules on connectors, second owner, simple change process |
| Unapproved online service (shadow IT) | Unknown data location, no agreement, no backup, account kept after departure | Discovery, risk assessment, approved alternative |
| Public AI assistant used without approval | Confidential data sent outside, unverified answers used in decisions | Clear rule, approved service, human check |

Not every spreadsheet deserves an audit. Use this order:

1. **inventory** the tools, starting from important reports and decisions;
2. **rank** them by effect of an error, complexity, number of users and frequency of use;
3. **control** the most critical ones in proportion;
4. **move** to a managed application when the risk or the complexity goes beyond what a user tool can support.

> **Exam trap.** A blanket prohibition is rarely the best recommendation. It drives use further out of sight. Prefer an answer that finds the uses, ranks them, and offers an approved way to meet the need.

The UK National Cyber Security Centre explains that [shadow IT](https://www.ncsc.gov.uk/guidance/shadow-it) seldom comes from bad intent: people lack a suitable tool, or the request process is too slow. It advises understanding the need, and not blaming staff, since fear of sanctions reduces visibility. For the auditor, many unapproved services are therefore a sign about the IT service itself.

**How to find them.** Compare several sources: network and web gateway logs, expense reports, sign-in records of the corporate account, interviews about how figures are really produced. A survey alone gives an incomplete picture, because people forget or prefer not to answer.

**How to test a critical spreadsheet.** Recalculate the result independently from the source data. Then look for constants inside formulas, broken ranges, hidden sheets and links to other files. Finally, check who can modify it and whether the previous version can be restored. A signature on the printed result shows that somebody saw it, not that the formula is right.

| Situation | Best next step |
| --- | --- |
| Finance calculates a major provision in a spreadsheet known by one person | Evaluate the effect of an error, recalculate, and recommend review, documentation and a second trained person |
| A team stores customer files in an unapproved cloud space | Determine which data and who has access, inform management promptly, then examine why the approved tool was not used |
| A low-code flow approves small purchases | Check who can change it, whether the limit is enforced, and whether the creator can approve their own requests |

<!-- section: key-points -->
## Key points

- Rules in the database apply to every program, but they guarantee consistency, not truth.
- Restore the backup, then replay the log: keep the log on separate storage.
- Administrators: few, named, logged outside their reach, reviewed by someone else.
- Direct data changes need the owner's approval, values before and after, and a search for the cause.
- Test direct changes from the database log to the approvals, not the reverse.
- The owner decides on classification, access and retention; the custodian applies.
- Correct data quality at the source, and include copies in disposal.
- For user-built tools: inventory, rank, control in proportion, offer an approved alternative.
