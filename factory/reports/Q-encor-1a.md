# Q-encor-1a — questions, encor, objectives 1.1.1, 1.1.2, 1.2.1

63 standalone questions in `content/encor/questions/architecture/`, prefix `encor-1a-`, English only (`{ en: … }`, no `fr` key), all `status: draft`.

- Per objective: 21 for 1.1.1 (enterprise network design), 21 for 1.1.2 (high availability), 21 for 1.2.1 (Catalyst SD-WAN control and data planes). SD-WAN files use the prefix `encor-1a-sdwan-`.
- Types: single 46, multi 11 ("(Choose two.)", no scoring NOTE), dragdrop 4, ordering 2.
- Difficulty: 16 easy, 31 medium, 16 hard. Per objective: 1.1.1 is 5/11/5, 1.1.2 is 6/10/5, 1.2.1 is 5/10/6.
- Correct option of the singles: a 11, b 13, c 12, d 10. After a length check, the correct option is the longest one in 13 of 57 single and multi questions.
- 20 questions have an exhibit (4 in 1.1.1, 8 in 1.1.2, 8 in 1.2.1). Output exhibits use layouts seen on the fetched pages: `show redundancy states`, the StackWise Virtual DAD messages, `show standby`, `show sdwan bfd sessions` and `show sdwan omp peers`. The others are configurations, technician notes, design notes or a firewall request.
- Check: `CERT=encor npx tsx factory/validate.ts --prefix encor-1a-` gives 63 files, 0 problem(s). `npm run -s content:validate -- --cert encor --prefix encor-1a-` gives 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-08)

Exam facts come from `factory/profiles/encor.md`, `factory/sources/cisco/350-401-v1.2.txt` and `factory/reports/R-cisco-6.md`. They were not fetched again.

- Design Zone - Enterprise Campus 3.0 Architecture: Overview and Framework
- Design Zone - Campus LAN and Wireless LAN Solution Design Guide
- Design Zone - Software-Defined Access
- Cisco Application Centric Infrastructure (ACI) Design Guide (spine-leaf rules)
- What is Hybrid Cloud? / What is Cloud Computing? - Cloud Computing Definition (cisco.com Learn pages)
- Meraki Cloud Architecture (documentation.meraki.com)
- Catalyst 9300 IOS XE 17.15.x guides:
  - Configuring Nonstop Forwarding with Stateful Switchover
  - Configuring HSRP
  - Configuring GLBP
  - VRRPv3 Protocol Support
- High Availability Configuration Guide, Cisco IOS XE 17 - Configuring Stateful Switchover
- Catalyst 9500 IOS XE 17.15.x - Configuring Cisco StackWise Virtual
- Upgrade Catalyst 9300 Switches (ISSU not supported on the 9300; FSU/xFSU instead)
- RFC 5798 (VRRPv3)
- Design Zone for Branch/WAN - Cisco Catalyst SD-WAN Design Guide
- Cisco Catalyst SD-WAN Getting Started Guide 17.x:
  - The Cisco Catalyst SD-WAN Solution
  - Overlay Network Bring-Up Process
- Cisco IOS XE Catalyst SD-WAN Qualified Command Reference - Troubleshooting Commands

## Doubts and choices

- **Campus guides are older than the product names.** The Campus 3.0 and Campus LAN guides predate Catalyst Center and still say DNA Center or describe VSS. The questions use the current names. In `svl-keep-stp`, the advice to keep spanning tree as a safety net comes from the VSS-era Campus 3.0 text and the Campus LAN guide; it is applied to StackWise Virtual.
- **HSRP with NSF/SSO.** The Catalyst 9300 NSF/SSO chapter says that HSRP is not supported with NSF SSO. The HSRP chapter describes SSO-aware HSRP as enabled by default. No question depends on this point.
- **Unverified points (the first two are avoided):**
  - the GLBP default load-balancing method;
  - the `mode rpr` keyword on Catalyst 9000;
  - the claim that HSRP is Cisco-proprietary. The explanations of `fhrp-multivendor` still call HSRP, MHSRP and GLBP "a Cisco protocol" without quoting a fetched page. The correct answer rests on VRRPv3 being the IETF standard (RFC 5798).
- **Reference title with a double space.** The real title of the IOS XE 17 SSO guide has two spaces before the dash. I wrote it with one.
- **Spine-leaf.** The generic spine-leaf white paper URL redirects to a Nexus 7000 page. The leaf-to-every-spine and no spine-spine or leaf-leaf rules therefore come from the ACI design guide.
- **Legacy names in output.** `show sdwan omp peers` prints the TYPE `vsmart` for the SD-WAN Controllers. The explanation says so. Everywhere else the text uses Manager, Controller, Validator and Catalyst Center, with "formerly" for the old names.
- **OMP administrative distance.** The SD-WAN design guide gives 250 on vEdge and 251 on IOS XE SD-WAN routers. `sdwan-omp-admin-distance` uses 251 and says "IOS XE".
- **Overlap with encor-1b (1.2.2 SD-WAN benefits and limits):**
  - 1b already covers OMP graceful restart (`encor-1b-sdwan-controllers-lost`), IKE-less keys, the restrict keyword, service VPN segmentation, the bring-up order and the HA counts.
  - I dropped my planned questions on graceful restart, data-plane keys and restrict, and replaced them with Staging state, OMP default redistribution and Validator FQDN redundancy.
  - Some distractors still mention site ID or restrict. `sdwan-multi-edge-connections` is close to option a of `encor-1b-sdwan-ha-two` (two Controllers per router), but it asks about connections per transport and the single Manager connection.
- **`sdwan-carrier-nat`.** The design notes say "same carrier setting on both routers" without naming the default keyword value, which I did not verify. The stem rules out changing the colors, because a public color would also fix the tunnel.
- **`sdwan-omp-peers`.** The R/I/S values 7/7/3 and 7/0/3 are copied from the reference example. No option depends on them.
