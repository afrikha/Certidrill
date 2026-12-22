# FIX-dcaci-bank-anywhere — DCACI question bank, domain `anywhere` (2026-12-22)

Scope: the 68 questions of `content/dcaci/questions/anywhere/` (23 `dcaci-6a-*`, 45 `dcaci-6b-*`), all read with their answers and explanations; 3 changed. No stem, option or answer changed: no answer was contradicted by the pages read, and no retired product is a correct answer. Ids, objectives, types, difficulty and `status: draft` unchanged; no question created or deleted.

Checks: `npm run -s content:validate -- --cert dcaci` → questions: 683 files, 0 problem(s), 0 warning(s). The 18 problems listed for the quizzes are quiz files not written yet (other tasks).

How the facts were checked: the white papers, the Layer 3 guide 6.2(x) pages and the two Nexus Dashboard 4.3.1 articles were read (searched by topic, not from end to end) in the copies downloaded the same day by C-dcaci-6 and Q-dcaci-6b. Four pages were fetched again with WebFetch, which answers with extracts: [FWD], [DISC], [CONF], [SCH]. Nothing was run on a fabric.

Sources:
- [MP] ACI Multi-Pod White Paper: https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-737855.html
- [CONF] Multi-Pod Configuration White Paper: https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-739714.html
- [MS] ACI Multi-Site Architecture White Paper: https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-739609.html
- [RL] ACI Remote Leaf Architecture White Paper: https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-740861.html
- [FWD] Tech note 218013: https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/218013-troubleshoot-aci-intra-fabric-forwarding.html
- [DISC] Tech note 218038: https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/218038-troubleshoot-aci-fabric-discovery-mult.html
- [SCH] Schemas and Application Templates 4.3.1: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/schemas-and-application-templates.html
- [L3-RL] Remote leaf in the ACI fabric 6.2(x): https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-62x/remote-leaf-switches-layer3-config-62x/about-remote-location.html
- [L3-LIM] Remote leaf restrictions 6.2(x): https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-62x/remote-leaf-switches-layer3-config-62x/restrictions-and-limitations-remote-leaf.html
- [L3-WAN] WAN router and remote leaf guidelines 6.2(x): https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-62x/remote-leaf-switches-layer3-config-62x/wan-router-and-remote-switch-configuration-guidelines.html

## Changed files

- `dcaci-6a-dd-symptom-check.yaml`: reference added for the phantom RP and the group ranges in bidirectional PIM (two of the four matches). Source: [FWD].
- `dcaci-6b-ms-dd-bd-options.yaml`: the explanation gives the current label of the option, `Inter-Fabric BUM Traffic Allow`, available only after L2 Stretch is enabled. Source: [SCH].
- `dcaci-6b-ms-optimize-wan-bandwidth.yaml`: the explanation gives the current label, `Optimized WAN Bandwidth`. Source: [SCH].

## Doubts of the Q reports

Q-dcaci-6a
- 1, phantom RP: confirmed. [FWD] says that no device owns the address, that the prefix lengths differ and that a loopback without the point-to-point type is announced as a /32. [DISC] and [CONF] show /30 and /29. The symptoms remain deduced.
- 2, `glean-group-range`: the group 239.255.255.240 for all bridge domains, and the need to add it to the IPN configuration, are confirmed by [MP] and [FWD]. The symptom remains deduced.
- 3, `mtu-minimum-value`: confirmed by [MP] (50 bytes above the endpoint frames once the control plane MTU is tuned).
- 4, APIC cluster questions: confirmed by [MP] (three replicas, loss of shards with three APICs in one pod, standby only for a real loss of the site, four active APICs still need a standby).
- 5, `spine-without-evpn`: behavior and flag confirmed by [MP]; label on 6.2(x) not checked.

Q-dcaci-6b
- 1, labels: settled by [SCH], see above. The matching items keep their neutral wording.
- 2, `ms-optimize-wan-bandwidth`: default values and short interruption confirmed by [MS] only.
- 3, `rl-spines-unreachable`: both sources agree on the 15 minutes (900 seconds) for bidirectional traffic; 300 seconds applies to unidirectional traffic. The answers hold with either value ([RL], [L3-RL]).
- 4, `rl-all-uplinks-lost`: confirmed by [RL] only.
- 5, `rl-tep-pool-capacity`: recomputed with the method of [L3-WAN]: 32 - 2 - 2 = 28, 28 / 5 gives 5 pairs.
- 6, deduced symptoms: the rules are confirmed (external route reflectors in more than one pod and relay to the routable APIC addresses, [RL]; sessions up but exchange failing with a small MTU, [MS]).
- 7, `ms-arp-flooding-on-apic`: misconfiguration confirmed by [MS]; [SCH] adds that the orchestrator allows ARP flooding on a stretched bridge domain only with BUM traffic allowed. The new deployment as remedy follows from the drift reconciliation of [MS].

C-dcaci-6: Layer 3 multicast on remote leaf switches and back-to-back spines in Multi-Pod are not tested.

