# QZ-gcp-pcne-43-cloud-router — end-of-chapter quiz (2026-12-01)

- File: `content/gcp-pcne/quizzes/43-cloud-router.yaml` (10 questions, English only; 8 single, 2 multi at positions 8 and 10; objectives 4.3.1 ×3, 4.3.2 ×2, 4.3.3 ×3, 4.3.4 ×2).
- `npx tsx factory/check-quiz.ts gcp-pcne 43-cloud-router`: 0 problem(s), 0 warning(s).
- The 24 mock-exam questions of 4.3.x were read; the quiz tests other decisions (link-local range, BFD default, DNS forwarding range advertisement, advertised priority direction, inter-region cost DEFAULT with different MEDs, Partner Interconnect ASN 16550, BFD + graceful restart with an HA VPN backup, peered VPC reachability, always-compare MED, router vs session custom advertisement).

## Fetched (docs.cloud.google.com)
Learned routes; BFD overview; Cloud Router overview; Establish BGP sessions; Advertised routes; Specify and manage custom learned routes.

## Doubts / unverified
- Cloud Router private ASN ranges and the `/30` (HA VPN) and `/29` (VLAN attachment) sizes are not on the fetched pages (the BGP sessions concept page was not fetched). The "Establish BGP sessions" page says only that Partner Interconnect requires a public ASN; 16550 itself is from the chapter. Q6 relies on it.
- Q6 assumes that creating Partner Interconnect attachments on a Cloud Router whose ASN is not 16550 fails. This is from the chapter and from knowledge, not seen on a fetched page.
- Q3: the fact that `35.199.192.0/19` is the Cloud DNS forwarding source range comes from the chapter. The Cloud DNS page was not fetched, so the reference is the advertised routes page.
- Q9: the symptom ("VMs don't consistently send this traffic to DC1") follows the learned-routes page: MED is compared only within each neighbor ASN group when `bgpAlwaysCompareMed` is unset. The tie-break between the two groups after that (ECMP or another criterion) is not documented on the page.

## Chapter / bank issues
- Gcloud enum spelling is inconsistent. The chapter writes `--bgp-bps-inter-region-cost=ADD_COST_TO_MED`, and mock question `gcppcne-4b-bps-command-add-cost` uses `ADD-COST-TO-MED`. Neither page shows the gcloud flag; only the API values `ADD_COST_TO_MED` / `DEFAULT` were confirmed. One of the two (or both) should be checked against the gcloud reference.
- The chapter says that standard mode treats a custom learned route as having "inter-region cost 0". This matches the page, which also adds "MED equal to the route's priority". The chapter could state that too.
- The learned-routes page says the best dynamic next hops are programmed at internal priority 65536 and lower-ranked ones at 65537 and above. The chapter only says "lower priority". It is accurate, with nothing to fix.
- The learned-routes page recommends legacy mode on all VPC networks when the same route is advertised from several routing VPCs. This is not in the chapter, which is a minor omission.
