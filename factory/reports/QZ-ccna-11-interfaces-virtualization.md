# QZ-ccna-11-interfaces-virtualization — report

Quiz: `content/ccna/quizzes/11-interfaces-virtualization.yaml` (10 questions, 1.1.1 x7, 1.2.1 x3). `npx tsx factory/check-quiz.ts ccna 11-interfaces-virtualization`: 0 problem(s), 0 warning(s).

Types: 1–4 single, 5 multi, 6 ordering (1.2.1), 7 single, 8 multi (1.2.1), 9 dragdrop, 10 multi.

## Pages fetched (2026-12-07)
- Troubleshoot Switch Port and Interface Problems (12027-53): status values, output drops, giants, notconnect causes, TX-to-TX fiber, far-end shutdown.
- Configure and Verify Ethernet 10/100/1000Mb Half/Full Duplex Auto-Negotiation (10561-3): meaning of the `a-` prefix.
- C9300 17.15 command reference (Interface and Hardware Commands): `mdix auto` requires speed and duplex auto; link comes up whatever the cable when auto-MDIX and autonegotiation run on one or both ends.
- C9300 17.15 configuration guide (Configuring Interface Characteristics): auto-MDIX enabled by default; no half duplex at 1000 Mb/s.
- Cisco 10GBASE SFP+ Modules Data Sheet: SR/LR/ER Tx and Rx ranges, OM1–OM4 reach of SR, ER attenuator.
- What is cloud infrastructure? (cisco.com): VMs are emulated computers with independent OSes; container runtimes share the underlying OS kernel.
- Install Cisco Catalyst 8000V in VMware ESXi Environment: vSwitch role; ESXi runs on x86 hardware.
- Also fetched, not cited: What Are Containers?, the C9300 app hosting white paper and tech note 222780 (none says that containers share the host kernel), C9300 connector and cable specifications.

## Doubts and unverified points
- `a-` prefix (Q1): 10561-3 says it marks a port that is not hard-coded, and its FAQ adds that it means the port *can* autonegotiate, not that it did. The chapter says "negotiated"; the quiz uses the "not hard-coded, set to autonegotiate" wording.
- Cisco documents disagree on one end auto / one end fixed: the C9300 configuration guide says "do not use the auto setting on the supported side" and that the link "may or may not be up", while the command reference `duplex` guideline says to use auto on the supported side. 10561-3 only says the auto side cannot detect the partner's duplex. The chapter's "falls back to half duplex" was not found verbatim on the fetched pages. The quiz avoids this case (Q10 L2 uses auto on both ends).
- Q7: transceiver values are invented but consistent with the LR data sheet (Tx -8.2 to 0.5 dBm, Rx -14.4 to 0.5 dBm); DOM warning/alarm thresholds vary by module, so the stem explains the `+`, `-` and `--` marks.
- Q10 states that the routers and the PC have no auto-MDIX (many current router copper ports do support it): the stem sets this as an assumption.
- Not verified, not used: "rollover" console cable (the C9300 connector page describes the RJ-45-to-DB-9 adapter without that word), 10GBASE-T on Category 6A for 100 m (not on the fetched C9300 page).

## Mock-exam overlap
1.1.1 has 41 and 1.2.1 has 25 mock questions, which cover almost every decision of the chapter. The quiz tests other combinations, but some questions sit next to mock ones: Q5 (notconnect causes) next to ccna-1a-ip-int-brief-down and ccna-1a-fiber-tx-rx-swap; Q9 brings together actions that ccna-1a-dd-status-states, ccna-1a-order-errdisable-recover and ccna-1a-fiber-tx-rx-swap each test alone; Q10 next to ccna-1a-mdix-hardcoded-speed and ccna-1a-m-straight-mdix-off (they have one cable and one setting each; Q10 has five links, and one of them comes up because one end still runs auto-MDIX).

## Chapter and mock exam
- No factual error found in the chapter against the pages above. The chapter's main tech note (12027-53) is filed under Catalyst 6500, an end-of-sale platform; it is still Cisco's reference page for these counters.
- The containers section says containers share the host kernel; the only Cisco page found that says so is "What is cloud infrastructure?", not the containers page that the mock questions cite (ccna-1a-container-kernel cites "What Are Containers?", which does not mention the kernel).
