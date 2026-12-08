# C-ccna-cyber-4 — course report (2026-12-08)

## Output
- `content/ccna-cyber/course/chapters/32-os-components.en.md` (3.2.1; 7 sections + key points; about 1,870 prose words)
- `content/ccna-cyber/course/chapters/33-attribution-evidence.en.md` (3.3.1–3.3.5, 3.4.1–3.4.3; 7 sections + key points; about 1,900)
- `content/ccna-cyber/course/chapters/34-logs-sandbox-reports.en.md` (3.5.1, 3.6.1–3.6.3; 8 sections + key points; about 1,660)
- `content/ccna-cyber/course/chapters/41-event-sources-outcomes.en.md` (4.1.1–4.1.6, 4.2.1–4.2.5; 6 sections + key points; about 1,450)
- English only, no links in the chapters (course.yaml references untouched). Code fences: text, bash, powershell, json.

## Checks
- `npx tsx factory/check-cert.ts ccna-cyber 32-os-components 33-attribution-evidence 34-logs-sandbox-reports 41-event-sources-outcomes` → 0 problems for these chapters (41 for the whole course: other chapters not written yet).
- `npm run -s content:validate -- --cert ccna-cyber --course --chapters ...` → 0 problem(s) in the four chapters.

## Sources fetched
- learn.microsoft.com, event 4624: logon types 0/2/3/4/5/7/8/9/10/11/12/13 and field names (used for the logon-type table).
- learn.microsoft.com, "Windows registry for advanced users": root keys, abbreviations, value types, hive files in `%SystemRoot%\System32\Config`.
- cisco.com ASA syslog messages 101001–199021: 106023 ("Deny ... by access-group", real IP, logged even without the log option) and 106001; the 302013 line was not reached in the fetched part.
- cisco.com Threat Grid product page: "Secure Malware Analytics (formerly Threat Grid)", sandboxing + threat intelligence, static and dynamic analysis, Glovebox, behavioural indicators.
- csrc.nist.gov glossary: "chain of custody" (SP 800-72, SP 800-101 Rev. 1) and "indicator" (SP 800-150, CNSSI 4009).
- One 404 (a guessed cisco.com Secure Malware Analytics URL).

## Doubts (from memory, not refetched; check during review)
- Windows event IDs other than 4624: 4625, 4672, 4688, 4720, 4732, 1102 (Security) and 7045 (System, service installed); 4104 (PowerShell script block logging); Sysmon event 1. Status `0xC000006D` in the 4625 example.
- `%ASA-6-302013` exact line layout (Built outbound TCP connection ... for outside:... to inside:... with mapped addresses in brackets) and the `[0x0, 0x0]` hash suffix of 106023.
- Snort-style alert line (`[gid:sid:rev]`, Classification, Priority 1 highest), Squid-native-style proxy line, application-control and antivirus lines are illustrative formats, labelled generically, not a specific product's exact format.
- Sandbox report extract is generic: the Cisco page fetched does not mention a "threat score" nor list report sections; the chapter says "a verdict or score" and does not attribute the layout to Secure Malware Analytics.
- Linux facts (systemd PID 1, `/etc/passwd` fields, `/etc/shadow` root-only, auth.log vs secure, setuid 4755, `ps -ef` columns) and syslog severities 0–7 (RFC 5424) from memory.
- SP 800-61 Rev. 2 precursor/indicator definitions cited from memory with the revision named (settled rule: Rev. 2 as exam model); no CVSS content in these chapters.
- **Benign (4.2.5)**: no Cisco or NIST definition found; taught as "correct detection of real but authorized or harmless activity" (true positive without threat), distinct from a false positive. Question writers should state the decisive facts (authorized scanner, change window) in the stem.
- Best/corroborative/indirect evidence definitions follow the usual CyberOps teaching (no Cisco or NIST page fetched for them); the chapter notes that the type depends on what the evidence is used to prove.
- Example hashes are random values generated locally, not real malware hashes; domains and addresses are documentation ranges (example.com/net, 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24, RFC 1918).
