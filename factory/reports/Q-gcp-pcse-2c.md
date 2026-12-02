# Report — Q-gcp-pcse-2c (GCP-PCSE, domain boundary, prefix gcppcse-2c-)

39 standalone questions in `content/gcp-pcse/questions/boundary/`: 10 × 2.3.1, 10 × 2.3.2, 10 × 2.3.3, 9 × 2.3.4.
Types: single 31, multi 8 ("Choose two.", 5 options, no scoring NOTE: multi is all_or_nothing). Difficulty: 8 easy, 19 medium, 12 hard. English only.
Validators: `factory/validate.ts` and `content:validate` → 0 problem(s), 0 warning(s).

## Overlap check

Existing stems (2a, 2b, 1c) already test: subnet-level Compute Network User in Shared VPC (twice), Shared VPC firewall admin, peering non-transitivity, peering firewall source ranges, `restrictVpcPeering` / `restrictSharedVpc*`, PUPI route import, restricted VIP for on-premises hosts (DNS + advertisement), Cloud NAT manual IPs for allowlisting, NAT + PGA for internal-only VMs, Secure Web Proxy domain filtering. This batch tests other decisions (Shared VPC Admin at folder, lien-removal constraint, GKE service agents, separate host projects, custom-route exchange through a hub, INACTIVE peering, missing VIP route, on-prem firewall for PGA, HA VPN SLA/IPv6/PSK/MD5, MACsec vs HA VPN over Interconnect, fail-open, attachment encryption constraint, pkg.dev zone, deny-all egress, PSC endpoint address/immutability/bundle, NAT subnet scope, logging filter, `restrictCloudNATUsage` non-retroactivity, Shared VPC host project NAT, peered networks, drain pool, Private NAT for NCC spokes).

## Facts checked on docs.cloud.google.com (2026-11-30)

- Shared VPC Admin = `compute.xpnAdmin` + `projectIamAdmin`, org or folder; host/service projects same organization; one host project per service project; lien on host project, removable by project owner unless `compute.restrictXpnProjectLienRemoval` is enforced (then org-level Owner / Lien Modifier).
- GKE on Shared VPC: Network User for the GKE and Google APIs service agents (subnet level possible); Host Service Agent User only for the GKE service agent.
- Peering: private subnet routes always exchanged; custom routes need export + import; routes with default-internet-gateway next hop not exchanged; INACTIVE until both sides configured.
- PGA for on-prem: VPC route to VIP via default internet gateway (custom static route if default route changed); VPC firewall rules have no effect; on-prem firewall must allow VIP.
- PGA: no effect on VMs with external IPs; deny-all egress needs allow rules per VIP range; `*.pkg.dev`, `*.gcr.io` need their own zones; routes to VIP plus recommended 34.126.0.0/18.
- PSC endpoints for Google APIs: all-apis ≈ private VIP, vpc-sc ≈ restricted VIP; can't be updated; address can't be in subnet ranges of the network or peered networks; p.googleapis.com names.
- HA VPN: tunnel from each interface for 99.99 %, BGP only, stack type immutable, IKEv2 for IPv6, PSK only (32-char key recommended); Classic VPN no IPv6.
- MACsec: router ↔ Google edge only, 100G/400G capable, no extra cost, fail-open off by default, changed only via gcloud by disabling/re-enabling MACsec.
- HA VPN over Interconnect: encryption chosen at attachment creation, can't be added later, 50 Gbps per encrypted attachment, Dedicated and Partner.
- Constraints: `compute.managed.allowedVlanAttachmentEncryption` (IPSEC), `compute.restrictVpnPeerIPs`, `compute.restrictDedicatedInterconnectUsage` / `restrictPartnerInterconnectUsage` (not retroactive), `compute.restrictCloudNATUsage` (`under:projects/...`, not retroactive), `compute.managed.vmExternalIpAccess` (IPv4 only).
- Cloud MD5 BGP auth: sessions unauthenticated by default; HA VPN and Interconnect.
- Cloud NAT: no unsolicited inbound; regional; no NAT for peered networks; Shared VPC gateways in host project; Public NAT keeps PGA enabled and never NATs Google API traffic; drain pool; TRANSLATIONS_ONLY / ERRORS_ONLY; Private NAT for NCC spokes GA 2024-01-16, Hybrid NAT GA 2024-09-30.

## Doubts

- `gcppcse-2c-psc-endpoint-ip-overlap` and PSC peering in general: "Access global Google APIs through endpoints" says endpoints are not accessible from peered networks, while "About accessing global Google APIs through endpoints" lists VPC Network Peering as supported. No question relies on peered reachability; the question relies only on the address rule (no overlap with peered subnet ranges), which the "About" page states.
- The "About" page also says endpoints created before 2026-09-01 must be recreated to be used in VPC SC perimeters; not used in any question.
- `gcppcse-2c-peer-hub-onprem-routes`: the Cloud Router "Advertised routes" page defines default mode as local subnets only but doesn't mention peered subnets explicitly; the custom advertisement answer follows from that definition.
- `gcppcse-2c-sv-admin-folder`: that Compute Network Admin lacks the permissions to enable a host project / attach service projects is inferred from the Shared VPC Admin role definition, not quoted.
- `gcppcse-2c-nat-egress-controls`: that Cloud NAT rules select NAT IPs and can't drop traffic, and `gcppcse-2c-nat-properties`: that Cloud NAT has no FQDN filtering, come from general Cloud NAT documentation knowledge, not from a fetched sentence.
- `gcppcse-2c-psc-vendor-collector`: PSC tolerance of overlapping consumer/producer ranges is supported by the architecture page's NAT-subnet description, not by an explicit "overlap" sentence.
- `gcppcse-2c-nat-logging-translations`: NAT logging is rate-limited and "does not log every single packet"; the stem says "keep a record of the outbound connections", not "every connection".
- Reference "Restrict IP addresses for peer VPN gateways | Google Cloud Documentation": title returned without a product segment; used as returned.
