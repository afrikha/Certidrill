# Q-cbrfir-3b — question report (2026-12-22)

38 questions in `content/cbrfir/questions/response/`: 3.4.1 × 19, 3.5.1 × 19. Types: single 28, multi 6, dragdrop 3, ordering 1. Difficulty: 10 easy, 19 medium, 9 hard. 23 questions have an exhibit. Validator: 0 problems.

## Sources

- Read as PDF text: NIST SP 800-61 Rev. 2 and Rev. 3, 800-83 Rev. 1, 800-92, 800-94, 800-41 Rev. 1, 800-40 Rev. 4; Secure Network Analytics Security Events and Alarm Categories 7.5.3 (WebFetch returned the binary file, the text comes from that file).
- Read with WebFetch: Management Center 10.x intrusion events, file and malware events, Security Intelligence; 7.6 DNS policies; Threat Defense security event syslog messages; ISE ANC tech note 222884; Umbrella tech note 224758; Secure Endpoint isolation tech note 218064; Cisco XDR "Getting Started with Incident Response"; Splunk "Tune detections" (8.5) and Prompt block; CISA number matching notice and #StopRansomware Guide; Microsoft Learn (command line auditing, event 4624, revoke access, phishing playbook).
- WebFetch answers are summaries made by a small model: the quoted values were not checked in the raw HTML.
- No site refused access.

## Doubts

- **DNS sinkhole** (`mit-sinkhole-clients`): the reference is the 7.6 guide, because the address tried for the 10.x page returned only a table of contents. The page describes the action and the logging of the follow-on connections; that this identifies clients behind an internal DNS server is a deduction from it (a Cisco Community post says the same).
- **Do Not Block list** (`mit-feed-false-positive`): "Security Intelligence is the first phase of access control" is on the page; that an ordinary allow rule therefore doesn't help is a deduction.
- **ANC without a session** (`mit-anc-no-session`): the error text is on the tech note. That Port_Bounce fails in the same way is deduced from "ANC needs an active session".
- **Exhibits**: alarms, events and playbook runs show documented field names and values in a condensed layout, not a screen copy. Timelines, notes and findings are invented.
- `pia-evidence-retention`: SP 800-61 Rev. 2 says evidence "may need to be retained" until legal actions end. The stem makes legal confirm the prosecution, and the answer asks for an approved exception.
- `pia-recovery-order`: the order comes from RC.RP-03, RC.RP-05 and RC.RP-06. NIST does not print it as a numbered list.
- `phish`: the page now has the canonical address `/en-us/security/zero-trust/security-operations-playbook-phishing`, which `lib/vendors.ts` may not accept. The accepted address `/en-us/security/operations/incident-response-playbook-phishing` still answers and is the one cited.
- Near neighbours in batch 3a: `3a-log-inline-results` (meaning of the inline results) and `3a-cor-dns-resolver` (same DNS situation, other answer: the query log of the resolver). My questions on these subjects ask for the mitigation. A question on the order of events by impact was replaced, because `3a-log-impact-order` already tests it.
- Avoided: Umbrella end of sale, short-term and long-term containment, isolate or power off during a wipe, Secure Malware Analytics thresholds, order of cloud credential revocation. The shared local administrator password is already in `cbrfir-1a-rca-corrective-action`.

## Chapter to complete / correct

- `34-mitigation-by-tool`, section `firewall-ips`: "The **inline result** can read *Would have dropped*: the interfaces are passive or in tap mode, or the intrusion policy is in Detection mode." The page gives a third reason, "Connection Timed Out", and another value, *Partially dropped*. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/events-intrusion.html
- `34-mitigation-by-tool`, section `firewall-ips`, to add: the Do Not Block list as the correction for one false positive in a feed. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/access-security-intelligence.html
- `34-mitigation-by-tool`, section `firewall-ips` or `umbrella`, to add: the Sinkhole action of a DNS rule, useful when an internal DNS server hides the clients. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/760/management-center-device-config-76/advanced-access-dns.html
- `33-post-incident-actions`, section `visibility-gaps`, to add after "enable the setting on servers": the setting applies only if Audit Process Creation is enabled; without it, no event 4688 exists. Source: https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/component-updates/command-line-process-auditing
