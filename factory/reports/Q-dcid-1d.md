# Q-dcid-1d — question report (2026-12-23)

55 questions in `content/dcid/questions/network/`, prefix `dcid-1d-`: 1.4.4 = 11 (`svc-*`), 1.4.5 = 11 (`vrf-*`), 1.5.1 = 15 (`qos-*`), 1.6.1 = 18 (`dci-*`). Types: single 40, multi 9, dragdrop 4, ordering 2. Difficulty: 14 easy, 27 medium, 14 hard. 17 questions have an exhibit. The correct option is the longest in 4 of 40 `single` questions.

Check: `CERT=dcid npx tsx factory/validate.ts --prefix dcid-1d-` gives `0 problem(s)`; `content:validate` gives 0 problem and 0 warning.

## Sources (read on 2026-12-23)

- www.cisco.com with WebFetch, which returns extracts and not the full text: VXLAN Multi-Site and service nodes (characters 0 to 200,000 of 313,000), ACI PBR paper (0 to 200,000 of 261,000), ePBR L3, external VRF connectivity (10.3(x) chapter), VXLAN EVPN design guide, Layer 3 virtualization, AI/ML blueprint, PFC chapter, RoCE storage over VXLAN, Multi-Site paper, vPC border gateways, NX-OS 10.6 Multi-Site chapter and MACsec chapter (0 to 100,000 each), CloudSec.
- `curl`: RFC 3168, 4364, 7239, 7348 and 9014; IEEE 802.1Qbb and 802.1Qaz pages. RFC 3168 and RFC 7239 were downloaded but only used for well-known facts (ECN marks, `Forwarded` header).
- Each www.cisco.com fetch was alone in its message. No refusal, no instruction addressed to an AI, no git command, no sub-agent.

## Doubts

- Invented figures, all in the stem or exhibit: firewall capacities and cluster latency limits, buffer model, VTEP limit of 256, traffic volumes. The 5 ns per meter of `qos-headroom-distance` is given in the exhibit.
- `qos-dcbx-mode-choice`: the PFC chapter confirms the exact match in auto mode, and the mode on for hosts without DCBXP. It has no sentence on what auto mode does when the peer has no DCBXP: the answer rests on the use that the guide gives to the mode on.
- `dci-cloudsec-migration`: the page recommends should-secure during a migration from VIP to PIP. Its use while sites are converted to CloudSec one by one follows from the definition of the two policies.
- `dci-vpc-bgw-peer-link`: the paper says that the peer link must be sized for this failure. The even split of the traffic is stated in the stem.
- `dci-order-legacy-migration`: the order is the one of the vPC border gateway paper. The move of the servers inside the third step is my wording.
- `dci-bum-multicast`: two passages of the 10.6 Multi-Site chapter differ. One says that only ingress replication was supported between sites before 10.2(2)F, the other, for an IPv6 underlay in the fabric, allows only ingress replication. The stem gives 10.6(x) and an IPv4 network.
- `vrf-overlap-shared-service`: address translation on the firewall is general design knowledge. The sources cover overlapping addresses and separate tables.
- `vrf-dd-added-functions`: BFD and the firewall are general knowledge, without a dedicated reference.
- `svc-firewall-before-source-nat`: deduced from the translation of the source address, not quoted from a recommendation.
- Avoided, as the pipeline notes ask: PBR action when all nodes are down without a stated option, maximum number of border gateways, distance limits, default state of the watchdog.

## Overlap with the other batches

Compared with `dcid-1a-` and `dcid-1b-`. A threshold question was too close to `dcid-1a-rv-threshold-plan` and was replaced. Neighbours that remain, with another decision: `qos-ecn-host-behavior` and `dcid-1a-rv-senders-never-slow`; `svc-dd-failure-behavior` (ACI) and `dcid-1b-svc-epbr-l2-fail-actions`. `dcid-1c-` and `dcid-1e-` had no file yet.

## Chapter to complete / correct

- `113-segmentation-vrf-lite-vxlan-aci`, section `leaving-the-fabric`, sentence "Don't put the VRF lite subinterfaces on links that carry VXLAN tunnels: NX-OS VTEPs don't support encapsulated traffic over subinterfaces." The guide also says that VTEPs support VXLAN-encapsulated traffic over parent interfaces if subinterfaces are configured. The limit is on the subinterface, not on the link. The guide adds that the parent interface of several subinterfaces can't be used for external Layer 3 connectivity in the default VRF. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/103x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-103x/m_configuring_external_vrf_connectivity_and_route_leaking_93x.html
- Same chapter, table "Communication between VRFs", row on route leaking: add that a prefix imported into a VRF can't be imported again from there into another one, so leaking isn't transitive (tested by `vrf-leak-not-transitive`). Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m_configuring_layer_3_virtualization.html
- `110-interconnection-vxlan-evpn`, section `border-gateways`, table "What happens in a failure?": it describes anycast border gateways only. For a vPC pair, a gateway without inside links keeps its Multi-Site address and uses the peer link, which must be sized for it. Source: https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/whitepaper-c11-742114.html
- `110`, section `inter-site-network`: route servers, which replace the full mesh of overlay sessions, aren't mentioned (tested by `dci-route-server-sessions`). Source: https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/white-paper-c11-739942.html
- `18-service-insertion`, section `stateful-redundancy`: add the backup PBR policy after resilient hashing (tested by `svc-backup-node-sizing`). Source: https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-739971.html
- `19-qos-lossless-ethernet`: AFD, which marks only the large flows while WRED marks the whole queue, isn't mentioned (tested by `qos-afd-mice-flows`). Source: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-data-center-networking-blueprint-for-ai-ml-applications.html
