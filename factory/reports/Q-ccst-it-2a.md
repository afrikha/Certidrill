# Q-ccst-it-2a — CCST IT Support (100-140), domain `hardware`, objectives 2.1.1–2.3.1 (EN + FR)

Date: 2026-12-08.

## Result

- 63 questions in `content/ccst-it/questions/hardware/ccstit-2a-*.yaml`, `status: draft`, English and French.
- Per objective: 2.1.1 = 21, 2.2.1 = 7, 2.2.2 = 7, 2.2.3 = 7, 2.3.1 = 21.
- Types: single 46, multi 11 (10 "Choose two.", 1 "Choose three."), dragdrop 4, ordering 2. No NOTE sentence (all or nothing).
- Difficulty: 23 easy / 31 medium / 9 hard (36.5 / 49 / 14 %).
- Exhibits (```text blocks): 21 of 63 (tickets, `ipconfig`, `ifconfig`, a work order, a vendor request, a cable print, an access log).
- Checks: `CERT=ccst-it npx tsx factory/validate.ts --prefix ccstit-2a-` → `63 files, 0 problem(s)`; `npm run -s content:validate -- --cert ccst-it --prefix ccstit-2a-` → `0 problem(s), 0 warning(s)`.
- Overlap check: the only other questions on these objectives did not exist when I started. 2b (2.4/2.5) and 3b (IPv6 link-local, APIPA) test different decisions.

## Sources fetched (2026-12-08)

- learn.microsoft.com: `ipconfig` (plain output = IPv4/IPv6, mask, gateway; `/all` = full configuration; `/renew`, `/flushdns`…); `msinfo32` (`/report`, `/computer`, `/nfo`); "Troubleshoot processes by using Task Manager - Windows Server" (tabs; 8 logical processors → 12.5 % = one full CPU).
- support.microsoft.com: "System configuration tools in Windows" (Ctrl+Shift+Esc, Win+I, Win+R, `eventvwr.msc`, `msinfo32`, Registry Editor); "Find information about your Windows device" (About: Device/Windows specifications; System > Storage); "Essential Network Settings and Tasks in Windows" (IPv4 address in Network & internet); "Connect Surface to an external display" (HDMI/DisplayPort audio+video, DVI-I/D/A, VGA analog only).
- support.apple.com: Identify the ports on your Mac; Adapters for the Thunderbolt or USB-C port on your Mac; Activity Monitor guide (home, memory usage, "needs more RAM" colours); Console guide (home, reports: Crash Reports); View About settings on Mac; Find your Mac model name and serial number; Find your computer's name and network address on Mac (local hostname in Sharing); Use private Wi-Fi addresses on Apple devices (Off/Fixed/Rotating, macOS Sequoia 15+); Charge and connect with the USB-C connector on your iPhone.
- www.cisco.com: Catalyst 9200 HIG "Preparing for Installation" (ESD, electrical safety, accident response, damp floors, grounding prong, power strip 80 %, thunderstorms, EMI/shielding, 100 m), "Configuring the Switch" (console settings, USB mini-B and driver), "Product Overview" (100 m, Cat 5 or higher, RJ-45, USB Type A port); Catalyst 1000 HIG PDF (read through `pdftotext`: jewelry statement 43, lightning 1001, rack 1006, laser 1051/1056, "do not open" 1073, damaged/exposed product 0416, cables walked on 0417, console procedure, Cat 5/5e, auto-MDIX).
- www.osha.gov: portable extinguisher eTool "Extinguisher Basics" (classes A/B/C/D/K, water A only, CO2 B and C) and "Fire Extinguisher Use" (PASS, evacuation path, evacuate beyond the incipient stage).
- www.usb.org: USB Power Delivery (100 W before, 240 W with PD 3.1 over full-featured Type-C cables; 28/36/48 V = 140/180/240 W); USB4 (searched, not cited).
- www.rfc-editor.org: RFC 4291 (FE80::/10 link-local, not forwarded).

## Doubts and deviations

1. **macOS `ifconfig` output** (exhibit of `ccstit-2a-mac-ifconfig-ether`, and the `ifconfig` items in the 2.2.3 drag-and-drop): no accepted host documents macOS `ifconfig` output. The lines `ether`, `inet … netmask 0xffffff00`, `inet6 … secured scopeid`, `status: active` come from my knowledge and the course exhibit (same caveat as C-ccst-it-1). The question cites RFC 4291 for the fe80 distractor only. → FIX bank: verify if an Apple or man-page source becomes acceptable.
2. **Course chapter 21 (FIX course)**: the exam tip says "On a Mac, the command is `ifconfig`, not `ipconfig`". To my knowledge macOS also ships an `ipconfig` utility (e.g. `ipconfig getifaddr en0`), so the sentence is inaccurate. I did not verify this on an accepted source. No question here depends on it, and `ipconfig` never appears as a wrong option for the Mac.
3. **Windows `ipconfig` exhibit layout** (field labels, dot leaders, two-line Default Gateway with fe80::1 and IPv4): the same format as the course and the existing CCNA/CCST banks, not shown on a fetched page.
4. **Not tested for lack of a fetched source on an accepted host**: USB-B (printers), Micro USB (older Android), USB-C reversibility, VGA/DB-9 pin layouts beyond "9-pin serial port", RJ-11, IEC C13 desktop cords, Lightning as "older iPhone" connector, Cat 6A / 10GBASE-T (only a search summary of the Catalyst 9300 HIG), Thunderbolt speeds, USB-to-serial adapters, lifting technique. So 2.3.1 has no question on USB-B or Micro USB. A later batch can add them once a source is accepted (usb.org connector pages, Android help).
5. **Surface reference URL**: the canonical `support.microsoft.com/en-us/surface/...` path is not accepted by `lib/vendors.ts` (only `/en-us/windows/`, `/office/`, `/topic/`). The questions cite the same article through `https://support.microsoft.com/en-us/topic/35c3aed4-f6c3-2767-d028-2c8ddbd2ee29`, which I fetched and which serves "Connect Surface to an external display". The orchestrator may prefer to accept `/en-us/surface/`.
6. **Power strip 80 % rule** (`ccstit-2a-power-strip-load`): this is Cisco's guideline ("total current rating … not exceed 80 percent of the power strip rating"), not a universal standard. The stem states it as the company's policy, so the arithmetic decides the answer (14 A > 12 A; only moving the 8 A printer fits).
7. **Statements from general knowledge, not fetched pages** (explanations only, no correct answer rests on them alone): a UPS keeps supplying power from its battery when unplugged (`ccstit-2a-wet-floor`, option b); carpet as a source of static; Alt+Tab switches windows; RJ-45 console port "only looks like Ethernet".
8. **Fire classes**: US/OSHA letters only (class C = energized electrical equipment), as in the course. European EN 2 letters are not used.
9. **French UI labels not checked on French Microsoft/Apple pages**: Windows "Système > Informations système (About)", "Spécifications de l'appareil", "Spécifications de Windows", "Réseau et Internet", "Bluetooth et appareils", "Paramètres de stockage avancés", "Ctrl+Maj+Échap", "Touche Windows+I/R"; macOS "Réglages Système > Général > Informations / Partage / Stockage", "Moniteur d'activité", "Pression de la mémoire (Memory Pressure)", "Rapports de plantage (Crash Reports)", "Adresse Wi-Fi privée … Fixe / Rotative / Désactivée". English names are kept in parentheses where the label decides the answer.
10. Device names chosen to be current on 2026-12-08: iPhone 16, iPhone 16 Pro and iPhone 17 (USB-C; USB 3 on Pro models from iPhone 15 Pro), MacBook Pro 14-inch with MagSafe 3, macOS Sequoia for private Wi-Fi addresses.