## Exhibits

Recomputed: 172.16.100.0/30 and /29 contain the RP address 172.16.100.2; 239.255.255.240 is outside 225.0.0.0/15; 198.51.100.0/30 and .8/30 links; 10.0.0.0/15 covers both existing pools and 10.1.128.0/17 is inside the second; 192.0.2.64/27 contains .66 to .68 and .70, and 192.0.2.0/27 contains .5; OSPF cost 2 against 40; overlay TEP count (3 unicast, 2 multicast). The fields of `show interface tunnel 11` match the example of the 6.2(x) guide.

## Reference titles

All 16 distinct references checked. 14 are identical to the `<title>` of the saved pages. For [DISC] and [CONF], no saved page: WebFetch reports the title without the site prefix and suffix; the full title of [CONF] matches the search result, the one of [DISC] was not compared character by character.

## Near-duplicates

The two batches cover different objectives (6a: 6.1.1; 6b: 6.2.1 and 6.3.1), so there is no duplicate across batches on one objective. Close pairs kept:
- `6a-epg-new-server-pod2` / `6b-rl-same-epg-vlan`: same decision (static port on the other leaf), but one objective each (Multi-Pod, Remote Leaf). The closest pair; to rewrite first if the bank is reduced.
- `6a-ipn-down-change` / `6a-assistant-activate-standby`: same failure; one asks where to make a change, the other whether to activate the standby.
- `6a-phantom-rp-same-mask` / `6a-phantom-rp-network-type`: two different faults.
- Opposite answers, both right for their stems: overlapping TEP pools (`6a-tep-pool-third-pod`, refused between pods; `6b-ms-overlapping-tep-pools`, accepted between sites) and bidirectional PIM (`6a-ipn-required-functions`, required; `6b-ms-isn-provider-needs`, not required).

## Not confirmed / left as is

- White papers [MP] (2022) and [MS] (2024) are older than APIC 6.2(x) and Nexus Dashboard 4.3.1; for the points marked "only" above, no newer page was found in the copies read.
- `ms-template-deploys-everywhere`: [MS] says that a change is always pushed to all the sites of the template. The 4.3.1 article does not say whether the deployment window offers a choice of fabrics.
- `ms-drift-change-on-apic`: the reconciliation comes from [MS]; the 4.3.1 article read does not describe it.
- "Subnet mask of /24 or lower" for the remote TEP pool ([L3-WAN]) stays ambiguous; no answer depends on it.

## Chapter corrections to make (course task)

`61-multi-pod-remote-leaf.en.md`
- "Remote Leaf: failures and limits", row "WAN to the main data center": "continue for known endpoints" is too narrow. Local switching continues for existing **and new** local endpoints. Known endpoints of other remote pairs stay reachable until they expire (15 minutes), and new ones cannot be learned. The local L3Out keeps working without the spines when it uses an SVI over a vPC. Sources: [RL], [L3-RL].
- Same table: add the loss of all uplinks of a remote vPC pair (the vPC links to the endpoints are brought down) and the back-to-back links between the two switches. Source: [RL].
- Same table, row on pod redundancy: add that external route reflectors are needed in more than one pod to keep the external prefixes. Source: [RL].
- Limits: add the bridge domain that cannot be stretched between remote leaf switches of one site and another site, and the devices of one service graph that must be in the same location. Mention 802.1Q tunnels as supported. Source: [L3-LIM].
- "Remote Leaf", table: DHCP relay toward the **routable** addresses of the APICs when an external TEP pool is configured; OSPF area not a stub area. Sources: [RL], [L3-WAN].
- "The inter-pod network": say that 239.255.255.240 carries the ARP glean messages of all bridge domains; add for the phantom RP `ip ospf network point-to-point` on the loopbacks and an example with /30 and /29; add that the path between IPN routers must not go through a spine (OSPF cost). Sources: [MP], [FWD], [DISC].
- "Control planes and addressing": add External Control Peering (one pair of EVPN spines per pod, the others use COOP). Source: [MP].
- "Adding a pod and placing the APICs": add the leaf that must be connected to the first spine, and the rule of at most two active APICs per pod (three replicas per shard, possible loss with five APICs). Source: [MP].

`62-multi-site.en.md`
- "Three ways to treat a bridge domain": current label `Inter-Fabric BUM Traffic Allow` in place of "Intersite BUM Traffic Allow" (also in the exam tip and in the symptom table), available only with L2 Stretch; add `Optimized WAN Bandwidth` (separate multicast group, off for imported bridge domains). Sources: [SCH], [MS].
- Same section: ARP flooding on a stretched bridge domain needs BUM traffic allowed; enabling it on the APIC only breaks ARP between the sites. Sources: [MS], [SCH].
- "The inter-site network": with a third site, connect the dark fiber to the first intersite routers, not to the spines (hybrid topology not supported). Source: [MS].
- "Combining and troubleshooting": add the risk of mixing the L3Out path and the VXLAN path between the same sites. Source: [MS].
