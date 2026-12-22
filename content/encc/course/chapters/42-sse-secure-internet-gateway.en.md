A branch of the SD-WAN fabric can send its internet traffic to a cloud security service instead of inspecting it on the router or carrying it to a data center. SD-WAN Manager then creates the tunnels, tests the path through them and steers the traffic. This chapter configures that connection with Cisco Secure Access as the main example. Chapter 15 explains why you choose this model, chapter 35 builds the same kind of tunnel by hand on an IOS XE router, and chapter 53 diagnoses both.

<!-- section: sig-and-sse | objectives: 4.1.2 -->
## SIG, SSE and the two kinds of tunnels

SD-WAN Manager uses two names. **Secure internet gateway (SIG)** is the older feature, for Umbrella, Zscaler and any third-party gateway. **Security service edge (SSE)** is the newer one, for Cisco Secure Access and Zscaler. Umbrella SIG reaches its end of sale on 31 January 2027; Secure Access succeeds it.

| | Automatic tunnel | Manual tunnel |
| --- | --- | --- |
| Who creates the provider's side | SD-WAN Manager, through the provider's API | You, in the provider's portal |
| What you give | API credentials and a few choices | Type, source, destination, pre-shared key (IPsec) |
| Providers | Secure Access (IPsec); Zscaler (IPsec or GRE); Umbrella (IPsec) | Any gateway that accepts IPsec or GRE |
| Layer 7 tracker | Created and attached by default | You create it and attach it |

For Secure Access, SD-WAN Manager provisions a **network tunnel group** for each router and gives the router the attributes that it needs. The tunnel type is IPsec and can't be changed. With a manual tunnel, you create the group in Secure Access with static routing. Its tunnel ID becomes the local IKE identity of the router, and its passphrase the pre-shared key.

| Integration | First releases (IOS XE, Manager) |
| --- | --- |
| Secure Access | 17.13.1a, 20.13.1 |
| Zscaler in the SSE workflow | 17.14.1a, 20.14.1 |
| Context sharing | 17.15.1a, 20.15.1 |

> **Exam trap.** The SSE policy offers GRE for Zscaler only. A requirement for GRE tunnels to Secure Access through this workflow can't be met.

<!-- section: prerequisites | objectives: 4.1.2 -->
## Prerequisites

Most failed deployments come from this list:

| Prerequisite | Why |
| --- | --- |
| A configuration group is associated with the router and deployed | The SSE policy belongs to a policy group, which completes it |
| API key and secret from the provider, with **write** access to tunnels and tunnel groups | SD-WAN Manager creates the objects |
| Organization ID | It identifies your tenant |
| DNS server and `ip domain lookup` on the router, internet access | The router resolves and calls the provider |
| NAT enabled on the internet-facing interface | The tunnel uses an interface with NAT by default |

You enter the credentials once, under **Administration > Settings > Cloud Credentials**. In Secure Access, the key needs read and write access to network tunnel groups, tunnels and identities, and read access to regions. The secret is shown once: if you lose it, create another key. Before you change the credentials, remove the existing SSE configuration with the credentials that created it.

If the router also runs an NGFW policy with rules on the self zone, those rules must inspect DNS and HTTPS. Otherwise the router can't complete its exchange with the SSE API.

<!-- section: sse-policy | objectives: 4.1.2 -->
## Creating the SSE policy

The work has three steps: credentials, tunnels, redirection. The tunnels are defined in **Configuration > Policy Groups > Secure Internet Gateway/Secure Service Edge**. The button is **Add Secure Service Edge**, or **Add Secure Internet Access** in some releases (20.18).

1. Choose the provider and, if you want it, context sharing.
2. Enter the **source IP address of the tracker**, without a mask. Use a device-specific value: each router needs its own, a private address outside 169.254.0.0/16, a range reserved for the tunnel endpoints.
3. Add the tunnels: name (`ipsec1`), source interface, and data center, **Primary** or **Secondary**.
4. Choose the **region**. The secondary region is selected automatically.
5. Under High Availability, add the **interface pairs**.
6. Associate the policy with a policy group, and deploy it.

