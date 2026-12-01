Cloud DNS is Google's managed authoritative DNS service and the resolver of every VPC network. This chapter is about configuring it: zones and records, migration from another provider, routing policies with health checks, DNSSEC, integration with self-hosted DNS servers, split-horizon, cross-project binding and DNS peering, and DNS for GKE. The design of a hybrid DNS topology (DNS hub, distinct domains) is in chapter 14. Exam options often differ by the zone type, the direction of a policy, the project where a zone lives or the order of a migration step.

<!-- section: dns-zones-records | objectives: 3.3.1 -->
## Managing zones and records

| Zone type | Answers for | Typical use |
| --- | --- | --- |
| **Public** | The internet | Company domain delegated from the registrar to Cloud DNS name servers |
| **Private** | The VPC networks listed in the zone (authorized networks) | Internal names such as `gcp.example.com` |
| **Forwarding** (private) | Authorized networks; queries sent to target name servers | Resolve an on-premises domain |
| **Peering** (private) | Authorized networks; resolved in the context of another VPC network | Share a hub's zones with spokes |
| **Managed reverse lookup** (private) | PTR queries for internal IP addresses | Reverse lookups of VMs with custom ranges |
| **Service Directory** (private) | Names backed by Service Directory namespaces | Service discovery |
| **Response policy** | Authorized networks or GKE clusters; rules that override answers | Block or rewrite names (walled garden, redirect `*.googleapis.com`) |

A new zone gets its **SOA** and **NS** records automatically. A public zone is served by four name servers of one shard (`ns-cloud-a1.googledomains.com.` to `ns-cloud-a4…`; shards A to E). Delegating a subdomain to another zone means creating NS records for the subdomain in the parent zone. DNS rules apply: no CNAME at the zone apex, and names in records need the trailing dot.

```bash
gcloud dns managed-zones create example-public \
  --dns-name=example.com. --visibility=public --description="Public zone"
gcloud dns managed-zones create gcp-private \
  --dns-name=gcp.example.com. --visibility=private \
  --networks=prod-vpc,dev-vpc --description="Internal zone"
gcloud dns record-sets create www.example.com. --zone=example-public \
  --type=A --ttl=300 --rrdatas=203.0.113.10
gcloud dns record-sets update www.example.com. --zone=example-public \
  --type=A --ttl=60 --rrdatas=203.0.113.20
gcloud dns managed-zones update gcp-private --networks=prod-vpc,dev-vpc,test-vpc
```

The older `gcloud dns record-sets transaction start/add/remove/execute` workflow still exists for batched changes. Every change creates a **change** resource that you can list with `gcloud dns record-sets changes list`.

| IAM role | Grants |
| --- | --- |
| `roles/dns.admin` | Full control of zones, records and policies |
| `roles/dns.reader` | Read-only access |
| `roles/dns.peer` | Target a network of this project from a DNS peering zone in another project |

> **Exam tip.** Adding a VPC network to an existing private zone is an update of the zone's authorized networks, not a new zone. A private zone authorized for no network answers no one.

<!-- section: dns-migration | objectives: 3.3.2 -->
## Migrating to Cloud DNS

Order of a migration from another DNS provider:

1. Create the public managed zone in Cloud DNS (it serves nothing until delegation changes).
2. Export the zone from the current provider in **BIND** zone-file format or Cloud DNS **YAML** format.
3. Prepare the file: remove the apex SOA and NS records (or use the flags below) and check that names have their trailing dot, otherwise they become relative to the zone.
4. Import the records.
5. Query a Cloud DNS name server directly and compare answers with the current provider.
6. Change the NS records at the registrar to the Cloud DNS name servers.
7. Wait for the registrar's NS TTL, then verify delegation; keep the old provider running until then.

```bash
gcloud dns managed-zones create example-public --dns-name=example.com. \
  --description="Migrated zone"
gcloud dns record-sets import example.zone --zone=example-public \
  --zone-file-format
gcloud dns managed-zones describe example-public --format="value(nameServers)"
dig www.example.com @ns-cloud-a1.googledomains.com.
dig +short NS example.com
```

