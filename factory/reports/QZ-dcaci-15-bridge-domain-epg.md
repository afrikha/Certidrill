# QZ-dcaci-15-bridge-domain-epg — end-of-chapter quiz, DCACI chapter 15

File: `content/dcaci/quizzes/15-bridge-domain-epg.yaml`, 10 questions `dcaci-qz-15-01` to `-10`, English only, all `draft`. Objectives: 1.6.4 = 5 (01, 03, 05, 06, 08), 1.6.5 = 5 (02, 04, 07, 09, 10).
Check (2026-12-22): `npx tsx factory/check-quiz.ts dcaci 15-bridge-domain-epg` → 1 quiz file, 0 problem(s), 0 warning(s). Subnet arithmetic recomputed with a script; the JSON exhibit parses.

## Layout

| # | Diff. | Type | Decision tested |
|---|---|---|---|
| 1 | 1 | single | Subnet = gateway address with its mask (last usable address of a /22) |
| 2 | 1 | single | Contract rules compare class IDs |
| 3 | 2 | single | More addresses for the same EPG: second subnet on the bridge domain |
| 4 | 2 | single | Network-centric first phase in an enforced VRF |
| 5 | 2 | dragdrop | Values of `scope`, combinations included |
| 6 | 3 | multi (3 of 6) | Three corrections in an `fvBD` payload |
| 7 | 3 | dragdrop (reuse) | Unicast, broadcast, isolation and preferred group: delivered or not |
| 8 | 3 | single | Roles of the bridge domain subnet and of the provider EPG subnet |
| 9 | 3 | multi (2 of 5) | Effects of Shutdown EPG, leaf by leaf |
| 10 | 3 | single | Four designs: mask, VLAN scope, VLAN reuse, flooding scope |

## Mock-exam overlap

The bank questions of 1.6.4 and 1.6.5 were read. The closest ones, other objectives included:

- 3 and `dcaci-1c-bd-dhcp-primary-subnet`: choice of the solution, against its effect on DHCP.
- 6 and `dcaci-3d-payload-two-changes`: the change of `scope` to `public` is common; routing and the mask are not.
- 7 and `dcaci-1c-ctr-preferred-group-members`: the quiz adds broadcast frames, isolation and the bridge domain limit.
- 9 and `dcaci-3b-epg-shutdown`: consequences on the leafs, against the choice of the option.
- 10 and `dcaci-3b-port-local-conditions`: Port Local is only one of the wrong designs.

## Sources

Pages of cisco.com downloaded in full with curl on 2026-12-22 and searched as text: ACI Design Guide, Contract Guide, Layer 2 guide 6.2(x) (bridge domains and subnets), Fundamentals 6.2(x) (policy model). Ansible `aci_bd_subnet`: also read with WebFetch (scope and `no_gw`). The Contract Guide address now redirects to `/c/en/us/products/collateral/networking/cloud-networking/application-centric-infrastructure/contract-guide.html`; the quiz keeps the address used by the bank.

## Doubtful points avoided

No answer depends on: bridge domain defaults, F0467 and VLAN deployment, IGMP querier, proxy ARP with isolation, IP learning without a subnet, Flood mode with ARP Flooding disabled, external EPGs in an ESG.

## Not confirmed

- Question 9: the Design Guide says that a shutdown removes the VLANs and policy entries, and that the gateway stays when other EPGs of the bridge domain are active. The removal of the gateway from a leaf without any other EPG of the bridge domain is deduced from this and from the rule that the gateway exists where the bridge domain is present.
- Question 8: the loss of the gateway is deduced from the roles of the two subnets; no Cisco page shows this incident.
- Question 10: Design 3 is allowed by the VLAN mapping rules, but Cisco recommends unique VLANs per EPG in a bridge domain. The explanation says so.
- Exhibits are written for the quiz; the payload was not posted to an APIC.

## Chapter 15, points to check (not edited)

- No error found. The gap on the IGMP querier listed in `FIX-dcaci-bank-infrastructure.md` is still open.
- "EPG and VLAN mapping rules", last paragraph: EPGs of one bridge domain that reuse a VLAN on different leafs share the flood domain for BPDUs (correct); the Design Guide adds that they also share the broadcast domain, as all EPGs of the bridge domain do.
- No error found in the bank questions of 1.6.4 and 1.6.5.
