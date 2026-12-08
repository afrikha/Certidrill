# A-ccst-it — architect report, CCST IT Support (100-140)

Date: 2026-12-08. Files written: `content/ccst-it/objectives.yaml`, `content/ccst-it/blueprint.yaml`,
`content/ccst-it/course/course.yaml`, `factory/plans/ccst-it.json`, `factory/profiles/ccst-it.md`, this report.

## Result

- 6 domains (`helpdesk`, `hardware`, `connectivity`, `software`, `threats`, `tools`), 21 groups, **79 objectives**
  (11 / 15 / 17 / 25 / 6 / 5), 14 chapters (00 + 13), bankTotal 525.
- `npx tsx factory/check-cert.ts ccst-it`: `referential OK: ccst-it v100-140 (blueprint 2024-04-05), 6 domains, 79 objectives`.
- `npm run -s content:validate -- --cert ccst-it`: 107 problems, all expected (28 missing chapter files, 79
  "objective covered by no section"); none in blueprint or objectives. No "unknown vendor" message.

## Decisions and deviations

- **Collapsed topics** (rule "more than six short sub-items that are just terms"): 2.3 ports and cables (7 bullets)
  and 3.2 peripherals (10 bullets) are one objective each (topic text, " — ", bullets joined by "; ").
  Doubt: 3.2's first bullet (printers: connectivity, MFD, paper, jam, print queue, toner) is a list of tasks rather than
  a term; I kept it inside the single objective because the other nine bullets are bare device names.
- **Not collapsed**: 1.3 (8 problem-solving steps: verb phrases, not terms, and good ordering material), 3.1, 3.3, 4.1,
  4.2 (tasks). Keeping 1.3 split gives the help desk domain 11 objectives, hence 15 %; collapsed it would have been 5 %,
  which looked too low for an IT support exam.
- **Domain weights** (hypothesis, proportional to objectives, rounded to 0.05): 0.15 / 0.20 / 0.20 / 0.30 / 0.10 / 0.05.
  Threats: 6/79 = 0.076 rounds to 0.10 by a hair (0.05 would be 0.026 away vs 0.024).
- **maxPerObjective 3** (formula gives 2): headroom for the wide collapsed objectives 2.3.1, 3.2.1 and the tool list 6.1.1.
- Verbatim English keeps Cisco's typos and spellings: "Observe the results the changes" (1.3.6), "propriety" (5.3.1),
  "MacOS", "GoogleDrive", "Cisco Webex", "PC Anywhere". French uses macOS and Google Drive. Trailing periods of the
  topic titles dropped (as in the gcp-cdl model). Sub-bullets (3.3 commands, 4.5 "Untrusted/unknown sources") kept
  inside their bullet after a colon.
- French: Certidrill's translation (no official French topics). Windows/macOS tools are given with the French UI name
  and the English name in parentheses (Gestionnaire des tâches (Task Manager), Moniteur d'activité (Activity Monitor),
  Réglages Système (System Settings)…). Writers should check these French UI names on Microsoft/Apple French pages.
  "firmware" -> « microprogramme (firmware) »; "link-local" kept as « adresse link-local ».
- Chapter merges: 1.1+1.2+1.3; 2.1+2.2; 4.3+4.4+4.5; 5.1+5.2+5.3; 6.1+6.2. Two chapters per OS (41 Windows, 42 macOS)
  and 33 network connectivity (9 objectives) are the heaviest (25 min).
- Interpersonal skills: in the profile (Level bullet) and the course.yaml header (chapter 00-getting-started); not in
  objectives.yaml.

## Facts checked (2 web searches)

- `adgpupdate` (3.1.4): the Centrify/Delinea UNIX/Linux agent command that refreshes AD group policy, "the equivalent to
  the gpupdate command in Windows" (docs.delinea.com, Server Suite "Updating Configuration Policies Manually").
- Webex Desk Pro (3.2): now sold as Cisco Desk Pro; the successor is Cisco Desk Pro G2 (help.webex.com "Get started with
  your Cisco Desk Pro G2"); Cisco's Japanese product page says the first Desk Pro is discontinued (search summary, not
  fetched: chapter writers should verify the end-of-sale notice before stating it).
- Other names in the profile's last bullet (Entra ID, Windows 10 end of support 2025-10-14, macOS System Settings,
  Quick Assist, pcAnywhere discontinued) come from general knowledge and were not fetched: verify before teaching dates.

## Documentation hosts not in `lib/vendors.ts` (cisco)

Course and question writers will need, beyond the current list (whose learn.microsoft.com, support.apple.com and
man7.org paths are restricted to networking/commands):
- `learn.microsoft.com` more paths: `/en-us/windows/` (BitLocker, accessibility, display, power, Windows Update, Quick
  Assist/Remote Desktop under `/en-us/windows-server/remote/` and `/en-us/windows/client-management/`),
  `/en-us/entra/` (Entra ID, MFA, SSPR), `/en-us/windows-server/identity/` (Active Directory),
  `/en-us/troubleshoot/windows-client/` (all, not only networking), `/en-us/defender-endpoint/` (Defender Antivirus
  scans), `/en-us/intune/` (MDM).
- `support.microsoft.com` (Windows, OneDrive, Task Manager, safe mode, BitLocker recovery key help pages).
- `support.apple.com` more paths: `/guide/activity-monitor/`, `/guide/disk-utility/`, `/guide/iphone/`,
  `/guide/deployment/` (MDM), and support articles (`/en-us/<id>`: Time Machine, iCloud, AirDrop).
- `support.google.com` (Android, Google Drive), `source.android.com` optional.
- `docs.aws.amazon.com` (IAM, S3 buckets) — 3.1.1 and 3.1.3 name AWS IAM and S3.
- `help.webex.com` (Desk Pro, Webex remote control), `help.dropbox.com`, `support.box.com` (cloud drives, 3.1.3).
- `docs.delinea.com` (adgpupdate, 3.1.4).
- `www.teamviewer.com` (TeamViewer docs) and a VNC reference (`www.realvnc.com` help) for 6.1.
- Safety, e-waste, security: `www.osha.gov` (electrical safety), `www.epa.gov` (electronics recycling),
  `www.cisa.gov` (phishing, MFA), `csrc.nist.gov` / `nvlpubs.nist.gov` (PII: SP 800-122; passwords: SP 800-63B).
- Ports and cables: `www.usb.org`, `www.thunderbolttechnology.net` or `www.intel.com`, `www.vesa.org` (DisplayPort),
  `www.hdmi.org`.
- `vendors.ts` `localizeDocsUrl` for Cisco returns the URL unchanged ("English only" comment): with a French
  certification, the French course will link to English pages unless the orchestrator adds localisation
  (learn.microsoft.com/fr-fr, support.apple.com/fr-fr…). `catalogOrder` lists only `ccna`.
