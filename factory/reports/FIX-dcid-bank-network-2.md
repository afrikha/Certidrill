# FIX-dcid-bank-network-2: correction report, questions dcid-1d- and dcid-1e- (2026-12-23)

100 questions read, 29 files changed: 7 for their content, 22 for a reference title only. Checks: `factory/validate.ts` with `--prefix dcid-1d-` (55 files) and `--prefix dcid-1e-` (45 files): 0 problem; `content:validate -- --cert dcid`: 0 problem, 0 warning. The figures of the calculation questions were recomputed: no error.

Short names used below:
- COEX: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m-default-gateway-coexistence-of-hsrp-and-vxlan-evpn.html
- VPCBGW: https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/whitepaper-c11-742114.html
- MSITE: https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/white-paper-c11-739942.html
- MS106: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m_configuring_multisite_93x.html
- SVC: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-vxlan-multi-site-and-service-node-integration.html
- FLASH: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/ucs_flashstack_vsi_m5_multipod.html
- EXTVRF: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/103x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-103x/m_configuring_external_vrf_connectivity_and_route_leaking_93x.html
- NDSYS: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/working-with-system-settings.html

## Changed files: content

- `dcid-1d-dci-legacy-gateway`: the stem now asks for the final design and gives the rule (one type of gateway for a subnet; the VXLAN leaves use the anycast gateway). Explanation and options b and c say that the papers exclude the coexistence and that NX-OS 10.6(x) describes it only during a migration. The coexistence page replaces the Multi-Site paper as a reference. COEX, VPCBGW, MSITE.
- `dcid-1d-dci-order-legacy-migration`: the stem gives the rule (one type of gateway at any time; the new VTEPs use the anycast gateway), which fixes the order of steps 2 and 3. The distractor "Run HSRP and the anycast gateway together" is replaced. The distractor on anycast border gateways next to the vPC pair is replaced too (see the next line). Reference added. VPCBGW (order of the steps), COEX, MS106 (anycast mode: Layer 3 services only).
- `dcid-1d-dci-multisite-plan-review`: line 1 rested on "a pair of vPC BGW and Anycast BGW cannot co-exist on the same site", a sentence that the guide gives only among the limits of tenant routed multicast. Line 1 is now two pairs of vPC border gateways; only one pair per site is supported. Same answer. MS106, VPCBGW.
- `dcid-1d-svc-host-routes-symmetry`: the paper makes the filter of the remote host routes optional with BGP toward the WAN and required with another protocol. The stem now says OSPF. SVC.
- `dcid-1e-dr-host-access-both-arrays`: the stem gives the deciding rule (a host reaches a volume only through the arrays to which it is connected). FLASH.
- `dcid-1e-nd-clusters-for-latency`: the explanation adds the condition of the common view: remote users configured on all the clusters. NDSYS.
- `dcid-1d-dci-provider-mtu`: full title of RFC 7348. https://www.rfc-editor.org/rfc/rfc7348

## Changed files: full page title only

- `dcid-1d-vrf-dd-added-functions`, `-vrf-handoff-other-vendor`, `-vrf-handoff-protocol`, `-vrf-leak-not-transitive`, `-vrf-missing-subinterface`, `-vrf-new-tenant-link`, `-vrf-plan-review`, `-vrf-session-count`, `-vrf-shared-capacity`: EXTVRF.
- `dcid-1d-svc-gateway-two-sites`, `-svc-hairpin-bandwidth`, `-svc-one-arm-east-west`, `-svc-perimeter-between-vrfs`, `-svc-perimeter-failover-routing`: SVC.
- `dcid-1e-dr-app-without-pause`, `dcid-1e-dr-mediator-rules`: FLASH.
- `dcid-1e-nd-cluster-lost`, `-nd-standby-cluster`, `-nd-three-buildings`: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/deploying-highly-available-services-with-cisco-nexus-dashboard_4_1.html
- `dcid-1e-nd-flow-telemetry-path`, `dcid-1e-mg-shared-uplink-load`: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/deploy-nexus-fabrics-telemetry.html
- `dcid-1e-nd-inband-candidate`: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuring-inband-management-and-out-of-band-pnp.html

## Notes of the pipeline

- HSRP and the anycast gateway: settled for the two questions, see above. COEX speaks of border nodes and border leaves, not of Multi-Site border gateways. MSITE says that its restriction applies generally to VXLAN BGP EVPN deployments, so the pages disagree: the stems give the rule.
- Split brain and distance of synchronous replication: FLASH gives the third site, the separate failure domain, the independent paths and the 5 ms limit. No question has the distance as its deciding fact.
- Number of anycast border gateways: `dcid-1d-dci-bgw-count` needs three, below both documented limits. ACI PBR with all nodes down: `dcid-1d-svc-dd-failure-behavior` names the three actions and depends on no default.
- Single view over connected clusters: confirmed by NDSYS. Secondary nodes: no question depends on when they can be added.
- Supervisor failure with OSPF, BFD during a switchover, definition of sustainability: not used in these 100 questions.

