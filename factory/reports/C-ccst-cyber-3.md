# C-ccst-cyber-3 — course chapters 31, 32, 33, 41 (CCST Cybersecurity, English and French)

## Files
- `content/ccst-cyber/course/chapters/31-os-security-tools.{en,fr}.md` — 3.1.1–3.1.5, 3.2.1–3.2.3 (8 sections + key points)
- `content/ccst-cyber/course/chapters/32-endpoint-compliance-updates.{en,fr}.md` — 3.3.1–3.3.6, 3.4.1–3.4.5 (11 sections + key points)
- `content/ccst-cyber/course/chapters/33-logs-malware.{en,fr}.md` — 3.5.1–3.5.5, 3.6.1–3.6.3 (8 sections + key points)
- `content/ccst-cyber/course/chapters/41-vulnerability-threat-intel.{en,fr}.md` — 4.1.1–4.1.3, 4.2.1–4.2.6 (9 sections + key points)

Checks: `npx tsx factory/check-cert.ts ccst-cyber 31-… 32-… 33-… 41-…` → 0 problems; `npm run content:validate -- --cert ccst-cyber --course --chapters …` → 0 problem(s) (all 83 objectives covered across the course at the time of the run).

Length (English, code blocks excluded, table cells and inline code included): 31 ≈ 2,160, 32 ≈ 2,230, 33 ≈ 1,990, 41 ≈ 2,240 words. The plan level is `entry`; BRIEF gives 600–1,200 for fundamentals, but these chapters carry 8–11 objectives each (the architect flagged 32 and 41 as the largest). Prose alone is under 2,200. A reviewer may want them shorter.

## Verified with WebFetch (2026-12-08)
- learn.microsoft.com `netstat`: options -a -b (fails without sufficient permissions) -e -n -o -p -q -r (= route print) -s, interval; column and state names.
- learn.microsoft.com `nslookup`: noninteractive syntax (name, then server), `-type=`, interactive `server`, `set type`, `exit`; error messages (timed out, No response from server, Nonexistent domain…).
- learn.microsoft.com `icacls`: simple rights N F M RX R W D, inheritance flags (I) (OI) (CI) (IO) (NP).
- learn.microsoft.com Defender Antivirus event IDs: log path Applications and Services Logs > Microsoft > Windows > Windows Defender > Operational; 1000/1001, 1116, 1117, 1118, 1119, 2001, 5001 messages; 1116 severity values Low/Moderate/High/Severe.
- learn.microsoft.com Defender PowerShell cmdlets: Get-MpComputerStatus, Set-MpPreference, Update-MpSignature, Start-MpScan (quick, full, custom), Get-MpThreat, Get-MpThreatDetection.
- learn.microsoft.com Microsoft Defender Offline: `Start-MpWDOScan`, about 15 minutes, restarts, results in Protection history.
- learn.microsoft.com Windows update release cycle: monthly security update second Tuesday ~10:00 AM Pacific, cumulative; optional preview fourth week; OOB; annual feature update; Windows Update client policies, Autopatch, WSUS, Configuration Manager.
- cisa.gov KEV catalog: "authoritative source of vulnerabilities that have been exploited in the wild", "input to their vulnerability management prioritization framework". The page now references BOD 26-04 (not BOD 22-01): no directive number is given in the course.
- first.org TLP 2.0 (August 2022): RED, AMBER+STRICT, AMBER, GREEN, CLEAR meanings.
- Reused from sibling reports (fetched by them today): tcpdump options -i -n -c -w -r (C-ccna-cyber-2); Windows Firewall defaults and profiles (C-ccna-cyber-3, A-ccst-cyber).

## Not fetched (high confidence, worth a spot check)
- Windows: `Get-ExecutionPolicy` default `Restricted` on clients and "not a security system" (about_Execution_Policies); UAC consent vs credential prompts; Windows LAPS; Security events 4624 (logon types 2/3/10), 4625, 4672, 4720, 4732, 4740, 1102; Event Viewer log names and levels; `auditpol /get /category:*`; `Get-WinEvent -FilterHashtable`; `winget list`/`winget upgrade --all`; `pnputil /enum-drivers`; `Get-HotFix`; `Get-ComputerInfo -Property CsManufacturer, CsModel, OsName`; App Control for Business (former WDAC name); Microsoft vulnerable driver blocklist; Intune "Retire" action.
- Linux/macOS: `ss -tulpn`, `journalctl -u/-p err -b/--since`, `/var/log` file names per family, `ls -l` ownership of Ubuntu auth.log (syslog:adm, 640), `dmidecode -s system-serial-number`, `fwupdmgr get-updates` (LVFS), `system_profiler SPHardwareDataType`/`SPApplicationsDataType`, `softwareupdate --list`, `log show --last 1h`, zsh default shell, XProtect/Gatekeeper.
- Syslog: RFC 5424 severity table, PRI = facility × 8 + severity, example message (RFC 5424 §6.5, BOM removed, year changed to 2026); UDP 514, TLS on TCP 6514 (RFC 5425); Cisco IOS `%SYS-5-CONFIG_I` format.
- tcpdump DNS line format (`4521+ A? …`, `1/0/0`) and flag letters.
- Regulations: GDPR Art. 33 (72 hours), Art. 83 fines (20 M EUR / 4 %), Art. 32 (encryption, pseudonymisation); HIPAA Security Rule safeguards; PCI DSS scope. No PCI DSS version number given on purpose. eur-lex, hhs.gov and pcisecuritystandards.org are accepted hosts but were not fetched (budget).
- CVSS: v3.1 base metric names taught, v4.0 (2023) mentioned as current, qualitative ranges identical; EPSS 30-day probability; Cisco as a CNA; Cisco Security Impact Rating.
- STIX/TAXII names (OASIS; no accepted host).

## Decisions and doubts
1. NIST SP 800-61: 41 (4.2.5) states the Rev. 2 four phases as the exam's reference and mentions Rev. 3 (April 2025) as current, per the settled rule; the lifecycle itself is left to chapter 53.
2. "Windows Defender" (3.1.2) taught as Microsoft Defender Antivirus; the firewall as Windows Firewall (service still displayed as Windows Defender Firewall).
3. The malware remediation order (33, 3.6.3) is a generic best-practice sequence (identify, isolate, report, update, scan, reimage if in doubt, change passwords, verify, document/educate); no official Cisco sequence exists on an accepted host. Question writers should test clear-cut points (isolate first, update signatures before scanning, restore from a pre-infection backup).
4. Port states open/closed/filtered are described from TCP behaviour (Nmap's terms); no Nmap command lines given (defensive-only rule; nmap.org is not an accepted host).
5. Tool names in 4.2.2 (Nessus, OpenVAS, Qualys, InsightVM, Microsoft Defender Vulnerability Management, CIS-CAT) are examples only, no commands or features beyond their category.
6. French UI terms not verified on fr-fr pages: Event Viewer level « Commentaires » for Verbose, « Succès de l'audit » / « Échec de l'audit », « Filtrer le journal actuel », « Créer une vue personnalisée », « Historique de protection », « Restaurer le pilote », macOS « Coupe-feu », Intune « Mettre hors service » (Retire). « Pulvérisation de mots de passe », « chaîne de possession » (architect's choice) used.
7. No links in the chapters; `course.yaml` references stay empty (not my file). Reference candidates: the Microsoft pages listed above, CISA KEV, FIRST TLP.
