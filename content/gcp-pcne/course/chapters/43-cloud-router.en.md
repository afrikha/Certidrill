Cloud Router is the BGP speaker of Google Cloud: it peers with your routers over HA VPN tunnels, VLAN attachments and router appliances, programs what it learns as dynamic routes in the VPC network, and tells your routers which Google Cloud prefixes to use. It doesn't forward packets; the data path stays on the tunnel or attachment. Exam questions give two ASNs, a link-local pair, a failover requirement or a missing prefix, and the answer is one BGP setting: the ASN, the advertised priority (MED), BFD, a custom advertisement, a custom learned route or the network's best path selection mode.

<!-- section: bgp-attributes | objectives: 4.3.1 -->
## BGP attributes: ASN, priority and MED, link-local addresses, authentication

A Cloud Router belongs to one VPC network and one region. Each BGP session sits on an **interface** bound to a tunnel, a VLAN attachment or a subnet (router appliances).

| Attribute | Rule |
| --- | --- |
| Cloud Router ASN | A private ASN (`64512`–`65534` or `4200000000`–`4294967294`); for **Partner Interconnect** the Cloud Router uses ASN `16550` |
| Peer ASN | Your router's ASN; must differ from the Cloud Router ASN in the same region and network, otherwise the API rejects it ("Local ASN conflicts with peer ASN") |
| Peering addresses (HA VPN) | Link-local IPv4 from `169.254.0.0/16`, one pair per tunnel (a `/30`), chosen by you or allocated automatically |
| Peering addresses (Interconnect) | Each VLAN attachment gets a `/29` from `169.254.0.0/16`: `cloudRouterIpAddress` and `customerRouterIpAddress` |
| Peering addresses (router appliance) | Internal RFC 1918 addresses: a Cloud Router interface in the appliance's subnet |
| Advertised route priority | The **base priority** of the session, sent to the peer as **MED**; `100` by default in the documentation's examples; lower is preferred |
| Received MED | Becomes the priority of the dynamic route in the VPC network; lower wins |
| Authentication | Optional **MD5** key on the BGP session; the same key on both sides |
| IPv6 | IPv6 BGP sessions, or MP-BGP on an IPv4 session; not on Classic VPN, router appliances or Cross-Cloud Interconnect attachments |

```bash
gcloud compute routers create cr-euw1 --network=prod-vpc \
  --region=europe-west1 --asn=65010
gcloud compute routers add-interface cr-euw1 --region=europe-west1 \
  --interface-name=if-tun0 --vpn-tunnel=tun0 --ip-address=169.254.10.1 \
  --mask-length=30
gcloud compute routers add-bgp-peer cr-euw1 --region=europe-west1 \
  --peer-name=dc1-tun0 --interface=if-tun0 --peer-ip-address=169.254.10.2 \
  --peer-asn=65001 --advertised-route-priority=100 \
  --md5-authentication-key=EXAMPLE-KEY
```

Using the priority attributes in both directions:

| Goal | Setting |
| --- | --- |
| On-premises must prefer the Interconnect over the VPN for traffic to Google Cloud | Lower `--advertised-route-priority` on the Interconnect sessions, higher on the VPN sessions |
| Google Cloud must prefer the Interconnect for traffic to on-premises | On-premises sends a lower MED (or a shorter AS path, honored across Cloud Routers only in standard best path selection) over the Interconnect |
| Two equal sessions should share traffic | Same advertised priority and same received MED: ECMP |

Cloud Router also supports **graceful restart**: during Cloud Router software maintenance or task migration (up to about 60 seconds), the peer keeps forwarding on the existing routes. Enable it on the on-premises router and keep a hold timer of at least 60 seconds.

> **Exam trap.** MED and advertised priority are directional. The priority you set on the Cloud Router session influences only how **on-premises** reaches Google Cloud. To change how VMs reach on-premises, change what on-premises sends (MED, AS path) or use custom learned routes with a priority.

> **Exam tip.** Partner Interconnect with a **layer 2** partner: you configure BGP on your router with the Cloud Router link-local address and the remote ASN `16550`. With a **layer 3** partner, the provider peers with Cloud Router and you peer with the provider.

<!-- section: bfd | objectives: 4.3.2 -->
## Bidirectional Forwarding Detection

Without BFD, a Cloud Router detects a dead peer when the BGP hold timer expires, about 60 seconds. **BFD** sends fast control packets and tears BGP down when they stop, so traffic moves to the redundant path in seconds.

