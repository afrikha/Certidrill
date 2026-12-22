# FIX-cbrfir-bank-response — correction pass, domain `response` (2026-12-22)

205 questions read; 125 files changed: 20 in content (1 rewritten), 105 in references only. Ids, objectives, types, difficulty and `status: draft` unchanged; no file created or deleted.
`content:validate -- --cert cbrfir`: 0 problem(s), 0 warning(s) on the questions (the remaining lines are quizzes not written yet). `factory/validate.ts --prefix cbrfir-3a` to `3d`: 0 problem(s).
Correct option is the longest (single): 3a 8 of 41 (19 %, was 34 %), 3b 4 of 28 (14 %), 3c 5 of 41 (12 %), 3d 9 of 39 (23 %, was 46 %).

## Changed files: content

- `3a-log-alert-to-client`: length only, correct option shortened ("likely", "got"), same meaning and answer. https://docs.snort.org/rules/options/non_payload/flow
- `3a-log-severity-filter`: explanation: "levels from 0 to 4" replaced, because the ASA guide says that level 0 is not generated; source for the `logging trap` threshold added. https://www.cisco.com/c/en/us/td/docs/security/asa/asa919/configuration/general/asa-919-general-config/monitor-syslog.html
- `3a-log-sigma-value-count`: length only, one wrong option completed, same meaning and answer. https://sigmahq.io/docs/meta/correlations.html
- `3a-log-sudo-web-account`: length only, one wrong option completed, same meaning and answer. https://man7.org/linux/man-pages/man5/sudoers.5.html
- `3a-vec-arp-static-hosts`: length only, one wrong option completed, same meaning and answer. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sec/b_1712_sec_9300_cg/configuring_dynamic_arp_inspection.html
- `3a-vec-rdp-internet`: length only, one wrong option completed, same meaning and answer. https://attack.mitre.org/techniques/T1133/
- `3a-vec-upload-directory`: length only, one wrong option completed, same meaning and answer. https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html
- `3b-mit-beaconing-common-peer`: rewritten: same decision as `2b-net-common-agent` (normal traffic of an approved agent, tune the rule). New decision: Mail Relay event on an open relay, so require authentication and limit the networks that may relay. https://www.cisco.com/c/dam/en/us/td/docs/security/stealthwatch/management_console/securit_events_alarm_categories/7_5_3_Security_Events_and_Alarm_Categories_DV_1_0.pdf
- `3b-mit-sinkhole-clients`: explanation: logging and blocking depend on the setting of the sinkhole object; reference moved from the 7.6 page to the 10.x page. https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/advanced-access-dns.html
- `3c-direct-ip-control-server`: stem: flow data goes to Secure Network Analytics and the company has the threat feed license, on which the answer depends. https://www.cisco.com/c/en/us/products/collateral/security/stealthwatch/datasheet-c78-739398.html
- `3c-encrypted-unmanaged-clients`: stem: Snort 3 and an IPS license, both required by the Encrypted Visibility Engine. https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/encrypted-traffic-eve.html
- `3d-actor-espionage-profile`: length only, one wrong option completed, same meaning and answer. https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html
- `3d-actor-insider-evidence`: length only, one wrong option completed, same meaning and answer. https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html
- `3d-actor-planted-language`: length only, one wrong option completed, same meaning and answer. https://blog.talosintelligence.com/who-wasnt-responsible-for-olympic/
- `3d-actor-profile-without-name`: length only, one wrong option completed, same meaning and answer. https://attack.mitre.org/groups/
- `3d-cap-hash-feed-firewall`: length only, one wrong option completed, same meaning and answer. https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/advanced-access-tid.html
- `3d-cap-se-restored-file`: length only, one wrong option completed, same meaning and answer. https://docs.amp.cisco.com/en/SecureEndpoint/Secure%20Endpoint%20User%20Guide.pdf
- `3d-cap-sna-threat-feed`: length only, one wrong option completed, same meaning and answer. https://www.cisco.com/c/en/us/products/collateral/security/stealthwatch/datasheet-c78-739398.html
- `3d-cap-umb-newly-seen`: length only, one wrong option completed, same meaning and answer. https://www.cisco.com/c/en/us/support/docs/security/umbrella/224735-enable-newly-seen-domains-security.html
- `3d-feed-no-active-collection`: length only, one wrong option completed, same meaning and answer. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf

## Changed files: references only

Full page titles (NIST number and revision, ATT&CK suffix, product name in brackets and "- Cisco"), and the current address of the Microsoft phishing playbook.

