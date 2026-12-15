# Q-enarsi-2a — questions, ENARSI, objective 2.1.1 (MPLS operations)

Files: `content/enarsi/questions/vpn/enarsi-2a-*.yaml`, 46 questions, all on `2.1.1`, English only, `status: draft`. No other file written.

- Types: single 33, multi 8 (7 "Choose two.", 1 "Choose three."), dragdrop 3, ordering 2.
- Difficulty: 12 easy, 23 medium, 11 hard.
- Exhibits: 14 questions (`show mpls ldp bindings`, `show mpls ldp neighbor`, `show mpls ldp discovery`, `show mpls interfaces [detail]`, `show mpls forwarding-table`, `traceroute`, `ping mpls ipv4`, a `%TCP-6-BADAUTH` log line, two configuration blocks).
- Checks (2026-12-15): `CERT=enarsi npx tsx factory/validate.ts --prefix enarsi-2a-` gives 46 files, 0 problem(s). `npm run -s content:validate -- --cert enarsi --prefix enarsi-2a-` gives 0 problems and 0 warnings. All 15 reference URLs answered 200 (curl).
- Before writing, no MPLS or LDP question existed in `content/enarsi/questions/`. Siblings 2b (L3VPN, 2.2.1) and 2c (DMVPN) cover the other objectives, so VPN-label, RD and RT decisions were left out of this batch.

## Sources fetched (2026-12-15)

- MPLS Configuration Guide, Cisco IOS XE 17.x, these chapters: "MPLS Label Distribution Protocol" (m_mp-ldp-overview), "Multiprotocol Label Switching (MPLS) on Cisco Routers", "MPLS LDP IGP Synchronization", "MPLS LDP Autoconfiguration", "MPLS LDP Session Protection", "MPLS LDP Local Label Allocation Filtering" and "MPLS LSP Ping, Traceroute, and AToM VCCV".
- Cisco IOS Multiprotocol Label Switching Command Reference, pages mp-m1, mp-m2 and mp-s2. These cover `mpls ip propagate-ttl`, `mpls label range`, `mpls ldp discovery` (defaults: link hellos 5/15 s, targeted hellos 10/90 s), `mpls ldp holdtime` (180 s, the lower value wins), `mpls ldp discovery transport-address`, `mpls ldp router-id`, `mpls mtu`, `mpls ldp igp sync`, `mpls ldp session protection`, `mpls ldp label`, `mpls ldp neighbor ... targeted` and `... labels accept`, `mpls ldp logging neighbor-changes`, and the field descriptions of `show mpls ldp bindings`, `show mpls ldp neighbor` and `show mpls forwarding-table`.
- Tech notes: "Verify MPLS Layer 3 VPN Forwarding" (layouts of the IOS XE forwarding table, the bindings and the traceroute with MPLS labels) and "MPLS FAQ For Beginners".
- RFC 3031, 3032, 5036 and 5462.

## Doubts and choices

- **LDP session protection duration.** The command reference says that without `duration` the targeted adjacency is kept for 86400 s. The IOS XE 17 configuration guide says it is kept indefinitely. No question depends on it.
- **TTL propagation keyword.** The command reference syntax is `no mpls ip propagate-ttl [forwarded | local]`, but the L3VPN tech note writes `... forward`. The questions use `forwarded`.
- **"LSPs are unidirectional"** (stated in chapter 21) is not written on any Cisco page I fetched. No question depends on it. The upstream/downstream question uses the FAQ wording instead.
- **Label retention mode.** No fetched Cisco page names the IOS XE retention mode. The question on LIB contents relies on the RFC 3031 definition of liberal retention, on Cisco outputs that show bindings from peers other than the next hop, and on the allocation-filtering page ("remote bindings ... are kept in the LIB").
- **Exhibits built from fetched layouts using the chain's addresses.** The `traceroute` exhibit follows the tech note's IOS XE output, including the `VRF info` line. The empty `show mpls ldp neighbor` output is shown as a bare prompt. The `%TCP-6-BADAUTH` line is the guide's template with its placeholders filled in. The `%LDP-5-NBRCHG ... (Disc hold timer expired)` message carries a VRF table ID, whose value for the global table I could not confirm, so it is described in prose instead.
- **MPLS MTU.** No fetched page says what happens to a labeled packet that exceeds the MPLS MTU (fragmentation or drop). The question only tests the default (MPLS MTU equals the interface MTU and includes the label stack) and the `override` rule.
- **LDP-IGP synchronization.** The guide is ambiguous about whether the IGP delays the adjacency itself. The questions rely only on the stated behaviors: maximum metric until synchronized, an indefinite wait by default when the peer is reachable, `holddown` versus `delay`, and the restrictions (OSPF/IS-IS only, no targeted sessions).
- **Topics beyond chapter 21.** These questions go past what chapter 21 covers: LDP autoconfig, LDP-IGP sync and holddown, session protection, local label allocation filtering, explicit-null `for`/`to`, TTL propagation, MPLS MTU, `ping mpls` codes, targeted-hello accept, transport address on parallel links, and `mpls ldp router-id` with and without `force`. Each was checked on the IOS XE 17 guide or the command reference. A later course pass may want to add a short paragraph on them to chapter 21.
- **Cisco command reference version.** The command reference used is the generic IOS (ios-xml) MPLS book. No IOS XE 17-only MPLS command reference was found. The commands used also appear in the IOS XE 17 configuration guide examples, except `mpls ip propagate-ttl`, `mpls mtu` and `mpls label range`, which come from the reference alone.
- **Contradictory defaults logged in `factory/cisco4-pipeline.md`** (NHRP holdtime, IP SLA jitter interval, RADIUS ports, IPv6 ACL ND permits, EIGRP auto-summary, DHCP): none is used by this batch.
