Segmentation questions combine three layers that the exam deliberately mixes up: the **VPC network** (subnets, routes, peering, Shared VPC), the **firewall** (which packets may flow between workloads), and **VPC Service Controls** (which API calls may move data in and out of Google-managed services). A firewall never stops a `gsutil cp` to an outside bucket, and a perimeter never stops SSH between two VMs. This chapter covers the security properties of VPC networks, peering and Shared VPC, isolation of N-tier applications, and VPC Service Controls.

<!-- section: vpc-security-properties | objectives: 2.2.1 -->
## Security properties of VPC networks, peering, Shared VPC and firewall rules

**VPC network.** A VPC network is global, subnets are regional, and there is no implicit trust between networks.

- Use **custom mode** networks: you choose every subnet range. Auto mode creates a subnet in every region with the same predefined ranges, so two auto mode networks can't be connected with VPC Network Peering or Cloud VPN.
- New projects get a `default` auto mode network with permissive rules (`default-allow-internal`, `default-allow-ssh`, `default-allow-rdp`, `default-allow-icmp`). Delete it, or prevent it with `constraints/compute.skipDefaultNetworkCreation`.
- Implied actions when no rule matches: ingress to VMs denied, egress allowed. A "deny all egress" design needs an explicit low-priority deny rule plus allow rules for what is needed (Private Google Access ranges, update servers).
- Turn on **Firewall Rules Logging** on the rules you must audit, and VPC Flow Logs on sensitive subnets.

**Firewall rule identities.** Target and source by **service account** or **secure tag** rather than by IP or network tag: a VM's service account can only be changed by someone who can act as it (and the VM must be stopped), and secure tags are bound under IAM control, whereas network tags can be edited by anyone who can edit the instance. In VPC firewall rules, service accounts and network tags can't be mixed in one rule.

```bash
gcloud compute firewall-rules create app-from-web --network=prod-vpc \
  --direction=INGRESS --action=ALLOW --rules=tcp:8443 \
  --source-service-accounts=web-fe@claims-prod.iam.gserviceaccount.com \
  --target-service-accounts=app-be@claims-prod.iam.gserviceaccount.com \
  --enable-logging
```

**VPC Network Peering.**