- `3a-cor-clock-order`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf ; https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf
- `3a-cor-dhcp-time-zone`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf ; https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf
- `3a-cor-exploit-success`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf ; https://attack.mitre.org/techniques/T1190/
- `3a-cor-hidden-connection`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `3a-cor-match-incident-type`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf ; https://attack.mitre.org/techniques/T1021/002/
- `3a-cor-match-phishing-question`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf ; https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf
- `3a-cor-missing-source-port`: https://www.cisco.com/c/en/us/td/docs/security/asa/syslog/asa-syslog/syslog-messages-302003-to-342008.html ; https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `3a-cor-order-flow-to-scope`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `3a-cor-pat-common-fields`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf ; https://www.cisco.com/c/en/us/td/docs/security/asa/syslog/asa-syslog/syslog-messages-302003-to-342008.html
- `3a-cor-proxy-source`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `3a-cor-spoofed-flood`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `3a-cor-switch-port`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf ; https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `3a-cor-vpn-account-use`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `3a-cor-webmail-sender`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `3a-log-alert-burst`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf
- `3a-log-asa-logging-removed`: https://www.cisco.com/c/en/us/td/docs/security/asa/syslog/asa-syslog/syslog-messages-101001-to-199021.html
- `3a-log-gap-syslog`: https://www.cisco.com/c/en/us/support/docs/ip/access-lists/13608-21.html
- `3a-log-match-asa-messages`: https://www.cisco.com/c/en/us/td/docs/security/asa/syslog/asa-syslog/syslog-messages-101001-to-199021.html ; https://www.cisco.com/c/en/us/td/docs/security/asa/syslog/asa-syslog/syslog-messages-302003-to-342008.html
- `3a-log-precursors`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf
- `3a-log-scan-one-open`: https://www.cisco.com/c/en/us/td/docs/security/asa/syslog/asa-syslog/syslog-messages-101001-to-199021.html ; https://www.cisco.com/c/en/us/td/docs/security/asa/syslog/asa-syslog/syslog-messages-302003-to-342008.html
- `3a-log-syn-timeout`: https://www.cisco.com/c/en/us/td/docs/security/asa/syslog/asa-syslog/syslog-messages-302003-to-342008.html
- `3a-log-vpn-spray-success`: https://www.cisco.com/c/en/us/td/docs/security/asa/syslog/asa-syslog/syslog-messages-101001-to-199021.html ; https://attack.mitre.org/techniques/T1110/003/
- `3a-vec-consent-app`: https://attack.mitre.org/techniques/T1566/002/
- `3a-vec-credential-stuffing`: https://attack.mitre.org/techniques/T1110/004/
- `3a-vec-cvss-document`: https://www.first.org/cvss/v4.0/specification-document
- `3a-vec-local-admin-reuse`: https://attack.mitre.org/techniques/T1021/002/
- `3a-vec-match-nist`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf
- `3a-vec-name-resolution`: https://attack.mitre.org/techniques/T1557/001/
- `3a-vec-order-surface-review`: https://attack.mitre.org/techniques/T1190/
- `3a-vec-provider-access`: https://attack.mitre.org/techniques/T1199/
- `3a-vec-rogue-device`: https://attack.mitre.org/techniques/T1200/
- `3a-vec-signed-update`: https://attack.mitre.org/techniques/T1195/002/
- `3a-vec-smart-install`: https://www.cisco.com/c/en/us/support/docs/ip/access-lists/13608-21.html
- `3a-vec-usb-isolated`: https://attack.mitre.org/techniques/T1091/ ; https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf
- `3b-mit-anc-no-session`: https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine-33/222884-configure-anc-on-ise-3-3-and-stealthwatc.html
- `3b-mit-attachment-scope`: https://learn.microsoft.com/en-us/security/zero-trust/security-operations-playbook-phishing
- `3b-mit-ddos-link`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
- `3b-mit-direct-ip`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf ; https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/access-security-intelligence.html
- `3b-mit-feed-false-positive`: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/access-security-intelligence.html ; https://www.cisco.com/c/en/us/td/docs/security/firepower/Syslogs/fptd_syslog_guide/security-event-syslog-messages.html
- `3b-mit-hoarding-contain`: https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine-33/222884-configure-anc-on-ise-3-3-and-stealthwatc.html
- `3b-mit-lever-match`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf ; https://www.cisco.com/c/en/us/support/docs/security/secure-endpoint/218064-troubleshoot-secure-endpoint-stuck-in-is.html
- `3b-mit-mailbox-takeover`: https://learn.microsoft.com/en-us/security/zero-trust/security-operations-playbook-phishing
- `3b-mit-outbound-blocked`: https://www.cisco.com/c/en/us/td/docs/security/firepower/Syslogs/fptd_syslog_guide/security-event-syslog-messages.html ; https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/access-security-intelligence.html
- `3b-mit-passive-reset`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf
- `3b-mit-resolver-bypass`: https://www.cisco.com/c/en/us/support/docs/security/umbrella/224758-enforce-umbrella-dns-and-prevent-bypass.html
- `3b-mit-retrospective-file`: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/events-file-malware.html
- `3b-mit-soar-step-failed`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
- `3b-mit-worm-containment`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf
- `3b-mit-would-have-dropped`: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/events-intrusion.html
- `3b-pia-approval-delay`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf
- `3b-pia-count-by-category`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf
- `3b-pia-detection-gap`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf
- `3b-pia-escalation-silence`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf
- `3b-pia-evidence-retention`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf
- `3b-pia-first-assessment`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf
- `3b-pia-gap-match`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf
- `3b-pia-lateral-same-subnet`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf
- `3b-pia-log-gaps`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf
- `3b-pia-malware-returned`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf ; https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf
- `3b-pia-recovery-order`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
- `3b-pia-share-lesson-early`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
- `3b-pia-supplier-access`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
- `3b-pia-unlisted-server`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf
- `3b-pia-verifiable-actions`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf ; https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624
- `3c-alert-impact-factors`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `3c-confidential-sample`: https://www.cisco.com/c/en/us/td/docs/security/secure-malware-analytics/admin-guide/v2-20-2/secure-malware-analytics-guide/m_introduction.html
- `3c-confirmed-match-order`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
- `3c-delivered-phishing-link`: https://attack.mitre.org/techniques/T1566/002/
- `3c-dga-host`: https://attack.mitre.org/techniques/T1568/002/
- `3c-hash-executed-two-hosts`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf ; https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `3c-hash-no-match`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `3c-leaked-credentials`: https://attack.mitre.org/techniques/T1078/ ; https://attack.mitre.org/techniques/T1539/
- `3c-legitimate-tool-hash`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf ; https://attack.mitre.org/techniques/T1219/
- `3c-lookalike-domain`: https://attack.mitre.org/techniques/T1583/001/ ; https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `3c-match-artifact-response`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `3c-partner-site-url`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf ; https://attack.mitre.org/techniques/T1566/002/
- `3c-resolver-as-source`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf ; https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `3c-sandbox-hunt-choice`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `3c-several-access-paths` (source replaced: BOD 26-04 did not cover coordinated containment): https://www.cisa.gov/news-events/cybersecurity-advisories/aa20-245a ; https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
- `3c-stolen-signing-certificate`: https://attack.mitre.org/techniques/T1588/003/ ; https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `3c-ttp-report-sector`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf ; https://attack.mitre.org/techniques/T1078/
- `3c-unapproved-remote-tool`: https://attack.mitre.org/techniques/T1219/ ; https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
- `3c-untrusted-list-availability`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `3c-vulnerable-endpoint-access`: https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_threat_containment.html
- `3c-zd-evidence-before-patch`: https://attack.mitre.org/techniques/T1190/
- `3c-zd-faulty-patch`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf
- `3c-zd-match-risk-responses`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf
- `3c-zd-match-scenarios`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf
- `3c-zd-prevent-until-patch`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf
- `3c-zd-response-order`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf
- `3c-zd-scanner-silent`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf
- `3c-zd-unpatchable-asset`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf
- `3d-actor-opportunistic-target`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf
- `3d-feed-checks-before-block`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `3d-feed-circular-reporting`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `3d-feed-classify-ioc-ioa`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `3d-feed-domain-to-address`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `3d-feed-expired-indicator`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `3d-feed-hash-internal-sources`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `3d-feed-indicator-qualities`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `3d-feed-ioc-to-ioa`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `3d-feed-no-hash-match`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `3d-feed-package-processing`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `3d-feed-retention-window`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `3d-feed-shared-address`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf

