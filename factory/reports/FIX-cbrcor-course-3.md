# FIX-cbrcor-course, part 3: chapters 28, 29, 210, 211 and 212 (2026-12-22)

Five chapters changed, and one explanation in the quiz of chapter 28. Section markers, objectives, front matter and minutes are unchanged. No bank question changed, and none found that becomes wrong.
Real corrections: approval limits and suppressed findings (29), password spraying (28, 212). The rest is short additions used by a quiz or a bank question.
Checks: `check-cert.ts cbrcor` with the five chapters: 0 problem. `check-quiz.ts cbrcor` with the five quizzes: 0 problem, 0 warning. `content:validate -- --cert cbrcor`: 0 problem, 0 warning.
Words, code blocks included, table bars not counted: 28 2,150 → 2,271; 29 2,345 → 2,410; 210 2,028 → 2,230; 211 2,102 → 2,378; 212 1,907 → 2,000.

AT = https://attack.mitre.org/techniques, NIST = https://nvlpubs.nist.gov/nistpubs, ML = https://learn.microsoft.com/en-us, ES = https://help.splunk.com/en/splunk-enterprise-security-8

## Changes

### 28-security-data-siem
- Syslog over TLS runs over TCP and has no acknowledgment at the application level; messages can be lost when the connection breaks (body and key points). https://www.rfc-editor.org/rfc/rfc5425 (6.3 as returned by WebFetch)
- Reduction: log reduction removes entries, event reduction removes fields. NIST/Legacy/SP/nistspecialpublication800-92.pdf (3.2)
- Aggregation loses the fields that the summary doesn't keep. Same source for the definition; the consequence is a deduction.
- `isSynced="0"`: the collector can use its own time for correlation. https://www.rfc-editor.org/rfc/rfc5424
- Session identifier replaced with its hash. https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
- Correlation example: "the shape of password spraying" becomes "consistent with password spraying"; the search doesn't show the passwords. AT/T1110/003/
- Quiz, question 08, explanation: same wording. Answer unchanged.

### 29-soar-workflows-dashboards
- Removed: the approval limits of 60, 720 and 1,440 minutes by severity. The approvals page gives no value. The ransomware example now states its own limit of 60 minutes per level, as `cbrcor-2e-wf-approval-expired` does. https://help.splunk.com/en/splunk-soar/soar-cloud/use-soar-cloud/get-started-using-splunk-soar-cloud/approve-actions-before-they-run-in-splunk-soar-cloud
- Suppressed findings: including them is an option of the SOC operations dashboard in 8.8. The sentence no longer states a default, because the page doesn't. A mean time to resolution often counts only findings with a final status. ES/user-guide/8.8/analytics/soc-operations-dashboard
- A lost answer doesn't mean that the action failed. https://www.rfc-editor.org/rfc/rfc9110.html (9.2.2)
- Written steps kept and practiced for an outage of the platform. NIST/SpecialPublications/NIST.SP.800-61r3.pdf (documented and exercised procedures; the outage of the SOAR platform is an application of it)
- Worst case = sum of the limits; independent lookups in parallel. Arithmetic, no source.

### 210-ueba-user-alerts
- Peer group taken from current HR or directory data. ES/administer/8.5/user-and-entity-behavior-analytics/configure-asset-and-identity-data-for-ueba-in-splunk-enterprise-security (accurate data, peer grouping; the two effects of a wrong group are a deduction)
- Lost log source: compare the number of events with the usual number. General practice; the Splunk page named in the quiz report was not opened again.
- Impossible travel: convert to UTC first (arithmetic). Unfamiliar properties on a non-interactive sign-in: possible token replay. ML/entra/id-protection/concept-identity-protection-risks
- New row: sign-in interrupted at the MFA step, reset that password first. ML/security/zero-trust/security-operations-playbook-password-spray
- New rows: emergency administrator account (ML/entra/architecture/security-operations-privileged-accounts), short-lived account (ML/entra/architecture/security-operations-user-accounts). The pages support the priority; the exact action is a judgment.
- Password reset: some products also end the sessions, for example Microsoft Entra ID Protection. ML/entra/id-protection/howto-identity-protection-risk-feedback
- Malicious application: disable rather than delete (ML/security/zero-trust/security-operations-playbook-app-consent); reach of delegated and application permissions (ML/entra/identity-platform/permissions-consent-overview)
- Exclusion: "one detection and one entity or list" becomes "one detection and one known cause, such as an address or an entity". The page confirms the scope of one detection, the end date and the effect on the risk score; it names no other scope. It also agrees better with question 10 of the quiz. ES/administer/8.7/user-and-entity-behavior-analytics/finding-exclusions-in-splunk-enterprise-security

