# Q-encor-3c — ENCOR questions, objectives 3.1.3 and 3.2.1 (English only), 2026-12-08

## Output
- 65 standalone questions in `content/encor/questions/infrastructure/encor-3c-*.yaml`, all `status: draft`, English only.
- 3.1.3 (RSTP, MST, STP enhancements): 37 questions — single 27, multi 6, dragdrop 3, ordering 1; difficulty 9 / 19 / 9.
- 3.2.1 (EIGRP vs OSPF): 28 questions — single 20, multi 5, dragdrop 2, ordering 1; difficulty 7 / 14 / 7.
- Batch: single 47, multi 11, dragdrop 5, ordering 2; 20 questions with exhibits (configuration, `show` output, log line, technician's note).
- Checks: `CERT=encor npx tsx factory/validate.ts --prefix encor-3c-` → 65 files, 0 problem(s); `npm run content:validate -- --cert encor --prefix encor-3c-` → 0 problem(s), 0 warning(s).
- Before writing, grepped the existing ENCOR stems: no other question covers 3.1.3 or 3.2.1 (closest: `encor-1a-svl-keep-stp`, `encor-1a-summarize-distribution`, different decisions).

## Sources fetched (2026-12-08)
- Catalyst 9300 IOS XE 17.12 Layer 2 guide: Configuring Optional Spanning-Tree Features, Configuring Spanning Tree Protocol (defaults, Rapid PVST+ default mode, 300 PVST+/Rapid PVST+ instances, 65 MST instances), Configuring Multiple Spanning-Tree Protocol.
- Catalyst 9300 command references, Layer 2/3 Commands: 17.12 (`clear spanning-tree detected-protocols`, `show spanning-tree`, `show spanning-tree summary` example output) and 17.6 (`show spanning-tree mst configuration` example output; `spanning-tree guard {loop | root | none}` seen in the search snippet of that page).
- Tech notes: 24062 (RSTP), 10588-74 (root guard), 218321 (loop guard and UDLD, LOOPGUARD_BLOCK/UNBLOCK messages), 69980 (errdisable recovery, 300 s), 16406 (EIGRP), 15986 (administrative distance), 9237 (OSPF FAQ), 13703 (OSPF areas), 6208 (NSSA).
- Catalyst 9300 17.12 routing guide: Configuring EIGRP (defaults table), Configuring OSPF (defaults table: `default-information originate` metric 10, type 2). IOS XE EIGRP Stub Routing guide; IOS XE 17.x EIGRP Wide Metrics (K-value mismatch log line). RFC 7868, RFC 2328 (stub-area rules, area-wide agreement on the stub setting).

## Exhibits: layouts followed
- `show spanning-tree vlan` and `show spanning-tree summary`: layouts of the 17.12 command reference examples. Role/state values `Desg FWD`, `P2p` appear there; the protocol value `ieee` (PVST+) and the `BackboneFast ... is disabled` line follow the same layout but those exact values were not on the page.
- `show spanning-tree mst configuration`: layout of the 17.6 command reference example (no "Instances configured" field, as on the page).
- Log lines: `%SPANTREE-2-LOOPGUARD_BLOCK` (tech note 218321) and `%DUAL-5-NBRCHANGE: IP-EIGRP(0) ...: K-value mismatch` (wide-metrics guide, old format kept as seen; current IOS XE may print `EIGRP-IPv4 100:` instead).
- `show ip eigrp topology`: entry lines only, layout of tech note 16406 (header omitted, exhibit titled "extract"). Metric tables and interface values are technician's notes, not command output.

## Doubts (please review)
1. `spanning-tree guard loop` / `guard root` syntax: the 17.12 config guide lists only `spanning-tree guard root` and `spanning-tree loopguard default`; the interface `guard loop` form comes from tech note 218321 and the 17.6 command reference snippet. Questions mostly use the global `loopguard default`.
2. MST max hops question (`encor-3c-mst-max-hops`): explanations say that inside a region the hop count, not max age, limits BPDU travel; the Cisco page only says max-hops is "the number of hops in a region before the BPDU is discarded".
3. EIGRP: "hello and hold timers need not match between neighbors" (explanation of `encor-3c-eigrp-k-mismatch`) is well established but not quoted from a fetched page. The `default-information originate ... metric-type 1` and `metric 5` keywords are standard IOS syntax, checked only indirectly (defaults table of the 9300 OSPF guide).
4. "A switch runs either MST or Rapid PVST+, not both" (two explanations) comes from chapter 32 and the `spanning-tree mode` syntax, not a sentence of a fetched page.
5. Not used because unverified: OSPF protocol 89 and EIGRP protocol 88 as answer material, OSPF `maximum-paths` default, "backbone cannot be stub" (not found in the fetched part of RFC 2328), `show spanning-tree inconsistentports` output, BPDU guard syslog on Catalyst 9000 (only the Catalyst 6500 `-SP-` format was seen), `eigrp stub` keyword choice for redistributed static routes.