## Near-duplicates with the other domains

Nine questions had the same decision as a question of another domain. The other correction passes rewrote their side of eight pairs at the same time, so these eight stay unchanged here; rewriting both sides would have removed the decision from the bank:
`3a-cor-order-flow-to-scope` / `2a-pr-trace-order`; `3a-vec-local-admin-reuse` / `1a-rca-corrective-action`; `3b-pia-escalation-silence` / `5a-p-no-answer`; `3b-pia-share-lesson-early` / `5a-g-lessons-timing`; `3c-isolation-evidence-server` / `5b-ep-isolated-collection`; `3c-resolver-as-source` / `2b-net-resolver-source`; `3c-ttp-report-sector` / `5b-ti-ttp-without-ioc`; `3d-cap-se-detection-cache` / `5b-ep-detection-cache`.
The ninth, `3b-mit-beaconing-common-peer`, is rewritten. Within the domain, no pair with the same decision and no contradiction.

## Doubts of the writers, settled without a change

- KEV: the three entry criteria are as written in `3c-kev-entry-criteria`. https://www.cisa.gov/known-exploited-vulnerabilities
- Number matching as an interim measure (`3b-pia-push-requests`): confirmed. https://www.cisa.gov/news-events/alerts/2022/10/31/cisa-releases-guidance-phishing-resistant-and-numbers-matching-multifactor-authentication
- Event 5145 page: confirmed (source address and share name). https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-5145
- Exhibits: time zones, PRI values, packet sums, coverage and efficiency checked by hand while reading, no error found.

