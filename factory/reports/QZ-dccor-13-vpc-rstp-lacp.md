# QZ-dccor-13-vpc-rstp-lacp — end-of-chapter quiz, DCCOR chapter 13 (vPC, Rapid PVST+/MST, LACP)

File: `content/dccor/quizzes/13-vpc-rstp-lacp.yaml`, 10 questions `dccor-qz-13-01` to `-10`, objective 1.2.1, English only, all `draft`.
Check: `npx tsx factory/check-quiz.ts dccor 13-vpc-rstp-lacp` → 0 problem(s), 0 warning(s), before and after the candidate reread.

| # | Type | Diff. | Decision tested |
|---|---|---|---|
| 1 | single | 1 | `channel-group 30` without mode = static on, which does not bundle with LACP active |
| 2 | single | 1 | vPC role election: lower role priority wins over lower MAC |
| 3 | single | 2 | Bridge Assurance on one side only: make the far end a network port |
| 4 | single | 2 | `delay restore` against drops while routing converges after a peer reload |
| 5 | single | 2 | VLAN created on one peer only: that VLAN is suspended, the vPC stays up |
| 6 | dragdrop | 3 | Must-be-identical vs should-be-identical settings (Root/Loop Guard vs BPDU Guard, native VLAN, port priority, DHCP snooping) |
| 7 | single | 3 | Config exhibit: keepalive SVI whose VLAN is carried on the peer link |
| 8 | ordering | 3 | Primary power loss: peer link down → hold-timeout → timeout without keepalive → secondary becomes primary |
| 9 | multi (2) | 3 | Router peering over vPC: `layer3 peer-router` for unicast, dedicated L3 links for PIM |
| 10 | multi (2) | 3 | MST region change on the primary: per-VLAN check not applicable to MST, graceful check suspends the secondary's vPC links |

No overlap with the 25 mock-exam questions of 1.2.1 (`dccor-1a-*`): their decisions (LACP mode pairs, force, min-links, suspend-individual, MST revision, path cost long, root primary, BPDU guard per port, network port on a host, auto-recovery, MTU mismatch with graceful check, keepalive role, peer-link failure with keepalive up, orphan suspend, peer-gateway, peer-switch priority, role preempt, system priority, setup ordering) are not reused with the same answer.

## Sources fetched (2026-12-15, Nexus 9000 NX-OS 10.6(x))

- Interfaces guide, Configuring vPCs (m_configuring_vpcs_9x.html) — WebFetch and full download.
- Interfaces guide, Configuring Port Channels (m_configuring_port_channels_93x.html).
- Layer 2 Switching guide, Configuring STP Extensions (m-configuring-stp-extensions.html) and Configuring MST (m-configuring-mst.html).
- Unicast Routing guide, Configure Layer 3 virtualization (read only, not cited; no question kept on it).

## Doubts and points to check on review

- Q8: the chapter names the hold-timeout and timeout only in its failure table ("After the hold-timeout and timeout"); the order and the meaning of each timer come from the vPC guide. The question gives no timer values (3 s and 5 s are not in the chapter).
- Q9: the vPC guide says the direct peering model "requires configuring layer3 peer-router command as part of the vPC domain" and logs a syslog when peer-gateway and layer3 peer-router are not on both peers; it does not say that peer-gateway is a prerequisite of layer3 peer-router, so no option rests on that. The stem states that peer-gateway is already configured.
- Q10: that a global type 1 mismatch (MST region) suspends all vPC links of the secondary, and not only some, is inferred from the graceful consistency check text ("suspends only the links on the secondary peer device") and from the per-VLAN check not applying to MST VLANs; the guide does not describe an MST region mismatch case explicitly.
- Q5: rests on the guide's sentence "Those VLANs configured on only one device of the vPC Peer-Link do not pass traffic using the vPC or vPC Peer-Link... or the VLAN will be suspended" (listed under the should-be-identical VLAN interface item).
- Q7: the question does not claim the proposed domain would come up or describe its exact failure: the guide also says the peer link cannot come up before the keepalive, which makes the real behavior of a keepalive carried on the peer link unclear. The answer rests only on "Do not use the vPC Peer-Link itself to send and receive vPC peer-keepalive messages".
- The guide writes the delay restore option as `interfaces-vlan`, the chapter as `interface-vlan`; Q4 uses only `delay restore` without an option or value (no range or default given in prose).
- Port-channel guide: "When an LACP attempts to negotiate with an interface in the on state, it ... becomes an individual link", while the chapter says LACP ports without PDUs are suspended (suspend-individual default). Q1 only says that no port channel forms.
- vPC guide: "Port-channel mode: on, off, or active (port-channel mode can, however, be active/passive on each side of the vPC peer)" is ambiguous; not used.
- vPC guide: the Dual Active Detection Status field of `show vpc role` changed meaning in 10.5(5) (1 = member ports shut down before, 1 = dual-active after); no exhibit uses it.
- No command-output exhibit in this quiz; the only exhibit (Q7) is a configuration.

## Chapter remarks (no edit made)

- Chapter 13 is consistent with the fetched pages for every fact used. It could mention that a VLAN created on one peer only passes no traffic on the vPC or the peer link (it says "suspended on the vPC") and the hold-timeout/timeout order, which Q8 uses.
