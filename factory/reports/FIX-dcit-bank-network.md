# FIX-dcit-bank-network: correction pass, DCIT bank, domain `network` (2026-12-23)

171 questions read (54 in 1a, 57 in 1b, 60 in 1c), 14 files changed. `CERT=dcit npx tsx factory/validate.ts --prefix dcit-1a-`, `-1b-`, `-1c-`: 0 problem. `npm run -s content:validate -- --cert dcit`: 0 problem, 0 warning.

## Files changed (`content/dcit/questions/network/`)

Short names: **IF-vPC** = https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-106x/m_configuring_vpcs_9x.html ; **PIM** = https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/multicast/cisco-nexus-9000-series-nx-os-multicast-routing-configuration-guide-106x/m-configuring-pim-and-pimm6.html ; **TS-vPC** = https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/troubleshooting/cisco-nexus-9000-series-nx-os-troubleshooting-guide-106x/m-troubleshooting-vpcs.html

- `dcit-1b-vpc-delay-restore-routing`: no longer rests on a default. The exhibit shows the running value (`Delay-restore status : Timer is off.(timeout = 30s)`, the line printed in note 218333); "default timers" and "default value" removed. https://www.cisco.com/c/en/us/support/docs/switches/nexus-9000-series-switches/218333-understand-and-configure-nexus-9000-vpc.html
- `dcit-1b-vpc-sequential-failure`: the explanation of option d no longer gives a default for delay restore. The right answer is confirmed: "The auto-recovery feature is not enabled by default on Cisco Nexus 9000 Switches", takeover after three consecutive lost keepalives with the peer link down. IF-vPC
- `dcit-1b-vpc-pim-over-vpc-router`: the symptom is now the documented one, dropped multicast packets (a PIM adjacency between a vPC VLAN SVI and a downstream device is not supported and "this configuration can result in dropped multicast packets"; use a Layer 3 interface). Second reference replaced by the PIM guide. PIM ; confirmed by IF-vPC ("you must establish peering over dedicated Layer 3 links") and note 217274.
- `dcit-1b-vpc-order-replacement`: the stem now gives the rule that puts the vPC member ports before the orphan ports; the note lists them in this order, but as one step. Note 218333.
- `dcit-1b-lacp-force-speed-difference`: explanations a and b no longer claim that `force` accepts VLAN differences, which the guide doesn't say. They say that these settings aren't among those that must match (speed, duplex, flow control). https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-106x/m_configuring_port_channels_93x.html
- `dcit-1b-evpn-new-l3vni-restart`: wording aligned with the guide ("Do not use shut or no shut on interface vni"; on the VRF, the action applies to the L3VNI). Answer confirmed. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m_configuring_vxlan_bgp_evpn.html
- `dcit-1a-pim-ssm-range-overlap`: `ip pim ssm range` with one prefix; the guide's syntax shows a single prefix after `range`. PIM
- `dcit-1c-fw-stale-remote-entry`: Enforce Subnet Check prevents this case only if the bridge domain subnet of the address is removed too; the explanation said it without this condition. https://www.cisco.com/c/en/us/products/collateral/networking/cloud-networking/application-centric-infrastructure/fabric-endpoint-learning-wp.html
- Full page title of the reference (it lacked the guide and the release), TS-vPC: `dcit-1b-vpc-bridge-assurance-member`, `dcit-1b-vpc-keepalive-default-vrf`, `dcit-1b-vpc-keepalive-vlan-errors`, `dcit-1b-vpc-number-differs`, `dcit-1b-vpc-physical-mac-gateway`, `dcit-1b-vpc-vlan-missing-peer-link`.

## Orchestrator notes, settled

- **Delay restore, 30 or 240 seconds**: the 10.6(x) vPC chapter (read in two parts) gives no default for `delay restore`. The 240 seconds in this chapter are the default of `auto-recovery reload-delay` (240 to 3600). Note 218333 prints 30 seconds in its lab outputs without calling it a default. A search summary attributes a default of 30 seconds to older command references, which were not opened. No question of this domain depends on the default any more.
- **Auto-recovery**: not enabled by default on Nexus 9000, confirmed (IF-vPC).
- **PIM through a vPC**: settled, see above.
- **F0467**: no question depends on whether the VLAN stays deployed. `ap-validation-after-reload` shows the port, `ap-validation-advice` says in the stem that the traffic works.

## Doubts of the Q- reports, confirmed without a change

- `acidiag touch clean` keeps the setup values ("removes all policy data while retaining the APIC network configuration"), `touch setup` removes them: note 218036, https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/218036-troubleshoot-aci-fabric-discovery-devi.html . Wrong pod ID, relay per APIC and leaf needed by a remote spine: note 218038.
- `peer-switch` and the second trunk, OSPF in EXSTART over a vPC, order `peer-gateway` then `layer3 peer-router`: note 217274. `vpc orphan-ports suspend` on a port channel, not on a member: IF-vPC.
- Anycast gateway SVI without routing adjacencies, ARP suppression, 5 moves in 180 seconds, `set ip next-hop unchanged`, `disable-peer-as-check`, `allowas-in`: VXLAN guide 10.6(x).
- `ip mroute` routes serve only the RPF check, with a default preference of 1; `spt-threshold infinity` creates only (\*,G) state: PIM.
- Close pairs compared, different facts and decisions, left as is: `bgp-allowas-in-leaf` / `evpn-ebgp-shared-as` (in the first one, the spine already advertises the route); `ospf-vpc-routed-peer` / `vpc-pim-over-vpc-router`; `hsrp-two-virtual-macs` / `hsrp-two-active-remaining-causes`; `vm-immediacy-table` / `vm-on-demand-no-vm`; `tn-dd-evidence-cause` / `tn-preferred-group-excluded` (one target of the matching question uses the same evidence).
- Subnets, prefixes, priorities, ping sizes, state bits, fabric encapsulation and CRC totals recomputed: correct.

## Not confirmed / left as is

- `pim-ssm-range-overlap`: no page describes a range that is both in the RP group list and in the SSM range. The stem gives the effect, and the groups outside the SSM range work with the same RP.
- Doubts of the Q- reports not listed here were not opened again: in those questions, the stem or the exhibit already gives the deciding fact (`ospf-table-map-filter`, `vrrp-interval-difference`, `ap-port-local-same-bd`, `tn-reverse-filter-ports`, `ex-transit-route-tag`), or a page read by the author gives it.
- Exhibits are built by hand from documented layouts, with fictional values.
- ACI notes 218031, 218032, 218029 and 218030 are based on ACI 4.x.

## Priority for the human review

- `dcit-1a-pim-ssm-range-overlap`: the precedence of the SSM range over the RP mapping is not written on the pages read; the answer rests on the evidence in the question.
- `dcit-1c-fw-stale-remote-entry`: the white paper gives this case and its effect (traffic sent to the wrong leaf), but the part read doesn't state the lookup order named in option c.

## Chapter to complete / correct

- `13-pim-fhrp` or `15-vpc`, to add: a router behind a vPC can't be a PIM neighbor of the vPC VLAN interfaces, which can drop multicast packets; use routed links. PIM
- `19-aci-packet-forwarding`, if Enforce Subnet Check is presented against stale entries after a move behind an L3Out: add the condition above (white paper, scenario 2).

## Access

Each www.cisco.com fetch was alone in its message. The answers are extracts, not full text. No refusal, no instruction addressed to an AI. No git command, no sub-agent.
