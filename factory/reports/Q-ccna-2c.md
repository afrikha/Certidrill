# Q-ccna-2c — CCNA questions, switching, objectives 2.2.5 and 2.3.1 (2026-12-07)

## Output

51 standalone questions in `content/ccna/questions/switching/`, prefix `ccna-2c-`. They are in English only and all have `status: draft`.

- 2.2.5 (network appliances): 11 questions. Topics: Catalyst 9800 uplinks (VLAN pruning, tagged management VLAN, PortFast trunk, LAG rules, load-balancing match, service port), firewalls (transparent mode with BPDU guard, routed mode with subinterfaces, native VLAN versus a tagged subinterface), and a matching item for appliance port types.
- 2.3.1 (CDP/LLDP documentation validation): 40 questions. Topics: defaults and timers, holdtime set by the sender, timer higher than the holdtime, stale entries, clearing the table, reading columns and `detail` fields (address, native VLAN, duplex, capabilities), per-interface and global enable and disable, LLDP transmit/receive per direction, show commands, EtherChannel member cabling, CDP running alongside LLDP, and hosts without CDP or LLDP.
- Types: single 37, multi 8, dragdrop 4, ordering 2. Difficulty: 15 easy, 26 medium, 10 hard. 19 questions have exhibits. 4 questions ask the reader to evaluate an AI assistant's recommendation.
- Check: `CERT=ccna npx tsx factory/validate.ts --prefix ccna-2c-` → 51 files, 0 problem(s). `npm run content:validate -- --cert ccna --prefix ccna-2c-` → 0 problem(s), 0 warning(s).
- I checked the stems against the existing `ccna-2a-` batch. Native VLAN mismatch from the CDP log, LACP modes, load-balancing method and suspended members are already covered there. The 2c questions test other decisions: matching the controller's method, cabling found through CDP, and native VLAN read from the `detail` output.

## Sources fetched

- Catalyst 9300 17.12 Network Management guide, Configuring Cisco Discovery Protocol. Defaults: CDP on, 60 s / 180 s, v2. Ranges: timer 5–254, holdtime 10–255. Also: Layer 2 protocol, multicast, monitoring and clear commands, phones depend on CDP.
- Cisco IOS CDP Command Reference (cdp advertise-v2 through show cdp traffic). Field meanings for `show cdp neighbors` and `detail`. `show cdp entry {* | name} [version]`. The holdtime must be higher than the timer. Enabling CDP on an interface fails while CDP is disabled globally. Sample outputs.
- Catalyst 9300 17.12 Interface and Hardware guide, LLDP chapter. Defaults: disabled globally, 120 s / 30 s / reinit 2 s. Ranges, `lldp transmit` / `lldp receive`, show and clear commands, tunnel ports, CDP and LLDP used together.
- Catalyst 9300 17.12 Layer 2 guide: EtherChannels and Optional STP features. Covers PortFast not working on trunks, `portfast trunk`, and BPDU guard.
- Catalyst 9300 17.12 VLAN guide, Configuring VLAN Trunks.
- Cisco Catalyst 9800 Series Configuration Best Practices. Covers PortFast or PortFast trunk on uplinks, pruning to the management VLAN plus the centrally switched VLANs, LAG with the same L2 configuration, the same load-balance option on both ends, a tagged wireless management VLAN with no native VLAN command, and the service port GigabitEthernet0.
- Catalyst 9800 17.9 configuration guide, Link Aggregation Group. Covers ON, LACP and PAgP, at least two ports with matching capabilities, and the wireless management VLAN on one port channel only.
- ASA 9.20 General Operations guide, Transparent or Routed Firewall Mode. In transparent mode the ASA passes BPDUs by default.

## Doubts for the reviewer

1. **Output formats I wrote but could not check against a current IOS XE page.**
   - `show lldp neighbors` (legend and columns) is modeled on Cisco's IOS XR and NX-OS references, which use the same format.
   - The `show lldp neighbors ... detail` lines (`Local Intf`, `Chassis id`, `System Capabilities` / `Enabled Capabilities`, `Management Addresses`) are taken from known IOS XE output.
   - In the modern `show cdp neighbors detail` output I used `Duplex: full/half`. The command reference sample, which is old, prints `Duplex Mode`.
   - `show cdp interface` with `(connected)` and `Encapsulation ARPA`, the BPDU guard log messages, and the `Total cdp entries displayed` line also come from known output, not from a page.
   - Platform strings such as C9200L-48, C8200-1N and C9300-24T are illustrative.
2. **LLDP interface default.** The 17.12 guide's default table says interface transmit and receive are "disabled". Yet `lldp run` alone makes ports exchange LLDP in practice, and `no lldp receive` shows in the running configuration. The questions rely on that practical behavior (ccna-2c-lldp-run-missing, ccna-2c-lldp-no-receive, ccna-2c-order-lldp-no-transmit). No question states the interface default.
3. **Ordering ccna-2c-order-lldp-no-transmit.** The expected order is `lldp run` before the interface commands. IOS also accepts a global command typed in interface mode, so a strict reviewer could argue the order is not unique.
4. **ccna-2c-host-no-cdp.** The correct command `show mac address-table address` is standard, but no fetched page covers it. The reference is the CDP chapter, which only supports the part about which neighbors CDP lists.
5. **9800 LAG.** The 17.9 guide says, for ON mode, "configure LACP on the uplink switch", which contradicts the EtherChannel rules. Because of that, no question tests ON mode on a controller (ccna-2c-wlc-lag-facts avoids it).
6. **ccna-2c-fw-transparent-bpduguard** names "Cisco Secure Firewall ASA" in transparent mode. The fix is only described in the explanation: no BPDU guard on those ports, or block BPDUs on the firewall.
7. **ccna-2c-cdp-ec-members.** A member with no LACP partner is shown as `(I)` stand-alone. The 17.12 guide contradicts itself on whether stand-alone is the default (the alternative is suspended `s`).
8. Wording deliberately avoids claims about AP CDP capability codes, CDP through unmanaged switches, and the CDP/LLDP multicast MAC addresses, because none of them could be checked.