| Property | Value |
| --- | --- |
| Supported on | BGP sessions on **Dedicated and Partner Interconnect VLAN attachments** only; not HA VPN tunnels, not router appliances |
| Attachment requirement | `dataplaneVersion: 2`; if the field is absent the attachment is version 1 and can't use BFD |
| Modes (`sessionInitializationMode`) | `DISABLED` (default), `PASSIVE` (waits for the peer), `ACTIVE` (starts the session); at least one side must be active |
| Min transmit and receive intervals | 1,000 to 30,000 ms, default 1,000 ms |
| Multiplier | 5 to 16, default 5 |
| Detection time | Agreed interval multiplied by the multiplier: 5,000 ms with the defaults |
| Supported mode | Asynchronous, control packets only; no echo mode, no demand mode |

```bash
gcloud compute routers update-bgp-peer cr-euw1 --region=europe-west1 \
  --peer-name=dc1-att-z1 --bfd-session-initialization-mode=ACTIVE \
  --bfd-min-transmit-interval=1000 --bfd-min-receive-interval=1000 \
  --bfd-multiplier=5
```

The agreed transmit interval is the higher of one side's transmit interval and the other side's receive interval, so a peer configured for 300 ms still works: it runs at Cloud Router's 1,000 ms minimum.

Recommendations from the documentation: identical BFD settings on both routers, a detection timeout of at least 5,000 ms in each direction to avoid flaps, and graceful restart enabled. During Cloud Router maintenance, Cloud Router sends BFD `AdminDown` and the peer keeps BGP up in graceful restart instead of failing over. Flap dampening (not configurable) suppresses repeated BFD notifications, up to one hour.

| Requirement | Choice |
| --- | --- |
| Interconnect failover in seconds instead of about a minute | BFD on every attachment's BGP session, with redundant attachments in both edge availability domains |
| Faster failover between two HA VPN tunnels | Not BFD (unsupported); rely on BGP timers and active/active tunnels |
| Peer supports only sub-second BFD timers | Works: the negotiated interval is 1,000 ms; the minimum detection time is still 5 seconds |
| Old attachment can't enable BFD | Dataplane version 1: create a new attachment |

> **Exam trap.** BFD is disabled by default and set **per BGP session**. Enabling it on one attachment of a redundant pair leaves the other one on BGP-only detection.

<!-- section: custom-routes | objectives: 4.3.3 -->
## Custom advertised routes and custom learned routes

**Advertised routes.** Advertisement mode exists at the router level and at each BGP session. A session in default mode inherits the router's behavior; a session in custom mode ignores the router setting.

| Mode | Advertises |
| --- | --- |
| Default, regional dynamic routing | The subnets of the Cloud Router's region, MED = base priority |
| Default, global dynamic routing | Subnets of all regions; subnets of other regions with MED = base priority plus an inter-region cost |
| Default, NCC | Also subnet routes imported from NCC VPC spokes, for eligible hybrid spokes |
| Custom | Only the prefixes you list, or the prefixes plus the subnet group `ALL_SUBNETS`; custom ranges always use the base priority |

Custom advertisement is the answer whenever on-premises needs a prefix that isn't a local subnet:

- Subnets of a **peered VPC network** (Cloud Router never advertises them by default).
- Private services access or other producer ranges reached through peering.
- Google API VIPs for on-premises Private Google Access (`199.36.153.8/30` or `199.36.153.4/30`).
- `35.199.192.0/19`, the source range of Cloud DNS outbound forwarding queries, so that on-premises DNS servers reply through the hybrid link.
- A summary (`10.0.0.0/8`) instead of many subnets, or a default route `0.0.0.0/0` for internet egress through Google Cloud.

```bash
gcloud compute routers update cr-euw1 --region=europe-west1 \
  --advertisement-mode=CUSTOM --set-advertisement-groups=ALL_SUBNETS \
  --set-advertisement-ranges=10.80.0.0/16,199.36.153.8/30
gcloud compute routers update-bgp-peer cr-euw1 --region=europe-west1 \
  --peer-name=dc1-tun0 --advertisement-mode=CUSTOM \
  --set-advertisement-ranges=10.0.0.0/8
```

A custom range that exactly matches an advertised subnet is ignored (no duplicate). Changing the base priority doesn't change site-to-site re-advertisement in NCC; use BGP route policies for finer control.

**Custom learned routes.** You configure them on a BGP session to simulate prefixes the peer doesn't advertise, typically when you can't administer the peer (a managed provider router, a partner, a third-party appliance).

