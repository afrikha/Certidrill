# QZ-cism-31-program-resources-integration (2026-12-28)

- 10 `single` questions, English only, `status: draft`, difficulty 1,1,2,2,2,3,3,3,3,3. Objectives: 3.1.1 (05, 10), 3.1.2 (02, 09), 3.1.3 (01, 04, 07), 3.1.4 (08), 3.1.5 (03, 06). Keys c b a d b c a c b d. `check-quiz.ts`: 0 problem, 0 warning.
- No question on "the condition is met, so act" or on "read the delegation and name the decider".

## Deciding fact of each question
| Q | Decision | Fact that decides |
| --- | --- | --- |
| 01 | What a role description lacks | Teams question the right to set a date, not the skills |
| 02 | Lowest full cost over four years | Yearly cost, and the employee's time in the fourth offer |
| 03 | Missing step when an application is retired | The intruder used the application's account on another system |
| 04 | Skill gap to close first | The only trained person retires in six months |
| 05 | First initiative, at equal risk | The shops' opinion on 1 June, and no benefit seen so far |
| 06 | Change that needs a security study | A site open to visitors joins the server that prints payslips |
| 07 | Weak point of a compensating review | The person who is checked writes the report |
| 08 | Process that should trigger accounts | One name in five changes on the day; badges are returned each evening |
| 09 | What to supervise in an outsourced service | The server was in the inventory and in none of the reports |
| 10 | Milestone before releasing money | Undertakings to provide staff were signed twice and not kept |

## Checks
- Compared by TF-IDF (stem and right answer) with the bank and the quizzes already written: highest similarity 0.24 (05 with `cism-4c-stop-payments-saturday`, a different subject). A first idea on requests that internal audit can accept was dropped: `cism-1a-manager-main-duty` tests it.
- Close subjects, other decisions: 01 / `cism-3a-role-description-basis`; 02 / `cism-3a-consultant-handover`; 04 / `cism-3a-training-budget-ranking`; 05 / `cism-3a-roadmap-first-initiative`; 06 / `cism-3a-change-security-impact`; 08 / `cism-3a-contractor-accounts`; 09 / `cism-3d-incomplete-inventory`.
- No blind review was run: only the author reread the options without the stems. Most likely to be guessed: 06 and 07.
- Stems over 70 words: all except 01. The longest (04, 05, 06, 08: about 100 words) list four facts, one per option.

## Judgement, for the human reviewer
- 05: "a few early results help to keep support" comes from the chapter. SP 800-100 supports only the need for the support of those who control resources, and says it about security metrics programs.
- 06, 08, 09: SP 800-53 (CM-4, AC-2, PS-7) and SP 800-35 support the principle (analysis before a change, accounts that follow arrivals and departures, monitoring of the provider), not the case.
- 07: SP 800-53 (AC-5, AU-9) separates access administration from audit functions; the report drawn up by the server is our reasoning.
- 10: SP 800-100 mentions milestones and measures that identify problems early; "a milestone should test the main uncertainty" is our reasoning.
- All amounts are invented; arithmetic checked.

## Sources
- csrc.nist.gov pages of SP 800-35, 800-53 Rev. 5, 800-100, 800-181 Rev. 1 and SP 1308 opened with WebFetch: none is marked withdrawn. Their PDF files were searched, not read whole. SP 800-35 (2003) and 800-100 (2006) are old: lasting principles only.
- isaca.org not opened. No site refused access.

No error found in the chapter or in the mock-exam questions of these objectives.
