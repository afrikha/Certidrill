Cloud Next Generation Firewall (Cloud NGFW) is the distributed firewall of Google Cloud: it enforces VPC firewall rules and firewall policies on every VM interface and, for some policy types, on Envoy-based load balancers. The exam tests the plan before the rules: which construct belongs at which level of the resource hierarchy, which tier a feature needs, how hierarchical, global and regional policies and VPC firewall rules combine into the effective rule set, what GKE and load balancers require, and how Cloud NGFW Enterprise inspects traffic at layer 7. Rule syntax, logging, micro-segmentation and migration are in the next chapter.

<!-- section: firewall-constructs | objectives: 6.2.1 -->
## Firewall constructs and strategy

| Construct | Scope | Managed by | Targets | Typical use |
| --- | --- | --- | --- | --- |
| **Hierarchical firewall policy** | Organization or folder; applies to every VPC network below | Central security team | All VMs, or VPC networks (`target-resources`), service accounts, organization-scoped secure tags | Guardrails: block known bad ranges, always allow health checks or a bastion range, delegate the rest |
| **Global network firewall policy** | One or more VPC networks, all regions | Network or project team | All, service accounts, secure tags | The main rule set of a network; layer 7 inspection; FQDN, geolocation, threat intelligence |
| **Regional network firewall policy** | One region of a VPC network | Network or project team | All, service accounts, secure tags | Regional rules, data residency, Envoy-based regional load balancers |
| **VPC firewall rules** | One VPC network | Project team | All, network tags, service accounts | Legacy model; GKE still creates them |
| **Regional system firewall policy** | Region | Google, for Google services | Google-managed | You can only enable or disable logging |
| **Third-party appliance** | Inserted by routes or by Network Security Integration | Vendor | Traffic steered to it | Vendor features, existing policy reuse, out-of-band or in-band inspection |

Strategy recommended by Google:

- Put organization-wide controls in **hierarchical policies**, with `goto_next` to delegate what projects decide.
- Use **network firewall policies** rather than VPC firewall rules for new work: batch updates (one policy, many rules), IAM-governed **secure tags**, policy reuse across networks, and the Standard and Enterprise features exist only there.
- Prefer **service accounts or secure tags** to network tags for identity-based targeting.
- Keep VPC firewall rules only where something creates them (GKE) or until migration.

| Requirement | Choice |
| --- | --- |
| Security team must block SSH from the internet in every project, and projects can't override it | Hierarchical policy at the organization, `deny` rule |
| Always allow health check ranges across the organization while letting projects manage the rest | Hierarchical `allow` for the health check range `35.191.0.0/16` (plus the IPv6 range `2600:2d00:1:b029::/64` for IPv6 backends), everything else `goto_next` |
| One rule set reused by ten VPC networks | Global network firewall policy associated with each network |
| Block egress to a list of domain names | Global network firewall policy with FQDN objects (Standard tier) |
| Use an existing vendor firewall for inspection with its own policy language | Third-party appliance (routes to an internal passthrough NLB, or Network Security Integration) |

> **Exam trap.** Network tags can be added to a VM by anyone who can edit the instance, so they aren't a security boundary. Secure tags need the Tag User role on the tag value to be bound: that is why they are recommended for segmentation.

<!-- section: effective-rules | objectives: 6.2.2 -->
## Effective rules with hierarchical policies

Evaluation order for a packet to or from a VM (default `AFTER_CLASSIC_FIREWALL`):

1. **Hierarchical policy of the organization**, then **folder policies** from the top folder down to the folder of the project.
2. **Regional system firewall policies** (Google managed).
3. **VPC firewall rules** of the network.
4. **Global network firewall policy** of the network.
5. **Regional network firewall policies** for the target's region.
6. **Implied action**: deny ingress to a VM interface, allow egress (ingress to an internal Application LB or internal proxy NLB forwarding rule is implied allow).

With `BEFORE_CLASSIC_FIREWALL`, steps 4 and 5 run before the VPC firewall rules.

```bash
gcloud compute networks update prod-vpc \
  --network-firewall-policy-enforcement-order=BEFORE_CLASSIC_FIREWALL
gcloud compute networks get-effective-firewalls prod-vpc
gcloud compute instances network-interfaces get-effective-firewalls app-1 \
  --zone=europe-west1-b
```

Inside each policy, rules whose target and direction don't match are discarded, then the highest priority match decides:

| Action | Effect |
| --- | --- |
| `allow` | Allowed; evaluation stops, lower levels can't deny |
| `deny` | Dropped; evaluation stops, lower levels can't allow |
| `goto_next` | Continue with the next folder policy, or the next step |
| `apply_security_profile_group` | Send to a firewall endpoint for layer 7 inspection; evaluation stops |
| No rule matches in a hierarchical policy | Implied `goto_next` |

For VPC firewall rules, if two matching rules have the same priority, deny wins.

