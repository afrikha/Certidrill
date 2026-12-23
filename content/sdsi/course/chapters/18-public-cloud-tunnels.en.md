Chapter 17 compared the tunnels you build between your own sites. This chapter covers the tunnels whose far end is a **public cloud**. The protocol is usually still IPsec. What changes is the end point: a gateway that the provider operates, with its own limits and routing rules. A design question gives a source, a destination, a few requirements (encryption, throughput, survival of a failure, number of networks), then asks which option fits.

<!-- section: match-the-pattern | objectives: 1.3.3 -->
## Start with the two ends of the tunnel

Write down what must talk to what.

| What must communicate | Option that fits | Why the neighbour doesn't |
|---|---|---|
| One site and one virtual network | Site-to-site IPsec VPN to a **managed VPN gateway** attached to that network | A private circuit adds cost and delay that no requirement asked for |
| One or more sites and many virtual networks | VPN that ends on a **transit hub**, to which the networks attach | A gateway attached to one network serves that network; one tunnel per network multiplies the work |
| Many small branches | Managed hub built for many low-bandwidth sites, or SD-WAN extended to the cloud | Static tunnels configured one by one don't scale |
| One person working from anywhere | Client VPN (point-to-site), or zero trust access (chapter 14) | A site-to-site VPN needs a VPN device on the user's side |
| Two virtual networks of the same provider | Network peering, or a transit hub | A VPN between them adds gateways and a throughput limit; it fits when policy demands IPsec |
| Networks at two providers | IPsec between the two managed gateways, or virtual routers in each cloud | Peering stays inside one provider |
| SD-WAN routers in the cloud and a transit hub | **GRE** with BGP, where the hub offers it | It carries routes and packets, but GRE doesn't encrypt (chapter 17) |
| Consumers and **one service**, not a network | **Private endpoint** to that service | A tunnel or a peering opens routes between whole networks. Here, connections start [only from the network that contains the endpoint](https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-resources.html) |

Two facts decide many of these rows:

- **Peering is not transitive**, at AWS, Azure and Google Cloud alike (chapter 16). A growing mesh of peerings is the sign that you need a hub.
- **A managed VPN gateway isn't always a remote access service.** Google Cloud VPN, for example, supports site-to-site IPsec only, with no client software. AWS and Azure offer a separate connection type for users.