| Import option | Effect |
| --- | --- |
| `--zone-file-format` | File is BIND format (omit for YAML) |
| `--delete-all-existing` | Replace every record set, including the Cloud DNS SOA; used when another server remains primary in a split authoritative setup |
| `--delete-all-existing --replace-origin-ns` | Also replace the apex NS records with those of the file |

An apex NS record in the file without these flags makes the import fail. Lowering TTLs of the records you will change, some time before the cutover, shortens the period of mixed answers. A **DNSSEC-signed** zone needs a specific migration so validation never breaks (next sections): import the zone, align keys, then change delegation, rather than turning signing off and on.

> **Exam trap.** Changing the registrar's NS records before the records are imported and checked causes an outage for the whole domain. The registrar change is the last step, not the first.

<!-- section: dns-routing-policies | objectives: 3.3.3 -->
## Routing policies and health checks

A routing policy replaces the static data of a record set with rules. It applies to **public and private zones**, not to forwarding, peering, reverse lookup or Service Directory zones.

| Policy | Behavior | Use |
| --- | --- | --- |
| **Weighted round robin** (WRR) | Answers in proportion to weights (0 to 1,000) | Canary, gradual migration, unequal capacity |
| **Geolocation** (`GEO`) | Answer chosen by the Google Cloud region closest to the source; nearest match when no item matches | Send users to their closest region |
| **Failover** (primary/backup) | Always the primary set while healthy; backup (which can itself be a geolocation policy) when all primary targets are unhealthy | Active/passive across regions |

WRR and geolocation can't be combined in one policy. Supported record types: A, AAAA, CNAME, MX, SRV, TXT; health checks only for A (and AAAA in public zones).

**Source location**: in public zones, the client resolver's IP address or the EDNS Client Subnet. In private zones, the region of the VM, Cloud VPN tunnel, VLAN attachment or router appliance that sent the query (EDNS Client Subnet isn't used). For an on-premises client, that is the region of its tunnel or attachment.

**Health checks**:

| Zone | Health-checked targets |
| --- | --- |
| Private | Internal Application Load Balancers (regional and cross-region) and internal passthrough Network Load Balancers, by forwarding rule; a passthrough target is healthy when at least 20 % of its backends are healthy (default) |
| Public | External endpoints (IP addresses) checked with TCP, HTTP or HTTPS, interval 30 to 300 seconds, from nine probers in three regions; the endpoint's firewall must allow the probes |

```bash
gcloud dns record-sets create app.gcp.example.com. --zone=gcp-private \
  --type=A --ttl=30 --routing-policy-type=GEO --enable-health-checking \
  --routing-policy-data="europe-west1=projects/prj-net/regions/europe-west1/forwardingRules/ilb-euw1;us-east1=projects/prj-net/regions/us-east1/forwardingRules/ilb-use1"
gcloud dns record-sets create api.example.com. --zone=example-public \
  --type=A --ttl=30 --routing-policy-type=WRR \
  --routing-policy-data="900=203.0.113.10;100=203.0.113.20"
```

**Geofencing** on a geolocation item stops failover to the next closest region when its targets are unhealthy (data residency); if every target of the item is unhealthy, Cloud DNS returns all of its addresses unaltered rather than another region's. **Trickle traffic** on a failover policy sends a fraction (0 to 1, typically 0.1) to the backup to keep it warm; 100 % forces a manual failover.

| Requirement | Policy |
| --- | --- |
| 10 % of users on the new version | WRR 90/10 |
| European users must never be answered with a US address, even during an outage | Geolocation with geofencing |
| Internal app in two regions, answer the healthy regional ILB | Private zone, geolocation (or failover) with health checking on the ILB forwarding rules |
| Public site on VMs outside Google Cloud, fail over when the primary dies | Public zone, failover policy with external endpoint health checks |

> **Exam trap.** A low TTL is part of the design: DNS failover can't be faster than the record's TTL in client caches. And health checks of external endpoints fail silently if the endpoint's firewall blocks the probers, which marks every target unhealthy.

