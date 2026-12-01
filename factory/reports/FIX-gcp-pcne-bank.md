# FIX-gcp-pcne-bank — correction pass, question bank (2026-12-01)

Scope: 630 questions in `content/gcp-pcne/questions/**` (no `content/gcp-pcne/case-studies/` directory and no `K-gcp-pcne-*` report exist). Ids, objectives, types, difficulty, section markers and `status: draft` unchanged. Facts checked with WebFetch on docs.cloud.google.com on 2026-12-01; commands and flags checked with the local gcloud SDK 570 `--help` (and argument parsing of a dry command where help and docs differ).

Checks: `npm run -s content:validate -- --cert gcp-pcne` → 630 files, 0 problem(s), 0 warning(s). `CERT=gcp-pcne npx tsx factory/validate.ts --prefix gcppcne-` → 0 problem(s).

## Content changes (one line per file)

Writers' doubts and pipeline notes:
- `hybrid/gcppcne-4b-bps-standard-clr-vs-prepend` — the learned-routes page (custom learned route = AS path length 1, compared before MED) and the custom learned routes page (smaller MED wins) disagree; custom route priority changed 200 → 20 so both readings give tun-b; option b and its explanation rewritten; second reference added. https://docs.cloud.google.com/network-connectivity/docs/router/concepts/learned-routes, https://docs.cloud.google.com/network-connectivity/docs/router/how-to/configure-custom-learned-routes
- `operations/gcppcne-5a-ic-bgp-multihop` — hop count removed (troubleshooting page says at least two hops for Dedicated/Partner L2 BGP, at least four in the Partner "attachment down" section); option and explanation now rely only on "enable multihop BGP". https://docs.cloud.google.com/network-connectivity/docs/interconnect/support/troubleshooting
- `operations/gcppcne-5a-ic-lacp-multi`, `operations/gcppcne-5a-ic-no-light-loa` — "with at least two hops" removed from the multihop distractors. Same source.
- `security/gcppcne-6b-swp-next-hop-region` — arguable distractor a (global access on Secure Web Proxy) replaced by an egress firewall rule distractor. https://docs.cloud.google.com/secure-web-proxy/docs/deploy-next-hop
- `services/gcppcne-3a-gke-readiness-neg-shared-vpc`, `services/gcppcne-3a-gke-standalone-neg-self-managed`, `services/gcppcne-3a-gke-ingress-to-gateway` — reference URL changed from the old container-native-load-balancing path to the canonical GKE Ingress page (title unchanged, confirmed). https://docs.cloud.google.com/kubernetes-engine/docs/concepts/ingress
- `design/gcppcne-1a-ha-ilb-failover-active-standby` — reference URL changed to the canonical page of "Traffic distribution for internal passthrough Network Load Balancers" (failover section confirmed). https://docs.cloud.google.com/load-balancing/docs/internal/int-netlb-traffic-distribution

Outdated facts (130.211.0.0/22 is no longer a health check probe range; only 35.191.0.0/16 for these load balancers) — https://docs.cloud.google.com/load-balancing/docs/health-check-concepts:
- `security/gcppcne-6a-gke-egress-deny` — distractor and explanation.
- `security/gcppcne-6a-lb-proxy-only-backends` — stem and explanation.
- `security/gcppcne-6a-strategy-hc-guardrail` — options and explanation.
- `services/gcppcne-3b-dns-external-hc-firewall` — stem, distractor, explanation.
- `services/gcppcne-3b-dns-firewall-type1-targets` — distractor and explanation.
- `vpc/gcppcne-2c-netpol-health-checks` — options and explanation.

Product names (profile: Vertex AI → Gemini Enterprise Agent Platform):
- `design/gcppcne-1b-restricted-vip-onprem`, `design/gcppcne-1b-pga-onprem-other-domains` — "Vertex AI" in the stem renamed.