| Property | Security consequence |
| --- | --- |
| Not transitive | A spoke peered to a hub can't reach another spoke through it |
| Firewall rules and policies are **not** exchanged | Each side writes its own ingress rules; a peer's tags and service accounts can't be referenced (use the peer's IP ranges) |
| Subnet routes always exchanged (except PUPI, not imported by default) | Every private subnet of the peer is routable; restrict with firewall rules |
| Custom static and dynamic routes not exchanged by default | Export/import must be enabled on both sides |
| Internal DNS names not shared | Use Cloud DNS peering zones |
| Administratively separate | Each network keeps its own admins and policies |
| Overlapping subnet ranges refused | Plan ranges before peering |

Control who can peer with `constraints/compute.restrictVpcPeering`.

**Shared VPC.** A host project owns the networks; service projects deploy resources into its subnets.

| Role | Scope | Can do |
| --- | --- | --- |
| Shared VPC Admin (`roles/compute.xpnAdmin`) | Organization or folder | Enable host projects, attach service projects, delegate subnets |
| Network User (`roles/compute.networkUser`) | Host project (all subnets) or **individual subnets** | Create resources in those subnets, from a service project |
| Network Admin (`roles/compute.networkAdmin`) | Host project | Manage networks, routes, subnets; not firewall rules or SSL certificates |
| Security Admin (`roles/compute.securityAdmin`) | Host project | Manage firewall rules and SSL certificates |

Firewall rules, routes and network policies stay in the host project, under the central network and security teams, while service project admins only consume subnets. Grant Network User **per subnet** for least privilege, and enforce it with `constraints/compute.restrictSharedVpcSubnetworks` and `constraints/compute.restrictSharedVpcHostProjects`. A project is either a host or a service project, never both; a service project attaches to only one host; both must be in the same organization.

> **Exam trap.** "Developers in the service project must not change firewall rules" is solved by the Shared VPC model itself: firewall rules live in the host project. Granting `compute.networkUser` doesn't include firewall permissions.

<!-- section: n-tier-isolation | objectives: 2.2.2 -->
## Network isolation and data encapsulation for N-tier applications

A classic three-tier design (web, application, database) on Google Cloud:

```text
Internet ── External Application LB + Cloud Armor + SSL policy
              │  (only Google front-end and health check ranges reach the web tier)
        web subnet   (MIG, no external IPs, service account web-fe)
              │  allow tcp:8443 from web-fe to app-be only
        Internal Application LB (TLS)
        app subnet   (MIG, no external IPs, service account app-be)
              │  allow tcp:5432 from app-be to db only
        db: Cloud SQL private IP / VMs in db subnet
Egress: Cloud NAT or Secure Web Proxy; admin: IAP TCP forwarding; Google APIs: Private Google Access
```

Isolation techniques, from lightest to strongest:

| Technique | Isolation obtained |
| --- | --- |
| One subnet per tier, firewall rules by service account or secure tag | Only the next tier can reach each tier, on one port |
| Internal load balancers between tiers | Clients reach a single VIP, never individual backends |
| No external IPs; egress through Cloud NAT or Secure Web Proxy | Nothing reachable from the internet except the front-end load balancer |
| Hierarchical firewall policy denying cross-environment ranges | Production and development can't talk even if a project rule allows it |
| Separate VPC networks per environment or trust zone | No routes between them unless explicitly connected |
| Private Service Connect to publish a tier to consumers | Consumers reach one service IP, not the producer network; no IP coordination |
| Multi-NIC network virtual appliance | Traffic between VPC networks forced through an inspection VM (each NIC in a different VPC network, configured at creation; IP forwarding enabled) |
| Cloud NGFW Enterprise between tiers | Layer 7 threat inspection of east-west traffic |

**Data encapsulation and encryption in transit.**

- Traffic between VMs on internal IPs within a VPC network or peered networks is automatically encrypted and integrity-protected by Google; traffic to external IPs is not.
- Client to load balancer: TLS terminated at the Google front end; set the backend protocol to HTTPS or HTTP/2 for TLS up to the backend; use mTLS (with Certificate Authority Service certificates) between services that must authenticate each other.
- Between sites: Cloud VPN (IPsec) or MACsec and HA VPN over Cloud Interconnect (see the private connectivity chapter), because Cloud Interconnect isn't encrypted by default.

> **Exam trap.** VPC Network Peering is not an isolation tool: it exposes every subnet of both networks. To expose one service of a producer network to many consumers, choose Private Service Connect.

<!-- section: vpc-service-controls | objectives: 2.2.3 -->
## VPC Service Controls

VPC Service Controls draws a **service perimeter** around projects (or VPC networks) and the Google-managed services they use (Cloud Storage, BigQuery, Cloud KMS...). Inside, calls work as usual under IAM; across the boundary, API calls to **restricted services** are denied by default, **even with valid IAM permissions**.

| Use VPC Service Controls when | Use something else when |
| --- | --- |
| Stolen credentials must not be usable from outside the corporate network | The risk is network traffic between VMs: firewall rules |
| Data must not be copied to a bucket or dataset outside the organization | The question is who may read the data: IAM |
| A misconfigured IAM policy must not expose data publicly | The control is on a configuration (no public IP, no key): organization policy |
| Regulated data must only be reachable from authorized networks and devices | |

VPC Service Controls protects data, not metadata, and complements IAM rather than replacing it.

**Perimeter building blocks.**

- **Resources**: the projects (or VPC networks) inside. A project belongs to only **one** regular perimeter. With Shared VPC, the host project must be in the perimeter with the service projects.
- **Restricted services**: the APIs the perimeter protects.
- **Access levels** (Access Context Manager): admit requests from outside, for example the corporate IP range or managed devices.
- **Ingress rules**: allow a client outside to reach resources inside, by identity (`identityType` or `identities`), source (access level, project or VPC network), service and method, target projects.
- **Egress rules**: allow identities inside to reach resources in specific outside projects, by service and method.
- **VPC accessible services**: limit which APIs network endpoints inside the perimeter may call (`RESTRICTED-SERVICES` means the perimeter's protected services).
- **Dry run mode**: violations are logged, not blocked. Always run a new or changed perimeter in dry run, review the audit log violations, then enforce.
- **Perimeter bridges**: bidirectional sharing between projects of different perimeters; they can't span scoped policies. Prefer ingress and egress rules, which restrict identities, services and methods.

```bash
# Dry run first
gcloud access-context-manager perimeters dry-run create claims_perimeter \
  --policy=POLICY_ID --perimeter-title="Claims data" --perimeter-type=regular \
  --perimeter-resources=projects/111111111111,projects/222222222222 \
  --perimeter-restricted-services=storage.googleapis.com,bigquery.googleapis.com
# After reviewing the logged violations
gcloud access-context-manager perimeters dry-run enforce claims_perimeter --policy=POLICY_ID

# Allow the partner's reporting service account to read one project's BigQuery data
gcloud access-context-manager perimeters update claims_perimeter --policy=POLICY_ID \
  --set-ingress-policies=ingress.yaml
```

```yaml
# ingress.yaml
- ingressFrom:
    identities:
    - serviceAccount:reporting@partner-analytics.iam.gserviceaccount.com
    sources:
    - resource: projects/333333333333
  ingressTo:
    operations:
    - serviceName: bigquery.googleapis.com
      methodSelectors:
      - method: '*'
    resources:
    - projects/222222222222
  title: partner-reporting-read
```

**Network access to a perimeter.** VMs inside the perimeter and on-premises hosts reach protected APIs privately through `restricted.googleapis.com` (`199.36.153.4/30`), which serves only services supported by VPC Service Controls; on-premises hosts reach it over Cloud VPN or Cloud Interconnect into a VPC network that is in the perimeter.

| Scenario | Configuration |
| --- | --- |
| Analysts on the corporate network use the console and `bq` against perimeter data | Access level with the corporate egress IP ranges, used in the perimeter or an ingress rule |
| A Cloud Run job in project A (perimeter 1) writes to a bucket in project B (perimeter 2) | Egress rule on perimeter 1 and ingress rule on perimeter 2, for that service account and `storage.googleapis.com` |
| Prevent copying perimeter data to any bucket outside | Restrict `storage.googleapis.com`; no egress rule for it |
| Roll out a perimeter around production without breaking pipelines | Dry run, analyze violations, add ingress/egress rules, enforce |

Troubleshooting: a blocked call returns an error with a unique identifier; look it up in the audit logs (`violationReason`) or with the VPC Service Controls violation analyzer in the console (Policy Troubleshooter for IAM doesn't diagnose perimeters).

> **Exam trap.** Adding a principal to an allow policy never fixes a VPC Service Controls denial, and adding an access level never fixes an IAM denial. Identify which layer refused the call (the error mentions VPC Service Controls) before choosing the fix.

<!-- section: key-points -->
## Key points

- Custom mode networks, no default network (`compute.skipDefaultNetworkCreation`), firewall rules by service account or secure tag, logging on audited rules.
- Peering: non-transitive, firewall rules not exchanged, all subnet routes exchanged (except PUPI by default), administratively separate.
- Shared VPC: firewall rules and routes stay in the host project; Network User per subnet; Shared VPC Admin at organization or folder.
- N-tier: one subnet and identity per tier, internal load balancers, no external IPs, PSC to expose a tier, appliances or Cloud NGFW Enterprise for inspection.
- Internal VM-to-VM traffic is encrypted automatically; Interconnect is not.
- VPC Service Controls stops API data movement across a perimeter even with valid credentials; dry run first; ingress/egress rules over bridges; one regular perimeter per project; restricted VIP for private access.
