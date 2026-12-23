# QZ-sdsi-42-api-iac-container-scanning — end-of-chapter quiz (2026-12-23)

`content/sdsi/quizzes/42-api-iac-container-scanning.yaml`: 10 questions (6 single, 3 multi, 1 ordering): 4.2.1 = 6, 4.2.2 = 4. Check: 0 problem, 0 warning. Single answers: d a b c d b; the right option is the longest in 2 of 6.

## Sources

Read with curl and searched by keyword: NIST SP 800-190, SP 800-204D; OWASP API9:2023, REST, CI/CD and IaC cheat sheets; GitLab container scanning; Terraform (plan, policy, health assessments); Trivy (vulnerability scanner). No `www.cisco.com` page was needed. No refusal. No instruction addressed to an AI was seen in the parts read.

## Doubts

- 03: "API tooling" is taken in the sense of the inventory of one's own APIs; the stem describes the situation and doesn't use the term.
- 05: OWASP recommends client certificates for highly privileged services, no management endpoint on the internet and no exclusive use of API keys. The private connection is one way to meet the second point.
- 06, 10: the two scans, their place and the origin of the images are in the exhibits.
- 07: the order follows from the four conditions of the stem. Another company could evaluate the rules after the review.
- 09: the report is invented. That unrecognized files aren't compared with a database is documented by Trivy for components that no package manager installed.

## Chapter to complete / correct

- Chapter 42, no sentence found wrong. The points of `Q-sdsi-4a.md` stay open.
- To complete, chapter 42, "**What IaC makes worse.** One error reaches every site at once. The account that applies the code has wide rights.": add one account per environment, with rights in this environment only. Source: https://cheatsheetseries.owasp.org/cheatsheets/Infrastructure_as_Code_Security_Cheat_Sheet.html
- To complete, chapter 42, table "Requirement for the API": a client certificate or a private connection beside the key for a management API. Source: https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html