<!-- section: dnssec | objectives: 3.3.4 -->
## DNSSEC

DNSSEC signs the records of a **public** zone so validating resolvers can detect spoofed answers. Enabling it is a two-sided operation:

1. Turn signing on in Cloud DNS (`--dnssec-state on`) when creating or updating the zone.
2. Get the **DS record** of the zone's key-signing key from Cloud DNS.
3. Add the DS record at the **registrar** (parent zone). Until then, the zone is signed but the chain of trust isn't complete.
4. Verify with a DNSSEC analyzer (DNSViz, Verisign DNSSEC debugger, Zonemaster).

```bash
gcloud dns managed-zones update example-public --dnssec-state=on
gcloud dns dns-keys list --zone=example-public
gcloud dns dns-keys describe 0 --zone=example-public --format="value(ds_record())"
```

| Fact | Value |
| --- | --- |
| States | `off`, `on`, `transfer` (used while migrating a signed zone between providers) |
| Enable or disable on an existing zone | Not possible above 3,000 record sets: create a new signed zone with the same name, populate it, change the delegation |
| TTLs | Avoid TTLs longer than 3 days (259,200 seconds) in signed zones |
| Routing policies | With DNSSEC, one IP address per policy item, and no mixing of health-checked and non-health-checked addresses in a policy |

**Disabling** follows the reverse order: remove the DS record at the registrar first, wait for it to expire from resolver caches, then set `--dnssec-state=off`. Turning signing off while the DS record is still published makes validating resolvers return SERVFAIL for the whole domain.

> **Exam trap.** "DNSSEC was enabled in Cloud DNS but validating resolvers still don't validate the domain" means the DS record was never added at the registrar. "The domain became unreachable for some users after DNSSEC was turned off" means the DS record was left in place.

<!-- section: dns-self-hosted | objectives: 3.3.5 -->
## Integrating self-hosted DNS: forwarding and server policies

| Direction | Configuration |
| --- | --- |
| Google Cloud to self-hosted, for one domain | **Forwarding zone** with target name servers |
| Google Cloud to self-hosted, for **all** names | **Outbound server policy** with **alternative name servers** |
| Self-hosted to Google Cloud | **Inbound server policy**: an inbound forwarder IP address in each region with a subnet |

**Forwarding path.** Targets with RFC 1918 (or other internal) addresses are reached through the VPC network (Cloud VPN, Cloud Interconnect), with queries sourced from **`35.199.192.0/19`**; Cloud Router must advertise that range to on-premises and on-premises firewalls must allow it. Targets with public addresses are reached over the internet, unless you set **private forwarding** (`--private-forwarding-targets` or `--private-alternative-name-servers`), which forces the VPC path.

```bash
gcloud dns managed-zones create corp-fwd --visibility=private \
  --dns-name=corp.example.com. --networks=prod-vpc \
  --private-forwarding-targets=10.10.0.53,10.20.0.53 --description="On-premises"
gcloud dns policies create onprem-all --networks=lab-vpc \
  --alternative-name-servers=10.10.0.53,10.20.0.53 --description="All DNS on-premises"
gcloud dns policies create inbound-prod --networks=prod-vpc \
  --enable-inbound-forwarding --enable-logging --description="Inbound"
gcloud compute addresses list --filter='purpose = "DNS_RESOLVER"'
```

The inbound forwarder addresses are taken from each subnet's primary range (purpose `DNS_RESOLVER`); on-premises resolvers forward the cloud domain to the address in the region of their tunnel or attachment. One server policy per VPC network can combine inbound forwarding, alternative name servers and **query logging** (`--enable-logging`).

**Resolution order for a VM** (simplified): alternative name servers, when an outbound server policy sets them, receive every query and Cloud DNS zones are no longer consulted; otherwise response policies, then the most specific private, forwarding or peering zone, then Compute Engine internal names, then public DNS.

