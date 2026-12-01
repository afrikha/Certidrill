# Q-gcp-pcne-6b — questions GCP-PCNE, domain security (2026-12-01)

## Result
- 39 standalone questions (English only) in `content/gcp-pcne/questions/security/`, prefix `gcppcne-6b-`: 3 per objective for 6.2.6–6.2.10, 6.3.1–6.3.3, 6.4.1–6.4.5.
- Types: single 33, multi 6 (choose 2 ×5, choose 3 ×1; no scoring NOTE because the blueprint scores multi all-or-nothing). Difficulty: 8 easy / 20 medium / 11 hard.
- `CERT=gcp-pcne npx tsx factory/validate.ts --prefix gcppcne-6b-` → 39 files, 0 problem(s). `npm run content:validate -- --cert gcp-pcne --prefix gcppcne-6b-` → 0 problem(s), 0 warning(s).
- Existing stems grepped first (1b-nva-*, 2b-pbr-*, 1b-cloud-nat-per-region, 1c-private-nodes-static-egress, 1a-peering-firewall-network-tags, 2b-ilbnh-hub-default-peering…): this batch avoids those decisions (no intra-VPC PBR, interconnect scope, loop exemption, unique priority, symmetric hashing, NAT per region, static NAT IPs for allowlist, source tags across peering).

## Verified on docs.cloud.google.com (WebFetch, 2026-12-01)
- Firewall migration with and without dependencies (tag mapping, secure tags, binding only running VMs, instance templates and GKE bound manually, default order = VPC rules first, `BEFORE_CLASSIC_FIREWALL` recommended, hit counts / shadowed rules, disable before delete).
- VPC firewall rules (priority 0–65535, deny wins only at equal priority, stateful, named protocols tcp/udp/icmp/esp/ah/sctp/ipip, others by IANA number, tags and service accounts not mixed, source tags not across peering).
- Firewall rules logging (TCP/UDP only, allowed logged once, denied repeated every 5 s, implied rules not loggable, per-rule enablement).
- Secure tags (IAM/Tag User, not in VPC rules, peered/NCC use, `GCE_FIREWALL`).
- Cloud NGFW tiers page: secure tags, address groups = Essentials; FQDN, geolocation, threat intelligence = Standard (resolves the course writer's doubt); IPS, TLS inspection, URL filtering = Enterprise; no subscription; Standard billed on north-south evaluated traffic; Enterprise endpoint-hour + per GB incl. east-west.
- Cloud NAT IP addresses and ports (64,512 ports, defaults 64/32, DPA vs EIM, change effects, auto→manual deletes IPs and breaks connections, draining, reservations not logged, capacity formula); Cloud NAT overview (serves resources without external IPv4).
- Secure Web Proxy overview, next hop deployment (same region only, one per network and region, `all_ports` Preview), TLS inspection overview (path/headers of HTTPS need TLS inspection, CA Service pool).
- Multiple network interfaces (vNICs scale with vCPUs: 2–10 vCPUs = one per vCPU; nic0 default route; guest policy routing; firewall per interface; IP forwarding per instance).
- ILB as next hop (only internal passthrough NLB; by-name next hop must be in the route's network, by-IP may be in a peered or NCC network; never ECMP across next-hop LBs; static route can't be equal/more specific than subnet route).
- Policy-based routes (tag scope, not exchanged over peering/NCC, next hop NLB may be in a peered network, no port matching).
- NSI out-of-band overview (association required else rules ignored, zonal deployments, separate VPCs, UDP 6081, global network policies only, broker mode Preview).
- VPC Packet Mirroring (sources = subnets/tags/instance names, same project/network/region, collector same region same or peered VPC, filters protocol/CIDR/direction, bandwidth consumed on source).

## Doubts
- **Main doubt**: `gcppcne-6b-swp-next-hop-region` distractor a ("enable global access on the Secure Web Proxy"): Secure Web Proxy has an `allowGlobalAccess` option (at creation, per the course); the next hop page says cross-region client traffic is dropped, so the option is wrong for next hop mode, but a candidate could argue it. Reviewer may prefer another distractor.
- `swp-prereq-resources`: proxy-only subnet requirement and gateway security policy reference come from the course writer's fetch of the SWP setup pages (not shown on the overview page I fetched and cite).
- `mig-instance-template-tags`: that instance templates can carry secure tags (Resource Manager tags) is from the course/knowledge; the fetched page only says template-created VMs need manual binding.
- `rule-gre-protocol-number`: that `--rules=47` alone is accepted by gcloud is inferred from the page (protocol numbers allowed, a bare number is a protocol); `gre` as a name is not in the documented list.
- `pbr-reverse-direction`: the docs only say "multiple rules to handle bidirectional traffic"; the stateful-asymmetry reasoning is standard but not quoted.
- `nsi-zone-deployment`: the page says traffic in a zone without a deployment isn't mirrored in direct mode, yet also mentions cross-zone mirroring as supported and charged; the question relies on the first statement.
- NAT rule "reducing min ports … static" explanation in `nat-drain-manual-ip` (option b) verified; `nat-auto-to-manual-window` option d (drain list only for manual IPs) inferred from "draining manual IPs" + auto IPs deleted on switch.