| Scenario | Effective result |
| --- | --- |
| Org policy: `allow` TCP 22 from `203.0.113.0/24`; project VPC rule: `deny` TCP 22 from all at priority 100 | Allowed: the org `allow` ends evaluation |
| Org policy: `goto_next` TCP 22 from `203.0.113.0/24`; folder: no rule; project VPC rule: `deny` TCP 22 | Denied by the project rule |
| Folder policy: `deny` egress to `0.0.0.0/0` TCP 25; project VPC rule: `allow` egress TCP 25 | Denied: the folder decides first |
| Org policy has no matching rule, no other rule matches ingress | Implied deny ingress |
| VPC rule `allow` TCP 443 and global policy `deny` TCP 443, default enforcement order | Allowed: VPC firewall rules come first |

> **Exam trap.** A hierarchical `allow` is not "allow unless the project denies": it ends evaluation. To let projects decide, the hierarchical rule must be `goto_next`.

> **Exam tip.** To find which rule really applies to a VM, use the effective firewalls command (or the console's effective rules), or Connectivity Tests, which names the matching rule in its trace.

<!-- section: gke-and-load-balancers | objectives: 6.2.3 -->
## Cloud NGFW with GKE and Cloud Load Balancing

**Load balancers** need firewall rules on the **backends**:

| Load balancer | Allow to the backends |
| --- | --- |
| All with health checks (except some NEG types) | Ingress from `35.191.0.0/16` on the health check port (regional external passthrough NLBs also probe from `209.85.204.0/22`, and `209.85.152.0/22` for target pools) |
| Global external Application LB, classic ALB, global external proxy NLB | Connections come from Google Front Ends, not from clients: allow the Google source ranges of the load balancer's setup guide on the serving port, not the clients' addresses |
| Envoy-based regional ALB and proxy NLB (external or internal), cross-region internal ALB | Ingress from the **proxy-only subnet** range |
| External passthrough NLB | Ingress from the client IPs (the client IP is preserved), usually `0.0.0.0/0` |
| Internal passthrough NLB | Ingress from the internal client ranges |

**Policies on the load balancer itself**: global and regional network firewall policies can target the forwarding rule of internal Application Load Balancers and internal proxy Network Load Balancers (`--target-type=INTERNAL_MANAGED_LB`): ingress only, TCP only, no ports, no destination. Hierarchical policies and VPC firewall rules don't support load balancer targets. Cloud NGFW Enterprise doesn't apply to load balancers (cross-region internal ALB support is Preview).

**GKE**:

- GKE **creates VPC firewall rules automatically** for the cluster (control plane to nodes, node-to-node and Pod communication) and for `LoadBalancer` Services and Ingress or Gateway health checks. Don't delete them; they reappear or the cluster breaks.
- In a **Shared VPC**, GKE in the service project needs permission to manage firewall rules in the host project (Compute Security Admin, or a custom role); otherwise it emits events with the rules the host project admin must create.
- Firewall rules apply to node interfaces; because Pods use alias IPs of the VPC, Pod ranges appear as sources and destinations in rules. Pod-to-Pod policy inside the cluster is the job of Kubernetes network policies (GKE Dataplane V2).
- Network firewall policies can target GKE nodes through their service account or secure tags bound to the node VMs.

| Requirement | Choice |
| --- | --- |
| Health checks of an internal ALB fail | Allow `35.191.0.0/16` to the backends |
| Backends of a regional internal ALB reject traffic | Allow the proxy-only subnet range |
| Restrict which clients reach an internal ALB without touching backends | Network firewall policy rule targeting `INTERNAL_MANAGED_LB` |
| Restrict traffic between namespaces of one cluster | Kubernetes network policy, not VPC firewall rules |
| GKE in a service project can't create its firewall rules | Grant the GKE service account firewall management rights in the host project, or create the rules manually |

> **Exam trap.** With `BEFORE_CLASSIC_FIREWALL`, a broad deny in a network firewall policy is evaluated before GKE's automatic VPC firewall rules and can break the cluster. Add explicit allows for the cluster ranges or keep the default order.

<!-- section: ngfw-enterprise | objectives: 6.2.5 -->
## Layer 7 inspection with Cloud NGFW Enterprise

Cloud NGFW Enterprise adds the **intrusion prevention service** (threat signatures: antivirus, anti-spyware, vulnerability protection), URL filtering and malware sandboxing. Components:

| Component | Scope | Role |
| --- | --- | --- |
| **Firewall endpoint** | Zonal, organization-level resource | Inspects intercepted traffic of VMs in the same zone |
| **Firewall endpoint association** | Endpoint to a VPC network, per zone | Connects the network's workloads in that zone to the endpoint |
| **Security profile** (`threat-prevention`) | Organization (or project) | Severity and threat overrides: alert, allow, deny, default action |
| **Security profile group** | Organization (or project) | Container referenced by firewall rules |
| **Firewall policy rule** | Hierarchical or global network firewall policy | `apply_security_profile_group` on the matching traffic |
| **TLS inspection policy** | Region | Decrypts selected TLS traffic with a CA pool of Certificate Authority Service |

```bash
gcloud network-security security-profiles threat-prevention create ips-prof \
  --organization=123456789012 --location=global
gcloud network-security security-profile-groups create ips-spg \
  --organization=123456789012 --location=global \
  --threat-prevention-profile=organizations/123456789012/locations/global/securityProfiles/ips-prof
gcloud network-security firewall-endpoints create fwe-euw1b \
  --organization=123456789012 --zone=europe-west1-b --billing-project=sec-prj
gcloud network-security firewall-endpoint-associations create fwe-assoc-euw1b \
  --zone=europe-west1-b --network=prod-vpc \
  --endpoint=organizations/123456789012/locations/europe-west1-b/firewallEndpoints/fwe-euw1b
gcloud compute network-firewall-policies rules create 300 \
  --firewall-policy=prod-fwp --global-firewall-policy --direction=INGRESS \
  --src-ip-ranges=0.0.0.0/0 --layer4-configs=tcp:443 \
  --action=apply_security_profile_group \
  --security-profile-group=//networksecurity.googleapis.com/organizations/123456789012/locations/global/securityProfileGroups/ips-spg \
  --tls-inspect
```

Order of operations: security profile, security profile group, firewall endpoint in **each zone** that hosts workloads, association with the VPC network in each zone, then firewall rules with `apply_security_profile_group` (and a TLS inspection policy if encrypted traffic must be inspected).

| Requirement | Choice |
| --- | --- |
| Detect and block exploits in traffic to web VMs | Enterprise: threat-prevention profile, endpoint, rule `apply_security_profile_group` |
| Threats inside HTTPS traffic | Add TLS inspection (CA pool and TLS inspection policy, `--tls-inspect` on the rule) |
| Workloads in three zones | Three firewall endpoints and three associations |
| Only alert, don't block, on medium severity | Severity override in the security profile |
| Regional network firewall policy for IPS | Not supported: use a global network or hierarchical policy |

> **Exam trap.** A firewall endpoint is zonal: VMs in a zone without an endpoint associated to their network aren't inspected. Billing is per endpoint hour plus GiB inspected, so create endpoints only in zones that host the protected workloads.

<!-- section: ngfw-tiers | objectives: 6.2.10 -->
## Cloud NGFW tiers: Essentials, Standard and Enterprise

| Tier | Features | Billing |
| --- | --- | --- |
| **Essentials** | Hierarchical, global and regional policies, VPC firewall rules; IP ranges, protocols and ports; address groups; secure tags and service accounts; network tags (VPC rules); logging | No tier charge (VPC firewall rules are free); **hierarchical firewall policies** are billed per VM they apply to, per hour, at a rate set by the policy's rule attribute count (500 or fewer, or 501 and more), and cost nothing while they apply to no VM |
| **Standard** | Essentials plus **FQDN objects**, **geolocation objects** and **Google Threat Intelligence** lists in rules | Per GiB of north-south traffic (to or from the internet) evaluated by a rule that uses a Standard feature; east-west and proxy load balancer traffic not charged |
| **Enterprise** | Standard plus **intrusion prevention**, URL filtering, malware sandboxing, and TLS inspection for inspected traffic | Per firewall endpoint hour plus per GiB inspected (both directions, north-south and east-west) |

If a flow is evaluated by Standard and Enterprise rules, only the Enterprise data processing charge applies.

| Requirement | Minimum tier |
| --- | --- |
| Allow egress only to a list of partner domain names | Standard (FQDN objects) |
| Block ingress from specific countries | Standard (geolocation) |
| Block known malicious IPs and Tor exit nodes at the VM firewall | Standard (Threat Intelligence) |
| Reuse a named list of partner CIDRs in many rules | Essentials (address groups) |
| IAM-controlled segmentation between tiers | Essentials (secure tags) |
| Signature-based detection of exploits and malware | Enterprise |

> **Exam trap.** FQDN, geolocation and threat intelligence objects exist only in firewall policies, never in VPC firewall rules. Threat intelligence in Cloud NGFW (VM firewall) is separate from Google Threat Intelligence in Cloud Armor (load balancer, Cloud Armor Enterprise).

<!-- section: key-points -->
## Key points

- Hierarchical policies for organization guardrails, network firewall policies for the main rules, VPC firewall rules only when something requires them.
- Order: organization, folders, system policies, VPC rules, global policy, regional policies, implied rules; `BEFORE_CLASSIC_FIREWALL` moves network policies ahead of VPC rules.
- `allow` and `deny` end evaluation at any level; `goto_next` (explicit or implied in hierarchical policies) delegates.
- Backends must allow health check ranges, Google Front End ranges or the proxy-only subnet according to the load balancer; GKE creates its own VPC firewall rules.
- Enterprise: zonal firewall endpoints, network associations per zone, security profile groups, `apply_security_profile_group`, TLS inspection for encrypted traffic.
- Essentials is free; Standard adds FQDN, geolocation and threat intelligence; Enterprise adds IPS and layer 7 features.