The source of a tunnel can be a physical interface or a loopback. With a loopback, also set **Tunnel Route Via**, the WAN interface that carries the tunnel. Loopbacks let one WAN interface source several tunnels. Create them first in the transport profile, or they don't appear in the list.

Parameters to know:

| Parameter | Default | Advice |
| --- | --- | --- |
| IP MTU | 1400 bytes (576 to 2000) | Cisco's Secure Access example uses 1390 |
| TCP MSS | None: adjusted automatically | 1350 in the same example |
| DPD interval | 10 s | Keep it |
| IKE cipher suite | AES 256 CBC SHA1 | Choose a SHA2 suite |
| IKE Diffie-Hellman group | Set it yourself | 20 in the example |
| IPsec cipher suite | AES 256 GCM | Keep it |
| IKE and IPsec rekey | 14,400 s and 3,600 s | Keep them |

The lists still contain weak values such as Diffie-Hellman group 2 for perfect forward secrecy. They exist for old peers, not for a new design.

> **Exam trap.** Changing the provider or the tunnel type takes **two deployments**: remove the old configuration and deploy, then add the new one and deploy. The tunnel group of a deleted configuration remains in the Secure Access dashboard, named after the chassis ID of the router: delete it by hand before you provision the router again.

<!-- section: high-availability | objectives: 4.1.2 -->
## Active and backup tunnels

An **interface pair** joins an active tunnel, to the primary data center, with a backup tunnel, to the secondary one. The backup can be `None`.

| Design | Pairs |
| --- | --- |
| Active and backup | One active tunnel, one backup |
| Active and active | Two or more active tunnels without backup |
| Both | Several pairs, each with its backup |

Each tunnel has a **weight** from 1 to 255. With equal weights, the router shares the flows equally (ECMP). With weights of 10 and 20, the traffic is divided in a 10:20 ratio. An option of the SIG feature, source-only load sharing, sends all the flows of a source address through one tunnel. The mapping isn't sticky: when a tunnel fails, a source can move to another tunnel.

Why several active tunnels? The throughput of one tunnel is limited: Cisco's Secure Access documents size it at 1 Gbps. A site that needs more builds several tunnels, each from its own loopback, in the same tunnel group. The maximum number of pairs depends on the release and on the provider, so take it from the question.

Every tunnel to the same provider still crosses your WAN circuits. For a site with two internet providers, source the tunnels from both. At a site with two routers, each router has its own tunnel group, and NAT is enabled on the Secure Access side, so that both can send traffic from the same subnet.

> **Exam trap.** Tunnels defined without an interface pair stay down. The tunnel list looks complete and the credentials work, but High Availability is empty.

<!-- section: trackers | objectives: 4.1.2 -->
## Trackers: testing beyond the tunnel

IKE only proves that the peer answers. The provider's inspection service can be unreachable behind a healthy tunnel. A **tracker** therefore sends HTTP probes through each tunnel and measures them.

| Setting | Default | Range |
| --- | --- | --- |
| Threshold | 300 ms | 100 to 1,000 ms |
| Probe interval | 60 s | 20 to 600 s |
| Multiplier | 3 | 1 to 10 |

A change of state waits for the multiplier times the interval: 180 seconds with the defaults. An interval of 20 seconds with a multiplier of 3 reduces this to 60 seconds.

The probes use VPN 65530, reserved for trackers, with the source address that you configured. When the tracker fails:

1. IKE and IPsec stay up.
2. The routes that point to the tunnel go to standby.
3. Traffic moves to the other active tunnels, or to the backup.
4. SD-WAN Manager shows the tunnel as **degraded**, not down.

