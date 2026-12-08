# Q-ccna-2e — CCNA switching, objectives 2.5.1 / 2.5.2 / 2.5.3 / 2.5.4 (2026-12-07)

## Output
- 68 standalone questions in `content/ccna/questions/switching/`, prefix `ccna-2e-`, English only, `status: draft`.
- Per objective: 2.5.1 = 17, 2.5.2 = 17, 2.5.3 = 17, 2.5.4 = 17.
- Types: single 49, multi 12 (11 "Choose two.", 1 "Choose three."), dragdrop 5, ordering 2.
- Difficulty: 20 easy, 34 medium, 14 hard (29 / 50 / 21 %).
- Exhibits: 29 questions have a `text` block (show output, configuration, syslog, a topology in text, or an AI assistant answer). Five questions ask the candidate to evaluate an AI assistant's recommendation: `ai-root-access`, `ai-alternate-bounce`, `ai-portfast-uplink`, `ai-portfast-default`, `ai-rootguard-uplink`.
- Checks: `CERT=ccna npx tsx factory/validate.ts --prefix ccna-2e-` gives `68 files, 0 problem(s)`. `npm run content:validate -- --cert ccna --prefix ccna-2e-` gives 0 problems and 0 warnings.
- No earlier STP questions existed in `content/ccna/questions/`. The 2a batch only mentions STP in passing (EtherChannel benefit, native VLAN). The questions agree with course chapter `24-rapid-pvst.en.md`.

## Sources fetched (all used as references)
- Catalyst 9300 IOS XE 17.12 Layer 2 Configuration Guide, three chapters:
  - "Configuring Spanning Tree Protocol": default mode, bridge ID and extended system ID, priority values, `root primary`/`secondary`, timers, show commands.
  - "Configuring Multiple Spanning-Tree Protocol": RSTP roles, state table, proposal and agreement, link type, topology change, 802.1D interoperation.
  - "Configuring Optional Spanning-Tree Features": PortFast, `portfast trunk`, `portfast default`, BPDU guard global and interface, `errdisable detect cause bpduguard shutdown vlan`, root guard, loop guard, mutual exclusion.
- Tech notes:
  - 24062-146, "Understand Rapid Spanning Tree Protocol (802.1w)".
  - 10588-74, "Enhance STP with Root Guard".
  - 10596-84, "Understand STP Loop Guard and UDLD Features". Source for the `LOOPGUARD_BLOCK` message, per-VLAN blocking, and the rule that enabling loop guard disables root guard.
  - 69980, "Recover Errdisable Port State on Cisco IOS Platforms". Source for `errdisable recovery cause bpduguard`, recovery being disabled by default, the 300 s default timer, and the BPDU guard messages.
- I also read the 17.12 Command Reference page "Layer 2/3 Commands". The fetch was truncated before the `spanning-tree` command entries, so only the `show spanning-tree` keyword list was confirmed from it (`inconsistentports`, `blockedports`, `root`, `summary`). It is not used as a reference.

## Doubts (facts from knowledge, not found word for word on the fetched pages)
1. **Default path cost.** The 9300 17.12 guide says the short method is the default, but its default cost table lists long-method values (for example 20000 for 1 Gb/s). No question asks for a default cost. Every stem or exhibit states the costs, using short-method values (4 for 1 Gb/s, 2 for 10 Gb/s, 19 for 100 Mb/s), as course chapter 24 does.
2. **`root primary` below 24576** (`root-primary-below`). The rule "4096 less than the lowest current root priority" is classic Cisco documentation, and course chapter 24 states it. The fetched 17.12 page only says the command sets 24576. `root-primary-once` relies on the command being a one-time setting saved as `priority`; this is also not on the page.
3. **Root port tie-breakers.** These are: neighbor bridge ID, then the sender's port ID (`root-port-neighbor-bid`, `root-port-sender-port`, `order-root-port-ties`). They follow the 802.1D/802.1w priority vector and the "best BPDU" definition in tech note 24062. The 9300 guide only describes the "lowest interface number" tie-break.
4. **30 s before a host port without PortFast forwards** (`portfast-wait-time`). This assumes no agreement arrives, so the port falls back to two forward delays. It is derived from the fetched behavior, not stated as such.
5. **Keywords and behaviors not shown on a fetched page:**
   - the `spanning-tree portfast disable` interface keyword;
   - PortFast on an access port with a voice VLAN covering both VLANs (`portfast-voice-port`);
   - root guard blocking per VLAN (the loop guard note states this for loop guard only).
6. **Output formats written from standard IOS/IOS XE layouts, kept short.** Field meanings were checked; the exact layouts were not quoted from a fetched page:
   - the `show spanning-tree vlan` Role/Sts/Type columns, including `Altn BLK`, `Back BLK`, `Shr`, and `P2p Edge`;
   - the per-VLAN layout of `show spanning-tree interface`;
   - the `show spanning-tree vlan 10 detail` lines;
   - Prio.Nbr port numbers for Te1/1/x (128.49, 128.57);
   - the syslog messages. `%SPANTREE-2-BLOCK_BPDUGUARD` and `%PM-4-ERR_DISABLE` are the fetched Cat6500 messages with the `-SP` tag removed. `%SPANTREE-2-ROOTGUARD_BLOCK: Root guard blocking port ...` follows the format of the fetched `LOOPGUARD_BLOCK` message; the root guard note only shows an older CatOS-style message.
7. Out-of-scope features (BPDU filter, UplinkFast) appear only as distractors or in explanations, never as the correct answer.

## Overlap notes
- PortFast plus BPDU guard appears in both 2.5.3 (`m-portfast-guard-pair`: which commands meet a requirement) and 2.5.4 (`m-bpduguard-configs`: which configurations err-disable the port; `bpduguard-trunk-host`: the whole port is shut down). Each tests a different decision.
- `show spanning-tree inconsistentports` and `show interfaces status err-disabled` appear as each other's distractors in `inconsistent-ports` and `errdisabled-list`. The two questions ask about different guards.