## Doubts of the Q- reports settled without a change

- `dcid-1d-qos-dcbx-mode-choice`: the PFC chapter says that the mode on supports hosts with PFC but without DCBXP, and that a failed negotiation leaves PFC disabled in auto mode. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-priority-flow-control.html
- `dcid-1d-dci-cloudsec-migration`: the page recommends clear traffic only during the migration from sites without CloudSec to sites with CloudSec. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m-configuring-cloudsec.html
- `dcid-1d-dci-vpc-bgw-peer-link`: the paper gives the same share, 50 % of the incoming traffic. VPCBGW.
- `dcid-1d-dci-bum-multicast`: multicast between the sites since 10.2(2)F, with groups that differ from those of the fabric. MS106.
- `dcid-1d-vrf-overlap-shared-service`: RFC 4364, section 1.3, accepts overlapping addresses in two VPNs only if these systems don't communicate with the common sites. https://www.rfc-editor.org/rfc/rfc4364
- `dcid-1d-svc-firewall-before-source-nat`: the answer follows from the translation stated in the stem; RFC 7239 describes the loss of the client address behind a proxy.
- `dcid-1e-sg-many-tenants`: the last part of the design guide puts the tenant VRFs on the leaves, the Layer 3 VNI under the VRF, and no VRF configuration on the spines. https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-vxlan-bgp-evpn-design-and-implementation-guide.html
- `dcid-1e-sg-shared-internet-exit`: the page describes the leaking with the default VRF on the border node. EXTVRF.
- `dcid-1e-sg-order-gpo-introduction`: template, then reload, then the function, and a VRF unenforced by default. https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/securing-datacenters-with-microsegmentation-and-vxlan-gpo.html

## Close pairs (inside 1d and 1e)

No pair with the same decision and the same facts. Opposite results, each with its reason in the stem: `dci-bum-multicast` and `dci-mixed-bum-underlay` (own multicast network, unicast-only provider); `dci-stretched-fabric-fits` and `dci-vtep-scale` (one failure domain accepted, limit of the leaf); `mg-inband-is-enough` and `mg-path-after-routing-error`; `nd-three-buildings` and `nd-standby-cluster`. Pairs with 1a, 1b and 1c: left to the other agent.

## Not confirmed / left as is

- `dcid-1d-vrf-dd-added-functions`: BFD and the firewall have no dedicated reference in the file (two at most). RFC 5880 confirms the fast detection of a failed path, and the design guide the firewall between tenants.
- `dcid-1e-dr-io-suspension`: the two separate links in the explanation are design advice; they don't decide the answer.
- `dcid-1e-mg-*`: the scope of the console and the dependencies on production are design reasoning on facts given in the stem or exhibit.
- `dcid-1e-nd-one-console`: the scope of Intersight and Catalyst Center in the wrong options is general knowledge.
- Pages not opened again, because no doubt concerned them: ACI PBR paper, ACI contract guide, ESG guide, ACI Multi-Site paper, AI/ML blueprint, RoCE over VXLAN paper, MACsec chapter, Layer 3 virtualization chapter, out-of-band paper, vPC guide, Nexus Dashboard deployment guide and connecting clusters page, NIST publications. Their titles were not checked again either.
- WebFetch gives extracts, not the full text. Read up to character 100,000 only: MS106, FLASH, NDSYS, GPO paper, high availability paper. SVC: 0 to 200,000 of 313,000.

## Priority for the human review

- `dcid-1d-dci-legacy-gateway` and `dcid-1d-dci-order-legacy-migration`: the papers exclude the coexistence of HSRP and the anycast gateway, the 10.6(x) guide describes it for a migration. The stems give the rule, so the answers don't depend on it, but the explanations mention both.

## Chapter to complete / correct

- `110-interconnection-vxlan-evpn`, section `border-gateways`, sentence "The two types can't coexist in one site.": the 10.6(x) guide gives this limit in its section on tenant routed multicast (TRM) with Multi-Site; no general sentence was found in the parts read. Attribute it to TRM, or write only that a site has one pair of vPC border gateways at most. Source: MS106.
- `16-endpoint-ip-mobility`, section `ingress`: the filter of the host routes learned from the other site is optional when BGP is used toward the WAN, and required with another protocol. Source: SVC.
- HSRP sentences of chapters 16 and 110: already reported by QZ-dcid-16.

## Access

Each www.cisco.com page was fetched alone in its message. No refusal, no instruction addressed to an AI, no git command, no sub-agent. Private files only in the scratch folder.