From 17.14.1a, packet loss and jitter also count. The profile defaults given for the command line are 10 % loss, 300 ms latency and 20 ms jitter.

> **Exam tip.** "IPsec is up, but no traffic uses the tunnel" points to the tracker. Check its source address, DNS and the latency threshold before you touch the IKE parameters.

<!-- section: redirect-traffic | objectives: 4.1.2 -->
## Redirecting traffic into the tunnels

Tunnels that are up carry nothing until you redirect traffic from the service VPN. Two methods exist.

| | Service route | Traffic policy rule |
| --- | --- | --- |
| Where | Service profile of the configuration group, in the service VPN | **Application Priority & SLA** policy, in the policy group |
| Selects by | Destination prefix, usually `0.0.0.0/0` | Application, source, destination, port |
| Exceptions | Not possible per application | Yes, with earlier rules |
| Option for the loss of all tunnels | None in the route itself | **Fallback to Routing**: the traffic goes through the overlay |

For a SIG tunnel, the service route looks like this on the router:

```text
Edge1(config)# ip sdwan route vrf 10 0.0.0.0/0 service sig
```

Delete the old static route to the internet in that VPN, so that it doesn't compete with the service route.

With a traffic policy, set the direction **From Service** and the default action **Accept**. The first matching rule wins, so the exceptions come first:

| Order | Match | Action |
| --- | --- | --- |
| 1 | Destination in the private prefixes | Accept: follows the overlay |
| 2 | Trusted SaaS application | Local internet exit |
| 3 | DNS to the DNS security resolvers | Local internet exit |
| 4 | Source in the user subnet | SSE, with or without Fallback to Routing |

Fallback to Routing is a security decision. With it, internet traffic crosses the overlay when all the SIG or SSE tunnels are down, so the site at the other end must be able to inspect it. The question tells you whether the company accepts that second path.

Two restrictions: one sequence can't combine a DNS redirection with SIG, and `redirect-dns umbrella` works only for direct internet access.

> **Exam trap.** If rule 4 comes first, the private traffic of these users is sent to Secure Access instead of the data center. The tunnels are fine: the order of the rules is wrong.

<!-- section: context-and-verification | objectives: 4.1.2 -->
## Context sharing and verification

By default, the provider sees a tunnel, not the segment behind it. **Context sharing** adds the VPN, the security group tag (SGT) or both, so that the cloud policy can treat guests and employees differently. SD-WAN Manager sends the VPN information to the provider in the control plane; the VPN and the SGT travel with the data. SGT sharing also needs an integration with ISE. Once enabled in the settings, context sharing can't be disabled.

| Question | Where to look |
| --- | --- |
| Are the tunnels up, down or degraded? | **Monitor > Security**, SIG/SSE tunnel status |
| Which tunnel, which role, which data center? | **Monitor > Tunnels > SIG/SSE Tunnels** |
| What does the router think? | `show sse all`: role, local state, tracker state, data center, provider, context sharing |
| Did the provisioning fail? | Audit logs in SD-WAN Manager |
| Does Secure Access receive the traffic? | Network connections and activity search in the Secure Access dashboard |

For the older SIG feature, the command is `show sdwan secure-internet-gateway tunnels`.

<!-- section: key-points -->
## Key points

- Order: credentials, tunnels, redirection. A deployed configuration group comes before all three.
- Secure Access: automatic IPsec tunnels, one tunnel group per router; choose the primary region, the secondary follows.
- No interface pair, no tunnel. Active goes to the primary data center, backup to the secondary.
- Equal weights give ECMP. More throughput means more active tunnels, sourced from loopbacks.
- The tracker sends HTTP probes in VPN 65530: 300 ms, 60 s, multiplier 3. When it fails, IKE stays up and the routes go to standby.
- A service route sends everything; a traffic policy selects by application and allows exceptions.
- Fallback to Routing uses the overlay when all the tunnels are down.
- Two deployments to change the provider or the tunnel type.