Near-duplicates across batches (same decision, same answer): one question of each pair rewritten, same id/objective/type/difficulty.
- `design/gcppcne-1c-ic-mtu-match` (dup of 1b-mtu-1500-interconnect) → HA VPN peer gateway MTU 1,460 + prefragmentation (no fragments after encapsulation); answer b→b. https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/mtu-considerations
- `design/gcppcne-1b-ipv6-internal-ula` (dup of 1c-ipv6-internal-access) → IPv6-only subnet can't become dual-stack or IPv4-only: new dual-stack subnet; answer c→c. https://docs.cloud.google.com/vpc/docs/subnets
- `hybrid/gcppcne-4b-bfd-both-passive` (dup of 5a-bgp-bfd-both-passive) → on-premises echo-only BFD; Cloud Router supports asynchronous control-packet mode only (no echo, no demand); answer a→a. https://docs.cloud.google.com/network-connectivity/docs/router/concepts/bfd
- `operations/gcppcne-5b-flowlogs-shared-vpc-host` (dup of 5a-log-flow-shared-vpc-host) → Flow Analyzer latency from RTT data covers TCP only; answer b→b. https://docs.cloud.google.com/network-intelligence-center/docs/flow-analyzer/overview
- `security/gcppcne-6b-log-implied-deny-explicit` (dup of 5a-fw-log-implied-deny) → subnet flow log filter expression (`--logging-filter-expr`) to log only TCP 5432 flows; answer b→c. https://docs.cloud.google.com/vpc/docs/flow-logs + local `gcloud compute networks subnets update --help`
- `security/gcppcne-6b-log-icmp-not-recorded` (dup of 5a-fw-log-icmp-not-logged) → firewall logging limits depend on the VM machine type; answer d→d. https://docs.cloud.google.com/firewall/docs/firewall-rules-logging
- `security/gcppcne-6b-seg-secure-tags-iam` (dup of 6a-strategy-secure-tags) → network-scoped tag key can't be reused in another network; purpose data immutable, new key with `organization=auto`; answer a→c. https://docs.cloud.google.com/firewall/docs/tags-firewalls-overview
- `security/gcppcne-6b-pm-collector-same-region` (dup of 5a-pm-collector-region) → sources of one policy must be in one project/network/region; one collector referenced by several policies; answer c→a. https://docs.cloud.google.com/vpc/docs/packet-mirroring

## Settled without change
- Preview/deprecated as correct answers: none found (Classic VPN only with static routing; `--export-psc-global-google-apis`, Serverless VPC Access, `policy-based-routes update` appear only as distractors).
- `FOR_SELF`/`NOT_SHARED` (course ch14 issue): no question uses either value.
- Cloud NGFW tiers (6b tier questions): consistent with the tiers page fetched by the 6b writer (secure tags/address groups Essentials; FQDN, geolocation, threat intelligence Standard).
- gcloud: every flag inside a `gcloud` command of the bank exists in local help (two intentional wrong-command distractors excepted). `ADD-COST-TO-MED` and `ADD_COST_TO_MED` are both accepted by gcloud. `--no-enable-google-cloud-access`, `--no-enable-ip-access`, `--no-enable-master-global-access` parse. `--rules=47` (protocol number) confirmed by `firewall-rules create --help`. `--master-authorized-networks` help says it takes "the list" of CIDR blocks (supports the replace-the-list question).
- Reference titles: the short titles ("… | Google Cloud Documentation" without a product segment, e.g. DNS, VPN, Interconnect concept pages) are the real page titles (checked: HA VPN topologies, DNS zones overview). Built-by-analogy titles confirmed: "Customize your network isolation in GKE | GKE networking |…", Cloud Build private pools, VPC-SC access levels, GKE Ingress.
- DNS peering: one transitive hop / three networks confirmed; bank questions agree.
- Partner Interconnect Cloud Router ASN 16550 confirmed on the troubleshooting page.

## Not confirmed / for a human decision
- `beta compute firewall-rules migrate` flags (`--export-tag-mapping`, `--bind-tags-to-instances`, `--target-firewall-policy`) not in the local SDK (no beta component); kept as documented by the 6b writer's fetch.
- Near-neighbours left: `2b-vpcnative-convert-routes-based` vs `2c-private-nodes-routes-based` (both rely on "routes-based clusters can't be converted", different objectives 2.4.1/2.4.3); `1b-peering-custom-route-exchange` vs `4b-trans-peering-import-export` (hub export + spoke import, objectives 1.3.5/4.4.4, different symptom). One of each pair should be rewritten in a later pass.
- `gcloud compute networks subnets update --help` says flow log metadata defaults to exclude-all; no question depends on the default.
- Writers' other "from knowledge" items (e.g. `nat/nat_allocation_failed` meaning, one DNS server policy per network, routes-based conversion) were not re-fetched.
