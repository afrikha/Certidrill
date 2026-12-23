# C-cbrcor-4 — course chapters 27, 28, 29, 210 (2026-12-22)

Files: `content/cbrcor/course/chapters/{27-detection-rule-tuning,28-security-data-siem,29-soar-workflows-dashboards,210-ueba-user-alerts}.en.md`. `npx tsx factory/check-cert.ts cbrcor <4 ids>`: 0 problem. Length: 2,000 to about 2,300 words, code blocks included, table bars not counted.

## Tested, not only read

- The Sigma rule of chapter 27 was converted with sigma-cli and the Splunk backend, once for Sysmon and once for the Windows Security log: the two searches shown are the real output (line breaks added).

## Sources read (for `references` in course.yaml)

- 27: NIST SP 800-94 (§3.2.3), SP 800-61 Rev. 3 (DE.CM); Snort 3 `detection_filter`, `flow`, `rev`; https://www.snort.org/faq/readme-filters (`limit`, `threshold`, `both`, `suppress`); Cisco "Options to Reduce False Positive Intrusions" (117909), "Configure Rate-Based Attack Prevention" (225512); Sigma rules, modifiers, log sources, filters; Microsoft event 4688; Splunk ES 8.6 tune, schedule, test and throttle detections; Splunk "Event indexing delay".
- 28: NIST SP 800-92 (§2.3, §3.2, §3.3); Splunk CIM overview and Authentication model, time zones, archive indexed data, `stats`, ES urgency (8.1); Cisco ASA syslog 113005; https://learn.microsoft.com/en-us/entra/standards/pci-requirement-10 (text of PCI DSS 10.5.1).
- 29: SP 800-61 Rev. 3 (roles, RS.MA-04, RS.CO, RS.MI-01); SP 800-55 Vol. 1 (§3.1.2, §3.3); Splunk SOAR blocks, approvals, SLA; Cisco XDR automation rules; Splunk ES Security posture (8.8), SOC operations (8.6), Executive summary (8.3).
- 210: Splunk ES UEBA overview (8.9), cloud detection reference (8.7), review findings (8.5), entity risk scoring (8.8); Microsoft Entra risk detections, investigate risk, risk feedback, revoke access, security operations for user accounts; CISA Insider Threat Mitigation Guide.

## Seen in search extracts only, not on a page read in full

- Cisco Secure Endpoint exclusion advice (213681, 215418): process exclusions preferred, no whole drive, no interpreters, policy without exclusions for a compromised computer.
- Splunk bucket stages and the "age or size, first reached" rule (indexes.conf); `iplocation` fields; UEBA finding exclusions (end date, removed from the risk score).

## Judgement or general practice, not in one standard

- The order of the levers from least to most coverage lost, the seven troubleshooting steps, the tuning table by device (chapter 27).
- The phishing workflow, the confidence and disruption table, functional and hierarchical escalation, the audience table (chapter 29). NIST separates "escalation" (resources, time frame) from "elevation" (management).
- The table of next actions, "no mass reset when a spray failed", asking open questions, not warning a suspected insider (chapter 210). SP 800-61 Rev. 3 only says to notify HR when malicious insider activity has occurred.
- Exhibits of dashboards, workflows and result tables are invented figures; field and detection names come from the documentation. The `device` column of the travel exhibit is an enrichment, as the text says.

## For the question writers

- Product defaults (SOAR 60, 720 and 1,440 minutes; UEBA 30 days; Entra 5 days) are examples: a question must not depend on them.
- Splunk contradicts itself on SOAR limits: another Cloud page found by search gives other SLA values.
- Splunk disposition names changed: "Benign Positive - Suspicious But Expected" in recent 8.x pages, "True Positive - Suspicious but Expected" on the SOC operations page (8.6).
- Mean time to triage and to resolution: always define them in the stem.
- Peer groups: ES documents "by user business unit" detections; the explicit peer group page is that of standalone Splunk UBA (ending): don't cite it.
- SP 800-92 dates from 2006: use its definitions, not its advice on MD5 or SHA-1.
- Refused or missing pages, not worked around: CISA team infographic (404), Cisco recommended rules for Snort 3 7.4 (404). Neither is used.
