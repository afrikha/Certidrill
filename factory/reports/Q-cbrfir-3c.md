# Q-cbrfir-3c — questions report (2026-12-22)

56 questions, prefix `cbrfir-3c-`: 3.6.1 = 19, 3.7.1 = 19, 3.8.1 = 18. Types: single 41, multi 9, dragdrop 4, ordering 2. Difficulty: 15 easy, 27 medium, 14 hard. 17 exhibits. `factory/validate.ts` and `content:validate`: 0 problems.

## Sources read

- NIST (PDF text): SP 800-40 Rev. 4, SP 800-150, SP 800-61 Rev. 3 (RS.MI only). FIRST: EPSS FAQ, Using EPSS, How it works, TLP. CISA: KEV criteria, BOD 26-04 implementation guidance.
- Cisco, one `www.cisco.com` page per message: Management Center 10.0 (Security Intelligence, Encrypted Visibility Engine, inline sets and passive interfaces, intrusion events, file and malware events), ISE 3.4 (Threat Containment, Maintain and Monitor), data sheets (Secure Network Analytics, Secure Workload, Secure Email Threat Defense), Secure Malware Analytics (product page, appliance introduction 2.20.2), Umbrella product page. Also Secure Endpoint User Guide (PDF), Umbrella DNS User Guide pages, Cisco XDR Incidents.
- Splunk Enterprise Security 8 (urgency, asset data, UEBA overview). MITRE ATT&CK technique pages.

Access: `docs.cmd.cisco.com` answered 403 (not worked around; the data sheet on `www.cisco.com` was used). Three guessed `www.cisco.com` addresses answered 404. For long pages, WebFetch gives a summary and did not read the end.

## Doubts

- `zd-response-order`, `confirmed-match-order`: the order is a synthesis. The stem states what makes each step depend on the previous one.
- `several-access-paths`: coordinated containment rests on the CISA guidance (containment must not alert the actor) and on the facts of the stem. No source gives the rule in general.
- `siem-unknown-priority`: the urgency values come from the 8.0 page (high severity with unknown priority = medium, with medium priority = high). The page's table is incomplete for priority "high", which is not used.
- `encrypted-unmanaged-clients`: Secure Network Analytics is a distractor because the stem requires the firewall to block. The Encrypted Visibility Engine needs Snort 3 and an IPS license, which the question does not mention.
- `direct-ip-control-server`: comparison of flows with known control servers needs the threat feed license; "can reveal" stays true without it through behavior.
- Exhibits marked "summary" or "extract" are condensed tables, not screens of a product.
- Related questions in other batches, with a different decision: `3b-mit-would-have-dropped` (policy mode) and `3c-tap-mode-remedy` (interface mode); `3b-mit-hoarding-contain` and `3c-detect-and-contain-agentless`. Five drafts too close to 3b or 3d were replaced.

## Chapter to complete / correct

- **35-zero-day-response**, section "Exploitation prediction": the measures coverage, effort and efficiency are absent, and `epss-coverage-efficiency` uses them. Source: https://www.first.org/epss/how-it-works.html
- **37-cisco-security-solutions**, table "What each product sees", row Cisco Umbrella, "Connections made directly to an IP address": the Umbrella guide mentions an "IP Layer Enforcement via the roaming client only", so the sentence needs a nuance (current availability not checked). Source: https://securitydocs.cisco.com/docs/umbrella-dns/olh/146654.dita
- **37-cisco-security-solutions**, section "Choosing from the need and the constraint": solutions tested here and absent from the chapter: Encrypted Visibility Engine; ISE Adaptive Network Control and Threat-Centric NAC; Secure Email Threat Defense; Secure Workload; Secure Endpoint engines (Malicious Activity Protection, Exploit Prevention, Script Protection, TETRA), blocked applications list and IP isolation allow list. Sources: the pages cited in the questions.
