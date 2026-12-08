# C-ccst-it-3 — course chapters 33, 41, 42, 43 (CCST IT Support, EN + FR)

Date: 2026-12-08. Files written (and only these, plus this report):
`content/ccst-it/course/chapters/{33-network-connectivity,41-windows,42-macos,43-mobile-cloud-apps}.{en,fr}.md`
(the `chapters/` folder did not exist; created).

## Result

- `npx tsx factory/check-cert.ts ccst-it 33-network-connectivity 41-windows 42-macos 43-mobile-cloud-apps`:
  0 problems (all chapters: 0).
- `npm run -s content:validate -- --cert ccst-it --course --chapters ...`: 14 chapters, 114 sections, 79/79 objectives
  covered, 0 problem(s).
- Sections: 33 = 10 + key points (3.3.8 split in two sections: configuration commands, path/name/connection commands);
  41 = 9 + key points; 42 = 9 + key points; 43 = 10 + key points (4.3.1 in four sections: restart/charging,
  connectivity, email/apps/collaboration, MDM).

## Deviation

- **Length**: prose (code excluded) is about 2,050–2,600 English words per chapter, above the 600–1,200 "fundamentals"
  range of the brief. Each chapter carries 7–9 objectives (course.yaml: 20–25 minutes); the existing CCST
  Cybersecurity chapters are of similar length. Trim if the reviewer prefers short chapters.

## Sources fetched (2026-12-08)

learn.microsoft.com: ipconfig, ping, tracert, netstat, nslookup, taskkill, powercfg command-line options, winget
upgrade, Intune Wipe and Retire. support.microsoft.com: BitLocker recovery key, safe mode (EN + FR), Windows RE,
multiple monitors, brightness and color, Windows 11 power settings (+ power mode search), Windows Update, Edge clear
browsing data (+ Edge shortcuts search: Ctrl+Shift+Delete), accessibility shortcuts (EN + FR; Narrator and Magnifier
shortcuts from a search of the Narrator/Magnifier pages), OneDrive backup, OneDrive restore deleted files, Restore your
OneDrive, Outlook safe mode and Office repair (search). support.apple.com: Displays settings (EN + FR), Battery
settings (EN + FR), Screen & System Audio Recording, Safely open apps (102445), can't save to external drive (101830),
Disk Utility mount (search), Safari clear history and manage cookies, AirDrop, Activity Monitor quit (search), force
quit (102586), Time Machine (104984), restore/Migration Assistant (search), iCloud Desktop & Documents and recovery
(search), accessibility shortcuts (search), iPhone force restart, reset network settings (search), iPhone won't charge
(search). support.google.com: Pixel reset options, Install unknown apps, Play Protect (search). man7.org: ip(8),
ip-address(8), ss(8), ping(8), traceroute(8), ifconfig(8). rfc-editor.org: RFC 3927, 4291, 4861.

## Doubts and choices (for the reviewer)

1. **Not fetched, kept from general knowledge** (low risk, but unverified on a page): Windows "Make this my main
   display"; Task Manager page names (Startup apps, Details, End process tree) and Ctrl+Shift+Esc; Windows Update
   "Pause updates", "Active hours", "Optional updates", "Uninstall updates" paths; Edge "About Microsoft Edge" and
   Microsoft 365 "File > Account > Update Options > Update Now"; sleep/hibernate behavior; Toggle keys description;
   OneDrive Files On-Demand states and Version history; macOS Finder settings for external disks, Eject, Activity
   Monitor tab names, restoring a single file from Time Machine, Accessibility labels (Spoken Content, Voice Control,
   Sticky Keys under Keyboard, Display options), Full Disk Access and Accessibility privacy lists; RFC 1918 ranges,
   `fc00::/7`, `2000::/3`, SSID up to 32 octets, email ports 993/995/587/465/143/110 (RFC 8314/6409 not fetched);
   cloud service names (EC2, S3, Compute Engine, Cloud IAM, status pages); hypervisor types and examples, VT-x/AMD-V;
   NIST SP 800-145 service and deployment models (not fetched).
2. **Left out because not verified**: Chrome's clear-data shortcut, Safari Develop > Empty Caches, `diskutil` and
   `pmset` commands, Windows graphics-driver reset shortcut, Windows "Choose where to get apps" options, iPhone
   "liquid detected" alert, pause-updates maximum duration, Teams cache paths, the macOS "Allow applications from"
   label of the newest macOS (Apple's 102445 page still says "Allow apps downloaded from" / "App Store and identified
   developers"; that wording is used).
3. **iOS alternative app marketplaces**: written as "in some regions such as the European Union" (Japan has also been
   added, from memory, not fetched).
4. **Windows command forms**: Microsoft documents `ping /t`, `/n`, `/6` and `tracert /d`, `/6` with slashes; the chapter
   uses those forms (Windows also accepts dashes). `netstat -ano` uses dashes, as its page does.
5. **Current macOS**: Apple's guide pages are labeled macOS 27; no version name is taught. The force-restart page
   mentions an "iPhone Duo" variant of the button names; not mentioned in the course.
6. **French UI labels**: verified on French Apple/Microsoft pages for macOS Displays and Battery, Windows safe mode
   (« Résoudre les problèmes », « Démarrage sécurisé ») and Windows accessibility shortcuts. Other French labels are
   given with the English label in parentheses, and unverified French labels (Edge clear-data dialog, Windows power
   timeouts, Disk Utility "Show All Devices", Safari "Manage Website Data", Gatekeeper setting, Android reset option)
   are described in French with the English label in bold rather than invented. « S.O.S. » for Disk Utility First Aid
   and « Lire les informations » for Get Info are from memory: please check.
7. `vendors.ts` (cisco): no chapter links were added, so no host problem arose; course.yaml `references` stay empty
   (not edited, per the brief).
