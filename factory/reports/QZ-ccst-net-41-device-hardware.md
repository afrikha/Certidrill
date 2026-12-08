# QZ-ccst-net-41-device-hardware — end-of-chapter quiz, CCST Networking, chapter 41 (English and French)

## Output
- `content/ccst-net/quizzes/41-device-hardware.yaml`: 10 questions `ccstnet-qz-41-01` to `-10`, en + fr, all `status: draft`.
- Objectives: 4.1.1 ×5 (Q1, Q4, Q5, Q6, Q7), 4.2.1 ×3 (Q3, Q9, Q10), 4.3.1 ×2 (Q2, Q8).
- Difficulty: 1, 1, 1, 2, 2, then 3 ×5. Types: single ×7, dragdrop ×2 (Q6, Q9), multi ×1 (Q8, "Choose two."). Positions 6–10 use dragdrop and multi. No scoring NOTE; no ordering question (none could be made unambiguous from fetched sources, see below).
- Check: `npx tsx factory/check-quiz.ts ccst-net 41-device-hardware` → 0 problem(s), 0 warning(s), run before and after the candidate reread.

## Not in the mock exam
All 63 `ccstnet-4a-*` questions were read first. Decisions tested here and absent from the bank: wait during software load (system LED blinking green); patch cord plugged into the RJ-45 console port; switch-to-router cable; PoE+ mode LED off for a device on its own AC adapter; STACK mode to locate a member (ACTV as the trap); the same solid green read in four modes; SPEED-mode blink = 1000 Mb/s versus STAT activity; mixed connection plan (60 W camera on PoE+, copper cord in an empty NM-4G SFP slot); cabling with Auto-MDIX disabled (crossover between switches, console cable); second power supply to raise the PoE budget from 370 W to 740 W.

## Settled rule applied
- No question, option or explanation depends on the alternating green-amber LED meaning (STAT or PoE+).

## Sources fetched (2026-12-08)
- Catalyst 9200 HIG, Switch LEDs: system LED, STAT, SPEED (blink timings: 100 ms on / 1900 ms off = 1000 Mb/s), DUPLX, ACTV, STACK (blinking green = member number), PoE+ (off = PoE off, a powered device on AC power shows off; amber = disabled; blinking amber = fault/limit), uplink LEDs.
- Catalyst 9200 HIG, Product Overview: RJ-45 console (EIA/TIA-232, RJ-45-to-DB-9 cable), USB precedence, USB Type A flash drives, MGMT, NM-4G = 1G SFP slots only, PoE budget table (C9200-24P with PWR-C5-600WAC: 370 W with one supply, 740 W with two; "the redundant power supply can also be used for extra PoE power"), 802.3af 15.4 W / 802.3at 30 W.
- Catalyst 9200 HIG, Installing the Switch: Auto-MDIX enabled by default; when disabled, cabling table = crossover switch-to-switch, straight-through switch-to-computer, switch-to-router, switch-to-IP phone.
- Catalyst 9200 HIG, Installing a Power Supply Unit: blank cover in the second slot, both slots populated for cooling, redundant module usable for extra PoE.
- Catalyst 9300 IOS XE 17.14 "Configuring Power over Ethernet": switch detects powered devices only when not powered by an AC adapter; a powered device can receive redundant power from a PoE port and an AC source; UPOE 60 W, 802.3bt Type 3 Class 6 = 60 W.

## Doubts and unverified points
- Q4 applies the Catalyst 9300 PoE guide's detection rule (AC-powered device not detected) to a Catalyst 9200; the 9200 LED page says the same thing in its own words (AC-powered device shows off), so the answer rests on the 9200 page.
- Q5: the LED page says STACK mode shows the member number with blinking green but not exactly which LEDs blink; the question only asks which mode to select.
- Q8 entry 2: the PoE guide notes that a Type 3 PSE can power a Type 4 device at reduced power ("power demotion"); the stem says the camera *needs* 60 W, so a 30 W PoE+ port does not meet it. Real 802.3bt devices may run with reduced features at 30 W; the stem's wording avoids that case.
- Q10 assumes the "up to" figures are what the budget must cover (the stem asks for "full power"); actual consumption and class-based allocation can differ.
- Chapter 41, Cabling section: "plug each power supply into a different circuit or PDU" is not on the fetched 9200 pages (the PSU page only says the two modules "can be powered up from two different phases"), so no question uses it. The chapter's order of work (power on before connecting the patch cords) is not stated by the fetched "Installing the Switch" page either, so no ordering question was built on it → FIX-ccst-net-course: source or soften.
- Chapter 41 says "PoE" for 802.3af and calls the switch the "power sourcing equipment": the fetched Cisco pages use only "powered device"; "PSE" was not verified and is not used.
- French: « transceiver », « logement », « cache » (blank cover), « bloc d'alimentation », « adaptateur secteur », « calibre » (outlet rating), « orange » for amber, as in the French chapter and the 4a bank; « pièce jointe » for exhibit as in the bank. Reviewer to confirm against Cisco French docs.
