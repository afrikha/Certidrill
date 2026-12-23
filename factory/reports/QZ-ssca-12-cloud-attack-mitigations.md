# QZ-ssca-12-cloud-attack-mitigations: end-of-chapter quiz

Quiz `content/ssca/quizzes/12-cloud-attack-mitigations.yaml`: 10 questions, all on 1.2.1 (6 single, 3 multi, 1 dragdrop). `npx tsx factory/check-quiz.ts ssca 12-cloud-attack-mitigations`: 0 problems, 0 warnings. The right answer is the longest option in 2 of the 6 single questions.

## Sources (read 2026-12-22, with curl and its own User-Agent)

MITRE ATT&CK: the FAQ, the cloud matrix, the mitigation M1036 and the pages, with their mitigation tables, of T1078.004, T1098.001, T1098.003, T1098.005, T1110.003, T1114.003, T1190, T1484.002, T1485, T1526, T1528, T1530, T1535, T1537, T1539, T1550.001, T1552.005, T1556.006, T1556.009, T1578.002, T1606.002, T1621, T1671 and T1685.002.

## Not repeated from the mock exam

The ten `ssca-1a-` questions on 1.2.1 were read first (dormant enrollment, legacy protocol, forged SAML, rogue identity provider, metadata service, token replay, sharing per domain, lifecycle deletion, discovery, names of the mitigations). The quiz tests push fatigue, the relay page, anonymous reads, what remains after a password reset, a snapshot shared by API, the moment when a control acts, spraying under the lockout threshold, three API calls and the control of each, and an integration that outlives its user.

## Doubts

- The exhibits are illustrative and simplified: no provider log format is reproduced, and question 8 gives the lockout rule, the address range and the interval of the attempts that decide the answer.
- Question 6: ATT&CK also lists data loss prevention and network filtering for T1537. They aren't among the options.
- Question 5: ATT&CK says that access through a token "may be immune" to a password change; the stem therefore asks for the means of access that the attacker created, not for the effect of the reset on a given product.
- No question depends on the old or new name of a tactic.

## Chapter to complete / correct

- Chapter 12: no error found in the parts used.
- Chapter 12, section "Attacks on the identity provider", row "Sends push requests until the user accepts": ATT&CK also recommends a limit on the number of requests sent in a period of time. Source: https://attack.mitre.org/techniques/T1621/
- Chapter 12, section "Attacks on IaaS", row "Copies a snapshot or a bucket to their own account": the mitigation "sharing restrictions" is written for SaaS drives in the examples of ATT&CK; the general sentence speaks of cloud services. Source: https://attack.mitre.org/techniques/T1537/
