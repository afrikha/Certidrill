This chapter is the hands-on side of Cloud Interconnect: ordering a Dedicated Interconnect connection and building its VLAN attachments, provisioning Partner Interconnect with a pairing key (layer 2 or layer 3), ordering Cross-Cloud Interconnect to another cloud, adding HA VPN over Cloud Interconnect for encryption, and assembling the topologies that qualify for the 99.9 % and 99.99 % SLAs. The choice of product and the MTU and encryption design are covered in chapter 13; BGP attributes in chapter 43. Exam questions give a provisioning state (LOA-CFA received, pairing key generated, BGP down), a missing step or a topology, and ask what to do next or what is wrong.

<!-- section: dedicated-interconnect | objectives: 4.1.1 -->
## Dedicated Interconnect connections and VLAN attachments

**Prerequisites** on your side: a router in (or reachable from) a supported colocation facility, single-mode fiber with **10GBASE-LR**, **100GBASE-LR4** (or **400GBASE-LR4** for 400 Gbps circuits), **LACP** on the bundle even with one circuit, **802.1Q** VLANs, **EBGP-4** with multihop support and link-local IPv4 addresses, and a Cloud Router in the VPC.

Provisioning order:

1. **Order** the connection in the project that will own it: location (colocation facility and edge availability domain), link type, number of circuits, NOC contact email.
2. Google allocates ports and emails the **LOA-CFA** (Letter of Authorization and Connecting Facility Assignment), one per circuit.
3. Give the LOA-CFA to the colocation facility, which runs the **cross-connect** between your equipment and Google's.
4. Google runs **tests** (light levels, then link tests with test IP addresses); you configure your router as instructed.
5. When the connection is up, create a **Cloud Router** in the region, then **VLAN attachments** on the connection.
6. Configure the BGP session on your router with the addresses and VLAN ID assigned to each attachment; Cloud Router learns your prefixes and advertises the VPC's subnets.

```bash
gcloud compute interconnects create ic-par-z1 \
  --customer-name="Example Corp" --interconnect-type=DEDICATED \
  --link-type=LINK_TYPE_ETHERNET_10G_LR --requested-link-count=2 \
  --location=LOCATION_NAME --noc-contact-email=noc@example.com
gcloud compute routers create cr-ic-euw9 --region=europe-west9 \
  --network=prod-vpc --asn=64520
gcloud compute interconnects attachments dedicated create att-par-z1 \
  --region=europe-west9 --router=cr-ic-euw9 --interconnect=ic-par-z1 \
  --vlan=100 --bandwidth=10g --mtu=1500
gcloud compute interconnects attachments describe att-par-z1 --region=europe-west9
gcloud compute routers add-interface cr-ic-euw9 --region=europe-west9 \
  --interface-name=if-att-par-z1 --interconnect-attachment=att-par-z1
gcloud compute routers add-bgp-peer cr-ic-euw9 --region=europe-west9 \
  --interface=if-att-par-z1 --peer-name=onprem-par-z1 --peer-asn=65010
```

| VLAN attachment setting | Value |
| --- | --- |
| VLAN ID | 2 to 4093; random unused ID if omitted |
| Capacity | Set with `--bandwidth`; default 10 Gbps; the sum of attachments can oversubscribe the connection |
| BGP addresses | Google picks an unused /29 in `169.254.0.0/16`, or you give candidate subnets (`--candidate-subnets`) or explicit Cloud Router and customer router addresses |
| MTU | 1,440 (default), 1,460, 1,500 or 8,896 bytes; the same on every attachment of the VPC |
| Stack | IPv4 by default; `--stack-type=IPV4_IPV6` for dual stack |
| Cloud Router ASN | Private ASN (64512–65534, 4200000000–4294967294) or 16550 |
| BGP authentication | Optional MD5 (`--md5-authentication-key` on the BGP peer) |

