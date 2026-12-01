Private connectivity questions ask how workloads, on-premises hosts and Google APIs talk to each other without crossing the public internet, and how that traffic is encrypted. The decision usually turns on four facts: whether the two sides share an administrator, whether routing must be transitive, whether the link must be encrypted (Cloud Interconnect isn't by default), and whether Google API calls must stay inside a VPC Service Controls perimeter.

<!-- section: vpc-to-vpc | objectives: 2.3.1 -->
## Private connectivity between VPC networks and projects

| Requirement | Choose | Security notes |
| --- | --- | --- |
| Many projects of one organization use one centrally governed network | **Shared VPC** | Network and firewall in the host project, central admins; service projects get Network User on chosen subnets |
| Two networks with separate administrators need full private connectivity | **VPC Network Peering** | Non-transitive; all subnet routes exchanged; firewall rules not exchanged; can cross organizations; fails if subnet ranges overlap |
| A consumer must reach only one service of a producer network, possibly with overlapping ranges | **Private Service Connect** (endpoint to a service attachment) | Unidirectional, one IP per service, producer controls an accept list of consumer projects or networks |
| Many VPC networks need transitive connectivity | Network Connectivity Center with VPC spokes | Hub-and-spoke routing instead of a mesh of peerings; include/exclude **export filters** per spoke; spokes in other projects or organizations become active after a hub administrator approves the proposal; two spokes of the same hub can't also be peered |
| Managed services (Cloud SQL, Memorystore) on private IPs | Private services access | A reserved range (`--purpose=VPC_PEERING`) peered with the service producer network |

Choosing between the first two:

- Shared VPC keeps **one** security policy (one set of firewall rules, routes and network policies) for many projects; use it within an organization when the security team must keep control of networking.
- Peering keeps **two** independent administrations; use it when teams or organizations must stay separate. Each side must allow the other's ranges in its own firewall, and peering can be restricted with `constraints/compute.restrictVpcPeering`.
- PSC exposes a service, not a network: producers publish a service attachment, and `constraints/compute.restrictPrivateServiceConnectConsumer` / `restrictPrivateServiceConnectProducer` limit who can connect.

**Private Google Access for on-premises hosts** is part of the same objective: on-premises hosts connected by Cloud VPN or Cloud Interconnect reach Google APIs through the VPC network, without public internet access (configuration in the Google APIs section below).

> **Exam trap.** Peering A–B and B–C doesn't connect A and C. If a stem needs spoke-to-spoke traffic, choose Network Connectivity Center or Shared VPC, not more peering "through" the hub.

<!-- section: hybrid-connectivity | objectives: 2.3.2 -->
## Private connectivity and encryption between data centers and VPC networks

| Option | Path | Encrypted | SLA / capacity |
| --- | --- | --- | --- |
| HA VPN | IPsec over the internet | Yes (IPsec) | 99.99 % for most topologies; two interfaces, two external IPs; BGP only |
| Classic VPN | IPsec over the internet | Yes | 99.9 %; static routing only; no IPv6 |
| Dedicated Interconnect | Direct physical connection to Google | **No** by default | 99.9 % or 99.99 % depending on topology; 10, 100 or 400 Gbps circuits |
| Partner Interconnect | Through a service provider | **No** by default | 50 Mbps to 50 Gbps VLAN attachments |
| Cross-Cloud Interconnect | Direct connection to another cloud | Not by default | Physical link between clouds |

HA VPN facts: Google recommends it over Classic VPN; each tunnel carries up to 250,000 packets per second (about 1 to 3 Gbps); IKEv1 or IKEv2 with a pre-shared key only, IKEv2 required for IPv6 and cipher selection; ESP in tunnel mode only. Restrict the allowed peer gateways with `constraints/compute.restrictVpnPeerIPs`.

**Encrypting Cloud Interconnect.** Traffic on Cloud Interconnect never crosses the public internet, but it isn't encrypted. Three options, which can be combined:

| Option | Encrypts | Notes |
| --- | --- | --- |
| **MACsec for Cloud Interconnect** | Layer 2, between your on-premises router and Google's peering edge router | Dedicated Interconnect on 10, 100 and 400 Gbps circuits (Partner: with the provider's help); GCM-AES-256-XPN recommended; pre-shared CAK/CKN; no extra cost; doesn't encrypt inside Google |
| **HA VPN over Cloud Interconnect** | Layer 3 IPsec, from your VPN device to the HA VPN gateway in the VPC network | Encryption chosen when the VLAN attachment is created (`--encryption=IPSEC`, can't be added later); such attachments carry only IPsec traffic, IPv4 only (no dual stack, MTU fixed at 1440); **two Cloud Routers**: one created with `--encrypted-interconnect-router` for the encrypted attachments only (never for unencrypted attachments or VPN tunnels), another for the BGP sessions of the HA VPN tunnels; up to 50 Gbps per encrypted attachment; Dedicated or Partner |
| Application TLS | End to end between applications | Independent of the network |

```bash
# Encrypted VLAN attachment and HA VPN gateway bound to it
gcloud compute addresses create hagw-range-a --region=europe-west1 \
  --purpose=IPSEC_INTERCONNECT --addresses=192.168.10.0 --prefix-length=29 \
  --network=prod-vpc
gcloud compute interconnects attachments dedicated create att-a \
  --interconnect=ic-paris-1 --region=europe-west1 --router=ic-router \
  --encryption=IPSEC --ipsec-internal-addresses=hagw-range-a
gcloud compute vpn-gateways create hagw-ic --network=prod-vpc \
  --region=europe-west1 --interconnect-attachments=att-a,att-b
```

Enforce encrypted attachments for new VLAN attachments with the managed constraint `constraints/compute.managed.allowedVlanAttachmentEncryption` (value `IPSEC`), and control who may use Interconnect with `constraints/compute.restrictDedicatedInterconnectUsage` and `constraints/compute.restrictPartnerInterconnectUsage`.

| Requirement | Answer |
| --- | --- |
| Encrypted, quick to set up, a few Gbps | HA VPN |
| High bandwidth, private path, regulator requires encryption of the link | Cloud Interconnect with MACsec, or HA VPN over Cloud Interconnect |
| Encryption must terminate inside the VPC network, not at Google's edge | HA VPN over Cloud Interconnect |
| 99.99 % availability over VPN | HA VPN in a supported topology with BGP |

> **Exam trap.** "Interconnect is private, so it's encrypted" is the classic distractor. MACsec stops at Google's edge router; only IPsec (HA VPN over Interconnect) or TLS reaches the workload network encrypted.

<!-- section: google-apis-private | objectives: 2.3.3 -->
## Private connectivity to Google APIs

**Private Google Access (PGA)** lets VMs **without external IPs** reach Google APIs. It is enabled per subnet and needs a route to the default internet gateway (or to the VIP range) and egress allowed by the firewall. VMs with an external IP don't need it.

```bash
gcloud compute networks subnets update app-subnet --region=europe-west1 \
  --enable-private-ip-google-access
```

**Domains and VIPs.**

| Domain | IPv4 range | Serves | Use when |
| --- | --- | --- | --- |
| Default domains (`*.googleapis.com` public IPs) | Google public IPs | All APIs | No DNS change needed |
| `private.googleapis.com` | `199.36.153.8/30` | Most Google APIs, whether or not VPC Service Controls supports them | Private path to all APIs, no perimeter requirement |
| `restricted.googleapis.com` | `199.36.153.4/30` | **Only** APIs supported by VPC Service Controls; blocks the others | Workloads inside a service perimeter |

To use a VIP, create a Cloud DNS private zone for `googleapis.com` with an A record for the chosen domain and a `CNAME` for `*.googleapis.com` pointing to it, and make sure the VIP range is routed to the default internet gateway. Other API domains (`*.pkg.dev`, `*.gcr.io`) need their own zones.

**Private Google Access for on-premises hosts:**

1. Connect on-premises to the VPC network with Cloud VPN or VLAN attachments.
2. Advertise the VIP range to on-premises with a Cloud Router custom route advertisement; the tunnels or attachments used must be in the region where requests enter.
3. Keep a VPC route for the VIP range with the default internet gateway as next hop.
4. In on-premises DNS, resolve `*.googleapis.com` to the VIP (forward to a Cloud DNS inbound server policy, or host the records). Don't mix addresses of the two VIPs.
5. Allow the VIP range in on-premises firewalls (VPC firewall rules don't filter this traffic).

```bash
gcloud compute routers update onprem-router --region=europe-west1 \
  --advertisement-mode=custom --set-advertisement-groups=all_subnets \
  --set-advertisement-ranges=199.36.153.4/30
gcloud dns managed-zones create googleapis --dns-name=googleapis.com. \
  --visibility=private --networks=prod-vpc --description="Restricted VIP"
gcloud dns record-sets create restricted.googleapis.com. --zone=googleapis \
  --type=A --ttl=300 --rrdatas=199.36.153.4,199.36.153.5,199.36.153.6,199.36.153.7
gcloud dns record-sets create "*.googleapis.com." --zone=googleapis \
  --type=CNAME --ttl=300 --rrdatas=restricted.googleapis.com.
```

**Private Service Connect endpoints for Google APIs** give the APIs an internal IP address **you choose** in your VPC network, instead of the fixed VIPs. The API bundle is `all-apis` (like the private VIP) or `vpc-sc` (like the restricted VIP). An endpoint can't be modified after creation, and its name is 1 to 20 lowercase letters and digits. Service Directory publishes names such as `storage-ENDPOINT.p.googleapis.com`. Reachable from on-premises over VPN or Interconnect (advertise the IP, forward DNS to an inbound forwarder), but **not** from peered VPC networks. A PSC endpoint doesn't replace PGA: VMs without an external IP must still be in a subnet with Private Google Access enabled to use it.

```bash
gcloud compute addresses create apis-psc-ip --global \
  --purpose=PRIVATE_SERVICE_CONNECT --addresses=10.255.0.10 --network=prod-vpc
gcloud compute forwarding-rules create apisvpcsc --global --network=prod-vpc \
  --address=apis-psc-ip --target-google-apis-bundle=vpc-sc
```

| Requirement | Choose |
| --- | --- |
| Private VMs call Cloud Storage; no perimeter | PGA on the subnet (default domains or private VIP) |
| VMs inside a perimeter must not reach unsupported APIs | PGA with `restricted.googleapis.com` DNS, or PSC endpoint with `vpc-sc` |
| On-premises hosts must use Google APIs without internet access | PGA for on-premises hosts (VIP advertised over VPN or Interconnect) |
| API traffic must use an IP from our own plan, or a regional endpoint | PSC endpoint for Google APIs |
| Send Google API traffic through a load balancer you manage | PSC backends for Google APIs (NEGs behind the load balancer) |

> **Exam trap.** Cloud NAT is never needed to reach Google APIs: traffic to Google APIs from a subnet with PGA uses Private Google Access even when the VM also uses Cloud NAT.

<!-- section: cloud-nat | objectives: 2.3.4 -->
## Cloud NAT for outbound traffic

Cloud NAT is a software-defined, regional NAT configured on a Cloud Router. It translates **outbound** connections and their responses only; it never accepts unsolicited inbound connections, so private VMs stay unreachable from the internet.

| Type | Translates | Use |
| --- | --- | --- |
| Public NAT | Private source to regional **external** IPs | Internet access for VMs without external IPs, GKE nodes, Cloud Run and Cloud Run functions (Direct VPC egress or Serverless VPC Access), App Engine standard (Serverless VPC Access) |
| Private NAT | Private source to IPs from a `PRIVATE_NAT` subnet | Overlapping ranges between Network Connectivity Center VPC spokes, or to on-premises over VPN or Interconnect (Hybrid NAT); not for peered networks; TCP and UDP only |

Security-relevant settings:

- **NAT IP allocation**: automatic, or **manual** reserved static addresses when a partner must allowlist your source IPs.
- **Subnet scope**: all ranges of all subnets in the region, primary ranges only, or a custom list of subnets and ranges; NAT only the tiers that need internet.
- **Ports**: static or dynamic port allocation (minimum and maximum ports per VM); endpoint-independent mapping is off by default.
- **Logging**: translations and errors to Cloud Logging, for audit and debugging.
- **Firewall**: egress rules apply to the VM before translation; no firewall rule is needed for NAT itself.
- A VM with an external IP never uses Public NAT; the external address takes precedence.
- Restrict which subnets may use Cloud NAT with `constraints/compute.restrictCloudNATUsage`.

```bash
gcloud compute routers create nat-router --network=prod-vpc --region=europe-west1
gcloud compute addresses create nat-ip-1 nat-ip-2 --region=europe-west1
gcloud compute routers nats create prod-nat --router=nat-router \
  --region=europe-west1 --nat-custom-subnet-ip-ranges=app-subnet \
  --nat-external-ip-pool=nat-ip-1,nat-ip-2 --enable-dynamic-port-allocation \
  --enable-logging --log-filter=ALL
```

| Requirement | Answer |
| --- | --- |
| Private VMs download patches; nothing inbound | Public NAT |
| A SaaS partner allowlists our egress IPs | Public NAT with manually reserved static NAT IPs |
| Outbound web only to approved URLs | Secure Web Proxy (which itself egresses through Cloud NAT) |
| Admins need SSH to private VMs | IAP TCP forwarding, not NAT |
| Two VPC spokes with overlapping ranges must talk | Private NAT with Network Connectivity Center |

> **Exam trap.** Cloud NAT doesn't filter destinations. "Allow outbound internet only to `*.partner.example`" needs Secure Web Proxy or a Cloud NGFW egress rule with FQDN objects in addition to NAT.

<!-- section: key-points -->
## Key points

- Shared VPC for one governed network across projects; peering for separate administrations (non-transitive, no firewall exchange); PSC to expose one service; NCC for transitive multi-VPC routing.
- HA VPN: IPsec, BGP, 99.99 %; Cloud Interconnect is private but unencrypted: add MACsec (link to Google's edge) or HA VPN over Interconnect (IPsec into the VPC, `--encryption=IPSEC` at attachment creation).
- PGA is per subnet for VMs without external IPs; `private.googleapis.com` = `199.36.153.8/30`, `restricted.googleapis.com` = `199.36.153.4/30` (VPC SC services only); on-premises access needs route advertisement, a VPC route to the default internet gateway and DNS.
- PSC endpoints for Google APIs (`all-apis` or `vpc-sc`) use your own IP; not reachable from peered networks.
- Cloud NAT: outbound only, regional, manual IPs for allowlisting, logging, no destination filtering; Private NAT for overlapping ranges.
