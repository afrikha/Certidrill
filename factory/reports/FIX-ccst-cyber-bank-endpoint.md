# FIX-ccst-cyber-bank-endpoint — report

Scope: `content/ccst-cyber/questions/endpoint/` (158 files, batches Q-ccst-cyber-3a, 3b, 3c). 106 files changed: 8 with content fixes (EN and FR together), 98 with reference titles only. Ids, objectives, types, difficulty, section markers and `status: draft` unchanged; no file created or deleted.

Checks: `npm run -s content:validate -- --cert ccst-cyber` → 525 files, 0 problem(s), 0 warning(s); `CERT=ccst-cyber npx tsx factory/validate.ts --prefix ccstcyber-3` → 158 files, 0 problem(s).

Settled rules checked across the domain: CVSS appears only as "CVSS v3.1 base score" in `3b-patch-prioritize-queue` (the answer depends on exploitation and exposure); no SP 800-61 version dependency (`3c-dd-rem-phases` cites SP 800-83 Rev. 1); no PSI, ATT&CK tactic count, "Defense Evasion", technique ID, smoke/water detector classification, Nmap "Not shown" line or password-length question in this domain.

## Content changes (all paths `content/ccst-cyber/questions/endpoint/<id>.yaml`)
- `ccstcyber-3c-scanlog-1119-critical`: option d's explanation said an update does not fix a failed action; Microsoft's 1119 guidance for a failed quarantine is "update the definitions and verify". It now says closing without that check is the error. The correct explanation adds Microsoft's "the endpoint might not be protected". Source: https://learn.microsoft.com/en-us/defender-endpoint/troubleshoot-microsoft-defender-antivirus
- `ccstcyber-3c-scanlog-allow-action` and `ccstcyber-3c-scanlog-recurring-detection` (orchestrator note): 1118 is now described as a noncritical error and 1119 as a critical one. No answer treats 1118 as "threat still active, escalate". Same source.
- `ccstcyber-3c-dd-scan-types`: target t2 ("Check a USB flash drive") also fitted Quick scan, because Microsoft says quick scans also run on mounted removable devices. It now reads "Examine only the USB flash drive… and nothing else on the PC". The explanation states the removable-drive fact. Source: https://learn.microsoft.com/en-us/defender-endpoint/schedule-antivirus-scans
- `ccstcyber-3a-defender-update-intelligence`: **rewritten.** It repeated `3c-scan-update-first`: an offline laptop, then Update-MpSignature before scanning. It now asks for a read-only status check (whether real-time protection is on, and the age of the security intelligence). The answer is Get-MpComputerStatus, which shows RealTimeProtectionEnabled, AntivirusSignatureLastUpdated and AntivirusSignatureAge. The distractors are Update-MpSignature, Get-MpThreatDetection and Set-MpPreference. Sources: https://learn.microsoft.com/en-us/powershell/module/defender/get-mpcomputerstatus, https://learn.microsoft.com/en-us/defender-endpoint/use-powershell-cmdlets-microsoft-defender-antivirus
- `ccstcyber-3c-syslog-ios-config-change`: the exhibit's "Configured from console by netadmin on vty0 (…)" wording was not on the cited page. It now uses the page's documented form, "Configured from console by vty0 (192.168.10.25)". Options a, b and d no longer depend on a user name. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sys_mgmt/b_1712_sys_mgmt_9300_cg/configuring_system_message_logs.html (the page also confirms `logging trap <number>` and the Informational default used by `3c-syslog-trap-level`)
- `ccstcyber-3b-reg-dd-data-to-rule`: target t4 ("cardholder names and expiry dates", no place) became "Card numbers and expiry dates read by the payment terminal of a café in Ohio". Without a PAN it was not clearly PCI DSS cardholder data, and it could also read as GDPR personal data. The explanation now says the card number goes with the name or expiry date, and "stored, processed or transmitted". Source: https://www.pcisecuritystandards.org/standards/pci-dss/
- `ccstcyber-3b-drv-roll-back` (FR only, the EN was correct): the French Device Manager button is « Version précédente du pilote », not « Restaurer le pilote ». Source: https://support.microsoft.com/fr-fr/windows/mettre-%C3%A0-jour-les-pilotes-via-le-gestionnaire-de-p%C3%A9riph%C3%A9riques-dans-windows-ec62f46c-ff14-c91d-eead-d7126dc1f7b6
- All 8 also had their reference titles completed.

