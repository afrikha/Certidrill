Cloud VPN connects a VPC network to another network through IPsec tunnels over the internet (or over Cloud Interconnect, chapter 41). **HA VPN** is the current gateway: two interfaces with two external IP addresses, dynamic routing with BGP through Cloud Router, and a 99.99 % SLA when the topology is right. **Classic VPN** is the older gateway with one interface and static routing. Exam questions show a peer device, a second VPC network or a legacy configuration, and the options differ by the number of tunnels, the redundancy type of the peer gateway, the Cloud Router setup or the traffic selectors.

<!-- section: ha-vpn-on-premises | objectives: 4.2.1 -->
## HA VPN toward on-premises VPN gateways

Resources and order of creation:

1. **HA VPN gateway** in the VPC region: Google assigns two external IP addresses, one per interface (0 and 1). `--stack-type=IPV4_IPV6` makes it dual stack (default IPv4 only).
2. **External VPN gateway** resource describing the peer device(s) and its **redundancy type**.
3. **Cloud Router** in the same region, with a private ASN (64512–65534 or 4200000000–4294967294) that can't be changed later.
4. Two **tunnels**, one per HA VPN interface, with IKE version and shared secret.
5. A **Cloud Router interface** and a **BGP peer** per tunnel, with link-local addresses in the same /30 of `169.254.0.0/16`.
6. The matching configuration on the peer device: two tunnels, BGP sessions, same shared secrets and ciphers.

```bash
gcloud compute vpn-gateways create havpn-euw1 --network=prod-vpc \
  --region=europe-west1
gcloud compute external-vpn-gateways create onprem-gw \
  --interfaces=0=198.51.100.10,1=198.51.100.11
gcloud compute routers create cr-vpn-euw1 --region=europe-west1 \
  --network=prod-vpc --asn=65001
gcloud compute vpn-tunnels create tun-if0 --region=europe-west1 \
  --vpn-gateway=havpn-euw1 --interface=0 --peer-external-gateway=onprem-gw \
  --peer-external-gateway-interface=0 --ike-version=2 \
  --shared-secret=EXAMPLE_SECRET_0 --router=cr-vpn-euw1
gcloud compute vpn-tunnels create tun-if1 --region=europe-west1 \
  --vpn-gateway=havpn-euw1 --interface=1 --peer-external-gateway=onprem-gw \
  --peer-external-gateway-interface=1 --ike-version=2 \
  --shared-secret=EXAMPLE_SECRET_1 --router=cr-vpn-euw1
gcloud compute routers add-interface cr-vpn-euw1 --region=europe-west1 \
  --interface-name=if-tun0 --vpn-tunnel=tun-if0 \
  --ip-address=169.254.10.1 --mask-length=30
gcloud compute routers add-bgp-peer cr-vpn-euw1 --region=europe-west1 \
  --peer-name=onprem-bgp0 --interface=if-tun0 \
  --peer-ip-address=169.254.10.2 --peer-asn=65010
```

The second interface and BGP peer use another /30 (for example `169.254.11.0/30`). Omitting `--ip-address` lets Google pick the addresses.

