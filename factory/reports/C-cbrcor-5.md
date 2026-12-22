# C-cbrcor-5 — course chapters 211, 212, 31, 32 (2026-12-22)

Files: `content/cbrcor/course/chapters/{211-network-analysis-captures,212-ttps,31-threat-models,32-investigating-common-cases}.en.md`.
Check: `check-cert` reports 0 problems in the four chapters. Length: about 1,900, 1,730, 1,790 and 1,980 words, not counting code blocks and table pipes.

## Sources read
- 211: NIST SP 800-86 §6.2 to 6.4; tcpdump, capinfos and TShark manual pages; Wireshark User's Guide (Following Protocol Streams, Expert Information, TCP Analysis, Conversations); RFC 8446; RFC 9849 (Encrypted Client Hello, March 2026); Cisco SPAN tech note 10570 (WebFetch).
- 212: ATT&CK v20.1: 15 Enterprise tactics, FAQ, version history, Groups page, CTI training (slides of modules 1 and 2), detection strategy DET0455, and the page of every technique whose ID is given. Microsoft Learn: events 4688, 4698, 5145, 4624.
- 31: NIST SP 800-154 (draft, March 2016); OWASP Threat Modeling Cheat Sheet, Threat Modeling Process, Threat Modeling.
- 32: NIST SP 800-61 Rev. 3 and Rev. 2; SP 800-83 Rev. 1 §4.2; SP 800-86 §6.3; RFC 3227; RFC 8601; RFC 9989; Microsoft Learn event 4625 (sub status codes); Microsoft incident response playbooks (phishing, password spray); Apache log files page.

## Exhibits
- 211: real tool output (tcpdump, TShark and capinfos 4.2.2) on a harmless synthetic capture generated for the chapter; some lines omitted. The tcpdump counters come from a real run on the loopback interface; the command line shown was changed to `eth1` and `dmz.pcap`. The capture is not kept in the repository.
- 212: the timeline is the analyst's own table; the names of the Windows event fields are those of Microsoft Learn. The report form is invented.
- 31: the model extract and the scores are invented. The calculation follows the example of SP 800-154 and was checked.
- 32: headers follow the examples of RFC 8601; Windows events are shortened to documented fields; web lines use the Apache combined format.

## Doubts and limits
- **3.2 has no official list of cases**: the six cases are the architect's suggestion. The step orders combine NIST, Microsoft and usual practice. An ordering question must rest on dependencies stated in the stem (validate, scope, contain, eradicate, recover), not on one official list.
- **cisa.gov answered 403** (incident response playbooks, ATT&CK mapping guide, insider threat pages): not read, not worked around. The mapping steps come from ATT&CK's own training. The insider steps rest on SP 800-61 (legal, human resources), SP 800-86 (approval before recording one user) and judgment.
- The Microsoft playbooks (`/en-us/security/operations/`) are on a path that `lib/vendors.ts` does not accept: used to check facts, not citable.
- The ATT&CK training slides date from 2020 (14 tactics, Defense Evasion): only the five steps and the concurrent techniques were kept.
- SP 800-154 is a draft: the scoring scale is an example, no question should present it as a standard.
- STRIDE, Repudiation: the OWASP cheat sheet says it violates "Accounting", the OWASP process page says "Non-Repudiation". The chapter uses non-repudiation; a question should not oppose the two words.
- "Irregular rhythm suggests a person" and the reading of `Previous segment not captured` with `ACKed unseen segment` as a capture loss are inferences from the documented flag definitions.

## For the question writers
- DMARC is now RFC 9989 (May 2026), which obsoletes RFC 7489.
- Safe facts: Stealth and Defense Impairment replaced Defense Evasion; Ingress Tool Transfer is Command and Control; Archive via Utility is Collection; Email Forwarding Rule is Collection; Scheduled Task has three tactics; Valid Accounts has four (Stealth included).
- Safe facts: tcpdump default snapshot length 262,144 bytes; `tcp.completeness == 7` is a handshake without data; `0xC000006A` wrong password, `0xC0000064` wrong account name.
- Suggested `references` in `course.yaml` (not my file): the sources above.