| Requirement | Choice |
| --- | --- |
| VMs keep internal names; only `corp.example.com` goes on-premises | Forwarding zone |
| Security team wants every query inspected by on-premises resolvers | Alternative name servers |
| Forwarding to a public IP must not cross the internet | Private forwarding targets |
| On-premises clients must resolve private zones | Inbound server policy |
| Queries to on-premises time out over the VPN | Advertise `35.199.192.0/19` from Cloud Router and allow it on-premises |

> **Exam trap.** With alternative name servers, the VPC's private zones and Compute Engine internal names stop resolving unless the on-premises servers forward those names back. If the stem says "keep resolving internal names", the answer is a forwarding zone.

<!-- section: dns-split-horizon | objectives: 3.3.6 -->
## Private and public zones and split-horizon DNS

**Split-horizon** DNS serves different answers for the same name depending on where the client is: a public zone `example.com.` for the internet and a private zone `example.com.` authorized for the VPC networks.

| Client | Gets |
| --- | --- |
| Internet | The public zone (for example the external load balancer address) |
| VM in an authorized VPC network | The private zone (for example the internal load balancer address) |
| On-premises through the inbound server policy | The private zone of that VPC network |
| VM in a VPC not authorized on the private zone | The public zone |

A private zone is **authoritative** for its whole name: a name missing from the private zone returns NXDOMAIN, it doesn't fall back to the public zone. Every public name that internal clients need must also exist in the private zone (or the private zone must cover only a subdomain such as `internal.example.com.`).

Private zones overlap is resolved by the **most specific** name: a private zone `db.example.com.` wins over a private zone `example.com.` for names under `db`.

> **Exam trap.** "After creating a private zone for `example.com`, VMs can no longer reach `partner-portal.example.com` that only exists in the public zone" is the NXDOMAIN behavior. Add the record to the private zone or narrow the private zone to a subdomain.

<!-- section: dns-cross-project-peering | objectives: 3.3.7 -->
## Cross-project binding and DNS peering

**Cross-project binding** lets a zone live in one project and be authorized for a VPC network in another, typically a **service project** zone bound to the **Shared VPC host** network. The service project team manages its own records without rights on the host project's other zones.

| Item | Requirement |
| --- | --- |
| Projects | Same organization |
| On the zone's project | `dns.managedZones.create` |
| On the network's project | `dns.networks.bindPrivateDNSZone` (in DNS Admin) |
| Network reference | Full network URL in `--networks` |

```bash
gcloud dns managed-zones create payments-zone --project=svc-payments \
  --dns-name=payments.gcp.example.com. --visibility=private \
  --networks=https://www.googleapis.com/compute/v1/projects/host-net/global/networks/shared-vpc \
  --description="Owned by the payments team"
```

**DNS peering** creates a peering zone in a **consumer** network: queries for that suffix are resolved as if they came from the **producer** network, with the producer's private zones, forwarding zones and resolution order. It is unidirectional and independent of VPC Network Peering (no network peering is needed). Managing it needs `roles/dns.peer` on the producer project.

```bash
gcloud dns managed-zones create corp-peer --project=spoke-prj \
  --dns-name=corp.example.com. --visibility=private --networks=spoke-vpc \
  --target-project=hub-prj --target-network=hub-vpc --description="To DNS hub"
```

| Requirement | Choice |
| --- | --- |
| Spoke VPCs use the hub's forwarding zone to on-premises | DNS peering zones in the spokes targeting the hub |
| Service project team manages its zone for the Shared VPC | Cross-project binding |
| A producer's service names must resolve in a consumer VPC peered by VPC Network Peering | DNS peering (VPC Network Peering doesn't share private zones) |
| Resolve a name in another VPC with a forwarding zone pointing at its inbound forwarder | Not supported between VPC networks: DNS peering |

> **Exam trap.** VPC Network Peering exchanges routes, not DNS. Peered VPCs don't see each other's private zones; that needs DNS peering or authorizing the zone for both networks.

<!-- section: dns-gke | objectives: 3.3.8 -->
## Cloud DNS and ExternalDNS for GKE

**Cloud DNS for GKE** replaces kube-dns as the cluster DNS provider: Cloud DNS answers Pod and Service names, with no kube-dns Pods to scale.

