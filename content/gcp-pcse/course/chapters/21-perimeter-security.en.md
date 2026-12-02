Perimeter questions place a control at the right layer: Layer 3/4 filtering with Cloud Next Generation Firewall (Cloud NGFW), Layer 7 inspection with firewall endpoints, identity-aware access with IAP, web application protection with Google Cloud Armor, outbound web filtering with Secure Web Proxy, and DNS protections. The deciding words are usually "inbound from the internet" versus "outbound to the internet", "HTTP(S)" versus "any TCP", and "managed by the central security team" versus "by each project".

<!-- section: cloud-ngfw | objectives: 2.1.1 -->
## Cloud NGFW rules and policies

Cloud NGFW is the distributed firewall of every VPC network:

| Tier | Adds | Billing |
| --- | --- | --- |
| Essentials | Rules on IP ranges, protocols and ports, address groups, network tags, secure tags, service accounts | No charge |
| Standard | FQDN objects, geolocation objects, Google Threat Intelligence lists | Per GiB processed, internet traffic (north-south) only |
| Enterprise | Layer 7: intrusion detection and prevention, URL filtering, TLS inspection, through firewall endpoints | Per endpoint hour plus per GiB inspected, north-south and east-west |

Rules live in two places:

| Container | Attached to | Typical owner |
| --- | --- | --- |
| Hierarchical firewall policy | Organization or folder | Central security team: rules every project inherits |
| Global or regional network firewall policy | One or more VPC networks | Network team of the workload |
| VPC firewall rules | One VPC network | Legacy per-network rules |

Default evaluation order: hierarchical policies (organization, then folders from the top down), regional system policies, **VPC firewall rules**, global network policy, regional network policy, then the implied action (ingress to VMs denied, egress allowed). Setting `--network-firewall-policy-enforcement-order=BEFORE_CLASSIC_FIREWALL` on the network evaluates network firewall policies before VPC firewall rules. Inside a policy, the highest-priority (lowest number) matching rule wins; at equal priority between VPC firewall rules, deny wins.