## Not confirmed / left as is

- The 10.x DNS policy page describes the logging of connections to the sinkhole, but does not say that this identifies the infected clients: deduction in `3b-mit-sinkhole-clients`, given by the data in the stem.
- `3c-several-access-paths`: CISA AA20-245A warns against alerting the attacker and against partial actions; "close all of them at the same time" is the application of this advice to the report in the exhibit.
- `3b-mit-anc-no-session`, `3b-mit-feed-false-positive`, `3a-cor-hidden-connection`, `3d-cap-sna-many-hosts-c2`, `3d-feed-circular-reporting` and the actor profiles: reasoning on facts given in the stem, not a sentence of a page.
- SP 800-61 Rev. 2 is withdrawn (replaced by Rev. 3). The questions that use its terms name the revision or cite it.
- Some event pages of Microsoft give a 404 to a command-line client but open with WebFetch: addresses kept, to check again before publication.
- `3b-mit-beaconing-common-peer`: the id no longer describes the question (ids must not change). Quiz 34 was not compared with it (not written yet).
- Neighbors kept, because the deciding fact differs: `3c-vulnerable-app-block` / `5b-ep-signed-tool-block`; `3b-mit-ddos-link` / `5a-g-provider-authority`; `3d-cap-se-flash-full-scan` / `5b-ep-quick-scan`; `3a-cor-exploit-success` / `4a-wl-confirm-on-host`; `3c-hash-executed-two-hosts` / `4b-file-known-bad-hash`; `3c-confidential-sample` / `5b-rep-private-sample`; `3d-feed-unknown-domains` / `2b-net-dga-names`; `3c-file-origin-on-hosts` / `5b-ep-which-hosts`.
- The NIST, STIX, Secure Endpoint and Secure Network Analytics texts were read in the copies downloaded today by the writers.

## Chapter to complete / correct

New:
- `34-mitigation-by-tool`, table of the Secure Network Analytics events: add Mail Relay (host that sends much more mail than it receives; check the SMTP configuration, enable authentication and relay limits). Source: https://www.cisco.com/c/dam/en/us/td/docs/security/stealthwatch/management_console/securit_events_alarm_categories/7_5_3_Security_Events_and_Alarm_Categories_DV_1_0.pdf
- `34-mitigation-by-tool`, to add: the Sinkhole action of a DNS rule; the sinkhole object decides between "log" and "log and block". Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/advanced-access-dns.html
- `37-cisco-security-solutions`, to add: the Encrypted Visibility Engine needs Snort 3 and an IPS license, and blocks without decryption. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/encrypted-traffic-eve.html
Already reported by the writers and still valid:
- `34-mitigation-by-tool`: "The **inline result** can read *Would have dropped*: the interfaces are passive or in tap mode, or the intrusion policy is in Detection mode." Missing: the reason "Connection Timed Out" and the value *Partially dropped*. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/events-intrusion.html
- `35-zero-day-response`, section "Exploitation prediction": coverage, effort and efficiency are absent. Source: https://www.first.org/epss/how-it-works.html
- `37-cisco-security-solutions`, row Secure Network Analytics, "Payload, file names, processes": true for network flow records only; the Flow Collector also receives endpoint (NVM) records. Source: https://www.cisco.com/c/en/us/products/collateral/security/stealthwatch/datasheet-c78-739398.html
- `37-cisco-security-solutions`, row Cisco Umbrella, "Connections made directly to an IP address": the guide mentions an IP layer enforcement in the roaming client; current availability not checked. Source: https://securitydocs.cisco.com/docs/umbrella-dns/olh/146654.dita
- Optional additions for chapters 31, 32, 33 and 37: see the same section of `Q-cbrfir-3a.md` to `Q-cbrfir-3d.md`.
