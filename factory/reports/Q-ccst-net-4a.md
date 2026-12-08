# Q-ccst-net-4a — CCST Networking, domain infrastructure (4.1.1, 4.2.1, 4.3.1), English and French

## Output
- 63 files in `content/ccst-net/questions/infrastructure/`, prefix `ccstnet-4a-`: 21 per objective (4.1.1 `led-*`, 4.2.1 `cab-*`, 4.3.1 `prt-*`).
- Types: single 46, multi 11 ("(Choose two.)" / « (Choisissez deux réponses.) »), dragdrop 4, ordering 2. No scoring NOTE.
- Difficulty: 22 easy / 32 medium / 9 hard (35 / 51 / 14 %). Correct single options: a 11, b 12, c 12, d 11.
- Exhibits (`text` blocks: technician notes, LED reports, port maps, diagrams, plans): 21 of 63. No IOS `show` output (topic 5.5 only).
- Checks: `CERT=ccst-net npx tsx factory/validate.ts --prefix ccstnet-4a-` → 63 files, 0 problem(s); `npm run -s content:validate -- --cert ccst-net --prefix ccstnet-4a-` → 0 problem(s), 0 warning(s). French typography scanned (space before `: ; ? !`, no straight double quotes). Length-giveaway scan run and four options rebalanced.

## Settled rule applied
- No question depends on the meaning of an **alternating green-amber** LED (STAT or PoE+ mode). Amber in STAT mode (STP blocking) is used only with the model named (Catalyst 9200, from the HTML LED page).

## Sources fetched (2026-12-08)
- Catalyst 9200 HIG: Switch LEDs (system, console, RJ-45 console, Mode/STAT/SPEED/DUPLX/ACTV/STACK/PoE+, beacon, fan, network module LEDs); Product Overview (ports, NM-4G = 1G SFP only, NM-4X/2Y/2Q, USB mini-B front + RJ-45 console rear, USB precedence, USB Type A 128 MB–8 GB, MGMT not to same switch/stack, two PSU slots, blank, PoE 15.4/30 W); Preparing for Installation (100 m copper, noise sources, couplers, heaviest at bottom, stabilizers, exhaust, 15 cm from wall, closed wall units, sunlight, grounded outlets, no adapter plugs, 80 % power strip, all power connections to de-energize, 2-hour warm-up ≥ 0 °C); Configuring the Switch (9600 8N1 no flow control, USB Type A not a console, boot steps).
- Catalyst 9300 HIG Connector and Cable Specifications; Catalyst 9300 17.11 Configuring Interface Characteristics (Auto-MDIX enabled by default, numbering switch/module/port, module 0 downlink / 1 uplink); Catalyst 9300 17.14 Configuring PoE (IP phones and access points as powered devices).
- ISR 4000 HIG Overview (combo RJ-45/SFP ports, AUX serial, USB Type-A flash, mini-USB console, GE0, LEDs STAT/PWR/FLASH/L/S/TEMP-FAN); NIM-1T/2T/4T data sheet (Smart Serial, V.35 DTE male / DCE female cables).
- Tech note "Verify Differences between PoE 802.3AT/802.3BT on Catalyst 9000" (15.4/30/60/90 W, Type 1–4, 2 vs 4 pairs, P/U/H letters).
- Cisco SFP and SFP+ Installation Notes (install/removal order, dust plugs, no cables attached, hot swap, wavelength match); Cisco SFP Modules for Gigabit Ethernet data sheet (SX MMF 550 m / 220 m, LX/LH SMF 10 km, T copper 100 m RJ-45, dual LC, hot-swappable).
- Meraki MS130 Datasheet (power LED orange/white/off, port LED = speed, traffic LED orange, PoE budgets 370/740 W).
- Cisco IP Phone 8800 User Guide, "Your Phone" (SW port to LAN, PC to PC port, PC port enabled by admin, disabled with Wi-Fi).

## Doubts and points from general knowledge (not on a fetched page)
- `prt-poe-plus-30w`: distractor "IEEE 802.3ab (1000BASE-T)" relies on standard knowledge (not fetched); the 802.11ax distractor likewise.
- `cab-patch-panel-cord`: "coaxial cable with F connectors" and RJ-11 for telephone lines (`prt-optical-sfp-lc`) are standard knowledge.
- `cab-multi-ip-phone-pc`: the explanation of the "both phone ports to the LAN" distractor says it can create a loop; the Cisco sentence "do not connect the SW and PC ports into the LAN" was only seen in a search summary (admin guide), not on the fetched page.
- `prt-poe-model-letter`: model IDs C9300-48P / C9300-48U are inferred from the tech note's letter rule (P = PoE+, U = UPOE, H = UPOE+); C9300X-48HX is named in Cisco's UPOE+ guide (search result).
- `cab-rack-ups-bottom`: equipment weights in the exhibit are illustrative, not product specifications.
- `cab-router-ports-swapped`: "cable to the diagram" rests on the course chapter's guidance; the reference only supports the interface naming.
- French: « transceiver », « logement », « bracelet antistatique », « bouchons anti-poussière », « tiroir de ventilation » (fan tray), « chargeur d'amorçage » (bootloader), « multiprise » (power strip) — reviewer to confirm against Cisco French docs. LED colors: « orange » for amber, as in the French course chapter.
