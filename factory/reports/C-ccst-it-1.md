# C-ccst-it-1 — course chapters 00, 11, 21, 22 (CCST IT Support 100-140), EN + FR

Date: 2026-12-08.

## Files written

- `content/ccst-it/course/chapters/00-getting-started.{en,fr}.md` (about 1,550 English words): format, interpersonal skills, reading questions, confusing pairs, names, study plan.
- `content/ccst-it/course/chapters/11-help-desk-process.{en,fr}.md` (about 2,200): 1.1.1, 1.2.1, 1.2.2, 1.3.1–1.3.8.
- `content/ccst-it/course/chapters/21-safety-device-info.{en,fr}.md` (about 1,950): 2.1.1, 2.2.1, 2.2.2, 2.2.3.
- `content/ccst-it/course/chapters/22-ports-cables.{en,fr}.md` (about 1,900): 2.3.1.

Checks: `npx tsx factory/check-cert.ts ccst-it 00-getting-started 11-help-desk-process 21-safety-device-info 22-ports-cables` → 0 problems for these chapters;
`npm run -s content:validate -- --cert ccst-it --course --chapters …` → `0 problem(s)` for them.

Length: above the 600–1,200 words given for fundamentals chapters, in line with the other CCST chapters (ccst-cyber 1,300–2,900). Chapter 11 covers 11 objectives.

## Sources fetched or searched (2026-12-08)

- learn.microsoft.com: `ipconfig` command reference (parameters, what the plain command shows); `msinfo32` command reference; "Troubleshoot processes by using Task Manager" (tabs Processes, Performance, Users, Details, Services).
- support.microsoft.com: "Which version of Windows operating system am I running?" (Settings > System > About, Device specifications, Windows specifications); "Connect Surface to an external display" (HDMI and DisplayPort carry audio and video; DVI-I/DVI-D/DVI-A; VGA "legacy connector only able to transmit analog video signals").
- support.apple.com: "Identify the ports on your Mac" (Thunderbolt 5/4/3 accept older Thunderbolt and USB-C cables, Thunderbolt symbol, MagSafe 3 not compatible with MagSafe/MagSafe 2); "Adapters for the Thunderbolt or USB-C port on your Mac" (adapters to HDMI, DisplayPort, Mini DisplayPort, VGA, DVI, Ethernet, USB-A, Thunderbolt 2; display adapters must be DisplayPort Alt Mode / Thunderbolt 3 / Thunderbolt 4 compliant); "Get system information about your Mac"; "View About settings on Mac" (Name, Chip/Processor, Memory, Serial number, macOS, Storage, System Report); Activity Monitor and Console user guide home pages.
- usb.org: USB Charger (USB Power Delivery) page (100 W before, up to 240 W with USB PD 3.1 over full-featured Type-C cables); SuperSpeed USB page (USB 3.2: 5, 10, 20 Gbps); USB4 page (up to 80 Gbps over certified cables; compatible with USB 3.2, USB 2.0 and Thunderbolt 3).
- vesa.org "About DisplayPort" and hdmi.org spec index (little usable detail beyond "digital video, audio and data interface").
- www.cisco.com (via search results, one page fetched): Nexus 9000 HIG "Preventing electrostatic discharge damage" (strap with skin contact, leash to the chassis, 1–10 megohm check, intermittent or complete failures); search summaries of Cisco guides on jewelry (Statement 43), static-shielding bags, clothing; Catalyst 9200 HIG console settings (9600 baud, 8 data bits, 1 stop bit, no parity, no flow control; RJ-45-to-DB-9 cable; USB mini-B console; 9200CX micro-B).
- www.osha.gov (search summary of 1910.155, 1910.157, eTool): class C = energized electrical equipment, non-conductive agent; CO2 and dry chemical acceptable.
- Reused from the repository: R-cisco-5 (exam facts), ccna chapter 11 (100 m limit, Cat 5e for 1000BASE-T, Cat 6A for 10GBASE-T at 100 m), ccst-cyber chapter 31 (Windows 10 end of support 2025-10-14).

