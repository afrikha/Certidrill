# QZ-cbrcor-12-compliance-cyber-insurance (2026-12-22)

10 questions: 1.4.1 (6), 1.5.1 (4). Types: single 6, multi 2, dragdrop 1, ordering 1. `check-quiz.ts`: 0 problems, 0 warnings. The correct answer is the longest option, ties included, in 2 of the 6 single questions (positions 4 and 10).

| Position | Decision tested |
|---|---|
| 1 | PCI DSS follows the card data, not the sector |
| 2 | transfer among the four risk responses |
| 3 | GDPR: high risk, inform the people concerned too |
| 4 | insurer's approval before outside experts start |
| 5 | user entity responsibility in a SOC 2 report |
| 6 | frameworks concerned by confirmed actions: integrity (SOX) and copied personal data (GDPR) |
| 7 | costs that a policy covers: coverage type, start of lost income, exclusion |
| 8 | five requests matched with SOC 1, 2, 3 (type) and ISO/IEC 27001 |
| 9 | four notifications in order of deadline |
| 10 | controls and policy combined to meet three objectives |

## Sources read

- Microsoft Learn compliance pages (GDPR, GDPR breach notification, PCI DSS, SOX, SOC 1, SOC 2, SOC 3, ISO/IEC 27001), PCI SSC, FTC "Cyber Insurance", Cisco "What Is Cyber Insurance?", through WebFetch.
- NIST SP 800-40 Rev. 4 and SP 800-39: PDF downloaded by WebFetch. The first was converted to text and read. For the second, the paragraph "Risk Sharing or Transfer" was read in the text extracted by C-cbrcor-1.
- EUR-Lex (GDPR, two addresses): WebFetch returns an empty page. Not cited; the Microsoft page supports the 72 hours, the high-risk rule and the duty to inform people.

## Doubts and unverified facts

- Q4, Q7, Q10: no accepted source defines policy conditions (approved firms, waiting period, deductible, limit). They are invented terms, given in full in the exhibits or the stem. The FTC page supports only the first-party / third-party split and the existence of breach hotlines.
- Q5: the report extract is invented. The Microsoft SOC 2 page supports the existence and the meaning of "User Entity Responsibilities".
- Q6: PCI DSS applies to the company, but the question asks which data was affected by confirmed actions. FISMA is not an option, because the status of the delivery data shared with the agency could be discussed.
- Q9: contract deadlines are invented and given; only the 72 hours must be known. The stem limits the list to what a contract or GDPR requires, so voluntary notices are excluded. The legal team's risk assessment is given, because it is a legal question.
- The deadlines (Q9), the duration (Q7) and the amounts (Q10) were recalculated.

## Mock-exam questions

The 24 questions of 1.4.1 and the 13 of 1.5.1 were read: no error found. Closest neighbors: `cbrcor-1b-gdpr-72-hours` (one deadline; Q9 orders four with different starting points), `cbrcor-1c-register-line-after-policy` and `cbrcor-1c-cheapest-sufficient-offer` (deductible and limit; Q10 combines controls and policy against three objectives), `cbrcor-1c-coverage-categories` (sorting; Q7 applies a policy with a waiting period and an exclusion).

## Chapter to complete / correct

Chapter `12-compliance-cyber-insurance`:

- Section `insurance-purpose`, table row "Cover legal defense and claims from third parties | Transfer legal responsibility for the protected data": SP 800-39 says that risk transfer "shifts the entire risk responsibility or liability". Already reported by Q-cbrcor-1c, still in the chapter. Suggested right cell: "Remove the organization's own duties toward the people whose data it protects". No quiz question depends on it. Source: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-39.pdf
- Section `soc-reports`: "Read the report before trusting it: which services are in scope, which period, which exceptions the auditor noted, and which controls the customer must operate itself." Add the name used in the reports: "(listed as user entity responsibilities)". Tested in Q5. Source: https://learn.microsoft.com/en-us/compliance/regulatory/offering-soc-2
- Section `inferring-from-evidence`, after "Other regimes have other deadlines: the playbook must list them, and the legal team decides." Add: "Each deadline starts from its own event (incident declared, breach known, card data confirmed), so the first event doesn't always give the first deadline." Tested in Q9. This is reasoning, not a quotation; for the GDPR starting point: https://learn.microsoft.com/en-us/compliance/regulatory/gdpr
- Section `insurance-purpose`: "Every policy is different. Amounts, deductibles and exclusions are in the contract, not in a general rule." Suggested addition: "The deductible is the part that the company pays first; the limit is the most that the insurer pays." Two mock-exam questions and Q10 use both terms. No accepted source defines them.