| Property | Value |
| --- | --- |
| Configured on | A Cloud Router BGP peer (HA VPN tunnel, VLAN attachment, router appliance) |
| Priority | `--custom-learned-route-priority`, 0 to 65535, treated like MED; 100 if omitted; one value for all ranges of the session |
| Lifecycle | Withdrawn when the BGP session for the next hop goes down |
| Overlap with a subnet | The subnet route wins; equal or more specific custom routes are ignored |
| Purpose | The only way to give a VLAN attachment or HA VPN tunnel a non-BGP route |

```bash
gcloud compute routers update-bgp-peer cr-euw1 --region=europe-west1 \
  --peer-name=dc1-tun0 --add-custom-learned-route-ranges=172.20.0.0/16 \
  --custom-learned-route-priority=200
gcloud compute routers get-status cr-euw1 --region=europe-west1
```

`--set-custom-learned-route-ranges` overwrites the list (empty value clears it), `--add-` and `--remove-` edit it. Custom learned routes count against the same learned-route quotas as BGP routes.

| Requirement | Choice |
| --- | --- |
| On-premises must reach a VPC peered with the VPN VPC | Custom advertisement of the peered ranges + export/import custom routes on the peering |
| The provider's router advertises nothing useful, and you can't change it | Custom learned routes on that session |
| On-premises routers accept only one summary prefix | Custom advertisement of the summary, without `ALL_SUBNETS` |
| Advertise a different set of prefixes to one site only | Custom mode on that BGP session (overrides the router setting) |

> **Exam trap.** Adding a range to the **router** has no effect on a BGP session that is itself in custom mode: that session uses only its own list. Check the session's advertisement mode first.

<!-- section: best-path-selection | objectives: 4.3.4 -->
## Legacy or standard best path selection

The **best path selection mode** is a VPC network setting that decides how Cloud Routers rank next hops for the same prefix.

| | Legacy (default for new networks) | Standard |
| --- | --- | --- |
| AS path length | Compared only inside a single Cloud Router BGP task | Compared across **all** Cloud Routers of the network |
| Origin | IGP over EGP over Incomplete | Same |
| MED | Smallest MED | Always compared, or only between routes from the same neighbor AS (`bgpAlwaysCompareMed`) |
| Inter-region cost (global routing) | Added to MED for next hops of other regions | `ADD_COST_TO_MED` or `DEFAULT` (keep original MED) with `bgpInterRegionCost` |
| Custom learned routes | Priority as MED | AS path length 1, origin Incomplete, inter-region cost 0 |

```bash
gcloud compute networks update prod-vpc --bgp-best-path-selection-mode=STANDARD \
  --bgp-bps-always-compare-med --bgp-bps-inter-region-cost=ADD_COST_TO_MED
```

All next hops with the best rank (and the smallest inter-region cost) become dynamic routes with ECMP; lower-ranked next hops are programmed at a lower priority and take over when the best ones are withdrawn.

Choose **standard** when you need a feature that depends on it: honoring **AS path prepending** across Cloud Routers in different regions or tasks, controlling MED comparison across neighbor ASNs, or keeping the original MED across regions. Otherwise the documentation recommends **legacy**.

| Scenario | Mode |
| --- | --- |
| On-premises prepends its AS path on the backup site and Google Cloud must prefer the primary site in every region | Standard |
| Two providers advertise the same prefix with different ASNs and their MEDs must be compared | Standard with always-compare MED |
| VMs in `us-central1` must choose an `europe-west1` path by its original MED, ignoring distance | Standard with `bgpInterRegionCost=DEFAULT` |
| No AS path or MED requirement | Legacy (default) |

> **Exam trap.** In legacy mode, AS path prepending sent by on-premises often appears to do nothing: two Cloud Routers in different regions each pick their own best path and the shorter AS path isn't compared between them. The fix is standard mode or using MED instead of prepending.

<!-- section: key-points -->
## Key points

- Cloud Router ASN: private, or `16550` for Partner Interconnect; it must differ from the peer ASN.
- HA VPN peers on link-local `/30` pairs, VLAN attachments on a `/29`, router appliances on RFC 1918 interfaces; MD5 is optional and must match.
- Advertised priority (MED to on-premises) steers inbound traffic; received MED steers outbound traffic; lower wins.
- BFD only on Interconnect VLAN attachments with dataplane version 2, disabled by default, 1,000 ms intervals and multiplier 5 minimum: 5-second detection.
- Custom advertisement for peered VPC ranges, Google API VIPs, summaries and default routes; a session in custom mode ignores the router list.
- Custom learned routes simulate peer prefixes, priority 0–65535 (default 100), withdrawn with the session.
- Legacy best path selection is the default; standard compares AS path across Cloud Routers and controls MED and inter-region cost.
