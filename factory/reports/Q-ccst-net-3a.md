# Q-ccst-net-3a — CCST Networking, domain `endpoints`, objectives 3.1.1 and 3.2.1 (EN + FR), 2026-12-08

## Output
- 40 questions in `content/ccst-net/questions/endpoints/`, prefix `ccstnet-3a-`, all `status: draft`, English and French.
- 3.1.1: 20 (single 14, multi 3, dragdrop 2, ordering 1). 3.2.1: 20 (single 15, multi 4, dragdrop 1).
- Totals: single 29, multi 7, dragdrop 3, ordering 1. Difficulty 14 / 20 / 6 (35 / 50 / 15 %).
- Single answers: a 6, b 7, c 8, d 8. 13 questions have a `text` exhibit: tickets, technician's notes, a survey table, a channel table and a router port table. No IOS `show` output (not named by these topics).
- Option lengths checked after writing: the correct option is no longer clearly the longest. Where it is still the longest, the gap is 5 characters or less.
- Checks: `CERT=ccst-net npx tsx factory/validate.ts --prefix ccstnet-3a-` gives 40 files, 0 problem(s). `npm run content:validate -- --cert ccst-net --prefix ccstnet-3a-` gives 0 problem(s), 0 warning(s).
- No `content/ccst-net/questions/` existed before this batch, so there were no earlier stems to dedupe against. The questions agree with course chapter 31 (cables and media).

## Sources fetched (all cited pages were fetched)
- Catalyst 9300 HIG, Connector and Cable Specifications: RJ-45 8-pin ports, four-pair Category 5 up to 100 m for 1000BASE-T SFP, duplex LC, MPO-12 for 40G/100G parallel optics. Also: "each port must match the wavelength of the device at the other end".
- Cisco SFP Modules for Gigabit Ethernet Applications Data Sheet:
  - SX: 850 nm MMF; 220 m on FDDI-grade 62.5 µm, up to 1,000 m on 50 µm OM3/OM4/OM5.
  - LX/LH: 1310 nm; 550 m on MMF, 10 km on SMF.
  - EX: 40 km. ZX: 1550 nm, about 70 km.
  - BX10-D/U: single strand, single LC, 1490/1310 nm.
  - 1000BASE-T: Category 5, 100 m, RJ-45.
  - Optical modules: dual LC/PC.
- Catalyst 9300 IOS XE 17.12 interface guide: auto-MDIX enabled by default.
- Tech note 10561-3: auto-MDIX accepts either cable type; straight-through for end devices to a switch; crossover for same-layer ports.
- Cisco 1000 Series ISR HIG, Install and Connect: xDSL port uses RJ-11 to a POTS/ISDN line with an RJ-11 telephone cable; Ethernet uses RJ-45 with Category 5 or higher cable; optical SFP uses LC.
- Installing the Cisco uBR904 Cable Modem (old page, still served): CATV coaxial cable on the F connector labeled "Cable TV In".
- Catalyst 9200 HIG, Preparing for Installation:
  - keep cabling away from radios, power lines and fluorescent lighting;
  - copper up to 100 m (328 ft);
  - uninterrupted runs preferred over couplers;
  - shielded cables with 360-degree shield termination.
- "What is an Ethernet Micro Switch?" (cisco.com learn topic): copper is "susceptible to electromagnetic interference" and "vulnerable to tapping".
- Wireless RF Reference Guide (Catalyst 9800):
  - 2.4/5/6 GHz bands; 2.4 GHz non-overlapping channels 1, 6, 11, with the 1-5-9-13 plan not recommended; 5 GHz has 23 channels.
  - UNII-2 shared with radar and requires DFS; the AP must stop using the channel.
  - 6 GHz has 59 channels of 20 MHz, is reserved for Wi-Fi 6E with no earlier generations, and WPA3 is mandatory.
  - Microwave ovens, baby monitors, Bluetooth and cordless phones are 2.4 GHz interferers.
  - 2.4 GHz travels farther than 5 GHz, and 5 and 6 GHz are similar. Metal near the antenna creates nulls.
  - APs on the same channel should not hear each other above -82 dBm.
- Meraki: Common Sources of Wireless Interference, Channel Planning Best Practices, Wi-Fi 6E FAQ.
- Cisco white paper "Choose Wireless That Is the Best-Fit…": Wi-Fi uses unlicensed bands; 4G/5G "generally operate in licensed bands" reserved for providers; subscription fees; cellular covers large areas, while Wi-Fi is generally limited to buildings and their surroundings.
- Cisco white paper "IEEE 802.11ax: The Sixth Generation of Wi-Fi": 802.11ax is dual-band 2.4/5 GHz.
- Wi-Fi Alliance page: Wi-Fi 7 works on 2.4/5/6 GHz with 320 MHz channels in 6 GHz.

## Doubts and facts not found on a fetched page
- **Standard names.** Wi-Fi 5 = 802.11ac and Wi-Fi 7 = 802.11be come from knowledge: the fetched Wi-Fi Alliance page names no IEEE standard. They are used only in the distractor explanations of `80211ax-generation`.
- **802.11b/g run only in 2.4 GHz** (`legacy-scanner-24`): from knowledge.
- **SIM or eSIM needed for cellular** (`cellular-sim`, `cellular-kiosk`): from knowledge. The cited white paper covers licensed bands and subscription fees, not SIMs.
- **RJ-11 plug "with two contacts"** (`rj11-cord-laptop`): from knowledge. RJ-45 8-pin is verified.
- **Coaxial cable construction** (`coax-structure`): from knowledge. The cited uBR904 page only shows coax on an F connector.
- **DFS on channels 100 and 116.** The RF guide says UNII-2 needs DFS. That UNII-2 Extended (100–144) also needs DFS in the US is from knowledge.
- **WPA3 on 6 GHz.** The RF guide and the Meraki FAQ say WPA3 is mandatory on 6 GHz. The Meraki FAQ also mentions WPA2/WPA3 transition-mode SSIDs on 6 GHz-capable APs (MR 31.1/32.1). Two questions rely on "WPA3 mandatory on 6 GHz", as written by Cisco: distractor c of `6ghz-wifi6-laptop` and distractor a of `m-6ghz-band`.
- **1000BASE-LX/LH over multimode, 550 m.** This figure is from the data sheet, which normally requires a mode-conditioning patch cord; that requirement is not mentioned in the questions. It is used in `6km-singlemode` (b), `sfp-wavelength-mismatch` (c), `order-gigabit-reach` and `m-fiber-modes` explanations.
- **STP "foil or braid"** (`shielded-poe-camera`): from knowledge. The Cisco page speaks of shielded cables and 360-degree termination.
- **Left out, as unverified (C-ccst-net-2 doubt):** Cat 6 at 55 m for 10 Gb/s and Cat 6a at 100 m. Questions only say that the 100 m copper limit does not grow with the category.
- **LED questions:** none, since LEDs are objective 4.1.1. The Catalyst 9200 alternating-LED rule is not relevant here.
- **Similar to a CCNA question.** `sx-fddi-400m` resembles `ccna-1a-sx-fddi-distance` in the CCNA bank. It is a different certification, and the wording and figures are different.
- **Batch 3b** (written at the same time) was not checked for overlap. Its objectives are different (3.3.1, 3.4.1).
