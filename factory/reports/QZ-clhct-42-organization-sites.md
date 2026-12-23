# QZ-clhct-42-organization-sites: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/42-organization-sites.yaml`, 10 questions: 4.1.2 (1, 4, 6, 7, 9, 10), 4.1.3 (2, 3, 5, 8).

- Types: single 7, ordering 1, multi 1, dragdrop 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Four exhibits.
- The right answer is the longest option in 2 of the 7 `single` questions, one of them because the four options have the same length. Positions: b, a, d, c, b, a, c.
- Check: `npx tsx factory/check-quiz.ts clhct 42-organization-sites` gives 0 problem, 0 warning.
- The 26 mock-exam questions of 4.1.2 and 4.1.3 were read, and the CLCOR stems on sites, templates and domains. The quiz tests other decisions: proof of ownership, licenses of a second site, license for each site, data of a site and its time zone, renaming without redirection, order of the ranks, domain moved between two organizations, practices lost with Control Hub, level of an action, sign-ups before, during and after a claim.

## Pages read

With `curl`, code 200, on `https://help.webex.com/en-us/article/`: `cd6d84`, `n5uf91x` (parts on hierarchy, ranks, messaging), `d2xpgm`, `igy96e`, `bbtwoj`, `oybc4fb`, `naqlzeu`, `nazx7by`, `dyg3lz`, `sxdj4ab`, `xtcjlg`. `nl4m0jo` and `dowv6t` were downloaded, not used. No www.cisco.com page.

## Doubts

1. Question 7: Cisco gives no procedure for this move. The order comes from its rules (a claimed domain is released, then removed; a domain verified in two organizations can't be claimed) and from the condition of the stem, North before South.
2. Question 8 rests on the comparison with Site Administration. Review it if Cisco closes Site Administration (same remark as in report Q-clhct-4b).
3. Question 9: the access policy for types of clients needs Pro Pack (`d2xpgm`). The question neither asks nor says it.
4. Question 10: the page says that the users who exist are not affected by a claim or a release. The dates and names are written for the question.
5. External hosts, requests of host accounts and password rules of accounts aren't used: the pages differ (report C-clhct-5).

## Chapter to complete / correct

Chapter `42-organization-sites`. No sentence was found wrong. Optional additions:

- Section `org-security`, tip on the data of Webex Meetings, "the time zone chosen at its creation plays a role": the page is more precise. "Meetings data is stored in a data center based on the time zone that you select for a Webex Meetings site during provisioning." https://help.webex.com/en-us/article/oybc4fb
- Section `site-management-mode`: with Site Administration, each site can have its own identity provider; in Control Hub, all the sites share one, or none has single sign-on. https://help.webex.com/en-us/article/dyg3lz
- Section `domain-risks`: after a release, new sign-ups can join another organization, and the users already present stay. https://help.webex.com/en-us/article/cd6d84

No instruction addressed to an AI was noticed in the pages.
