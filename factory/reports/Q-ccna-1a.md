# Q-ccna-1a — questions CCNA, infrastructure, objectives 1.1.1 and 1.2.1 (2026-12-07)

## Output
- 66 files in `content/ccna/questions/infrastructure/`, prefix `ccna-1a-`, English only, all `status: draft`.
- Objectives: 1.1.1 = 41, 1.2.1 = 25.
- Types: single 48, multi 11 (10 "Choose two.", 1 "Choose three."), dragdrop 5 (one with `reuse: true`), ordering 2. No scoring NOTE.
- Difficulty: 20 easy / 33 medium / 13 hard (30 / 50 / 20 %).
- 21 stems with a ```` ```text ```` exhibit (IOS XE `show` output, configuration, log message, assistant dialogue); 3 stems evaluate an AI assistant's recommendation (two wrong, one right).
- Correct option of `single`: a 14, b 12, c 12, d 10 (options are shuffled anyway).
- Checks: `CERT=ccna npx tsx factory/validate.ts --prefix ccna-1a-` → `66 files, 0 problem(s)`; `npm run content:validate -- --cert ccna --prefix ccna-1a-` → `0 problem(s), 0 warning(s)`.
- No other `content/ccna/questions/` file existed when I started, so I could not grep earlier stems. Inside the batch, each question tests a different decision.

## Sources fetched (all used as references; " - Cisco" suffix dropped from titles)
- Tech notes 12027-53 (switch port problems, counter table) and 10561-3 (autonegotiation).
- Catalyst 9300 IOS XE 17.15 "Configuring Interface Characteristics" and command reference "Interface and Hardware Commands" (`mdix auto`, `show interfaces`, `show interfaces transceiver`, `duplex`, `errdisable recovery cause`).
- "Cisco IOS XE 17 - TDR for cable status"; Catalyst 9300 hardware guide "Connector and Cable Specifications".
- Data sheets: Cisco 10GBASE SFP+ (SR 300 m OM3 / 400 m OM4 / 26 m FDDI; LR 10 km; ER 40 km, 5 dB attenuator under 20 km; Rx max −1 dBm) and 1 G SFP (SX 220 m on 62.5 µm FDDI-grade, 550 m on OM2; LX/LH 10 km SMF, Rx −3 to −20 dBm; MCP on legacy MMF).
- Cisco "What Is Virtualization?", "What Are Containers?", "What Is Container Orchestration?"; Catalyst 9000 app-hosting white paper and tech note 222780; Catalyst 8000V installation guide (overview, ESXi page); IOS XRv 9000 appendix (Type 1 vs Type 2); Expressway X15.4 "Hypervisors Used".
- Budget: 3 WebFetch, 7 web searches, 13 pages downloaded once and read locally.

## Doubts (for review)
1. **Duplex mismatch counters: the two tech notes disagree.** 12027-53 puts FCS/CRC/alignment/runts on the full-duplex side. 10561-3 puts FCS and alignment errors on the half-duplex side and runts on the full-duplex side. Both agree on late collisions on the half-duplex side, and the questions depend only on that. One explanation (`m-duplex-symptoms`) mentions "runts and CRC errors" on the full-duplex side.
2. **TDR on Catalyst 9300.** The fetched TDR page names the C9600-LC-48TX and C9350. Catalyst 9300 support comes only from search snippets of the 17.14 / 17.6 documents (not fetched). The `show cable-diagnostics tdr` exhibit (`tdr-open-pairs`) uses the documented columns, but its values are my own, as is "N/A" in Remote pair for open pairs: it is not a real capture.
3. **Exhibit details reconstructed, not copied:**
   - the position of the `++` / `--` flags after the Rx value in `show interfaces transceiver`;
   - the `show interfaces status` Type strings `SFP-10GBase-SR`, `SFP-10GBase-LR` and `1000BaseSX SFP`;
   - the line "link type is auto, media type is 1000BaseSX SFP".

   They are plausible IOS XE formats, but I did not see them in a fetched page.
4. **Pinouts.** I did not find these facts in the text of a fetched page; they come from IEEE 802.3 knowledge:
   - 100BASE-TX on pins 1, 2, 3 and 6;
   - crossover 1↔3 and 2↔6;
   - 1000BASE-T on four pairs.

   In the Catalyst 9300 guide, the pinouts are images. The guide confirms only four-pair Category 5 for 100/1000 and when to use straight-through or crossover cables.
5. **`two-pair-gigabit` assumes that a two-pair cable never comes up at 1000 Mb/s.** Some PHYs "downshift" to 100 Mb/s on their own, so the stem avoids depending on that behavior.
6. **`esxi-uplink-trunk` relies on standard 802.1Q and vSwitch VLAN tagging.** The tagged port group and the untagged port group are stated as givens. The Cisco reference only defines the vSwitch.
7. **KVM as a Type 1 hypervisor (`m-type1-examples`)** is inferred from the IOS XRv 9000 guide, which lists ESXi and KVM under "selected Type 1 (native, bare metal) hypervisors". Some authors classify KVM otherwise.
8. **ESXi naming.** The Expressway page says ESXi is renamed "ESX" in version 9.0. The questions keep "ESXi", as the Catalyst 8000V guide still does.
9. **Container image contents.** Cisco's "What Are Containers?" says that the image contains "operating system" files. The questions say that containers share the host kernel and that images carry the application and its dependencies, which is consistent with Cisco's orchestration page and the app-hosting documents.
10. **App hosting.** The documents still name the "Cisco DNA Advantage" license and "Cisco DNA Center". Neither name is used in the questions. Five questions of 1.2.1 use Catalyst 9000 app hosting (Docker on IOS XE) as the Cisco example of containers: `apphost-agent`, `ai-c8kv-on-9300`, `appgig-interface`, `m-apphost-isolation`, `order-apphost`. The reviewer may judge the CLI detail of `order-apphost` deep for a "describe" objective.
11. **10GBASE-T over Category 6A** appears only as a distractor in `singlemode-10km`. The explanation relies on the 100 m copper limit; 10GBASE-T was not checked in a fetched page.
