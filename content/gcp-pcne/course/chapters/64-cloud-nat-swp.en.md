Internet egress questions test two products that solve different problems. **Public Cloud NAT** gives VMs without external IP addresses outbound connectivity through a small, controlled set of public addresses, and its exam questions are about how many addresses and ports you need, how to keep a stable allowlist, and why connections are dropped. **Secure Web Proxy** decides *which* web destinations a workload may reach, with identity-based rules, logging and optional TLS inspection. This chapter configures Cloud NAT IP addressing (automatic and manual), static and dynamic port allocation, and Secure Web Proxy in explicit and next hop modes.

<!-- section: cloud-nat-ip-addressing | objectives: 6.3.1 -->
## Public Cloud NAT IP addressing

A Public Cloud NAT gateway is a **regional**, software-defined configuration attached to a **Cloud Router** in one VPC network and region. It is not a proxy or a VM: translation is done by Andromeda on each host, so there is no throughput bottleneck and no instance to make highly available. It translates **outbound** connections (and their responses) only; it never accepts unsolicited inbound connections.

What the gateway serves:

- The subnet ranges you select: all ranges of all subnets in the region, all primary ranges, or a per-subnet list including chosen secondary ranges (GKE Pods).
- Only interfaces **without an external IP address**: a VM with an external IP on an interface uses its own address for that interface, not NAT.
- Compute Engine VMs, GKE nodes and Pods, and serverless egress through Direct VPC egress or Serverless VPC Access connectors.

**Automatic or manual NAT IP addresses**

| | Automatic allocation | Manual allocation |
| --- | --- | --- |
| Who reserves the IPs | The gateway adds and removes regional external static IPs according to the number of VMs and ports per VM | You reserve regional static external IPs and list them on the gateway |
| Network Service Tier | Premium by default, Standard supported; changing the tier releases the IPs and assigns new ones | Premium, Standard, or both on one gateway, but all active IPs of one rule (including the default rule) must share a tier |
| Quotas | Auto-allocated IPs don't count toward the per-project static IP quota | Your reserved IPs count toward quota |
| Predictability | The next IP added can't be predicted | You know every IP: suitable for partner allowlists |
| Running out | The gateway adds IPs as needed | Packets are dropped when ports are exhausted, recorded by Cloud NAT error logging |
| Removal | An IP is released only when no VM uses any of its ports; VMs aren't moved between IPs, so the IP count may not drop with the VM count | You remove IPs yourself, optionally after **draining** them |

```bash
# Automatic allocation, all subnet ranges of the region, error logging
gcloud compute routers create nat-router --network=prod-vpc \
  --region=europe-west1
gcloud compute routers nats create prod-nat --router=nat-router \
  --region=europe-west1 --auto-allocate-nat-external-ips \
  --nat-all-subnet-ip-ranges --enable-logging --log-filter=ERRORS_ONLY

# Manual allocation with two reserved addresses
gcloud compute addresses create nat-ip-1 nat-ip-2 --region=europe-west1
gcloud compute routers nats update prod-nat --router=nat-router \
  --region=europe-west1 --nat-external-ip-pool=nat-ip-1,nat-ip-2
```