**Peer gateway redundancy types** (99.99 % SLA needs at least one tunnel on **each** HA VPN interface; a full mesh isn't required on the Google side):

| Peer side | Redundancy type | Tunnels |
| --- | --- | --- |
| Two separate peer devices, one IP each | `TWO_IPS_REDUNDANCY` | Interface 0 to device A, interface 1 to device B |
| One device with two IP addresses | `TWO_IPS_REDUNDANCY` | Interface 0 to IP 0, interface 1 to IP 1 |
| One device with one IP address | `SINGLE_IP_INTERNALLY_REDUNDANT` | Both interfaces to peer interface 0 |
| Peer with four IP addresses, for example AWS (two Site-to-Site VPN connections) | `FOUR_IPS_REDUNDANCY` | Four tunnels |

**Routing options** on the Cloud Router:

| Goal | Configuration |
| --- | --- |
| Use both tunnels (double throughput) | **Active/active**: same advertised route priority on both BGP peers, same MED from on-premises; ECMP |
| One tunnel carries traffic, the other is standby | **Active/passive**: different advertised route priorities (MED) and different MED from on-premises |
| One gateway | Google recommends active/passive |
| Several gateways | Google recommends active/active (active/passive across several gateways can lose bandwidth) |
| More bandwidth | More tunnels and gateways; each tunnel has a throughput limit |

Facts: HA VPN supports **only dynamic routing** (BGP), IKEv1 and IKEv2 (IKEv2 required for IPv6 traffic and for choosing ciphers); the gateway MTU is 1,460 bytes and the peer must pre-fragment (chapter 13); the peer's IP version must match the gateway's or the tunnels don't establish; tunnels are not usable until the peer side is configured. Optional on the BGP peer: MD5 authentication, BFD, custom learned routes, advertised route priority.

> **Exam trap.** Two tunnels both on HA VPN **interface 0** don't meet the 99.99 % SLA, even to two peer devices: each HA VPN interface needs at least one tunnel. With a single peer IP, both interfaces go to that one IP with `SINGLE_IP_INTERNALLY_REDUNDANT`.

<!-- section: ha-vpn-vpc-to-vpc | objectives: 4.2.2 -->
## HA VPN between Google Cloud VPC networks

HA VPN can connect two VPC networks, in the same or different projects or organizations. Each side has an HA VPN gateway and a Cloud Router; tunnels reference the other side's HA VPN gateway directly with `--peer-gcp-gateway` (no external VPN gateway resource).

| Requirement | Rule |
| --- | --- |
| 99.99 % SLA | Both HA VPN gateways in the **same region**; interface 0 to interface 0 and interface 1 to interface 1 |
| Gateways in different regions | Supported, 99.9 % SLA |
| Tunnels | Two per gateway pair, one on each interface, each side creating its own matching tunnel |
| ASNs | A different ASN on each Cloud Router |
| Peer in another project | Reference the full gateway path or URL |

```bash
gcloud compute vpn-tunnels create a-to-b-if0 --region=us-central1 \
  --vpn-gateway=havpn-a --interface=0 \
  --peer-gcp-gateway=projects/prj-b/regions/us-central1/vpnGateways/havpn-b \
  --ike-version=2 --shared-secret=EXAMPLE_SECRET_AB0 --router=cr-a
gcloud compute vpn-tunnels create b-to-a-if0 --project=prj-b \
  --region=us-central1 --vpn-gateway=havpn-b --interface=0 \
  --peer-gcp-gateway=projects/prj-a/regions/us-central1/vpnGateways/havpn-a \
  --ike-version=2 --shared-secret=EXAMPLE_SECRET_AB0 --router=cr-b
```

**HA VPN or VPC Network Peering between two VPCs?**

| Need | Choice |
| --- | --- |
| Simple private connectivity, lowest latency, full bandwidth, no cost per tunnel | VPC Network Peering |
| **Transitive** routing: VPC A must reach VPC C through VPC B | HA VPN between the VPCs, with Cloud Router custom advertisements of the ranges learned from the other side (VPC Network Peering is never transitive) |
| Overlapping subnets must be selectively advertised | HA VPN with custom advertised routes |
| Encryption between VPCs required by policy | HA VPN |
| Many VPCs, hub-and-spoke with central routing | Network Connectivity Center (chapter 23) |

> **Exam tip.** "VPC B is peered with VPC A, which has the HA VPN to on-premises, and VPC C peered with B can't reach A" is peering non-transitivity. If transit through a VPC is required, use HA VPN (or Network Connectivity Center); if the stem stresses "highest throughput at no extra cost" between two VPCs, peering wins.

<!-- section: classic-vpn | objectives: 4.2.3 -->
## Classic VPN: route-based and policy-based

Classic VPN has **one interface** and one external IP address, supports **static routing only** (policy-based or route-based; Classic VPN with BGP dynamic routing is deprecated), supports IKEv1 and IKEv2, and has no IPv6 support. Its SLA is 99.9 %. Use it only where a peer device can't run BGP and doesn't need HA VPN, or when maintaining an existing deployment.

A Classic VPN gateway is a **target VPN gateway** plus a regional static external IP address and three forwarding rules (ESP, UDP 500, UDP 4500).

```bash
gcloud compute addresses create cvpn-ip --region=europe-west1
gcloud compute target-vpn-gateways create cvpn-gw --network=legacy-vpc \
  --region=europe-west1
gcloud compute forwarding-rules create fr-cvpn-esp --region=europe-west1 \
  --address=cvpn-ip --ip-protocol=ESP --target-vpn-gateway=cvpn-gw
gcloud compute forwarding-rules create fr-cvpn-udp500 --region=europe-west1 \
  --address=cvpn-ip --ip-protocol=UDP --ports=500 --target-vpn-gateway=cvpn-gw
gcloud compute forwarding-rules create fr-cvpn-udp4500 --region=europe-west1 \
  --address=cvpn-ip --ip-protocol=UDP --ports=4500 --target-vpn-gateway=cvpn-gw
```

The two static routing styles differ by the **traffic selectors** negotiated in IKE:

| | Route-based | Policy-based |
| --- | --- | --- |
| Local traffic selector | `0.0.0.0/0` | Your VPC range(s) |
| Remote traffic selector | `0.0.0.0/0` | The peer's range(s) |
| Peer device type | Route-based (VTI) peers | Policy-based peers (crypto maps / encryption domains), which require exact matching selectors |
| Routes in the VPC | Static routes to the remote ranges with `--next-hop-vpn-tunnel` | The same static routes (the console creates them) |

```bash
# Route-based
gcloud compute vpn-tunnels create cvpn-tun-rb --region=europe-west1 \
  --target-vpn-gateway=cvpn-gw --peer-address=203.0.113.50 \
  --ike-version=2 --shared-secret=EXAMPLE_SECRET_C \
  --local-traffic-selector=0.0.0.0/0 --remote-traffic-selector=0.0.0.0/0
gcloud compute routes create to-branch --network=legacy-vpc \
  --destination-range=172.16.40.0/24 --next-hop-vpn-tunnel=cvpn-tun-rb \
  --next-hop-vpn-tunnel-region=europe-west1

# Policy-based
gcloud compute vpn-tunnels create cvpn-tun-pb --region=europe-west1 \
  --target-vpn-gateway=cvpn-gw --peer-address=203.0.113.60 \
  --ike-version=1 --shared-secret=EXAMPLE_SECRET_D \
  --local-traffic-selector=10.50.0.0/16 --remote-traffic-selector=172.16.50.0/24
```

Static routes default to priority 1,000; the priority is set at creation and can't be changed (delete and re-create). **Traffic selectors can't be changed** after the tunnel exists: a new local subnet in a policy-based tunnel means deleting and re-creating the tunnel (or using several tunnels, one per selector pair, when the peer needs it). With IKEv2, a selector can list several CIDRs negotiated in a single Child SA; keep the total to 30 or fewer so the IKE proposal fits within the 1,460-byte gateway MTU.

| Symptom or requirement | Answer |
| --- | --- |
| Peer firewall only supports policy-based VPN with one encryption domain | Classic VPN policy-based with matching local and remote selectors |
| Tunnel up but a newly added VPC subnet can't reach on-premises (policy-based) | Selectors don't include the new range: re-create the tunnel with the updated local selector, and update the peer |
| Phase 2 fails right after setup with a policy-based peer | Local and remote selectors don't mirror the peer's configuration exactly |
| Need 99.99 % or BGP | HA VPN, not Classic VPN |
| Migrate Classic VPN to HA VPN | Create HA VPN gateway, tunnels and BGP alongside; move traffic by route priority; then delete the Classic tunnels and gateway |

> **Exam trap.** HA VPN doesn't support static routing; when the peer can't run BGP, the only Cloud VPN option is Classic VPN with static routes. And Classic VPN with dynamic routing is deprecated: never choose it for a new design.

<!-- section: key-points -->
## Key points

- HA VPN: gateway with two interfaces, external VPN gateway resource, Cloud Router with a fixed private ASN, one tunnel per interface, BGP on link-local /30s.
- 99.99 % needs a tunnel on each HA VPN interface; redundancy types `TWO_IPS_REDUNDANCY`, `SINGLE_IP_INTERNALLY_REDUNDANT`, `FOUR_IPS_REDUNDANCY`.
- Active/active = equal priorities and MED (ECMP); active/passive = different values; one gateway: active/passive recommended.
- VPC to VPC: `--peer-gcp-gateway`, interface 0 to 0 and 1 to 1, same region for 99.99 %, different regions 99.9 %.
- Classic VPN: one interface, static routing, 99.9 %, ESP and UDP 500/4500 forwarding rules; route-based selectors `0.0.0.0/0`, policy-based selectors mirror the peer; selectors and route priorities can't be edited.
