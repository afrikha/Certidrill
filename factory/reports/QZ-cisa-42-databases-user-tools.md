# QZ-cisa-42-databases-user-tools — end-of-chapter quiz (2026-12-28)

## Result
- 10 `single` questions, English only, `status: draft`. Objectives: 4.2.1 (01, 04, 09, 10), 4.2.2 (02, 05, 08), 4.2.3 (03, 06, 07). Difficulty: 1, 1, 2, 2, 2, then 3 five times. Right answers: a 2, b 3, c 2, d 3.
- `check-quiz.ts`: 0 problem, 0 warning. Compared with the 27 mock-exam questions of these objectives by meaning, and with the bank and the other quizzes by the method of `dups.py`.

## Rule 19: the fact that decides
| Q | Decision | Fact that decides | Usual answer that is wrong here |
| --- | --- | --- | --- |
| 01 | Unique rule on the address | The numbers differ, the address is the same | - |
| 02 | Accuracy | Same weights in both systems, other weights on the scale | - |
| 03 | A new rate reveals the typed number | The rate was typed, the days are still read | - |
| 04 | Two copies around the stopped log | The log is empty for these two hours | Compare the log with the approvals, ask the administrator |
| 05 | Payments left out by the selection | Invoice date used instead of payment date | - |
| 06 | Delete the files in the old service | Copies verified; no access after 31 December | Verify again, assess the risk |
| 07 | Recalculate the repairs | A signature isn't a recalculation; threshold of 500,000 | - |
| 08 | Destroy the contract, keep the quotes | Counsel needs the quotes alone; the owner has approved | Keep both, refer to the owner |
| 09 | Put the former amounts back | Amounts confirmed, pay calculated tonight | More evidence, assess the effect, ask for an explanation |
| 10 | Report not isolated from the transfers | Total too low, right in the morning | - |

- The usual auditor's answers are wrong options in 4 questions of 10. The author alone read the options without the stems: this is not an independent measure. Keys most likely to be guessed: 02, 06, 09.

## Second answer still close
- 04: a change that was undone before midnight stays invisible. The question says "MOST directly", and the explanation gives the limit.
- 06: the deletion supposes that no rule asks to keep the old service as evidence. The stem mentions none.
- 07: fuel is the only spreadsheet that nobody checked; excluded by the ceiling of the contract and the threshold.
- 08: keeping both is more cautious; excluded by counsel's written answer.
- 09: the changes may be fraud. The evidence is kept on another server, so the correction doesn't destroy it.

## Close subjects in the bank (other decisions)
- 03 / `cisa-4b-total-of-twelve-branches`: also one rate in one cell; there, a new row is missing from the total. The typed number is a wrong option there.
- 01 / `cisa-4a-invoices-without-a-customer` (foreign key). 04 / `cisa-4a-one-administrator-and-a-log`. 08 / `cisa-4b-emails-almost-three-years-old` (there, the destruction must be suspended). 06 / `cisa-4b-files-too-large-for-the-approved-tool` (there, the service is kept).

## Judgement, no page states the answer (human review)
- 03: the page describes how one product recalculates the cells that depend on another; that a typed number stays unchanged is our reasoning. No page on the allowed hosts was found about numbers typed in formulas.
- 09: SP 800-53 CM-6(2) concerns configuration settings, and the explanation says so. The extension to data is ours.
- 10: PostgreSQL and SQL Server documentation describe successive reads that see different data; the example with two accounts is ours. The stem says that the accounts are read one after another, because a single query may see a snapshot in some databases.
- 02: C-cisa-3 found no source for the names of the quality dimensions. The Microsoft Learn page (Purview) names accuracy, completeness and consistency, and freshness for timeliness.
- 05, 07: PCAOB standards are written for audits of financial statements; the principle only is taken.
- 08: the periods are the invented rules of the company; no legal duty is claimed.

## Sources
- Read by extracts, with curl's own identity instead of WebFetch: NIST SP 800-53 Rev. 5 (SI-12, SI-18, SI-7, CM-6, AU-9), SP 800-144 (5.4; 2011, principle only); PCAOB AS 1105, AS 2105; NCSC "Shadow IT"; PostgreSQL 19 documentation (constraints, isolation); learn.microsoft.com (four pages). AS 2301 was downloaded and is not cited.
- No site refused access. isaca.org and the refused hosts were not opened.

## Deviations
- Stems 06 to 08 (77 to 82 words) and 10 (71) exceed 70 words, question included: they list several files or facts, and each one excludes an option.
- No error found in chapter 42 or in the mock-exam questions read.
