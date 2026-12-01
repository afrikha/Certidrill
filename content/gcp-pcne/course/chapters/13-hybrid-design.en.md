Hybrid design starts from four numbers and one constraint: the bandwidth needed, the availability target, the latency budget, the time to deliver, and whether traffic must be encrypted. From them follow the product (Dedicated or Partner Interconnect, HA VPN, Cross-Cloud Interconnect, Direct Peering), the topology (how many connections, in which metros and regions), the routing mode, the MTU and the encryption layer. Exam questions give a data center or a branch network, another cloud, a bandwidth and an SLA, and the options differ by one of these choices.

<!-- section: hybrid-options | objectives: 1.3.1 -->
## Choosing a hybrid connectivity product

| Product | Bandwidth | Path | Encryption | Typical choice when |
| --- | --- | --- | --- | --- |
| **HA VPN** | About 1 to 3 Gbps per tunnel; add tunnels for more | IPsec over the internet | Yes (IPsec) | Quick to deploy, moderate bandwidth, encryption required, branch offices, backup of an Interconnect |
| **Dedicated Interconnect** | 10 Gbps, 100 Gbps or 400 Gbps circuits (100 and 400 Gbps not in every location), bundled for more | Your router meets Google in a colocation facility | No by default (MACsec or HA VPN over Interconnect) | High, steady bandwidth; you have or can reach a presence in a supported colocation facility |
| **Partner Interconnect** | VLAN attachments from 50 Mbps to 50 Gbps (depending on the provider) | Through a supported service provider | No by default (provider-side MACsec, or HA VPN over Interconnect) | No presence in a colocation facility, or less than a full 10 Gbps circuit needed |
| **SD-WAN appliances** | Appliance-dependent | Router appliance VMs (NCC router appliance spokes) running the vendor's SD-WAN, exchanging BGP with Cloud Router | Vendor-dependent | Many branch offices already on an SD-WAN fabric that must reach Google Cloud and each other |

Provisioning differs:

| Step | Dedicated Interconnect | Partner Interconnect |
| --- | --- | --- |
| Order | Order the connection; Google sends the **LOA-CFA** that identifies the assigned ports | Choose a provider and create a VLAN attachment, which gives a **pairing key** |
| Physical | The facility runs the cross-connect between your equipment and Google's | The provider already connects to Google; you connect to the provider |
| BGP | Between your router and Cloud Router on each VLAN attachment | The Cloud Router must use ASN **16550**. **Layer 2** partner: you run BGP with Cloud Router. **Layer 3** partner: the provider runs BGP with Cloud Router |
| Lead time | Weeks (cross-connect, tests) | Often faster, limited by the provider |

Each metro has two **edge availability domains** (`zone1`, `zone2`), separate maintenance domains. Redundancy means connections or attachments in both domains.

| Constraint in the stem | Answer |
| --- | --- |
| "Encrypted", "over the internet", "this week", "up to a few Gbps" | HA VPN |
| "10 Gbps or more", "predictable latency", colocation presence | Dedicated Interconnect |
| "No colocation presence", "500 Mbps", "provider already used" | Partner Interconnect |
| "Provider must manage BGP" | Partner Interconnect layer 3 |
| "Encrypted and 20 Gbps" | Interconnect plus MACsec, or HA VPN over Cloud Interconnect |
| "Branch offices on an existing SD-WAN must also reach each other through Google" | Router appliance spokes in NCC with site-to-site data transfer |

> **Exam trap.** Cloud Interconnect is private but **not encrypted** by default. "Must be encrypted in transit and needs 50 Gbps" excludes plain Interconnect and excludes HA VPN over the internet (bandwidth); the answer is an encryption layer on the Interconnect.

<!-- section: multicloud | objectives: 1.3.2 -->
## Multicloud connectivity