### 211-network-analysis-captures
- Active timeout of 1,800 seconds: one long connection gives a record every 30 minutes, not a beacon. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/fnetflow/command/fnf-cr-book/fnf-c1.html
- Sampling at 1 packet in 1,000 usually misses a short session. Deduction.
- Oversubscribed SPAN destination; receive SPAN copies a packet that an input ACL drops. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/nmgmt/b_1715_nmgmt_9300_cg/configuring_span_and_rspan.html
- NAT: source port added to the exact time. https://www.rfc-editor.org/rfc/rfc6302.html
- Bad checksums on the packets sent by the capture host. https://www.wireshark.org/docs/wsug_html_chunked/ChAdvChecksums.html
- `ACKed unseen segment` isn't always shown: compare the Ack value. Flags: https://www.wireshark.org/docs/wsug_html_chunked/ChAdvTCPAnalysis.html; the absence comes from the test in the quiz report, not repeated here.
- `capinfos`: the text now says that the output is from version 4.2.2. The manual page doesn't give the labels. https://www.wireshark.org/docs/man-pages/capinfos.html
- Open recursive server used as a reflector. https://www.rfc-editor.org/rfc/rfc5358.html
- New row: ARP cache poisoning. AT/T1557/002/
- New row: `Forwarded` field, trust only the entry of your own proxy. https://www.rfc-editor.org/rfc/rfc7239.html (8.1)
- One direction only: the acknowledgment numbers give the volume received. https://www.rfc-editor.org/rfc/rfc9293.html (source named by the batch report, not opened again)
- FTP: commands and data in two connections. https://www.rfc-editor.org/rfc/rfc959.html (same remark)

### 212-ttps
- Password spraying follows the single line of the pipeline note: many accounts with one or two attempts each are "consistent with password spraying"; Brute Force if the log shows neither accounts nor attempts; Credential Stuffing only if the pairs come from another breach. AT/T1110/003/, AT/T1110/004/
- Only the goal is known: stop at the tactic, write that the technique is undetermined; this isn't enough for a detection. https://www.cisa.gov/sites/default/files/2023-01/Best%20Practices%20for%20MITRE%20ATTCK%20Mapping.pdf (text extracted from the file that WebFetch saved)
- Scheduled Task: one example for each tactic (AT/T1053/005/); copied system name = Masquerade Task or Service (AT/T1036/004/)
- Stealth row: the technique is named, Masquerading. AT/T1036/005/
- Event 4688 has no command line by default. ML/windows-server/identity/ad-ds/manage/component-updates/command-line-process-auditing (used in place of the event page, which answers 404)

## Not confirmed / left as is

- Umbrella: no mention in these five chapters or their quizzes, so nothing to correct for IP Layer Enforcement.
- Default time limits of Splunk SOAR approvals: the page that gives them was not searched for. The chapter no longer depends on them.
- `212-ttps` quiz, question 07, still cites the Microsoft page of event 4688 (404 at the moment). Left, as the pipeline note asks; no new reference to these pages was added.
- The worked example of chapter 212 uses the fields of events 4688, 4698, 5145 and 4624. They were read when the chapter was written and could not be checked again.
- `210-ueba-user-alerts`: "do not question or warn the person" (suspected insider) stays a judgment, as noted by the earlier reports.
- WebFetch returned extracts, not the full text, for the RFCs and for the Splunk, ATT&CK, Wireshark and Cisco pages. No site refused access.
- `AGENTS.md`, imported by `CLAUDE.md`, isn't in the repository folder: it could not be read.