| Requirement | Choice |
| --- | --- |
| A SaaS partner allowlists your source addresses | Manual allocation with reserved static IPs |
| Fluctuating fleet, minimal operations, no allowlist | Automatic allocation |
| Track IP additions in logs or alert on them | Not possible with automatic allocation (reservation events aren't logged); use manual allocation |
| Remove an address without cutting established sessions | Manual allocation, move the IP to the drain list first |
| Different source IPs for different destinations from the same subnets | Public NAT rules that match destinations and use their own IP list |

**Switching and draining**

- Switching from automatic to manual **does not keep** the auto-allocated IPs: they are deleted, and **all active NAT connections break**. Reserve the new addresses and plan a maintenance window; inform partners of the new allowlist first.
- Removing a manual IP outright breaks its established connections immediately. **Draining** stops new connections on that IP and keeps established ones until they close.
- Draining applies only to removals: a newly added manual IP is used immediately.

```bash
# Drain nat-ip-1: keep it only for existing connections
gcloud compute routers nats update prod-nat --router=nat-router \
  --region=europe-west1 --nat-external-ip-pool=nat-ip-2 \
  --nat-external-drain-ip-pool=nat-ip-1
```

> **Exam trap.** Moving a gateway from automatic to manual allocation can't "promote" the current auto-allocated addresses to reserved ones in place: they are released and connections reset. If the requirement is "keep the same public IPs", the design should have used manual allocation from the start.

> **Exam trap.** Cloud NAT is outbound only. "Allow a partner to initiate connections to a VM without an external IP" is a load balancer (or an external IP) requirement, not a Cloud NAT one.

Other behavior questions use:

| Symptom | Cause |
| --- | --- |
| A VM with an external IP doesn't use the NAT addresses | NAT serves only interfaces without an external IP |
| New subnet's VMs have no internet access | The gateway was set to a list of subnets that doesn't include it; use all subnet ranges or add it |
| VMs in another region have no egress | A gateway serves one region; create one per region |

<!-- section: cloud-nat-ports | objectives: 6.3.2 -->
## Static and dynamic port allocation

Each NAT IP address provides **64,512 TCP and 64,512 UDP** source ports (ports 0–1,023 are never used). The gateway gives each VM a block of ports; a VM can draw ports from several of the gateway's IPs. The number of ports per VM limits **simultaneous connections to one unique destination** (IP address, port and protocol): with 1,024 ports, a VM can hold 1,024 concurrent connections to each destination.

| | Static port allocation | Dynamic port allocation (DPA) |
| --- | --- | --- |
| Default for | Public NAT | Private NAT |
| Setting | Minimum ports per VM (default **64**) | Minimum (default **32**) and maximum ports per VM |
| Behavior | Fixed block per VM, regardless of use | Starts at the minimum, **doubles** as the VM nears exhaustion, up to the maximum; released when usage drops |
| Fits | Uniform fleets with similar egress patterns | Mixed fleets: a few heavy VMs and many light ones |
| Endpoint-independent mapping | Supported (EIM requires static allocation) | **Incompatible** with EIM |

With static allocation and alias IP ranges larger than `/32`, the effective minimum is the greater of the configured minimum and 1,024.

**Sizing**

Public NAT capacity: `floor(NAT IPs × 64,512 / minimum ports per VM)` VMs.

| NAT IPs | Minimum ports per VM | VMs served |
| --- | --- | --- |
| 1 | 64 | 1,008 |
| 2 | 64 | 2,016 |
| 1 | 4,096 | 15 |

Worked example: 400 VMs each need 2,048 concurrent connections to the same API endpoint. Ports needed: 400 × 2,048 = 819,200; 819,200 / 64,512 = 12.7, so **13 NAT IPs** with manual allocation (or automatic allocation, which adds them for you).

```bash
# Static allocation with a larger block per VM
gcloud compute routers nats update prod-nat --router=nat-router \
  --region=europe-west1 --min-ports-per-vm=2048

# Dynamic port allocation: endpoint-independent mapping must be off
gcloud compute routers nats update prod-nat --router=nat-router \
  --region=europe-west1 --enable-dynamic-port-allocation \
  --no-enable-endpoint-independent-mapping \
  --min-ports-per-vm=64 --max-ports-per-vm=4096
```

**Changing allocation without breaking connections**

| Change | Effect on established connections |
| --- | --- |
| Static: increase the minimum | None |
| Static: reduce the minimum | Broken immediately, no draining |
| Switch static to dynamic | Broken only if the new maximum is below the old minimum, or below 1,024 |
| Switch dynamic to static | Disruptive: all active connections break |
| Dynamic: increase minimum or maximum, reduce minimum | None |
| Dynamic: reduce the maximum | All connections break; every VM restarts at the minimum |

**Port exhaustion and related settings**

- Exhaustion shows as dropped packets in Cloud NAT logs (error filter) and as allocation failures in Cloud NAT metrics; the fix is more ports per VM, more NAT IPs, or DPA.
- Closed connections hold their port during TCP `TIME_WAIT` (Cloud NAT's default is 30 or 120 seconds depending on when the gateway was created); many short connections to one destination exhaust ports even at low concurrency.
- **Endpoint-independent mapping (EIM)** keeps the same NAT IP and port for a VM's source IP and port whatever the destination (useful for some peer-to-peer and gaming protocols), but can cause "endpoint independent conflict" drops; disable it when those drops appear and the application doesn't need it.
- If security relies on source port randomization, raise the minimum ports per VM or give the VM an external IP.

| Requirement | Choice |
| --- | --- |
| 50 batch VMs open thousands of connections to one storage endpoint; 2,000 web VMs open a few | Dynamic port allocation with a high maximum |
| All VMs behave alike and the team wants predictable per-VM capacity | Static allocation, minimum sized to peak per-destination concurrency |
| Application requires the same external IP:port for all destinations | Static allocation with endpoint-independent mapping |
| Increase capacity during business hours without dropping sessions | Increase the minimum (static) or the maximum (dynamic); never reduce in production hours |

> **Exam trap.** "Add more NAT IP addresses" doesn't fix exhaustion when the gateway still gives every VM only 64 ports and one VM opens 500 concurrent connections to the same destination. The per-VM allocation is the limit: raise the minimum ports or enable DPA.

> **Exam trap.** Enabling dynamic port allocation fails while endpoint-independent mapping is enabled: disable EIM in the same change.

<!-- section: secure-web-proxy | objectives: 6.3.3 -->
## Configuring Secure Web Proxy

**Secure Web Proxy** is a managed, regional, Envoy-based proxy for outbound **HTTP and HTTPS** traffic (next hop mode also proxies TCP traffic, matched by session rules such as destination port; UDP isn't supported). It **denies all traffic by default** until a rule allows it, filters by source identity (service accounts, secure tags), hostnames, URLs, headers and methods, logs every transaction to Cloud Logging, and can inspect TLS. Cloud NAT translates addresses; Secure Web Proxy decides which web destinations are allowed.

| Requirement | Product |
| --- | --- |
| VMs without external IPs need internet access, any protocol | Public Cloud NAT |
| Only `*.example-partner.com` and package repositories may be reached over HTTPS, by service account | Secure Web Proxy |
| Block egress to known malicious IPs and FQDNs at layer 3/4 for all protocols | Cloud NGFW firewall policy rules (FQDN and threat intelligence objects) |
| Inspect and log the full URL path of HTTPS requests | Secure Web Proxy with TLS inspection |

**Components**

| Component | Role |
| --- | --- |
| Proxy-only subnet | Purpose `REGIONAL_MANAGED_PROXY`, role `ACTIVE`, one per region and network, recommended `/23` |
| Gateway security policy | Regional container of rules; attached to the gateway |
| Rules | Priority (0 is highest), `ALLOW` or `DENY`, a **session matcher** (CEL on host, source, IP) and an optional **application matcher** (CEL on URL, headers, method) |
| URL lists | Reusable lists of hosts and URLs referenced by rules |
| Gateway | Type `SECURE_WEB_GATEWAY`, IP address, up to five ports (fixed after creation), network and subnet, routing mode |
| Certificate (Certificate Manager) | Regional Google-managed or self-managed; needed when clients connect to the proxy over HTTPS |
| TLS inspection policy | Uses Certificate Authority Service to issue certificates for decrypted sessions |
| Cloud NAT gateway | Created automatically (`swg-autogen-nat` on router `swg-autogen-router-*`); usable only by Secure Web Proxy in that region and network |

Without TLS inspection, an application matcher applies only to plain HTTP traffic: for HTTPS, the proxy sees the hostname (CONNECT or SNI) but not the path or headers.

```bash
gcloud compute networks subnets create swp-proxy-only --network=prod-vpc \
  --region=europe-west1 --range=10.129.0.0/23 \
  --purpose=REGIONAL_MANAGED_PROXY --role=ACTIVE
gcloud network-security gateway-security-policies import egress-policy \
  --source=policy.yaml --location=europe-west1
gcloud network-security gateway-security-policies rules import allow-repos \
  --source=rule.yaml --location=europe-west1 \
  --gateway-security-policy=egress-policy
gcloud network-services gateways import swp-euw1 \
  --source=gateway.yaml --location=europe-west1
```

```yaml
# rule.yaml
name: projects/net-prj/locations/europe-west1/gatewaySecurityPolicies/egress-policy/rules/allow-repos
enabled: true
priority: 10
basicProfile: ALLOW
sessionMatcher: host() == 'packages.example.com'
---
# gateway.yaml
name: projects/net-prj/locations/europe-west1/gateways/swp-euw1
type: SECURE_WEB_GATEWAY
addresses: ["10.10.0.50"]
ports: [443]
gatewaySecurityPolicy: projects/net-prj/locations/europe-west1/gatewaySecurityPolicies/egress-policy
network: projects/net-prj/global/networks/prod-vpc
subnetwork: projects/net-prj/regions/europe-west1/subnetworks/apps-euw1
routingMode: EXPLICIT_ROUTING_MODE
```

**Deployment modes**

| Mode | How traffic reaches the proxy | Fits |
| --- | --- | --- |
| **Explicit proxy routing** (default, `EXPLICIT_ROUTING_MODE`) | Clients are configured with the proxy address and port (`HTTP CONNECT`) | Workloads that honor proxy settings |
| **Next hop** (`NEXT_HOP_ROUTING_MODE`) | VPC routes send traffic to the proxy IP: a tag-scoped static route (`--next-hop-ilb`) or a policy-based route (`--next-hop-ilb-ip`) with source and destination ranges | Workloads that can't be configured with a proxy |
| **Private Service Connect service attachment** | Consumers in other VPC networks reach a central proxy through PSC endpoints | Centralized proxy for many VPCs |

Next hop mode facts: client traffic must come from the **same region** (other traffic, including cross-region, is dropped without notice); only **one next hop proxy per VPC network and region**; all matching traffic, including OS updates and agents, goes through the proxy; with policy-based routes, a second route with `DEFAULT_ROUTING` is required as documented. Next hop mode carries HTTP(S) and TCP proxy traffic; anything else is dropped. A static route to the proxy needs a priority number lower than the default internet route's (typically 1000), the default route to the internet gateway must remain, and static routes can't select by source range (use network tags, or a policy-based route). The `all_ports` option of next hop mode is Preview.

**Limits and prerequisites to remember**

- IPv4 only; HTTP/1.x and HTTP/2, not HTTP/3.
- Deployed in a **host project**, not a service project, for Shared VPC.
- Optional `allowGlobalAccess: true` only at creation.
- Roles: Compute Network Admin to create policies and gateways, Certificate Manager Editor for certificates; APIs `networkservices`, `networksecurity`, `certificatemanager` (and `privateca` for TLS inspection).

> **Exam trap.** Secure Web Proxy needs a **proxy-only subnet** in its region, but the gateway's IP address comes from a regular subnet, and the proxy-only subnet isn't referenced in the gateway definition. A missing proxy-only subnet is a classic deployment failure.

> **Exam tip.** "Deny by default, allow listed domains, per service account, with logs, managed" points to Secure Web Proxy. "Provide outbound connectivity with a fixed source IP" points to Cloud NAT. A design often uses both: Secure Web Proxy policy, then its auto-created Cloud NAT gateway for the public address.

<!-- section: key-points -->
## Key points

- Public Cloud NAT: regional, attached to a Cloud Router, outbound only, serves only interfaces without an external IP.
- Automatic IPs are added and removed for you, unpredictable, not logged; manual IPs suit allowlists but drop packets when exhausted.
- Switching automatic to manual deletes the auto IPs and breaks connections; drain manual IPs before removing them.
- 64,512 ports per IP; VMs served = IPs × 64,512 / minimum ports per VM.
- Static allocation (default 64, Public NAT default) vs DPA (min 32 default, doubles up to max); DPA excludes endpoint-independent mapping.
- Reducing static minimum or dynamic maximum breaks connections; increases don't.
- Secure Web Proxy: managed HTTP/HTTPS egress proxy, deny by default, rules with session and application matchers, TLS inspection with CA Service.
- Proxy-only subnet `REGIONAL_MANAGED_PROXY`; explicit, next hop (same region, one per network and region) or PSC service attachment modes; auto-created Cloud NAT.
