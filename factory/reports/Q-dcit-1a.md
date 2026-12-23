# Q-dcit-1a: 54 questions, DCIT, domain `network` (2026-12-23)

Files: `content/dcit/questions/network/dcit-1a-*.yaml`. `CERT=dcit npx tsx factory/validate.ts --prefix dcit-1a-`: 54 files, 0 problem.

| Objective | 1.1.1 | 1.1.2 | 1.1.3 | 1.1.4 | 1.2.1 |
|---|---|---|---|---|---|
| Questions | 12 | 12 | 10 | 10 | 10 |

- Types: single 39, multi 9, dragdrop 4, ordering 2. Difficulty: 13 easy, 26 medium, 15 hard. 31 questions have an exhibit (more than the third asked: most stems need a configuration as evidence).
- Right answers of the `single` questions: a 11, b 9, c 10, d 9. The right answer is the longest option, ties included, in 12 of 39.

## Sources read on 2026-12-23

- www.cisco.com, with WebFetch, which returns extracts and summaries, not full text: NX-OS 10.6(x) OSPFv2, OSPFv3, BGP, HSRP, VRRP, PIM, Rapid PVST+, STP extensions; troubleshooting STP 10.6(x); system messages 10.6(1)F (HSRP and STP parts) and routing messages 10.2(2)F; advanced BGP 10.2(x); IGMP 10.5(x); notes 116422, 116377, 214619, 217274, 220604, 225888.
- RFC 2281, 2328, 2385, 3768, 4271, 4486, 4610, with curl from rfc-editor.org (sections used, not the full text).
- No page refused access, and no page contained an instruction addressed to an AI. No git command, no sub-agent.
- **Rule slip, three times**: a www.cisco.com WebFetch was sent in the same message as a local shell command (which also read rfc-editor.org in two cases): note 214619, note 217274 and the Rapid PVST+ guide. All the other www.cisco.com fetches were alone. No effect on the facts.

## Doubts

- **Exhibits are built by hand** from documented layouts and message formats, with fictional values. No output was captured on a switch. HSRP, VRRP and Auto-RP evidence is given as configuration, log or table, because no page read prints the outputs.
- `ospf-self-lsa-duplicate`: the message explanation gives two causes (duplicate router ID, returning router). The stem excludes the second. That the two switches aren't neighbors, so no DUPRID appears, follows from the protocol, not from a sentence of a page.
- `ospf-table-map-filter`: the guide says that a table map filters routes before the RIB. The extract doesn't say that the LSA stays in the database; the stem gives this fact.
- `pim-ssm-range-overlap`: no page read describes a group range that is both in the RP group list and in the SSM range. The stem gives the effect (no shared tree).
- `pim-static-rpf-route`: the guide says that `ip mroute` routes are used for the RPF check only. The exhibit shows the result, so the answer doesn't depend on a preference rule.
- `vrrp-interval-difference`: the discard comes from RFC 3768. The NX-OS guide doesn't say it, so the stem states that the switches follow the RFC.
- `bgp-tcp-before-open`: the silent drop with a wrong MD5 password comes from RFC 2385.
- `ospf-vpc-routed-peer` and `bgp-allowas-in-leaf` are close to two questions of batch 1b (`vpc-pim-over-vpc-router`, `evpn-ebgp-shared-as`): compared, the decisions differ (OSPF symptom instead of PIM support; which side blocks the route instead of the pair of commands).
- Some decisions are also in worked cases of the course, with other evidence: HSRP versions, PIM on one ECMP link, BGP and MTU, Bridge Assurance (both fixes).

## Chapter to complete / correct

- `12-mp-bgp`, section `bgp-missing-routes`, worked case "a next hop that nobody knows": the table says that LEAF-1 has "One internal path, next hop 203.0.113.1, not selected as best", received through SPINE-1. The text says that the subnet isn't in OSPF, so SPINE-1 can't resolve this next hop either. An unresolvable path is excluded from the selection and isn't advertised, so LEAF-1 wouldn't receive it (RFC 4271, 9.1.2 and 9.1.2.1, https://www.rfc-editor.org/rfc/rfc4271.txt). Move the check to SPINE-1, as question `bgp-next-hop-reflector` does. The sentence "The path arrived, so the session, the reflection and the policies are correct" changes too.
- `13-pim-fhrp`, section `vrrp-vpc`, sentence "The owner of the address (priority 255) drops packets sent to the virtual IP itself": the 10.6(x) guide speaks of the VRRP **primary**, not of the owner ("Use the secondary option to the virtual IP address to accept these packets when the local router is the VRRP primary."), https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m_configuring_vrrp.html . The same page says that packets for the virtual IP on a VLAN interface terminate on the primary, ping included on a routed port. The two statements are hard to reconcile: no question depends on it.
- `13-pim-fhrp`, to add: VRRP interface tracking replaces the priority with the value of the `track` command, while HSRP subtracts a decrement (same VRRP page); `HSRP_ENGINE-4-DUPADDR` (https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/system-messages/n9k-syslogs-10-6-1-f.html); `ip mroute`, `ip igmp access-group` and `ip pim spt-threshold infinity` as causes or normal findings (PIM and IGMP guides).
- `12-mp-bgp`, to add: `bestpath as-path multipath-relax` when the spines have different AS numbers (advanced BGP guide 10.2(x)).
- `11-method-ospf`, to add: `OSPF-4-SELF_LSA` for a duplicate router ID between switches that aren't neighbors (routing messages 10.2(2)F).
- `14-rapid-pvst-lacp`, to add: loop guard blocks a whole port channel when the member that carries the BPDUs is unidirectional; PVST simulation disabled (STP extensions 10.6(x)). The STP messages, which C-dcit-2 took from a Nexus 5600 reference, are in the Nexus 9000 10.6(1)F reference.
