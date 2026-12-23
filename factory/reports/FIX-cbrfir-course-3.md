# FIX-cbrfir-course, part 3 — chapters 31 to 37 (2026-12-22)

Seven chapters changed. Section markers, objectives and front matter are unchanged. One code block is replaced (Umbrella record, chapter 37). No quiz, profile or bank file changed, and no bank question becomes wrong.
Real corrections: the Umbrella CSV column order (removed), the inline results and the SIEM sentence of chapter 34, "Payload, file names, processes" in chapter 37. The rest is short additions used by a quiz or a bank question.
Checks: `npx tsx factory/check-cert.ts cbrfir <the seven chapters>`: 0 problem. `npx tsx factory/check-quiz.ts cbrfir <chapter>`: 0 problem, 0 warning for the quizzes 31 to 37. `content:validate -- --cert cbrfir`: 0 problem, 0 warning.
Length without table marks, code blocks and link addresses: about 2,080 / 1,960 / 1,930 / 2,250 / 2,090 / 2,020 / 2,260 words.

EV = https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing, AT = https://attack.mitre.org/techniques, FMC = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center, R3 = https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf, P40 = https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf, SEG = https://docs.amp.cisco.com/en/SecureEndpoint/Secure%20Endpoint%20User%20Guide.pdf, SNA = https://www.cisco.com/c/dam/en/us/td/docs/security/stealthwatch/management_console/securit_events_alarm_categories/7_5_3_Security_Events_and_Alarm_Categories_DV_1_0.pdf

## Changes

### 31-alert-logs-correlation
- 4625: read `Status` as well as `SubStatus`; new row `0xC0000072`. EV/event-4625
- 302014: the byte count has no direction, `outbound` says who opened the connection. https://www.cisco.com/c/en/us/td/docs/security/asa/syslog/asa-syslog/syslog-messages-302003-to-342008.html (the absence of a direction is deduced from the field descriptions)
- 4624 is logged on the computer that was accessed (EV/event-4624); 4776 doesn't name the destination server (EV/event-4776); *Caller Computer Name* in 4740 (EV/event-4740)
- `%SEC-6-IPACCESSLOGP`: packets since the previous message. https://sec.cloudapps.cisco.com/security/center/resources/access_control_list_logging.html
- Blinding: SP 800-94, 4.3.3.4. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf
- `detection_filter` counted by source. https://docs.snort.org/rules/options/post/detection_filter
- `[drop]`: the row now says that the Snort page shows only `[would_drop]`. https://docs.snort.org/start/alert_logging

### 32-attack-vectors-mitigation
- Link to the current DMARC standard. https://www.rfc-editor.org/rfc/rfc9989.html
- Outbound filtering: permit the needed destinations, deny the rest. AT/T1190/ and https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf
- Unsupported system: turn off the services it doesn't need. AT/T1210/
- Consent phishing, limits on user consent (AT/T1566/002/); a new password may not be enough (AT/T1550/001/)
- New table row, attacker on the local network: LLMNR, mDNS, NetBIOS, SMB signing (AT/T1557/001/); Dynamic ARP inspection and ARP ACL (https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sec/b_1712_sec_9300_cg/configuring_dynamic_arp_inspection.html)
- Smart Install and `no vstack`. https://www.cisco.com/c/en/us/support/docs/ip/access-lists/13608-21.html

### 33-post-incident-actions
- Rev. 3 keeps the lessons learned meeting (ID.IM-03, note N3) and the retention factors (RS.AN-07, R1). R3
- The command line setting applies only with Audit Process Creation. https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/component-updates/command-line-process-auditing
- UTC doesn't correct a wrong clock: measure the offset. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf
- New row: the attacker continued with the same account from another computer. R3 (RS.MI-01, RS.MI-02)

### 34-mitigation-by-tool
- Corrected, inline results: third reason for *Would have dropped* (connection timed out), *Partially dropped*, empty field; key point adapted. FMC/admin/100/management-center-admin-10-0/events-intrusion.html
- New row: Do Not Block list. FMC/device-config/100/management-center-device-config-10-0/access-security-intelligence.html
- New row: Sinkhole action of a DNS rule. FMC/device-config/100/management-center-device-config-10-0/advanced-access-dns.html (that the connections reveal the clients is a deduction, as in `cbrfir-3b-mit-sinkhole-clients`)
- New row: Mail Relay. SNA
- ISE ANC: no effect without an authorization rule; limited access possible. https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_maintain_monitor.html
- Umbrella: every policy must apply the list; the order of the policies decides. https://www.cisco.com/c/en/us/support/docs/security/umbrella/224847-troubleshoot-common-protected-roaming.html
- Corrected, "it doesn't enforce": some SIEM products can start a response. SP 800-94, 8.2.2 (address above); key point adapted
- Cisco XDR automation rule without conditions. https://www.cisco.com/c/en/us/support/docs/security/xdr/223102-configure-endpoint-isolation-automated.html