## Facts written from general knowledge, not verified on a fetched page (reviewer: please check)

- Task Manager shortcut Ctrl+Shift+Esc and right-click Start; the Performance tab showing GPU and network adapters.
- System Information "System Summary" field names (OS name, version, system name, processor, installed physical memory, BIOS) and the Components > Problem Devices node (its category ID `componentsproblemdevices` is on the msinfo32 page).
- Event Viewer: `eventvwr.msc`, Windows Logs (Application, Security, Setup, System), levels Critical/Error/Warning/Information.
- `ipconfig /all` exhibit field labels and dot leaders (same format as existing CCNA questions); `hostname` command.
- macOS: Activity Monitor and Console in Applications > Utilities; General > Sharing local hostname; About This Mac window listing chip, memory, serial number and its More Info button (Apple's page lists these under System Settings > General > About).
- macOS `ifconfig en0 | grep -E "ether|inet|status"` exhibit: field names `ether`, `inet`, `inet6`, `netmask 0x…`, `secured`, `autoconf`, `scopeid`, `status: active` (no Apple page documents ifconfig output; same caveat as QZ-ccna-15).
- Safety: ATX standby power while plugged in; capacitors in power supplies; PASS method (OSHA eTool, not fetched); safety data sheets; swollen lithium-ion batteries; lifting technique.
- Ports: VGA 15 pins in three rows with screws, blue VGA connectors and blue USB 3.x inserts; DB-9/RS-232 description; RJ-11 for phone/fax/DSL; IEC C13 desktop power cord; Lightning on older iPhones and iPads; "DVI-I to VGA works with a passive adapter, DVI-D does not" (follows from the verified DVI-I/DVI-D definitions; the source seen was a Microsoft Q&A community answer); USB-B and Micro USB uses.
- Help desk concepts (ticket fields and statuses, impact × urgency priority matrix, KPI list, escalation types): standard service-management vocabulary; no Cisco or listed-host source describes them. Labels "Priority 1–4" are presented as varying by organization.

## Doubts and deviations

- **Thunderbolt speed left out**: 40 Gbit/s for Thunderbolt 3/4 is not on a fetched page of an accepted host (Intel's site is not in `lib/vendors.ts`). The chapter describes Thunderbolt by connector, symbol and compatibility only. USB 2.0's 480 Mbit/s is left out for the same reason.
- **Fire extinguisher classes**: only the US/OSHA classification (class C) is taught; the chapter tells readers that other countries use other letters and to read the "electrical equipment" label. European EN 2 classes were not verified, so French readers are not given the European letters. A reviewer may want to add them.
- **Interpersonal skills**: taught in 00-getting-started (as course.yaml says), with a behaviour table; not tied to an objective.
- **French UI names** (not checked on French Microsoft/Apple pages): Paramètres > Système > Informations système (Windows About page; same name as the msinfo32 tool, explained in a FR-only paragraph), Spécifications de Windows, Mémoire RAM installée, Ctrl+Maj+Échap, Résumé système, Composants, Environnement logiciel, Journaux Windows (Application, Sécurité, Installation, Système), Critique/Erreur/Avertissement/Information; macOS: menu Pomme, À propos de ce Mac, Plus d'infos, Réglages Système > Général > Informations / Stockage / Partage, Rapport système, Applications > Utilitaires, Moniteur d'activité categories (Processeur, Mémoire, Énergie, Disque, Réseau).
- Chapter 11 renders Cisco's "Observe the results the changes" as "Observe the results of the changes" in the step table (the objective text in objectives.yaml is unchanged).
- No links in the chapters, and course.yaml `references` left empty (not my file to edit). Candidate references for the orchestrator: the Microsoft ipconfig and msinfo32 pages, "Connect Surface to an external display", Apple "Identify the ports on your Mac" (https://support.apple.com/en-us/109523) and "Adapters for the Thunderbolt or USB-C port on your Mac" (https://support.apple.com/en-us/102477).