> **Exam trap.** "The partner needs our pricing application, and both companies use `10.0.0.0/8`" is not a tunnel question. A private endpoint publishes the application alone, and [AWS recommends it](https://docs.aws.amazon.com/whitepapers/latest/aws-vpc-connectivity-options/aws-privatelink.html) when address ranges overlap. A tunnel would need address translation and would expose more than one application.

<!-- section: who-operates-the-end | objectives: 1.3.3 -->
## Managed gateway or your own virtual appliance

The cloud end of the tunnel can be a service, or a virtual router or firewall that you install.

| Criterion | Managed VPN gateway | Your virtual appliance |
|---|---|---|
| Patching and replacement of the end point | Provider | You |
| High availability | Built in, **if you use both tunnels or both interfaces** | You design it: a single instance is a single point of failure |
| Tunnel options | The provider's list of algorithms and authentication methods | Whatever the software supports |
| Same policy and tools as on premises | No | Yes: segments, application policy, inspection |
| Throughput | Published limit per tunnel or per gateway | Depends on the size of the virtual machine and the software |
| Fits | Standard IPsec, small operations team | SD-WAN overlay, advanced inspection in the same place, identical operation in several clouds |

Choose the appliance when a stated requirement needs it, for example "the segments of the WAN must stay separate as far as the cloud". "No virtual machine to patch" excludes it, whatever its functions.

> **Exam trap.** "Managed" describes the end point, not the design. The provider replaces a failed gateway instance. It doesn't add the second device in your data center, and it doesn't filter what the tunnel carries.

<!-- section: internet-or-private | objectives: 1.3.3 -->
## Internet path, private circuit, or both

| Option | Confidentiality | Path quality | Time to deploy | Typical failure |
|---|---|---|---|---|
| IPsec over the Internet | Encrypted | Best effort | Short | Congestion or loss on the Internet |
| IPsec with acceleration (entry at the provider's nearest edge) | Encrypted | Better: the provider's network carries most of the path | Short | The first segment is still the Internet |
| Private circuit alone | **Not encrypted by default** | Stable | Long | One circuit at one location is one failure domain |
| **IPsec over the private circuit** | Encrypted, and away from the Internet | Stable | Long | Traffic that takes the circuit outside the tunnel |
| Private circuit, with IPsec over the Internet as backup | Only on the backup, unless IPsec covers both | Stable, then best effort | Long | A backup path that is too small or never tested |

AWS states that [Direct Connect doesn't encrypt traffic in transit by default](https://docs.aws.amazon.com/directconnect/latest/UserGuide/encryption-in-transit.html). The three large providers offer an IPsec VPN between private addresses over their circuit, so the tunnel ends need no public address. MACsec protects only the link between your equipment and the provider's location. On AWS, its default mode, [`should_encrypt`](https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html), falls back to clear text if the negotiation fails; `must_encrypt` stops the traffic.

On AWS, [acceleration](https://docs.aws.amazon.com/vpn/latest/s2svpn/accelerated-vpn.html) is chosen when the VPN connection is created. An existing connection must be replaced.

**The routing trap of IPsec over a circuit.** Two paths now exist to the same cloud: inside the tunnel, and directly on the circuit. If both advertise the same prefixes, routing decides which one is used. Microsoft [warns](https://learn.microsoft.com/en-us/azure/vpn-gateway/site-to-site-vpn-private-peering) that Azure then uses the circuit directly, **without** VPN protection. Its answer is to advertise more specific prefixes through the tunnel:

```text
Advertised by the data center to the cloud
Over the private circuit    10.20.0.0/16
Over the VPN                10.20.8.0/24   (payment servers)

Destination 10.20.8.15      longest match: VPN       encrypted
Destination 10.20.30.7      longest match: circuit   not encrypted
```

The same preference is needed in the other direction. When it is missing, nothing breaks: the tunnel is up, and the traffic travels in clear text. If encryption is mandatory, ask for a control that proves it, such as a filter that drops sensitive prefixes outside the tunnel.

<!-- section: capacity-availability | objectives: 1.3.3 -->
## Capacity and availability

**Capacity.** A cloud tunnel has a ceiling that a faster line doesn't move. AWS documents up to 1.25 Gbit/s for a [standard tunnel](https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html), with a larger tunnel type on its hubs. Google Cloud limits the packets per second of each tunnel. On Azure, all the tunnels of a gateway share the throughput of the gateway size. The consequences:

- To go further, add tunnels and share the load with **ECMP** (several equal routes). On AWS, this needs a transit hub and BGP: static routes don't allow it.
- One flow normally stays in one tunnel. Eight tunnels don't speed up a single large copy: split it into parallel connections.
- Add up the capacity **that remains after a failure**, not the total on a good day.

**Availability.** Each party must remove its own single point of failure.

| Failure | Answer | Not enough |
|---|---|---|
| Maintenance of the provider's end point | Both tunnels configured and in use | One tunnel "because the service is managed" |
| Loss of your VPN device | A second device, its own tunnels, and BGP | Two tunnels from the same device |
| Loss of the Internet provider | A second provider, or a private circuit | Two devices on the same access |
| Loss of a cloud zone | Zone-redundant gateway, where the provider offers it | An active-active gateway in one zone |

Default behavior differs. An Azure gateway has two instances in **active-standby** mode, and the documentation gives an interruption of 10 to 15 seconds for planned maintenance and up to about 3 minutes otherwise; [active-active mode](https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-highlyavailable) keeps a tunnel to each instance. Google's HA VPN reaches its best availability commitment only with a tunnel on **each** of its two interfaces.

**BGP or static routes?** BGP withdraws a failed path by itself and is required by several of the options above. Static routes suit a small site with one prefix. BGP also learns whatever the other side announces: filter the prefixes on both ends, and watch the limit on accepted routes. One larger prefix instead of many small ones keeps you below it.

> **Exam trap.** With active-active tunnels, the answer can return through the other tunnel. A stateful firewall that sees only one direction drops the flow. Either the two devices share their connection state, or routing keeps both directions on the same path.

<!-- section: what-it-does-not-protect | objectives: 1.3.3 -->
## What the tunnel doesn't protect

A VPN protects packets between two gateways. After the gateway, they are clear text again unless the application uses TLS.

| Remaining risk | Control to add |
|---|---|
| A compromised server on premises scans the cloud networks through the tunnel | Firewall or security groups at the cloud end, with only the necessary flows |
| Traffic between two virtual networks attached to the same hub | Separate route tables in the hub, or an inspection firewall (chapter 16) |
| A stolen pre-shared key | A unique key for each connection, stored in a secrets service, or certificates |
| A cloud administrator changes the route or deletes the gateway | Least privilege and logging on the provider's API (chapter 19) |
| Packets that no longer fit after encapsulation | Lower MTU and TCP segment size: large transfers stall while small packets pass |

> **Exam tip.** Look for the word that eliminates. "Must not cross the Internet" removes the ordinary VPN. "Encrypted" removes the circuit alone. "Next week" removes a new circuit. "Nothing to patch" removes the virtual appliance. "Only this application" removes every network-wide tunnel.

<!-- section: worked-example | objectives: 1.3.3 -->
## Worked example: a health insurer

An insurer moves its claims platform to a public cloud. A redundant private circuit to the provider already links its data center.

1. All traffic between the data center and the cloud is encrypted and never crosses the Internet.
2. Four virtual networks must be reached, and others will follow without a new connection each time.
3. The load is 3 Gbit/s, and must still pass after the loss of one VPN device in the data center.
4. The team refuses to maintain virtual machines for the network.
5. A partner, whose addresses overlap with the insurer's, calls a single claims API from its own virtual network at the same provider.

The provider documents 1.25 Gbit/s per tunnel, ECMP with BGP on its transit hub, and no flow exceeds 500 Mbit/s.

| Option | Verdict |
|---|---|
| IPsec over the Internet to the hub | Fails 1: crosses the Internet |
| Private circuit alone, connected to the hub | Fails 1: not encrypted by default |
| IPsec over the circuit to a gateway in each virtual network | Fails 2: one connection per network |
| Virtual routers in the cloud, SD-WAN overlay | Fails 4 |
| **IPsec over the circuit, between private addresses, to the transit hub, with BGP and ECMP** | Meets 1 to 4 |

**Capacity.** 3 ÷ 1.25 = 2.4, so three tunnels are needed at all times. After the loss of one device, the other must carry everything: three tunnels on **each** of the two devices, six in total. With four tunnels, two per device, a failure would leave 2.5 Gbit/s, and requirement 3 fails.

**Partner.** A peering or a VPN fails because the ranges overlap, and would open a path between networks. A private endpoint publishes the API alone.

**Remaining work.** Prefer the tunnel in both directions and check it with flow records; separate route tables in the hub for production and test; allow the claims servers to reach only the flows they need.

<!-- section: key-points -->
## Key points

- Identify the two ends first: one network, many networks, a user, an SD-WAN appliance or a single service each lead to a different option.
- Peering isn't transitive; many networks call for a transit hub. A private endpoint shares one service, even with overlapping addresses.
- A managed gateway removes patching; an appliance brings your policy and tools, with availability to design yourself.
- Private circuits aren't encrypted by default. With IPsec over a circuit, routing must prefer the tunnel in both directions.
- Throughput is limited per tunnel or per gateway: add tunnels with ECMP, and size for the failure case.
- Use both tunnels, two devices and BGP: the provider covers only its own end.
- The tunnel doesn't filter, segment or protect traffic after the gateway.