| Option | Supported clouds | Bandwidth | Notes |
| --- | --- | --- | --- |
| **HA VPN** to the other cloud's VPN service | Any cloud with IPsec and BGP | Per tunnel, as above | Encrypted, quick, internet path |
| **Cross-Cloud Interconnect** | AWS, Microsoft Azure, Oracle Cloud Infrastructure, Alibaba Cloud | 10 or 100 Gbps; 400 Gbps for AWS and OCI | Dedicated physical connections between Google and the other cloud; you buy the ports on both sides and send the other provider's authorization to Google; ordering starts from Google Cloud; lead time of weeks |
| **Partner Cross-Cloud Interconnect** | Managed cloud partners (Azure is listed as Preview) and OCI | AWS: pre-approved speeds from 1 to 100 Gbps; OCI: 1 to 50 Gbps | No physical provisioning, provisioned in minutes |

Cross-Cloud Interconnect topologies:

| Availability | Topology |
| --- | --- |
| 99.9 % | Two connections (primary and redundant) in different edge availability domains of one metro |
| 99.99 % | Two pairs of connections in two different metros, each pair across both edge availability domains (at least four connections); the overview also documents a single-region design with both Cloud Routers in one region and attachments in different edge availability domains |

Cross-Cloud Interconnect supports MACsec and jumbo MTU (check the other provider's MTU, which may differ). To route between the other cloud and on-premises through Google's backbone, add the attachments as hybrid spokes of a Network Connectivity Center hub with site-to-site data transfer.

```bash
gcloud compute interconnects attachments dedicated create aws-attach-1 \
  --region=us-east4 --router=cr-use4 --interconnect=cci-aws-primary
```

> **Exam tip.** "Lowest latency and highest throughput between Google Cloud and AWS without managing an internet VPN" is Cross-Cloud Interconnect. "Quick, encrypted, low volume" stays HA VPN. Partner Cross-Cloud Interconnect to Azure is Preview, so it is never the answer in Certidrill questions.

<!-- section: direct-peering | objectives: 1.3.3 -->
## Direct Peering and Verified Peering Provider

**Direct Peering** is a BGP peering between your network and Google's edge network, at one of more than 100 locations. It gives a direct path to Google's **public** services: Google Workspace and Google Cloud services reached through public IP addresses. It is outside Google Cloud:

- It doesn't give private access to VPC networks; VPC traffic doesn't get custom routes from it.
- It has **no SLA**.
- You must meet Google's technical peering requirements; for private network interconnect Google requires at least two separate connections in one metro, each with its own IP addressing.

A **Verified Peering Provider** (VPP) is an internet service provider that Google has verified for good connectivity to Google. You buy internet service from a VPP and reach all public Google resources without meeting Direct Peering requirements or managing peering yourself. Google recommends a VPP over Direct Peering for Google Cloud customers.

| Requirement | Choice |
| --- | --- |
| Private access to VPC resources, with an SLA | Cloud Interconnect (or HA VPN) |
| Heavy Google Workspace traffic, the company meets peering requirements and has a peering team | Direct Peering |
| Better access to Google public services without running peering | Verified Peering Provider |
| Google APIs privately from on-premises (no internet path) | Cloud Interconnect or HA VPN with the `private.googleapis.com` or `restricted.googleapis.com` VIPs, or a PSC endpoint for Google APIs (chapter 14) |

> **Exam trap.** Direct Peering is not a cheaper Interconnect: it doesn't reach internal IP addresses of VPC networks and has no SLA. Unless the stem is about Google Workspace or public Google services, Interconnect is the Google Cloud answer.

<!-- section: multi-region-ha | objectives: 1.3.4 -->
## High availability and disaster recovery across regions

**Dedicated Interconnect topologies**:

| Target | Topology |
| --- | --- |
| 99.9 % | Two connections in one metro, one in each edge availability domain |
| 99.99 % | Four connections, two in each of two metros (both edge availability domains in each), VLAN attachments in two regions, a Cloud Router in each region, VPC **global dynamic routing** |
| 99.99 % in a single qualifying metro | Four connections ordered as a connection group with the `PRODUCTION_CRITICAL` intended topology |

Partner Interconnect follows the same logic with VLAN attachments: two attachments in different edge availability domains of one metro for 99.9 %, four attachments across two metros and two regions for 99.99 %, with redundant provider connections behind them.

**HA VPN** gives 99.99 % only with at least one tunnel on **each** of the two gateway interfaces (to a peer with two interfaces, interface 0 to 0 and 1 to 1, or both tunnels to a single peer interface). Between two VPC networks, both HA VPN gateways must be in the same region for 99.99 %.

**Routing for multi-region resilience:**

| Need | Setting |
| --- | --- |
| VMs in every region use any surviving attachment | VPC dynamic routing mode **global** |
| Primary region and backup region (active/passive) | Different advertised route priorities (MED) per region on Cloud Router, so on-premises prefers one path; on-premises sends different MED values so the VPC prefers one path |
| Use both paths (active/active) | Same MED and same priorities: ECMP across tunnels or attachments |
| Faster failure detection than BGP timers | **BFD** on Cloud Router BGP sessions |
| HA VPN as backup of Interconnect | Advertise the same prefixes over both, with a worse priority on the VPN routes |

```bash
gcloud compute routers update-bgp-peer cr-euw1 --region=europe-west1 \
  --peer-name=onprem-a --advertised-route-priority=100
gcloud compute routers update-bgp-peer cr-euw4 --region=europe-west4 \
  --peer-name=onprem-b --advertised-route-priority=200
```

Lower priority values win on both sides. With HA VPN, Google recommends active/passive with a single gateway and active/active across several gateways; expect about 40 to 60 seconds of packet loss while a route is withdrawn.

> **Exam trap.** Adding a second VLAN attachment in another region doesn't help VMs in the first region if the VPC uses **regional** dynamic routing: they never learn routes from the other region's Cloud Router. The design needs global dynamic routing as well as redundant links.

<!-- section: hybrid-mtu | objectives: 1.3.10 -->
## MTU for hybrid connections

| Connection | MTU facts |
| --- | --- |
| Cloud Interconnect VLAN attachment | 1,440, 1,460, 1,500 or 8,896 bytes; use the same MTU on every attachment of a VPC and set the VPC MTU to that value; jumbo frames supported |
| Cloud VPN gateway (Classic and HA VPN) | Gateway MTU 1,460 bytes for the encapsulated packet; configure the peer gateway to match; no jumbo frames |
| HA VPN over Cloud Interconnect | Gateway MTU 1,440 bytes; no jumbo frames on encrypted VLAN attachments |

Inside a tunnel, the **payload MTU** is smaller than the gateway MTU because of IPsec overhead. With AEAD ciphers (for example AES-GCM) and IPv4, the payload MTU is 1,406 bytes for Cloud VPN and 1,386 bytes for HA VPN over Cloud Interconnect; it drops by 20 bytes on IPv6 gateways and by 8 more bytes when NAT traversal is used. Cloud VPN clamps the TCP MSS so TCP segments fit. It does **not** fragment packets after encryption: the peer gateway must pre-fragment before encrypting. Non-TCP packets with DF set that are too large produce ICMP "Fragmentation Needed" (or ICMPv6 "Packet Too Big"), which the sending VM's firewall rules must allow back.

| Scenario | Design |
| --- | --- |
| On-premises uses 1,500 bytes, link is Dedicated Interconnect | VPC MTU 1,500 and every VLAN attachment at 1,500 |
| Storage replication with jumbo frames over Interconnect | VPC and attachments at 8,896, end-to-end jumbo support on-premises |
| VPN backup of a jumbo-frame Interconnect | Packets above the VPN payload MTU fail over VPN: rely on TCP MSS clamping, keep UDP payloads small, or run the VPC at a lower MTU |
| Encrypted Interconnect with HA VPN | Plan for a 1,440-byte gateway MTU, not 8,896 |

> **Exam trap.** "Small packets work but large UDP packets are lost over the VPN" is the IPsec overhead: the peer must pre-fragment or the application must send smaller datagrams. Raising the VPC MTU to 8,896 makes it worse, because Cloud VPN doesn't support jumbo frames.

<!-- section: interconnect-encryption | objectives: 1.3.11 -->
## Encryption options over Cloud Interconnect

| | MACsec for Cloud Interconnect | HA VPN over Cloud Interconnect |
| --- | --- | --- |
| Layer | Layer 2, between your on-premises router and Google's peering edge router | Layer 3 IPsec, between your VPN gateway and the HA VPN gateway in the VPC |
| Scope | The physical link only; no encryption within Google from this feature | Your network to the VPC network |
| Connection types | 10, 100 and 400 Gbps circuits; all 100 and 400 Gbps connections are MACsec-capable, 10 Gbps depends on the facility (ordered through your account team; an existing non-capable 10 Gbps connection needs a new connection or a scheduled port migration); Partner Interconnect needs the provider's cooperation; Cross-Cloud Interconnect supported | Dedicated and Partner Interconnect |
| Throughput impact | Line rate | Limited by tunnel throughput; add tunnels for more |
| Keys | CAK and CKN pairs generated with gcloud or the console and configured on your router; hitless rotation with up to five keys | IKE shared secrets per tunnel |
| MTU | Unchanged attachment MTU | Gateway MTU 1,440, no jumbo frames |
| Cost | No additional cost | HA VPN tunnel and gateway charges |

MACsec ciphers: GCM-AES-256-XPN is recommended; GCM-AES-256 is supported but can drop packets on high-bandwidth links when the control plane is overloaded.

HA VPN over Cloud Interconnect uses **encrypted VLAN attachments** (created with IPsec encryption) and HA VPN gateways bound to those attachments, with separate Cloud Routers for the encrypted attachments and for the HA VPN BGP sessions. Only the encrypted traffic crosses those attachments.

```bash
gcloud compute interconnects macsec add-key ic-par-1 --key-name=key-2026a
gcloud compute interconnects attachments dedicated create enc-attach-1 \
  --region=europe-west9 --router=cr-ic-par --interconnect=ic-par-1 \
  --encryption=IPSEC --ipsec-internal-addresses=havpn-range-par
```

Google recommends layering: MACsec protects the link to Google's edge, IPsec protects the path to the VPC, and application TLS protects the data end to end.

> **Exam tip.** "Encrypt Interconnect traffic at line rate without IPsec overhead" is MACsec. "Traffic must be encrypted all the way from the data center into the VPC network" is HA VPN over Cloud Interconnect, because MACsec stops at Google's edge router.

<!-- section: key-points -->
## Key points

- HA VPN: quick, encrypted, a few Gbps per tunnel. Dedicated Interconnect: 10, 100 or 400 Gbps circuits in a colocation facility. Partner Interconnect: 50 Mbps to 50 Gbps through a provider; layer 3 means the provider runs BGP.
- Cross-Cloud Interconnect links Google Cloud to AWS, Azure, OCI and Alibaba Cloud; 99.99 % needs two pairs in two metros.
- Direct Peering reaches Google's public services, has no SLA and doesn't reach VPCs; Google recommends a Verified Peering Provider instead.
- 99.99 %: HA VPN with a tunnel on each interface; Dedicated Interconnect with four connections in two metros plus global dynamic routing.
- Active/passive uses different MED and priorities; active/active uses equal values and ECMP; BFD speeds up failover.
- Interconnect MTU 1,440, 1,460, 1,500 or 8,896, the same on all attachments and the VPC; Cloud VPN gateway MTU 1,460, HA VPN over Interconnect 1,440, no jumbo frames.
- Interconnect isn't encrypted by default: MACsec for the link at line rate, HA VPN over Cloud Interconnect for IPsec into the VPC.