The `describe` output gives the `cloudRouterIpAddress`, `customerRouterIpAddress` and VLAN tag to configure on-premises. The VLAN attachment connects the connection to **one region** (the Cloud Router's); a connection can carry attachments to several VPC networks and projects. To share it, the connection owner can let other projects create attachments on it.

> **Exam trap.** The LOA-CFA goes to the **colocation facility** (or your carrier), not to Google: Google issued it. And no VLAN attachment can pass traffic until the cross-connect and Google's tests are complete.

<!-- section: partner-interconnect | objectives: 4.1.2 -->
## Partner Interconnect and layer 2 versus layer 3

With Partner Interconnect, the service provider already has connections to Google. You order capacity from the provider and **start in Google Cloud**:

1. Connect your network to the provider.
2. Create a **Cloud Router** with ASN **16550** in the region.
3. Create a **Partner VLAN attachment** with an **edge availability domain** (`availability-domain-1` or `-2`) and a capacity; Google generates a **pairing key**.
4. Give the pairing key to the provider, which configures its side and chooses the connection location and capacity.
5. **Activate** the attachment (unless it was pre-activated), then establish BGP depending on the provider type.

```bash
gcloud compute routers create cr-pi-use4 --region=us-east4 \
  --network=prod-vpc --asn=16550
gcloud compute interconnects attachments partner create att-pi-z1 \
  --region=us-east4 --router=cr-pi-use4 \
  --edge-availability-domain=availability-domain-1
gcloud compute interconnects attachments describe att-pi-z1 \
  --region=us-east4 --format="value(pairingKey)"
gcloud compute interconnects attachments partner update att-pi-z1 \
  --region=us-east4 --enable-admin
```

| | Layer 2 partner | Layer 3 partner |
| --- | --- | --- |
| What the provider gives | A layer 2 path between your router and Google's edge | A routed service |
| BGP with Cloud Router | **You** configure it on your on-premises router, one session per attachment | **The provider** establishes it; you configure nothing with Google |
| Your router's ASN | Your ASN on the BGP peer | Not seen by Cloud Router: the provider's ASN is |
| MED and route priorities toward Google | You can set them | Not possible: MED doesn't pass through the provider's AS |
| Pre-activation | No benefit (BGP still has to be configured) | Useful: traffic flows as soon as the provider configures the attachment |
| Typical stem | "Our network team wants to control BGP" | "The provider must manage routing" |

Capacities range from 50 Mbps to 50 Gbps per attachment, depending on the provider. Pre-activation means you trust the provider to connect the right customer: if you want to verify who you are connecting to, **don't pre-activate**; check the attachment, then activate it. Google's SLA covers only the connectivity between the VPC network and the provider's network.

Constraints: MP-BGP exchanging IPv4 and IPv6 on one session is not supported (use separate sessions); encrypted VLAN attachments don't support dual-stack sessions; for load balancing across attachments, Cloud Routers must receive the same prefixes with equal attributes (ECMP).

> **Exam trap.** A Partner Interconnect Cloud Router must use ASN **16550**; a private ASN is the Dedicated Interconnect and HA VPN pattern. And active/passive with MED is impossible over a layer 3 partner: the provider's AS strips it, so preference must be set another way (provider configuration, or advertising more specific prefixes).

<!-- section: cross-cloud-interconnect | objectives: 4.1.3 -->
## Cross-Cloud Interconnect connections and VLAN attachments

Cross-Cloud Interconnect is a dedicated physical connection between Google's network and another cloud: **AWS** and **Oracle Cloud Infrastructure** at 10, 100 or 400 Gbps, **Microsoft Azure** and **Alibaba Cloud** at 10 or 100 Gbps.

| Step | Who |
| --- | --- |
| Pick a supported location pair | You |
| Buy primary and redundant ports on the **other cloud** (AWS Direct Connect dedicated connection, Azure ExpressRoute Direct, OCI FastConnect, Alibaba Express Connect) | You |
| Send the other provider's **authorization document** to Google | You |
| Order the Cross-Cloud Interconnect connections (ordering **must start from Google Cloud**) | You, in Google Cloud |
| Physically connect Google's ports to the remote ports | Google |
| Create Cloud Routers, VLAN attachments and BGP sessions; configure the matching virtual interfaces on the other cloud | You, on both sides |

Provisioning takes about one to four weeks. Google supports the connection up to the point where it meets the other provider's network.

```bash
gcloud compute routers create cr-cci-use4 --region=us-east4 \
  --network=prod-vpc --asn=64530
gcloud compute interconnects attachments dedicated create att-aws-primary \
  --region=us-east4 --router=cr-cci-use4 --interconnect=cci-aws-primary \
  --candidate-cloud-router-ip-address=169.254.40.1/29 \
  --candidate-customer-router-ip-address=169.254.40.2/29
```

VLAN attachments on Cross-Cloud Interconnect are created like **Dedicated** attachments (the connection is yours). You can set custom link-local addresses on both ends to match what the other cloud expects; for AWS dual stack, supply the IPv6 subnet AWS allocates. Jumbo MTU is supported with every provider, but check the remote cloud's limit. MACsec is supported.

| Requirement | Answer |
| --- | --- |
| Highest throughput and lowest latency between a VPC and AWS, no internet VPN | Cross-Cloud Interconnect |
| Route between AWS and on-premises over Google's backbone | Cross-Cloud Interconnect and on-premises attachments as hybrid spokes of an NCC hub with site-to-site data transfer |
| Encrypted multicloud link at a few Gbps, this week | HA VPN to the other cloud's VPN service |

> **Exam tip.** The authorization from the other cloud is sent to Google, and Google does the physical connection. If an option has you request a cross-connect from the colocation facility with an LOA-CFA, it describes Dedicated Interconnect, not Cross-Cloud Interconnect.

<!-- section: ha-vpn-over-interconnect | objectives: 4.1.4 -->
## HA VPN over Cloud Interconnect

HA VPN over Cloud Interconnect encrypts traffic with IPsec between your VPN gateways and HA VPN gateways that use **internal IP addresses** on **encrypted VLAN attachments**. It works on Dedicated and Partner Interconnect.

Two tiers, each with its own Cloud Router:

| Tier | Components | Role |
| --- | --- | --- |
| Interconnect tier | Encrypted VLAN attachments (`--encryption=IPSEC`) and an **encrypted Interconnect Cloud Router** (`--encrypted-interconnect-router`) | Exchanges only the HA VPN gateway prefixes over the attachments |
| HA VPN tier | HA VPN gateway bound to the attachments, tunnels, and a separate Cloud Router | Exchanges the VPC and on-premises prefixes over BGP inside the tunnels |

Order of operations:

1. Create the encrypted Interconnect Cloud Router.
2. Reserve an internal IP range per attachment for the HA VPN gateway interfaces (`gcloud compute addresses create … --purpose=IPSEC_INTERCONNECT`); only one range per attachment.
3. Create two **encrypted** VLAN attachments (encryption is chosen at creation and can't be added later), in different edge availability domains.
4. Create the HA VPN gateway associated with the two attachments.
5. Create the peer VPN gateway resource, the HA VPN Cloud Router, tunnels and BGP sessions, as for any HA VPN.

```bash
gcloud compute routers create cr-ic-enc --region=europe-west9 \
  --network=prod-vpc --asn=65000 --encrypted-interconnect-router
gcloud compute addresses create havpn-range-z1 --region=europe-west9 \
  --addresses=192.168.10.0 --prefix-length=29 \
  --purpose=IPSEC_INTERCONNECT --network=prod-vpc
gcloud compute interconnects attachments dedicated create att-enc-z1 \
  --region=europe-west9 --router=cr-ic-enc --interconnect=ic-par-z1 \
  --encryption=IPSEC --ipsec-internal-addresses=havpn-range-z1
gcloud compute vpn-gateways create havpn-ic --region=europe-west9 \
  --network=prod-vpc --interconnect-attachments=att-enc-z1,att-enc-z2
```

| Fact | Value |
| --- | --- |
| Gateway MTU | 1,440 bytes; payload MTU 1,354 to 1,386 depending on the cipher; no jumbo frames |
| Throughput | Each tunnel up to 250,000 packets per second (ingress plus egress); add tunnels for more; one encrypted attachment carries at most 50 Gbps of combined throughput |
| Gateway | Immutable: changing its attachments means a new gateway |
| SLA | None with a single attachment; the gateway needs two attachments; 99.99 % with a multi-region Interconnect topology |
| BFD | Doesn't speed up failure detection here |
| Latency added | Under 5 ms |
| Traffic | Only IPsec traffic crosses encrypted attachments; keep separate unencrypted attachments for unencrypted traffic |

> **Exam trap.** Encrypted VLAN attachments need their **own** Cloud Router, flagged for encrypted Interconnect, which can't be used for the HA VPN BGP sessions. "Reuse the existing Interconnect Cloud Router" or "enable IPsec on the existing attachment" are wrong: create new encrypted attachments.

<!-- section: interconnect-sla | objectives: 4.1.5 -->
## Implementing 99.9 % and 99.99 % SLA topologies

The SLA depends on the **topology**, not on a setting. A single connection or attachment has no SLA.

| Target | Dedicated Interconnect | Partner Interconnect | Cross-Cloud Interconnect |
| --- | --- | --- | --- |
| 99.9 % | Two connections in one metro, one per edge availability domain | Two VLAN attachments in one metro, one per edge availability domain | Primary and redundant connections in different edge availability domains of one metro |
| 99.99 % | Four connections: two metros, both edge availability domains in each; attachments in two regions | Four attachments: two metros, both edge availability domains in each; two regions | Two pairs in two metros (a single-region variant also exists: both Cloud Routers in one region, attachments in different edge availability domains) |
| Routing for 99.99 % | One Cloud Router per region, VPC **global dynamic routing** | Same | Same |

Additional rules:

- Attachments in a redundant pair must be in **different edge availability domains**; two attachments in the same domain share maintenance windows.
- For 99.99 %, the VPC network needs **global** dynamic routing so that VMs in each region learn routes from both regions' Cloud Routers.
- Multi-region 99.99 %: at least two VLAN attachments per region, each on a different connection, and one Cloud Router per region; more Cloud Routers add no reliability.
- A single-region 99.99 % design exists for Dedicated Interconnect in qualifying metros: four connections ordered as a connection group with the `PRODUCTION_CRITICAL` intended topology, four attachments in one region, regional or global dynamic routing (chapter 13).
- On-premises routers must advertise the **same prefixes** over the BGP session of every attachment; MED may differ to make some paths backups.
- Your on-premises side must be equally redundant: separate routers per edge availability domain, diverse paths.
- Layer 2 Partner Interconnect at 99.99 %: four virtual circuits and four BGP sessions from your routers. Layer 3: the provider sets up two BGP sessions per Cloud Router.
- Equal prefixes and attributes from all attachments give ECMP; different MED values give active/passive.

| Stem | Answer |
| --- | --- |
| Two connections in the same edge availability domain, SLA not met | Move one to the other edge availability domain |
| Four connections in two metros but VMs in `us-west1` lose connectivity when the `us-east4` attachments fail | Enable global dynamic routing |
| Production critical, no tolerance for downtime | 99.99 % four-connection topology |
| Non-critical, can tolerate some downtime, lower cost | 99.9 % two-connection topology |

> **Exam trap.** Adding a third connection in the same metro doesn't reach 99.99 %: the 99.99 % topology needs **two metros** (or the specific single-metro connection-group product). And redundancy at Google's side means nothing if both attachments end on one on-premises router.

<!-- section: key-points -->
## Key points

- Dedicated: order, receive the LOA-CFA, give it to the colocation facility, pass Google's tests, then Cloud Router, VLAN attachments (VLAN 2–4093, link-local /29) and BGP.
- Partner: Cloud Router ASN 16550, Partner attachment per edge availability domain, pairing key to the provider, then activate. Layer 2 = you run BGP; layer 3 = the provider does, no MED.
- Cross-Cloud Interconnect: buy ports on both clouds, send the remote authorization to Google, Google connects; AWS and OCI up to 400 Gbps.
- HA VPN over Cloud Interconnect: encrypted VLAN attachments with their own encrypted Interconnect Cloud Router, internal IP ranges, a gateway bound to two attachments, a separate HA VPN Cloud Router; MTU 1,440.
- 99.9 %: two in one metro across both edge availability domains. 99.99 %: four across two metros, two regions, global dynamic routing.