Hierarchical rule actions: `allow` and `deny` stop evaluation, `goto_next` delegates the decision to the next level (a lower folder, then the network's own rules), `apply_security_profile_group` sends traffic to a firewall endpoint for Layer 7 inspection.

**Targets and sources.** Prefer **secure tags** (Resource Manager tags with purpose `GCE_FIREWALL`) or **service accounts** to network tags:

| | Secure tags | Network tags |
| --- | --- | --- |
| Who can attach them to a VM | Only principals with Tag User (`roles/resourcemanager.tagUser`), controlled by IAM | Anyone who can edit the instance |
| Used by | Hierarchical, global and regional network firewall policies | VPC firewall rules only |
| Scope | One VPC network, or the organization (`organization=auto`) | Free strings |

```bash
# Organization-wide: always allow IAP TCP forwarding, block a hostile country, delegate the rest
gcloud compute firewall-policies rules create 1000 --organization=123456789012 \
  --firewall-policy=org-baseline --direction=INGRESS --action=allow \
  --src-ip-ranges=35.235.240.0/20 --layer4-configs=tcp:22,tcp:3389 --enable-logging
gcloud compute firewall-policies rules create 1100 --organization=123456789012 \
  --firewall-policy=org-baseline --direction=INGRESS --action=deny \
  --src-region-codes=KP --layer4-configs=all
gcloud compute firewall-policies rules create 65000 --organization=123456789012 \
  --firewall-policy=org-baseline --direction=INGRESS --action=goto_next \
  --src-ip-ranges=0.0.0.0/0 --layer4-configs=all

# Network policy: only the web tier reaches the app tier, identified by secure tags
gcloud compute network-firewall-policies rules create 2000 \
  --firewall-policy=payments-fw --global-firewall-policy --direction=INGRESS \
  --action=allow --src-secure-tags=tagValues/281484681418801 \
  --target-secure-tags=tagValues/281484681418802 --layer4-configs=tcp:8443
```

> **Exam trap.** A project owner can't override a hierarchical `deny` (or `allow`) with a VPC rule: hierarchical rules are evaluated first. To let projects decide, the central rule must use `goto_next`.

<!-- section: iap-lb-cas | objectives: 2.1.1 -->
## IAP, load balancers and Certificate Authority Service

**Identity-Aware Proxy** authorizes every request before it reaches the application, replacing VPNs and bastion hosts.

| Access | How | Role |
| --- | --- | --- |
| Web apps on App Engine, Cloud Run, or Compute Engine and GKE behind an external or internal Application Load Balancer | Enable IAP on the backend service, App Engine app or Cloud Run service | IAP-secured Web App User (`roles/iap.httpsResourceAccessor`) |
| SSH, RDP or any TCP port on VMs without external IPs | IAP TCP forwarding; allow ingress from `35.235.240.0/20` on the needed ports | IAP-Secured Tunnel User (`roles/iap.tunnelResourceAccessor`), plus OS Login or instance roles for SSH |

- Bindings can carry conditions on access levels (corporate network, managed device) and, for TCP, on destination IP and port (`destination.port == 22`).
- Apps should verify the signed JWT in the `x-goog-iap-jwt-assertion` header (issuer `https://cloud.google.com/iap`, audience of the backend service): it protects against a firewall misconfiguration or traffic from inside the project that bypasses IAP.
- On Cloud Run, Google recommends IAP directly on the service, which covers every ingress path including the default `run.app` URL.

```bash
gcloud compute ssh db-admin-1 --zone=europe-west1-b --tunnel-through-iap
```

**Load balancers** terminate TLS at Google's edge and carry Cloud Armor and IAP. Control TLS with **SSL policies**: without one, the load balancer behaves as `COMPATIBLE` with minimum TLS 1.0. Use `MODERN` or `RESTRICTED` with a minimum of TLS 1.2 (`RESTRICTED` is required for a 1.3 minimum, `FIPS_202205` requires 1.2 or higher). The organization policy `constraints/gcp.restrictTLSVersion` denies TLS versions across supported services.

```bash
gcloud compute ssl-policies create tls12-modern --profile=MODERN --min-tls-version=1.2
gcloud compute target-https-proxies update web-proxy --ssl-policy=tls12-modern
```

For TLS all the way to the backend, set the backend service protocol to HTTPS or HTTP/2. VM-to-VM traffic on internal IPs inside Google's network is encrypted automatically; traffic to external IPs is not.

**Certificate Authority Service (CAS)** runs private root and subordinate CAs (optionally chained to your own root) in **CA pools**: internal TLS and mTLS, device and workload identity, and the CA for Cloud NGFW and Secure Web Proxy TLS inspection.

| Tier | For | Notable |
| --- | --- | --- |
| Enterprise (default) | Lower volume, long-lived certificates (devices, users) | Lists, describes and revokes certificates; CRL publication; CMEK for the CA key |
| DevOps | High volume, short-lived certificates (microservices) | No certificate tracking or revocation, no CRL; higher issuance rate |

The tier is chosen when the pool is created and can't be changed. CA keys can live in Cloud HSM; issuance policies and certificate templates restrict what a pool issues.

```bash
gcloud privateca pools create internal-pool --location=europe-west1 --tier=enterprise
```

<!-- section: l7-inspection | objectives: 2.1.2 -->
## Application layer inspection with Cloud NGFW Enterprise

Layer 7 inspection (intrusion prevention with threat signatures, URL filtering) works only through **hierarchical or global network firewall policies**, never regional network firewall policies or VPC firewall rules. The building blocks, in order:

1. **Security profile** (`threat-prevention` or `url-filtering`, organization level): what to do with detected threats; default actions per severity can be overridden.
2. **Security profile group**: at most one profile of each type.
3. **Firewall endpoint**: a Google-managed **zonal** resource, created at the organization (or project) level; up to 10 Gbps without TLS inspection, 2 Gbps with it.
4. **Firewall endpoint association**: links the endpoint to a VPC network in the **same zone**; one endpoint per network per zone. No endpoint in a zone means no Layer 7 inspection there.
5. **Firewall policy rule** with action `apply_security_profile_group`, which redirects matching traffic to the endpoint (packet intercept, routes unchanged).

```bash
gcloud network-security security-profiles threat-prevention create ips-strict \
  --organization=123456789012 --location=global
gcloud network-security security-profile-groups create ips-group \
  --organization=123456789012 --location=global \
  --threat-prevention-profile=organizations/123456789012/locations/global/securityProfiles/ips-strict
gcloud network-security firewall-endpoints create fw-ep-b \
  --organization=123456789012 --zone=europe-west1-b --billing-project=sec-tools
gcloud network-security firewall-endpoint-associations create assoc-b \
  --network=projects/payments-host/global/networks/prod-vpc \
  --endpoint=organizations/123456789012/locations/europe-west1-b/firewallEndpoints/fw-ep-b \
  --zone=europe-west1-b
gcloud compute network-firewall-policies rules create 500 \
  --firewall-policy=payments-fw --global-firewall-policy --direction=INGRESS \
  --action=apply_security_profile_group --src-ip-ranges=0.0.0.0/0 \
  --layer4-configs=tcp:443 \
  --security-profile-group=//networksecurity.googleapis.com/organizations/123456789012/locations/global/securityProfileGroups/ips-group \
  --tls-inspect
```

**TLS inspection** decrypts selected traffic so signatures can see it: a **TLS inspection policy** references a CAS CA pool (and optionally a trust config to validate backend certificates); the policy is attached to the endpoint association, and the rule sets `--tls-inspect`. The TLS inspection policy and the CA pool are **regional**, one per region. Clients must trust the CA that issues the substitute certificates. Limits: no HTTP/2, QUIC, HTTP/3 or PROXY protocol traffic with TLS inspection; only TLS is decrypted (not SSH); no inspection of egress from serverless workloads.

> **Exam trap.** Cloud Armor inspects HTTP requests to a load balancer; Cloud NGFW Enterprise inspects VM traffic in any direction, including east-west and outbound. "Detect exploits and malware between internal tiers" is Cloud NGFW Enterprise, not Cloud Armor. Cloud IDS detects but doesn't block.

<!-- section: ip-addressing | objectives: 2.1.3 -->
## Private and public IP addressing

| Address | Reachable from the internet | Notes |
| --- | --- | --- |
| Internal IPv4 from RFC 1918 or other valid private ranges (`100.64.0.0/10`, `240.0.0.0/4`...) | No | Subnet ranges; four addresses reserved per primary range |
| Privately used public IPv4 (PUPI) | No: Google doesn't announce them | Not imported by peered networks unless configured |
| Internal IPv6 (ULA, `fd20::/20`) | No | Custom mode networks only |
| External IPv4 (ephemeral or static, regional or global) | Yes | One-to-one NAT on a VM; global addresses for global external load balancers |
| External IPv6 (GUA) | Yes | Subnet access type can't change later |

The private-by-default design: no external IPs on VMs, outbound internet through **Cloud NAT** (or Secure Web Proxy for filtered web egress), administrative access through **IAP TCP forwarding**, inbound through **external load balancers** protected by Cloud Armor, and Google APIs through **Private Google Access** or Private Service Connect. Enforce it with `constraints/compute.vmExternalIpAccess` (or the managed `constraints/compute.managed.vmExternalIpAccess`) and `constraints/compute.disableVpcExternalIpv6`.

> **Exam trap.** Traffic from the primary internal address of a VM with an external IP never uses Cloud NAT: the external address takes precedence (alias IP ranges on that interface can still use Public NAT). Removing the external IP is part of "make all egress go through the NAT IPs that the partner allowlists".

<!-- section: cloud-armor | objectives: 2.1.4 -->
## Web application firewall with Google Cloud Armor

| Policy type | Protects | Capabilities |
| --- | --- | --- |
| Backend security policy (`CLOUD_ARMOR`) | Backend services of external Application Load Balancers, proxy Network Load Balancers; regional variant for regional Application Load Balancers | Full: WAF rules, CEL expressions, rate limiting, bot management |
| Edge security policy (`CLOUD_ARMOR_EDGE`) | Cloud CDN-enabled backends and Cloud Storage backend buckets, enforced before the cache | Allow/deny on a subset of attributes |
| Network edge security policy (`CLOUD_ARMOR_NETWORK`) | External passthrough Network Load Balancers, protocol forwarding, VMs with public IPs | Packet filtering including byte offsets; needs advanced network DDoS protection |

Rules are evaluated from the lowest priority number (0) upward; the default rule (priority 2147483647, can't be deleted) allows or denies everything else. Actions: `allow`, `deny` (403, 404 or 502), `redirect` (reCAPTCHA or 302), `throttle` and `rate_based_ban` (exceeding clients get 429 recommended). **Preview mode** logs what a rule would do without enforcing it. Exception to the priority order: for a request with a body, Cloud Armor evaluates the header first, so a lower-priority rule that matches the header can send the header to the backend while a preconfigured WAF rule blocks the body. Preconfigured WAF rules are based on OWASP ModSecurity CRS (4.22, 3.3, 3.0; Google recommends 4.22) with sensitivity levels 1 to 4.

```bash
gcloud compute security-policies create web-waf --type=CLOUD_ARMOR
gcloud compute security-policies rules create 1000 --security-policy=web-waf \
  --expression="evaluatePreconfiguredWaf('sqli-v422-stable', {'sensitivity': 1})" \
  --action=deny-403 --preview
gcloud compute security-policies rules create 2000 --security-policy=web-waf \
  --src-ip-ranges="*" --action=rate-based-ban \
  --rate-limit-threshold-count=100 --rate-limit-threshold-interval-sec=60 \
  --ban-duration-sec=600 --conform-action=allow --exceed-action=deny-429 \
  --enforce-on-key=IP
gcloud compute backend-services update web-backend --global --security-policy=web-waf
```

| Tier | Includes |
| --- | --- |
| Standard (pay as you go) | Always-on L3/L4 DDoS protection for proxy load balancers, WAF rules, rate limiting; Adaptive Protection alerting only |
| Enterprise Paygo (per project) or Enterprise Annual (per billing account) | Adaptive Protection (L7 DDoS detection with suggested rules), Google Threat Intelligence (`evaluateThreatIntelligence()`), named IP address lists, advanced network DDoS protection, DDoS visibility. Annual only: DDoS response team and DDoS bill protection |

> **Exam trap.** Deploy new WAF rules in preview first, then tune (sensitivity, opt-outs) and enforce. Blocking a whole CRS family at high sensitivity on day one is the "breaks production" distractor.

<!-- section: secure-web-proxy | objectives: 2.1.5 -->
## Deploying Secure Web Proxy

Secure Web Proxy is a managed, regional proxy for **outbound** HTTP and HTTPS traffic from VMs, containers and serverless workloads. It denies everything by default and allows traffic by rule.

- Deployment modes: **explicit proxy** (clients are configured to use the proxy address), **next hop** (routes send egress to the proxy), or **Private Service Connect service attachment** to centralize one proxy for many VPC networks (explicit routing mode only, a PSC endpoint in each consumer network, and rules can't match on source IP addresses because of source NAT: match on tags or service accounts).
- Prerequisites: a **proxy-only subnet** (`--purpose=REGIONAL_MANAGED_PROXY`, `/23` recommended) in each region; a certificate in Certificate Manager if clients connect over HTTPS; the CA Service API for TLS inspection. Compute Network Admin configures it. With Shared VPC, it is deployed in the host project.
- A **gateway security policy** holds rules with a priority, `ALLOW` or `DENY`, and CEL matchers. The **session matcher** sees source and destination (`host()`, `source.matchServiceAccount()`, `source.matchTag()`, `inIpRange()`); the **application matcher** sees the URL path, method and headers, which requires TLS inspection for HTTPS. URL lists hold allowed URLs.
- Egress leaves through Cloud NAT; every decision is logged in Cloud Logging.

```yaml
# rule-allow-partner.yaml
name: projects/payments-host/locations/europe-west1/gatewaySecurityPolicies/egress-policy/rules/allow-partner-api
description: Payment workers may call the partner API only
enabled: true
priority: 100
basicProfile: ALLOW
sessionMatcher: host() == 'api.partner.example' && source.matchServiceAccount('payments-worker@payments-prod.iam.gserviceaccount.com')
```

```bash
gcloud network-security gateway-security-policies rules import allow-partner-api \
  --source=rule-allow-partner.yaml --location=europe-west1 \
  --gateway-security-policy=egress-policy
```

| Requirement | Choose |
| --- | --- |
| Outbound internet for private VMs, no filtering | Cloud NAT |
| Outbound web only to approved domains or URLs, by workload identity | Secure Web Proxy |
| Block outbound traffic to domains for any protocol at Layer 4 | Cloud NGFW Standard rule with destination FQDN objects |
| Inspect outbound traffic for threats | Cloud NGFW Enterprise |

<!-- section: cloud-dns-security | objectives: 2.1.6 -->
## Cloud DNS security settings

- **DNSSEC** on public zones authenticates answers (it doesn't encrypt lookups). Enable it with `--dnssec-state on`; Cloud DNS creates and rotates the keys, but DNSSEC takes effect only after you add the **DS record at the registrar** (registrar and registry must support it). Before turning DNSSEC off, remove it at the registrar first, or validating resolvers fail to resolve the zone.
- **Private zones** are visible only to the authorized VPC networks. With Shared VPC, host them in the host project (or bind a service-project zone across projects).
- **DNS server policies** turn on query logging for a network and control inbound forwarding (on-premises clients can then query **all** private zones of the project) and alternative name servers (use them only when all DNS must be filtered on-premises).
- **Response policies** (one per network) override answers with local data or bypass rules, for example to point `*.googleapis.com` to `restricted.googleapis.com`.
- **DNS Armor** (GA since January 2026) detects DNS tunneling for exfiltration, domain generation algorithms and malware command and control in internet-bound queries, for all VPC networks of a project; it writes threat logs to Cloud Logging and doesn't block queries.
- IAM: grant DNS change rights narrowly (no basic roles); the permission `dns.networks.bindPrivateDNSZone` separates private zone binding from public zone management.

```bash
gcloud dns managed-zones update northwind-public --dnssec-state on
gcloud dns managed-zones update northwind-public --log-dns-queries
gcloud dns policies create prod-dns-logging --networks=prod-vpc --enable-logging \
  --description="Query logging for prod"
```

<!-- section: api-restriction | objectives: 2.1.7 -->
## Monitoring and restricting configured APIs

Every enabled API is attack surface:

| Control | What it does |
| --- | --- |
| `constraints/gcp.restrictServiceUsage` (allowlist or denylist) | Blocks the use of a service's resources in an organization, folder or project, at runtime, with effect on existing resources; supports services whose resources sit directly under projects, folders or organizations |
| Disable unused APIs per project (`gcloud services disable`) | Removes the API from one project; enablement changes are in Admin Activity audit logs |
| VPC Service Controls restricted services and VPC accessible services | Blocks data access across the perimeter, and limits which APIs endpoints inside the perimeter can call |
| API key restrictions | Limit a key to named APIs (API restrictions) and to referrers, IP addresses, Android or iOS apps (one application restriction type) |

API key rules: unrestricted API keys are insecure; always set API restrictions **and** an application restriction. The console and gcloud require at least one API restriction to create a key; keys created through the REST API are unrestricted unless you specify one. Keys bound to a service account act like long-lived tokens; binding them is blocked by default by `constraints/iam.managed.disableServiceAccountApiKeyCreation`. Prefer service account authentication over API keys for anything that changes resources.

```yaml
# Only Compute Engine, Cloud Storage and BigQuery in the regulated folder
name: folders/556677889900/policies/gcp.restrictServiceUsage
spec:
  rules:
  - values:
      allowedValues:
      - compute.googleapis.com
      - storage.googleapis.com
      - bigquery.googleapis.com
```

```bash
gcloud org-policies set-policy restrict-services.yaml
gcloud services list --enabled --project=payments-prod
gcloud services api-keys create --display-name="maps-web" \
  --api-target=service=maps-backend.googleapis.com \
  --allowed-referrers="https://www.northwind.example/*"
```

For continuous monitoring, inventory enabled services and API keys with Cloud Asset Inventory and alert on service enablement in Admin Activity audit logs.

> **Exam trap.** Disabling an API in one project doesn't stop a project owner from enabling it again. To make the restriction stick across projects, use the organization policy; to stop data leaving through an API that must stay enabled, use VPC Service Controls.

<!-- section: key-points -->
## Key points

- Cloud NGFW: Essentials (free), Standard (FQDN, geolocation, threat intelligence), Enterprise (IPS, URL filtering, TLS inspection via zonal endpoints).
- Hierarchical policies run first; `goto_next` delegates; secure tags are IAM-controlled.
- IAP for web apps and TCP (`35.235.240.0/20`); verify the signed JWT on VM backends.
- SSL policies set minimum TLS; CAS Enterprise for revocable certificates, DevOps for high volume.
- Cloud Armor: backend, edge, network edge policies; preview first; Enterprise for Adaptive Protection.
- Secure Web Proxy filters outbound web traffic; Cloud NAT only translates.
- DNSSEC needs the DS record at the registrar; DNS Armor detects, doesn't block.
- Restrict APIs with `gcp.restrictServiceUsage`, VPC Service Controls and restricted API keys.