### 35-zero-day-response
- The KEV signal weakens with time. https://www.first.org/epss/using-epss.html
- Coverage, efficiency, effort. https://www.first.org/epss/how-it-works.html
- Turning a feature off: avoidance (risk response) and emergency mitigation (scenario). P40, list of risk responses and 3.5.3
- AI: exclude known benign activity, check in the raw logs. https://help.splunk.com/en/splunk-enterprise-security-8/administer/8.5/user-and-entity-behavior-analytics/user-and-entity-behavior-analytics-ueba-overview-in-splunk-enterprise-security (a silent host isn't a safe host: reasoning, quiz question 09)

### 36-threat-intelligence-actor-profile
- Meaning of the letters and numbers of the scale. https://www.first.org/global/sigs/cti/curriculum/source-evaluation (the page now says "NID model"; the chapter keeps "Admiralty scale", same values)
- Ransom demand that diverts attention. AT/T1657/ ("no means of payment" is reasoning, quiz question 10)
- One profile per actor. https://blog.talosintelligence.com/compartmentalized-threat-modeling/
- Access groups that work for money or for a state. https://blog.talosintelligence.com/redefining-initial-access-brokers/
- STIX intrusion set. https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html
- Requests after `valid_until`: "may still run the malware" (deduction, quiz question 06)

### 37-cisco-security-solutions
- Corrected, Umbrella DNS log: the column order and the CSV line are removed, replaced by a condensed record with documented fields. https://developer.cisco.com/docs/cloud-security/umbrella-api-api-reference-reports-reporting-api-activity-get-activity-dns/
- Corrected, Secure Network Analytics: file names and processes are missing only with network flow records alone (NVM records). https://www.cisco.com/c/en/us/products/collateral/security/stealthwatch/datasheet-c78-739398.html
- Cisco XDR: one integration per action. https://docs.xdr.security.cisco.com/Content/pivot-menu.htm
- Four rows for solutions tested in the bank: Encrypted Visibility Engine (FMC/device-config/100/management-center-device-config-10-0/encrypted-traffic-eve.html); ISE ANC and Threat-Centric NAC (https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_threat_containment.html); Secure Email Threat Defense (https://www.cisco.com/c/en/us/products/collateral/security/cloud-email-security/secure-email-threat-defense-ds.html); Secure Workload (https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/tetration-analytics/cisco-secure-workload-dsv3a.html)
- Security Intelligence: after the prefilter policy, no new deployment for the Global Block list, no monitor-only for the global lists, Do Not Block entries. FMC/device-config/100/management-center-device-config-10-0/access-security-intelligence.html
- Threat Intelligence Director: partially realized incident, requirements of SHA-256 observables. FMC/device-config/100/management-center-device-config-10-0/advanced-access-tid.html
- Retrospective event: files of the last week, no IP address. FMC/admin/100/management-center-admin-10-0/events-file-malware.html
- Secure Endpoint: own lists, cache, isolation allow list, local engines, device flow correlation. SEG
- Beaconing Host against Suspect Quiet Long Flow. SNA
- Newly Seen Domains. https://www.cisco.com/c/en/us/support/docs/security/umbrella/224735-enable-newly-seen-domains-security.html
- Normal domains with malicious samples: "some malware", with a source. AT/T1016/001/

## Not confirmed / left as is

- Umbrella DNS log columns: `docs.umbrella.com` redirects to `securitydocs.cisco.com`, which answered with an error (500), and an earlier page returned only its menu. A search extract gives the same order as the old text, but no page could be read, so the order is gone.
- Snort `[drop]` in an `alert_fast` line: no page shows it. The examples of the chapter and of quiz 31 stay; the text says what the page shows.
- Umbrella, "Connections made directly to an IP address": confirmed, no change. IP Layer Enforcement was shut down on 31 July 2022. https://www.cisco.com/c/en/us/support/docs/security/umbrella/224726-end-of-life-for-ip-layer-enforcement.html
- Pyramid of Pain (chapter 36): the levels and the adjectives of the table are confirmed on two Cisco blogs (https://gblogs.cisco.com/ca/2020/08/26/the-canadian-bacon-cisco-security-and-the-pyramid-of-pain/ and https://blogs.cisco.com/security/threat-hunting-doesnt-have-to-be-difficult-taking-a-proactive-position-with-your-cybersecurity). These hosts are not in `lib/vendors.ts`, so there is no link; the note in `factory/cisco9-pipeline.md` can be updated.
- STIX versions accepted by Threat Intelligence Director (1.0 to 1.2 on the 10.x page): not added. No question depends on it.
- The Logon ID source proposed by QZ-31 was not added: the row is right.
- Table of data by incident, verdicts, evidence per vector, order of the zero-day steps, automation table, attribution weights: syntheses, as the writers said; unchanged.
- Most web pages were read as WebFetch summaries with short quotations, and the ends of the longest ones were not read. SP 800-40, 800-41, 800-61, 800-92, 800-94, SEG and SNA were read in the text copies already downloaded today. One www.cisco.com page per message, no refusal by that host.
- Quizzes 31 to 37: stems and explanations read against the corrected chapters, no contradiction, no change.
