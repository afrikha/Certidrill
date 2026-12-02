# QZ-gcp-pcne-33-cloud-dns — report

File: `content/gcp-pcne/quizzes/33-cloud-dns.yaml` (10 questions, English only, 2 `multi` in positions 8–9). Check: 0 problem(s), 0 warning(s).

Pages fetched (2026-12-01): routing-policies-overview, zones/zones-overview, best-practices, kubernetes-engine/docs/how-to/cloud-dns, migrating, policies, dnssec, records-overview, zones/cross-project-binding.

## Doubts and unverified points
- Q1: the records page confirms that the SOA record is created with the zone; that NS records are also created automatically is not stated there (explanation only says the apex carries SOA and NS records).
- Q2: the DNSSEC page says Cloud DNS creates and rotates keys automatically; it does not explicitly say customer-managed Cloud KMS keys are unsupported (distractor a relies on that).
- Q4: `--visibility` used as a distractor is a `managed-zones create` flag, not an import flag (intended).
- Q8: best-practices says inbound forwarding can query "peered zones"; the full chain (on-premises → hub inbound forwarder → hub DNS peering zones → spoke zones) is the documented hub-and-spoke design, but not walked through step by step.
- Q9: the cross-project binding page names only `roles/dns.admin`; a custom role holding `dns.networks.bindPrivateDNSZone` is inferred from the permission list and from best-practices ("use the dns.networks.bindPrivateDNSZone permission").

## Chapter vs current docs
- Routing policies: private-zone health checks also cover internal proxy Network Load Balancers (Preview); the chapter lists only internal Application LBs and internal passthrough NLBs — fine for the exam, could mention the Preview.
- Geofencing: the docs say Cloud DNS returns all IP addresses unaltered when every target of the item is unhealthy; the chapter only says failover is stopped.
- Records: Cloud DNS has an ALIAS record type that gives CNAME-like behavior at the apex; the chapter says "no CNAME at the zone apex" without mentioning ALIAS.
- DNSSEC overview page names the states `Transfer` and `On` (plus off); consistent with the chapter.
- DNS peering: docs say transitive peering is supported through one hop (at most three VPC networks); the chapter doesn't mention the limit (the bank does).