| Scope | Behavior | Notes |
| --- | --- | --- |
| **Cluster scope** | Cluster names resolvable only inside the cluster | Default scope; default for new Autopilot clusters |
| **VPC scope** | Cluster names (including headless Services) resolvable from the whole VPC network | Standard clusters only; ignores the kube-dns ConfigMap |
| **Additive VPC scope** | Cluster scope plus a unique custom domain resolvable in the VPC | Not in Shared VPC service projects; on Autopilot only at creation |

```bash
gcloud container clusters create shop-std --region=europe-west1 \
  --cluster-dns=clouddns --cluster-dns-scope=vpc --cluster-dns-domain=shop.local
gcloud container clusters update orders-std --region=europe-west1 \
  --additive-vpc-scope-dns-domain=orders.internal
```

Facts: enable the Cloud DNS API; the scope can't be changed once set (re-create the cluster); moving an existing cluster from kube-dns needs node pools re-created or upgraded before Pods use Cloud DNS (VPC scope migration is disruptive); existing Autopilot clusters can't migrate and must be re-created; single-stack IPv6 clusters need Cloud DNS. In Standard clusters Pods query `169.254.169.254`; in Autopilot NodeLocal DNSCache is on by default (`169.254.20.10`).

**ExternalDNS** is an open-source Kubernetes controller that creates public or private DNS records in Cloud DNS from Services (type LoadBalancer), Ingresses and Gateway routes, so that `shop.example.com` follows the load balancer address.

| Setting | Purpose |
| --- | --- |
| `--provider=google`, `--google-project=` | Write to Cloud DNS in the project that holds the zones |
| `--domain-filter=example.com` | Only manage these zones |
| `--policy=upsert-only` or `sync` | Never delete records, or also delete records of removed resources |
| `--registry=txt`, `--txt-owner-id=` | TXT ownership records so several clusters don't overwrite each other |
| Hostname source | Ingress host rules, Gateway route hostnames, or a hostname annotation on a Service |
| Credentials | Workload Identity Federation for GKE: the ExternalDNS Kubernetes service account gets a DNS role (`roles/dns.admin`) on the zone's project, no key file |

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: storefront
spec:
  rules:
  - host: shop.example.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: storefront
            port:
              number: 443
```

| Requirement | Choice |
| --- | --- |
| VMs in the VPC must resolve headless Services of a Standard cluster | Cloud DNS for GKE, VPC scope |
| Autopilot cluster names visible in the VPC | Additive VPC scope at cluster creation |
| Public DNS records must follow the external IP of Services automatically | ExternalDNS with Workload Identity Federation for GKE |
| Stop kube-dns scaling issues | Cloud DNS for GKE (cluster scope) |

> **Exam trap.** Cloud DNS for GKE serves the cluster's internal names; it doesn't publish public records for your domain. Automatic public records for Services and Ingresses are ExternalDNS's job.

<!-- section: key-points -->
## Key points

- Zone types: public, private, forwarding, peering, reverse lookup, Service Directory, plus response policies. Adding networks to a private zone is an update.
- Migration: create zone, export, clean SOA/NS and trailing dots, import, test against Cloud DNS name servers, change the registrar NS last.
- Routing policies: WRR, geolocation (geofencing), failover (trickle); health checks on internal LBs in private zones and on external endpoints in public zones.
- DNSSEC: turn on, then publish the DS at the registrar; disable in reverse order. No toggling above 3,000 record sets.
- Forwarding zone for one domain, alternative name servers for everything, inbound policy for on-premises clients; `35.199.192.0/19` must be routed and allowed.
- Split-horizon: private zone wins for authorized networks and answers NXDOMAIN for missing names.
- Cross-project binding for service-project zones in a Shared VPC; DNS peering to share a hub's resolution (at most one transitive hop, three networks); VPC peering doesn't share DNS.
- Cloud DNS for GKE: cluster, VPC (Standard only) or additive VPC scope; ExternalDNS publishes Service and Ingress records with Workload Identity Federation for GKE.
