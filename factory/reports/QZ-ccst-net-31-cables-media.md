# QZ-ccst-net-31-cables-media — report

File: `content/ccst-net/quizzes/31-cables-media.yaml`, 10 questions in English and French. `npx tsx factory/check-quiz.ts ccst-net 31-cables-media` gives 0 problem(s) and 0 warning(s), before and after the reread.

## Layout

| # | Objective | Difficulty | Type | Decision tested |
|---|---|---|---|---|
| 01 | 3.1.1 | 1 | single | 10 Gb/s at 90 m needs Cat 6A (Cat 6 stops at 55 m) |
| 02 | 3.2.1 | 1 | single | Wi-Fi 7 = IEEE 802.11be |
| 03 | 3.1.1 | 2 | single | Free SFP slot to an RJ-45-only printer: 1000BASE-T SFP |
| 04 | 3.2.1 | 2 | single | Fix for a 2.4 GHz baby monitor: move a Wi-Fi 6 laptop to 5 GHz (not 6 GHz) |
| 05 | 3.1.1 | 2 | single | Jacket print "62.5/125 µm" means multimode, used inside a building |
| 06 | 3.2.1 | 3 | multi (2 of 5) | Fiber link down: clean the end faces, and swap the plugs at **one** end (TX joined to TX) |
| 07 | 3.2.1 | 3 | dragdrop | Ticket to cause: EMI, length over 100 m, a non-Wi-Fi 2.4 GHz device, building materials on cellular |
| 08 | 3.2.1 | 3 | single | Meraki MG backup link: outdoor wall 35 m away, not the roof at 120 m (copper limit) |
| 09 | 3.1.1 | 3 | single | A 180 m riser printed 9/125 µm is single-mode, so LX/LH with 9/125 cords |
| 10 | 3.1.1 | 3 | multi (2 of 5) | Link table: Cat 6 at 10 Gb/s over 55 m; 102 m link with 6 m cord and 92 m horizontal cable |

- Positions 6–10 use multi ×2, dragdrop and single ×2. No ordering question: I found no order that a source supports and that the 40 mock questions had not already used (the mock bank has the Gigabit reach ordering).
- I checked all 40 mock-exam questions for 3.1.1 and 3.2.1. None of these decisions repeats one of them. The closest are: mock `ccstnet-3a-6km-singlemode` and `-160m-multimode` (module chosen from the distance, whereas Q09 chooses it from the installed fiber), mock `-m-24ghz-interferers` (identifying interferers, whereas Q04 asks for the fix), and mock `-emi-power-lighting` (EMI from power lines and lighting, whereas Q07 uses a radio transmitter).

## Sources fetched (all cited pages)

- Cisco Catalyst 9200 Series Switches Hardware Installation Guide, PDF (`b-c9200-hig.pdf`; text extracted locally):
  - multigigabit section: "10Gbps over Cat6 cable is limited for distances up to 55 m", "Cat6a can support up to 100 m", "a 100 m link includes a maximum of two 5 m patch cables … and 90 m of plenum or riser (i.e. solid copper core)", and Cat5e above 2.5 Gbps lacks full 100 m reach;
  - Category 3 is for 10BASE-T only;
  - auto-MDIX table;
  - EMI guidance.
- Cisco Catalyst 9000 with Panduit Cables white paper (Cat 6A: 10 Gb/s over channels up to 100 m).
- Wireless RF Reference Guide: generations table (Wi-Fi 4 = n … Wi-Fi 7 = be), and microwave ovens and baby monitors use 2.4 GHz.
- What Is Wi-Fi 6 vs. Wi-Fi 6E vs. Wi-Fi 7?
- Cisco SFP Modules for Gigabit Ethernet Applications Data Sheet.
- Cisco SFP and SFP+ Transceiver Module Installation Notes.
- Inspection and Cleaning Procedures for Fiber-Optic Connections (core sizes 9 vs 50/62.5 µm; inspect and clean before mating).
- Meraki "MG Cellular Best Practices" and "Common Sources of Wireless Interference".

## Doubts and points to verify

- **Cat 6 at 10 Gb/s.** The pipeline asked for a check of "Cat 6 = 55 m" (C-ccst-net-2). The Catalyst 9200 hardware guide confirms it. However, the Panduit white paper says Cat 5e and Cat 6 "are not designed, specified, or recommended for 10 Gbps". Q01 and Q10 therefore name the Catalyst 9200 and its guide, and Q10 asks for the limits "of the switch's hardware installation guide". The chapter's table (Cat 6: 55 m at 10 Gb/s) is consistent with the 9200 guide and could cite that guide (FIX course).
- **The chapter's "100 m includes patch cords" rule.** The 9200 guide supports it more precisely: at most two 5 m patch cords plus 90 m of solid-core cable. The chapter could add the 90 m + 2 × 5 m split.
- **ST and SC connectors.** No fetched Cisco page describes their look. The cleaning tech note gives only the 2.5 mm ferrule; the "bayonet" and "push-pull" descriptions in the chapter are unverified. I therefore left out any question on recognizing them.
- **Bluetooth in the 2.4 GHz band.** It is not stated on a fetched accepted page: the RF guide names microwave ovens and baby monitors, and the Meraki page lists Bluetooth without a band. So Q04 uses a baby monitor and states its band in the stem. The Meraki page also lists cordless phones as a 5 GHz interferer, so "cordless phones" would be ambiguous as a 2.4 GHz-only example (chapter, section "Wi-Fi").
- **Fiber TX/RX orientation (Q06).** It rests on the installation notes ("note which connector plug is send (TX) and which is receive (RX)") and on two-strand operation. No fetched page states in so many words that "TX must face RX".
- **Q08.** Meraki's page does not mention windows (the chapter says "energy-efficient coated windows weaken the signal": unverified). The question uses only metal, concrete, outdoor IP67 placement, elevation, tower orientation and the phone test with the SIM, which are all on the page.
- **Exhibits.** All exhibits are technician's notes or survey tables, not device command output.
