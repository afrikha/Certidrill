# Report C-dcit-4 — DCIT chapters 22 to 25 (English only)

| File (content/dcit/course/chapters/) | Objectives | Words |
| --- | --- | --- |
| 22-chassis-power-iom-fi.en.md | 2.2.1, 2.4.3, 2.4.4 | 2,172 |
| 23-ucs-networking.en.md | 2.2.2 | 2,157 |
| 24-ucs-storage-boot.en.md | 2.2.3, 2.2.4 | 2,170 |
| 25-server-to-fabric.en.md | 2.3.1 | 2,162 |

Check: `npx tsx factory/check-cert.ts dcit 22-chassis-power-iom-fi 23-ucs-networking 24-ucs-storage-boot 25-server-to-fabric` → 0 problem for these chapters.

## Main sources (read through page extracts for www.cisco.com)

- UCS Manager 6.0: Infrastructure Management guide (chassis discovery, power), Network Management guide GUI and CLI (LAN connectivity with `show service-profile circuit`, disjoint Layer 2).
- UCS Manager 4.3: CLI network-related policies, CLI server boot, Faults reference (all F-codes and their texts).
- UCS troubleshooting guide (2019): I/O modules, cluster, SAN boot.
- Technical notes 115764 and 222553 (SAN boot in UCS Manager), 218130 (SAN boot in IMM), 217561 (IMM network, ENM Source Pin Fail), 220610 (pin groups), 221059 (SAN port channel).
- Ethernet switching modes white paper c11-701962; UCS 5108 installation guide; 6536 and 6600 data sheets; MDS 9.x NPV chapter (format of `show npv flogi-table`).
- Intersight help (rendered pages): supported systems for IMM, IMM configuration, domain, chassis and server policies, troubleshooting, alarms reference.

## Exhibits that are adapted

- Chapter 24, `show npv flogi-table`: header lines from the MDS NPV guide, data row fictional.
- Chapter 24, `lunlist`: failing output of note 222553, unchanged; the server and the story are fictional.
- Chapter 25, `Veth800`: format of note 217561, but the VLAN missing on the uplink is 110 instead of VLAN 1 (see Doubts), and the names are fictional.
- Chapter 25, `show service-profile circuit`: output of the 6.0 CLI guide, without the Path ID and separator lines.

## Doubts (no question may depend on these)

- **FI 6652 with IFM 9108-100G**: the IMM compatibility page says yes, the 6600 data sheet lists only 9108-25G. The chapter says that the pages differ.
- **IOM 2204XP, 2208XP, 2304 with UCS Manager 6.0**: the 6.0 guides list only IOM 2408; the 4.2 guide and the IMM page list the older models. The table of chapter 22 follows the IMM page and the data sheets.
- The 5108 installation guide still says that IOM 2408 connects only to FI 6454: outdated.
- **Too few links, then re-acknowledge**: guides 4.0 and 6.0 say that a re-acknowledgement resolves it once the links or the policy are corrected; the 2.1 guide says that it doesn't.
- Valid link counts 1, 2, 4, 8 are documented for link grouping **None** only (not in the chapter).
- **VLAN 1**: UCS Manager says that it is implicitly on all uplinks; note 217561 (IMM) shows a pinning failure because VLAN 1 is missing on the uplinks. The chapter only says that VLAN 1 can't be disjoint.
- **Reserved VSAN range** in FC end-host mode with trunking: 3840 to 4078 (F0796) or 3840 to 4079 (IMM guides). 4079 is reserved in both cases.
- **F0283**: Cisco's action suggests **Warning** for Action on Uplink Fail, which disables fabric failover and hides the loss. Chapter 25 says so.
- **Server-to-server multicast** on one FI: the white paper and the UCS Manager guide differ. Not in the chapter.
- **`show service-profile circuit` after an evacuation**: the guide says in words that fabric B takes over as active, but its output still prints `Passive` for B. Don't ask the Prot State after a failover.
- Boot LUN 0 or lowest LUN: 2019 guide only, not in the chapter.
- UCS X-Series Direct accepts secondary chassis and rack servers from 6.0(1.250198); DCCOR chapter 26 quotes the August 2025 IMM guide, which said that IMM did not support it: to update there.
- No page found about mixing FI models in one domain outside a migration: not in the chapter.
- IMM: no page says what a deployment does when the Interface Name of the Boot Order policy matches no vHBA. The documentation only says that it must match.
- Re-acknowledging a server is described as disruptive, from the UCS Manager behaviour taught in DCCOR; no page was read again for this sentence.

## Deductions, not quotations

Rows of tables such as "vHBA absent from the flogi table" or "Admin Pin not 0/0 with the uplink down" combine two documented facts. The proof steps of the worked cases are reasoning on fictional cases.

## Access and rule slips

- **Two slips of the rule "a www.cisco.com fetch is alone in its message"**: the UCS Manager 4.2 Server Management CLI page was fetched in the same message as one web search, and the 6536 data sheet in the same message as two local commands. All the other fetches were alone.
- One guessed address of the 6.0 CLI guide (network-related policies) answered 404; the 4.3 page was used. Old 2.2 and 3.1 CLI addresses now return only an index of guides.
- No 401, 403, 429 or robot check. No instruction addressed to an AI noticed (www.cisco.com pages were read as extracts).
- Two pages longer than the tool limit (4.3 network policies, 4.3 server boot) were read only for their first 100,000 characters.
