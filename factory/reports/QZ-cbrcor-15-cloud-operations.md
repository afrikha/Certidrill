# QZ-cbrcor-15-cloud-operations: quiz of chapter 15 (objectives 1.9.1, 1.10.1)

10 questions: 6 single, 2 multi (3, 7), 1 dragdrop (6), 1 ordering (9). Difficulty 1, 1, 2, 2, 2, then 3. 1.9.1: questions 1, 5, 6. 1.10.1: the other seven. The correct answer is the longest option in 1 of 6 single questions.
Check: `npx tsx factory/check-quiz.ts cbrcor 15-cloud-operations`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 37 questions `cbrcor-1e-*` were read first. Nearest pairs, with the difference:

- 07 and `ops-paas-migration` / `ops-paas-findings`: here one flaw affects an IaaS and a PaaS deployment, and the exposed keys must be handled too.
- 08 and `ops-paas-waf`: here the web application firewall is the wrong answer, because the attacker uses one account from several addresses on a path that the others need.
- 10 and `ops-flow-conclusion` / `ops-flow-skipdata`: here a control plane log and a flow log are read together, and the gap is one of three traps.
- 06 and `env-community`, `env-private-statements`: four platforms to classify, with a public cloud owned by a university and no hybrid cloud.

## Sources read

- NIST SP 800-145, SP 800-144 (4.9), SP 800-146 (4.7, 7.4.3); parts of SP 800-201 and SP 800-210, not cited.
- AWS: flow log records, examples and limitations; CloudTrail for Amazon EC2, record contents, log examples; `AuthorizeSecurityGroupIngress`; security group connection tracking; "Contain".
- Microsoft Learn: shared responsibility. MITRE ATT&CK T1578.001.
- No page of www.cisco.com was needed.

## Doubts

- 08: the application log and the session rule (state of the account checked only at sign-in, 12 hours) are invented and given in the question. NIST SP 800-144 supports "filtering out certain users", not the end of sessions.
- 09: the order depends only on the facts of the exhibit. No source gives a general order for PaaS. It has no step on cloud credentials, as the pipeline notes ask: the two accounts are application accounts.
- 07: the order of replacing the keys and searching the logs is not tested.
- 10: both exhibits are condensed by hand. The flow records have converted times and fewer fields than the default format, and the stem says so.
- 02: that an endpoint agent does not see a disk copy requested through the API is deduced from the nature of the call. No page read says it in these words.
- 04: isolation of a system without updates is the chapter's advice. SP 800-146 supports only the choice of IaaS for legacy applications.

## Chapter to complete / correct

No contradiction between the chapter and the quiz. All points are in `15-cloud-operations`.

- Section `read-cloud-logs`, sentence "The first line shows 56 MB sent to an outside host on port 443, accepted.": 58,720,256 bytes is 56 MiB, or about 59 MB. Write "about 59 MB". The bank (`cbrcor-1e-ops-flow-conclusion`) and quiz question 10 count in decimal MB. The `bytes` field is a number of bytes: https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html
- Section `respond`, sentence "On PaaS, SP 800-144 describes containment as reducing or removing the function that the attacker uses, for example with a web application firewall, or taking the whole application offline.": add that the filter can also target certain users, which fits a stolen account, and that sessions already open must be ended. The source names "certain users or features": https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-144.pdf (section 4.9). The end of sessions is a deduction.
- Section `deployment-models`, row "Public": add that a public cloud can be owned by a business, an academic or a government organization (tested by question 6): https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf
- Section `read-cloud-logs`, bullet "**Does not prove:**": add that a flow record names no identity and does not show whether a sign-in succeeded (tested by question 10): https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html
- The six additions proposed in `factory/reports/Q-cbrcor-1e.md` remain valid. The statement on network ACLs and the meaning of `NODATA` were read again on the AWS pages.
