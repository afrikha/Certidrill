# FIX-dcaci-bank-forwarding — DCACI question bank, domain `forwarding` (2026-12-22)

Scope: the 102 questions of `content/dcaci/questions/forwarding/` (58 `dcaci-2a-*`, 44 `dcaci-2b-*`), all read; 7 changed. Ids, objectives, types, difficulty, correct-option letters and `status: draft` unchanged; no question created or deleted; chapters and quizzes not edited.

Checks: `npm run -s content:validate -- --cert dcaci` → 683 files, 0 problem(s), 0 warning(s). The 21 distinct reference pages were downloaded (all HTTP 200) and every reference title was compared by script with the `<title>` of its page: no mismatch.

Sources:
- [DG] ACI Design Guide: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-application-centric-infrastructure-design-guide.html
- [WP] ACI Fabric Endpoint Learning White Paper: https://www.cisco.com/c/en/us/products/collateral/networking/cloud-networking/application-centric-infrastructure/fabric-endpoint-learning-wp.html
- [DPL] Guidelines for dataplane IP address learning, Layer 3 guide 6.2(x): https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-62x/dataplane-ip-learning-per-vrf-layer3-config-62x/guidelines-and-limitations-dataplan-ip-learning.html
- [TN] Tech note 218037: https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/218037-troubleshoot-aci-intra-fabric-forwarding.html

## Changed files

- `dcaci-2a-routing-without-subnet.yaml`: near-duplicate of `dcaci-2a-dd-routing-subnet-combinations` (target t2) and of the premise of `dcaci-2a-adding-subnet-gains`. Rewritten as a diagnosis on an exhibit (`show endpoint ip` with the IP address learned, `show ip interface vrf` without the gateway): the subnet is missing, not unicast routing. The Layer 2 guide reference is replaced by tech note 218037 (output layout). Sources: [DG], [WP], [TN].
- `dcaci-2a-move-frequency-failover.yaml`: the stem did not exclude a failover caused by a link going down, in which case the endpoint table is flushed and dampening is not a problem. The stem now says that the first uplink stays up; explanation adapted; Design Guide reference added. Source: [DG], "Endpoint Move Dampening".
- `dcaci-2a-external-gateway-bypassed.yaml`: both hosts are now attached to `Leaf102`, where the exhibit is taken, so the local entry shown is really the one that routes the reply around the firewall. Source: [WP].
- `dcaci-2a-dp-learning-one-host.yaml`: the stem now gives L2 Unknown Unicast in Flood mode and ARP Flooding enabled, both required when learning is disabled per host and endpoints of the bridge domain talk to each other. Source: [DPL].
- `dcaci-2a-garp-not-learned-failover.yaml`: same requirement, L2 Unknown Unicast in Flood mode added to the stem. Answer (GARP based detection) confirmed. Sources: [DPL], [WP] "GARP-based EP Move Detection Mode".
- `dcaci-2a-mixed-gateways-same-bd.yaml`: the explanation said that routed packets teach the address in both places; it now separates ARP (behind the server) from routed packets (behind the load balancer). Source: [DG], "Floating IP Address Considerations".
- `dcaci-2b-uu-stp-reconvergence.yaml`: option b proposed to enable Limit IP Learning To Subnet, already `yes` in the exhibit. It now proposes to disable it; explanation adapted. Source: [DG], "Bridge Domain Configuration for Migration Topologies".

## Doubts of the Q reports

- Gratuitous ARP when IP data-plane learning is disabled: settled. Per VRF, GARP based detection is set automatically; per subnet or per host, it must be selected, with ARP flooding ([DG], [DPL]).
- What an ARP request teaches a remote leaf: settled. ARP flooding on: bridge domain VNID, MAC and IP; off: VRF VNID, IP only ([DG], "Dataplane Learning from ARP packets").
- Flush after a change of L2 Unknown Unicast: settled, the VNID differs between the two modes ([DG], "Using Hardware-Proxy to Reduce Flooding").

## Not confirmed / left as is

- L2 Unknown Unicast in Flood mode with ARP Flooding disabled: Cisco sources still disagree. No answer depends on it.
- Limit IP Learning To Subnet enabled on a bridge domain without a subnet: effect not found in the pages read. The questions that need IP learning without a subnet clear the option in the stem, or show or state that the addresses are learned.
- Default of IP Aging: the white paper contradicts itself; the 6.2(x) page shows Disabled. Not tested.
- Rogue EP Control threshold (depends on the release): not tested.
- Close questions kept, because the decision or the evidence differs: gateway-prerequisites / svi-present-on-leaf / subnet-without-routing; path-to-l2-only-bd / external-gateway-bypassed; the silent-host group of `2b-arp`; cluster-combination / garp-host-cache / two-cases-garp.
- Exhibits were compared with the output published in the tech notes, not with a live fabric.

## Chapter corrections to make (course task)

- `21-endpoint-learning.en.md`, "Settings that restrict learning", row "IP data-plane learning, disabled": "learned from ARP, gratuitous ARP and neighbor discovery" is exact for the VRF option only. Per subnet or per host, gratuitous ARP teaches nothing unless ARP Flooding and GARP based detection are enabled; and hosts of the same bridge domain need L2 Unknown Unicast in Flood mode with ARP Flooding enabled. Source: [DPL].
- `21-endpoint-learning.en.md`, "Rogue endpoints, loop protection and dampening": add that a failover caused by a link going down does not trigger dampening (the entries are flushed), while a change of path with the old link still up does; tune Move Frequency to the number of endpoints on one path, 1024 at most. Source: [DG].
- `21-endpoint-learning.en.md`, "Verification": the prompt is `leaf1#`, but the topology of the chapter uses `Leaf101`.
- `22-bridge-domain-forwarding.en.md`, "ARP flooding", paragraph on EP Move Detection Mode: it says that the option brings nothing while IP data-plane learning is enabled, but not when it is needed. Add: required on current leafs when learning is disabled per subnet or per host; set automatically when it is disabled on the VRF. Sources: [DG], [DPL].
- `22-bridge-domain-forwarding.en.md`, "Unicast routing", row "Enabled / No subnet" and its exam trap: IP learning without a subnet is documented, but not its combination with Limit IP Learning To Subnet, which is enabled by default. Say that the row assumes this option is cleared. Sources: [DG], [WP].