## Reference titles only (full page `<title>` read on 2026-12-08)
The titles now have the full form:
- Microsoft Learn: "… | Microsoft Learn".
- support.microsoft.com: "… | Microsoft Support".
- Apple: "… - Apple Support".
- CSRC: "… | CSRC".
- RFCs: "RFC NNNN: … | RFC Editor".
- CISA: "… | CISA".
- Cisco: "System Management Configuration Guide, Cisco IOS XE Dublin 17.12.x (Catalyst 9300 Switches) - Configuring System Message Logs [Cisco Catalyst 9300 Series Switches] - Cisco".

Files (`content/ccst-cyber/questions/endpoint/<id>.yaml`):
- `ccstcyber-3a-cli-netstat-b-elevation`
- `ccstcyber-3a-cli-whoami-priv`
- `ccstcyber-3a-dd-netstat-options`
- `ccstcyber-3a-dd-nslookup-queries`
- `ccstcyber-3a-dd-os-security-controls`
- `ccstcyber-3a-defender-tamper-protection`
- `ccstcyber-3a-fw-inbound-test-app`
- `ccstcyber-3a-fw-profile-hotel`
- `ccstcyber-3a-m-hostfw-added-value`
- `ccstcyber-3a-m-netstat-ano-columns`
- `ccstcyber-3a-m-nslookup-output-content`
- `ccstcyber-3a-m-nslookup-rogue-dns-server`
- `ccstcyber-3a-m-os-hardening-laptop`
- `ccstcyber-3a-m-perm-icacls-interns`
- `ccstcyber-3a-m-powershell-facts`
- `ccstcyber-3a-m-privesc-prevention`
- `ccstcyber-3a-netstat-loopback-listener`
- `ccstcyber-3a-netstat-no-listening-without-a`
- `ccstcyber-3a-netstat-ps-owningprocess`
- `ccstcyber-3a-netstat-read-established`
- `ccstcyber-3a-netstat-syn-sent-sweep`
- `ccstcyber-3a-nslookup-check-phishing-domain`
- `ccstcyber-3a-nslookup-dns-works-site-down`
- `ccstcyber-3a-nslookup-local-override`
- `ccstcyber-3a-nslookup-non-authoritative`
- `ccstcyber-3a-nslookup-nonexistent-domain`
- `ccstcyber-3a-nslookup-timed-out`
- `ccstcyber-3a-order-netstat-rogue-listener`
- `ccstcyber-3a-os-macos-gatekeeper`
- `ccstcyber-3a-os-win10-end-of-support`
- `ccstcyber-3a-perm-ntfs-explicit-deny`
- `ccstcyber-3a-privesc-event-4732`
- `ccstcyber-3a-privesc-laps-shared-password`
- `ccstcyber-3a-ps-script-block-logging`
- `ccstcyber-3b-app-intune-lob-updates`
- `ccstcyber-3b-app-m-third-party-scale`
- `ccstcyber-3b-app-third-party-gap`
- `ccstcyber-3b-app-winget-upgrade-all`
- `ccstcyber-3b-backup-m-ransomware-ready`
- `ccstcyber-3b-byod-mam-no-enroll`
- `ccstcyber-3b-byod-retire-leaver`
- `ccstcyber-3b-drv-blocked-scanner`
- `ccstcyber-3b-drv-blocklist-purpose`
- `ccstcyber-3b-drv-m-driver-facts`
- `ccstcyber-3b-drv-safe-source`
- `ccstcyber-3b-fw-bios-version-check`
- `ccstcyber-3b-fw-m-soho-router`
- `ccstcyber-3b-fw-secure-boot`
- `ccstcyber-3b-fw-survives-reinstall`
- `ccstcyber-3b-hw-m-noncompliant`
- `ccstcyber-3b-hw-retire-sanitize`
- `ccstcyber-3b-hw-stolen-serial`
- `ccstcyber-3b-prog-admin-request`
- `ccstcyber-3b-prog-m-approved-only`
- `ccstcyber-3b-prog-required-agent`
- `ccstcyber-3b-reg-hipaa-ephi`
- `ccstcyber-3b-sw-allowlist-kiosk`
- `ccstcyber-3b-sw-dd-list-commands`
- `ccstcyber-3b-sw-unauthorized-tool`
- `ccstcyber-3b-wu-cumulative-catchup`
- `ccstcyber-3b-wu-m-central-tools`
- `ccstcyber-3b-wu-out-of-band`
- `ccstcyber-3b-wu-patch-tuesday`
- `ccstcyber-3b-wu-pending-restart`
- `ccstcyber-3c-anom-fail-then-success`
- `ccstcyber-3c-anom-password-spraying`
- `ccstcyber-3c-audit-1102-cleared`
- `ccstcyber-3c-audit-4740-caller`
- `ccstcyber-3c-audit-auditpol-get`
- `ccstcyber-3c-audit-logon-type-rdp`
- `ccstcyber-3c-dd-defender-event-ids`
- `ccstcyber-3c-dd-ev-windows-logs`
- `ccstcyber-3c-ev-audit-failure-level`
- `ccstcyber-3c-ev-open-console`
- `ccstcyber-3c-ev-save-evidence`
- `ccstcyber-3c-m-anom-night-timeline`
- `ccstcyber-3c-m-scan-scheduled`
- `ccstcyber-3c-m-scanlog-1116-fields`
- `ccstcyber-3c-m-scanlog-history-locations`
- `ccstcyber-3c-m-sys-application-logs`
- `ccstcyber-3c-m-syslog-udp-risks`
- `ccstcyber-3c-ord-ev-filter-4625`
- `ccstcyber-3c-rem-clean-action`
- `ccstcyber-3c-scan-full-new-intel`
- `ccstcyber-3c-scan-intune-remote`
- `ccstcyber-3c-scan-offline-bitlocker`
- `ccstcyber-3c-scan-offline-rootkit`
- `ccstcyber-3c-scan-real-time-protection`
- `ccstcyber-3c-scan-start-mpscan`
- `ccstcyber-3c-scan-update-first`
- `ccstcyber-3c-scanlog-2001-update-failed`
- `ccstcyber-3c-scanlog-false-positive`
- `ccstcyber-3c-scanlog-threatdetection-cmdlet`
- `ccstcyber-3c-sys-journalctl-priority`
- `ccstcyber-3c-sys-unexpected-restart`
- `ccstcyber-3c-syslog-pri-value`
- `ccstcyber-3c-syslog-severity-zero`
- `ccstcyber-3c-syslog-trap-level`

