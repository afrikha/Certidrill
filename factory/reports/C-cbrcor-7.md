# C-cbrcor-7 — course report (2026-12-22)

Chapters (English only): `37-sandbox-iocs` (3.7.1), `38-data-loss-investigations` (3.8.1), `39-vulnerability-mitigation-triage` (3.9.1, 3.10.1), `41-soar-automation-opportunities` (4.1.1, 4.5.1).
`check-cert` and `content:validate --course --chapters`: 0 problems in the four chapters. About 1,860 to 2,060 words each, without code blocks and table bars.

## Sources read

- 37: Secure Endpoint User Guide (analysis report sections), STIX 2.1 (indicator, patterning), Sigma rules, log sources and correlations, NIST SP 800-83 Rev. 1.
- 38: Amazon S3 server access log format and delivery, S3 CloudTrail data events, Microsoft events 4663 and 6416 and Audit Removable Storage, Splunk CIM 6.1 (Databases), NIST SP 1800-29, ATT&CK Exfiltration tactic and T1537. The GDPR deadline is left to chapter 12.
- 39: CVSS v4.0 specification, user guide and examples; EPSS FAQ and "Using EPSS"; CISA KEV catalog, SSVC page, BOD 26-04 (WebFetch); NIST SP 800-40 Rev. 4.
- 41: Splunk SOAR (Cloud) pages (about, blocks, playbook settings, prompt, guidance tab, cases), Cisco XDR automation pages (rules, tasks, atomic actions, workflows, incidents, devices), Cisco "What Is a Security Platform?" and white paper "Designing Security Automation Playbooks" (WebFetch).

## Checked by execution

- CVSS v4.0 scores (9.3, 8.9, 8.1, 6.3, 8.7, 6.9, 8.5) computed with the Python package `cvss`, itself compared with the FIRST examples page: the same scores wherever the page lists them.
- STIX pattern: accepted by the OASIS validator (`stix2-patterns`). Sigma rule: converted without error by `pysigma` (Splunk backend).

## Exhibits

- 37: the report extract and the two-run comparison are arrangements of documented section names, invented values.
- 38: the S3 lines follow the documented field order (owner shortened, last fields removed). Events 4663 and 6416 are shortened; the removable drive is written with a drive letter, because no Microsoft page read shows another form. The query records use CIM field names. The timeline and the invoice log are invented.
- 41: the playbook uses documented block types and settings, not a copy of a screen. The task inventory and the threshold table are invented.

## Doubts

- **"Complex indicator" (3.7) has no definition from Cisco**: the chapter says so and defines it as several observations joined by logic, order or time. A question must describe the construct, not depend on the word.
- The order of the triage steps and of the data-loss steps is a synthesis, not a quotation. The tie-break order in 39 is presented as a reading order, not a standard. For an ordering question, the stem must state the case (data still leaving or not).
- The BOD 26-04 table of deadlines is an image: not read, no question on deadlines. The CISA SSVC tree was read on the web page only.
- Secure Malware Analytics: no numeric range for the threat score, so the chapter doesn't mention the score.
- Suspect Data Loss (Secure Network Analytics): one sentence, from search extracts of Cisco guides and C-cbrfir-5.
- The Splunk Guidance tab isn't described as machine learning by Splunk; the chapter says it recommends from history. Don't call it machine learning in a question.
- Accesses: a Cisco page "what-is-soar" answers 404. CISA pages refuse `curl` (403) and were read with WebFetch, without any other workaround. Some WebFetch calls to www.cisco.com were in the same message as calls to other sites, never two to www.cisco.com together.
- `references` in `course.yaml` are still empty for the four chapters (file not in this task).
