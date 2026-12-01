# Q-gcp-pcne-1c — report

44 standalone questions in `content/gcp-pcne/questions/design/`, prefix `gcppcne-1c-`, 4 per objective (1.3.8–1.3.11, 1.4.1–1.4.7). Single 37, multi 7 (5 options, choose 2, "Choose two.", no scoring NOTE since `multi: all_or_nothing`). Difficulty 9 / 22 / 13 (easy / medium / hard). English only. `factory/validate.ts --prefix gcppcne-1c-` and `content:validate` → 0 problem(s). No earlier gcp-pcne questions existed when the batch was written, so nothing to deduplicate against.

## Pages fetched (2026-12-01) and used as references

Private NAT; Internal ranges overview; Best practices for Cloud DNS; Create a zone with cross-project binding; MTU considerations (Cloud VPN); Maximum transmission unit (VPC); MACsec for Cloud Interconnect overview; HA VPN over Cloud Interconnect overview; About network isolation in GKE; VPC-native clusters; Create a VPC-native cluster; About Gateway API; Adding Pod IPv4 address ranges; About LoadBalancer Services.

## Doubts and points not verified by a fetch

- **Course discrepancy (chapter 14, 1.3.8):** the course example reserves the on-premises block with `--usage=EXTERNAL_TO_VPC --peering=FOR_SELF`; the internal ranges page describes the on-premises reservation as `EXTERNAL_TO_VPC` with `NOT_SHARED` peering. The question (`internal-range-onprem`) only names the usage type. Course owner should check the peering value.
- **Course nuance (chapter 15, 1.4.5):** the "Create a VPC-native cluster" page says an existing IPv4 cluster (created on 1.25+) can be updated to dual-stack with `--stack-type` once its subnet is dual-stack; the course could say so. Question `convert-to-dual-stack` relies on that page.
- Proxy-only subnet requirement for `gke-l7-rilb` (`gateway-internal-l7`): standard for regional Envoy-based load balancers, but the Gateway API page fetched doesn't state it.
- `macsec-properties` distractor "reduces the attachment MTU to 1,440": the MACsec page is silent on MTU; the explanation follows the course (MTU unchanged) and the 1,440 figure of HA VPN over Interconnect.
- `overlap-inbound-psc`: PSC as the fix for inbound connections to an overlapping VPC is from the course and general PSC knowledge; the PSC page wasn't fetched (reference is the Private NAT page, which confirms the outbound-only limit).
- `pupi-peering-source`: peering flags for public-IP subnet routes (export/import subnet routes with public IP) not fetched; written in prose without flag names.
- `ilb-subsetting-250`: GKE subsetting default from 1.36 per the fetched page; stem avoids a version number.
- `private-nodes-static-egress`: Cloud NAT automatic vs manual allocation behavior not fetched (well-established).