Titles kept as they were:
- man7 and tcpdump.org: already full.
- The NIST PDFs: the document title.
- PCI DSS: the site's `<title>` is generic; the page's own title (h1 and og:title) is kept.
- WSTG: "WSTG - Latest | OWASP Web Security Testing Guide" is the real `<title>`.

## Doubts from the Q-ccst-cyber-3* reports
- **French Event Viewer labels.** Two are confirmed on fr-fr Learn pages:
  - « Filtrer le journal actuel » (defender-endpoint/troubleshoot-onboarding);
  - « Enregistrer tous les événements sous » (windows/client-management/mdm-collect-logs).
- **Not confirmed, left as is:** « Créer une vue personnalisée », « Joindre une tâche à ce journal », « Effacer le journal », « Événements transférés », « Journaux Windows > Installation » and the Defender log path ending « > Operational ».
  - The fr-fr Defender page shows a machine-translated « Opérationnel » path, so it is not reliable.
  - Where an option names a command, it already carries the English label in parentheses.
- **GDPR reference** (`3b-reg-gdpr-scope`, `https://eur-lex.europa.eu/eli/reg/2016/679/oj`): eur-lex still answers 202 with an empty body (web firewall). The title "Regulation (EU) 2016/679 (General Data Protection Regulation)" could not be read and is left as is, as in the 8 other ccst-cyber files that use it.
- **CISA pages and PDF** (Home Network Security, #StopRansomware Guide, Data Backup Options): "Access Denied" to scripted requests. The titles follow the CISA form used elsewhere in the bank, and the PDF keeps its document title.
- **Unchanged facts.** The Defender scheduled-scan facts were checked on schedule-antivirus-scans:
  - a daily scan is quick only;
  - the update check runs 15 minutes before a scheduled scan;
  - scans follow the device's local time zone;
  - a full scan uses the definitions installed at its start.
  
  The Defender Offline facts were checked on microsoft-defender-offline: BitLocker is suspended first, and bootable media is only for Windows 7 SP1 and 8.1.
- **Not verified on a fetched page, kept** (standard behaviour, high confidence):
  - netstat printed states (`LISTENING`, `SYN_SENT`) and the "requires elevation" message;
  - the nslookup output layout;
  - `dpkg -l`, `rpm -qa` and `system_profiler SPApplicationsDataType`;
  - the Setup log holding update installations;
  - the Win32_BIOS default output layout.
- **Near-duplicates.** Only one same-decision pair was found (3a vs 3c, Defender "update before scanning"), and it was rewritten. Pairs kept, because each tests a different decision:
  - `3c-scan-start-mpscan` (the cmdlet syntax) vs `3c-dd-scan-types` t3;
  - `3b-prog-pilot-group` vs `3b-prog-ord-rollout` and `3b-patch-ord-process`;
  - `3a-tcpdump-capture-privileges` vs `3a-order-tcpdump-capture`.
- **Terminology, not changed.** The French term for "security intelligence" varies across the bank (« veille de sécurité », « informations de sécurité », « renseignements de sécurité »), and fr-fr Learn itself mixes them. To settle in the glossary.
