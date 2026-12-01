# C-gcp-pcne-2 — course chapters 14, 15, 21, 22 (2026-12-01)

## Result
- Files (English only): `content/gcp-pcne/course/chapters/14-hybrid-access-dns.en.md`, `15-gke-network-design.en.md`, `21-vpc-configuration.en.md`, `22-vpc-routing.en.md`.
- `npx tsx factory/check-cert.ts gcp-pcne 14-hybrid-access-dns 15-gke-network-design 21-vpc-configuration 22-vpc-routing`: referential OK, 0 problems for these chapters (103 for all chapters = chapters not written yet).
- `npm run content:validate -- --cert gcp-pcne --course --chapters ...`: 0 problem(s).
- Prose length (code excluded): about 2,510 / 2,310 / 2,230 / 2,350 words. **Deviation**: all slightly above the 2,200 target (5–7 objectives each, mostly decision tables), consistent with chapters 11–13.
- `content/gcp-pcne/questions/` does not exist yet: no stems to grep.

## Verified on docs.cloud.google.com (WebFetch, 2026-12-01)
- Private Google Access for on-premises hosts: VIP ranges (IPv6 ranges are /56 on the page), DNS zones/CNAME, default-internet-gateway route, custom advertisement, same-region return path, HTTP/TCP only, no Workspace web apps, VPC firewall rules don't apply to tunnel/attachment traffic.
- PSC endpoints for global Google APIs: bundles `all-apis`/`vpc-sc`, gcloud commands, `p.googleapis.com` Service Directory zone, not reachable from peered VPCs, no update, `generate_204` test, roles.
- Cloud DNS best practices (hub DNS, outbound forwarding not across peering, inbound policy, 35.199.192.0/19, same-domain anti-pattern, alternative name servers) and cross-project binding (permissions, same organization, `--networks` with network URL).
- GKE alias IPs (ranges, formulas, 34.118.224.0/20, Services /28–/16, shared ranges, dual-stack /64 /96 /112, `2600:1900::/28`, `fd20::/20`, limitations, single-stack IPv6 Preview), Gateway API GatewayClasses and stages, GKE network isolation (DNS-based endpoint, 100 authorized networks, private nodes per node pool, Shared VPC PGA manual).
- VPC routes page (next-hop types, selection order, categories, no ECMP across ILB next hops, global access requirement), Cloud Router learned routes (regional vs global, legacy vs standard best path selection, inter-region cost, custom learned routes), NCC VPC spokes (subnet routes only, no static exchange, include/exclude filters, IPv6 dynamic import Preview), Private NAT (NCC spokes, Hybrid NAT, outbound only, no peering, TCP/UDP, non-overlapping destinations only).

## Doubts / not verified (from established knowledge)
- Main doubt: gcloud flags not seen on fetched pages: GKE `--enable-dns-access`, `--enable-private-nodes`/`--no-enable-private-nodes` on node pools, `--pod-ipv4-range`, `--stack-type=ipv4-ipv6`; `gcloud access-context-manager perimeters dry-run create/enforce` flags; `routes create --next-hop-ilb-region`; policy-based route flags (`--next-hop-ilb-ip`, `--next-hop-other-routes`, `--tags`); `spokes linked-vpc-network create --exclude-export-ranges`; `peerings list-routes --direction`; `internal-ranges create --usage=EXTERNAL_TO_VPC`.
- Inter-region cost numeric values deliberately omitted (not on fetched page). The learned-routes page mentions an internal "Andromeda priority 65536" for dynamic routes; the chapter avoids comparing static vs dynamic priorities numerically.
- Shared VPC IAM: GKE `roles/container.hostServiceAgentUser`, Google APIs service account, Compute Security Admin for GKE firewall management, "detach impossible while resources exist" — not re-fetched.
- Peering defaults (PUPI export on / import off), "routes with default-internet-gateway next hop never exchanged", static ILB-next-hop routes exportable over peering — from knowledge.
- Auto mode subnet expansion to /16; implied rules priority 65535; ILB subsetting threshold 250 nodes; PUPI requiring SNAT disabled for Pods; PSA /16 "common" size.
- VPC Service Controls details (one regular perimeter per project, bridges, VPC accessible services, on-premises via a protected project's VPC, `vpcServiceControlsUniqueIdentifier`) not re-fetched.
- Vertex AI is named per exam guide 1.3.6; product now under "Agent Platform" naming per profile — kept generic ("Vertex AI and other APIs").
