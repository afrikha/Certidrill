# Q-dcit-1b — QUESTIONS, DCIT (300-615 v1.2), domain network, English only (2026-12-23)

57 questions in `content/dcit/questions/network/`, prefix `dcit-1b-`. `CERT=dcit npx tsx factory/validate.ts --prefix dcit-1b-`: 0 problem.

| | Count |
|---|---|
| Objectives | 1.2.2: 10; 1.2.3: 16; 1.3.1: 21; 1.4.1: 10 |
| Types | single 41, multi 10, dragdrop 4, ordering 2 |
| Difficulty | easy 12, medium 31, hard 14 |
| Questions with an exhibit | 43 |
| Correct answer = longest option (single) | 9 of 41 |
| Position of the correct answer (single) | a 11, b 10, c 10, d 10 |

## Pages read (WebFetch, extracts)

- LACP: note 221051 (state bits, LAG ID, counters, Ethanalyzer); Interfaces guide 10.6(x), port channels (both parts). Note 118851 (LACPDU tagged with VLAN 0) read and not used: fixed in old releases.
- vPC: troubleshooting guide 10.6(x), vPC chapter; Interfaces guide 10.6(x), vPC chapter (both parts); notes 217989, 218333, 217274, 116187.
- VXLAN EVPN: note 118978 (symptom table, layouts of the show commands); VXLAN guide 10.6(x), BGP EVPN chapter (both parts) and "Configure VXLAN" (first 100,000 characters).
- ACI: notes 218031 and 218038 (Multi-Pod discovery).

Each www.cisco.com fetch was alone in its message. Two guessed or stale addresses answered 404 (first tries for 221051 and 218333) and were replaced by the addresses found by search. No page refused access, none addressed an instruction to an AI. No git command, no sub-agent.

## Doubts

1. **`show discoveryissues`**: the exhibits of `aci-check05-remote-pod` summarize the checks in a table. The line of `aci-leaf-no-spine-adjacency` uses the texts of note 218031; its spacing is built by hand.
2. **`acidiag`, ACI notes**: 218031 and 218038 are based on ACI 4.x. No 6.x edition was found.
3. **`acidiag touch clean` keeps the setup values** (wrong option of `aci-apic3-wrong-pod-id`): from chapter 17, not read again today. Note 218038 confirms the right answer, `acidiag touch setup` then `acidiag reboot`.
4. **New L3VNI mode** (`evpn-new-l3vni-restart`): the sentence that forbids shut / no shut on `interface vni` and moves it to the VRF was read in a search extract of the 10.6(x) page and in a shorter form in the fetch.
5. **Next hop replaced by an eBGP spine** (`evpn-ebgp-next-hop`): the guide gives the route map with `set ip next-hop unchanged`; the replacement itself is standard eBGP behavior. The exhibit is an extract built from the layout of chapter 16.
6. **NVE mismatch on a vPC pair**: the pages do not say which peer suspends its VNIs. The question says "on one peer".
7. **`lacp max-bundle`**: the guide gives 32 as default in one place and 16 in another. No question uses the default.
8. **PIM over a vPC** (`vpc-pim-over-vpc-router`): note 217274 and the 10.6(x) guide say that it is not supported with `layer3 peer-router`. They do not describe a symptom, so the stem only says that multicast is not reliable.
9. **Order of a switch replacement** (`vpc-order-replacement`): order of note 218333. The note also places the Layer 3 interfaces last; they are not in the list of steps.

Points avoided: number of the NVE hold-down time, dual-active after keepalive then peer link, display of non-imported routes on a leaf, F0467, `advertise l2vpn evpn`, meaning of the dual-active detection status (it changes with 10.5(5)).

## Overlaps to know

DCCOR and DCACI already test the basic effects (peer link failure, orphan ports, graceful check, `peer-gateway` configuration, send-community, anycast gateway MAC, infra VLAN mismatch, APIC cabling). This batch starts from evidence and takes other decisions. The batch `dcit-1a-` arrived while this one was being written: a question on OSPF in EXSTART over a vPC was replaced (same decision as `dcit-1a-ospf-vpc-routed-peer`) by `vpc-pim-over-vpc-router`. To compare in the correction pass: `evpn-ebgp-shared-as` (two commands, EVPN) with `dcit-1a-bgp-allowas-in-leaf` (one command, IPv4). `dcit-1c-` was not there yet.

## Chapter to complete / correct

- `14-rapid-pvst-lacp`, section `lacp-symptoms`. Sentence: "**State bits.** A bundled port shows state `0x3d`: synchronization, collecting and distributing are set." Add the meaning of the other bits: activity (0x01), timeout (0x02), aggregation (0x04), defaulted (0x40), expired (0x80). Source: https://www.cisco.com/c/en/us/support/docs/lan-switching/link-aggregation-control-protocol-lacp-8023ad/221051-troubleshoot-link-aggregation-control-pr.html
- `14-rapid-pvst-lacp`, same section. Not in the chapter: graceful convergence is to be disabled with a neighbor that is not a Nexus switch; the port channel must be shut down before this command and before `lacp suspend-individual`; a higher `lacp port-priority` value is less preferred. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-106x/m_configuring_port_channels_93x.html
- `15-vpc`, section `vpc-failures`. Sentence: "`auto-recovery`: after 240 seconds by default, the vPCs come up alone". Add the second case: peer link lost, then the primary dies; the secondary takes over after three lost keepalives, only with `auto-recovery`. Sources: https://www.cisco.com/c/en/us/support/docs/switches/nexus-7000-series-switches/116187-configure-vpc-00.html and the vPC chapter of the Interfaces guide 10.6(x).
- `15-vpc`, same section. The SVIs of the secondary after a peer link loss (doubt 8 of C-dcit-2) are confirmed by the 10.6(x) guide: "If a vPC Peer-Link fails, the system brings down associated VLAN interfaces on the secondary vPC peer device." Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-106x/m_configuring_vpcs_9x.html
- `15-vpc`, section `vpc-orphan-gateway`. Sentence: "`vpc orphan-ports suspend` on the port: the secondary shuts it with its vPCs". Add: on the port channel, not on one of its members (same guide). Also missing: the symptom of a router over a vPC (OSPF in EXSTART, TTL of 1) and `peer-switch` with equal priorities on non-vPC VLANs, which blocks the second trunk. Source: https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/nx-os-software/217274-understand-virtual-port-channel-vpc-en.html
- `16-vxlan-evpn`, section `evpn-underlay-sessions`. Table row "Same symptom with eBGP": add the case where the routes arrive with the spine as next hop; the spine needs a route map with `set ip next-hop unchanged`. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m_configuring_vxlan_bgp_evpn.html
- `16-vxlan-evpn`, section `evpn-l3vni`. Not in the chapter: routing protocol adjacencies on anycast gateway SVIs are not supported (same page).
- `17-aci-discovery-access-policies`, section `discovery-symptoms`. Not in the chapter: Multi-Pod discovery (one DHCP relay address per APIC on the IPN, a remote spine needs a leaf with LLDP, wrong `podId` on an APIC). Source: https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/218038-troubleshoot-aci-fabric-discovery-mult.html
