# QZ-gcp-pcne-44-ncc-hybrid — end-of-chapter quiz (2026-12-01)

- File: `content/gcp-pcne/quizzes/44-ncc-hybrid.yaml` (10 questions, English only; 8 single, 2 multi at positions 7 and 10; objectives 4.4.1 ×3, 4.4.2 ×2, 4.4.3 ×2, 4.4.4 ×3).
- `npx tsx factory/check-quiz.ts gcp-pcne 44-ncc-hybrid`: 0 problem(s), 0 warning(s).
- The 24 mock-exam questions of 4.4.x were read. The quiz avoids their decisions: it tests the hub project, router appliance basics, the HA requirement (one tunnel), regional dynamic routing, private services access, the Cross-Cloud Interconnect spoke, multi-NIC appliances, the different ASN per spoke, MED vs resource-type preference, and VPC spoke peering rules.

## Fetched (docs.cloud.google.com)
Site-to-site data transfer overview; Router appliance overview; NCC overview; VPC spokes overview; Private services access. The Learned routes and Advertised routes pages (Cloud Router) were fetched for chapter 43.

## Doubts / unverified
- Q3: the data-transfer page requires "a high availability configuration" for every connectivity resource. That HA VPN then needs two tunnels on both interfaces is the chapter's reading, not written on the page.
- Q4 (regional vs global dynamic routing): the reference is the learned-routes page; the regional programming rule was not explicitly in the extract.
- Q8: the overview states "different spokes must use different ASNs" as a general hybrid spoke rule. The quiz applies it to an Interconnect spoke and a VPN spoke of the same data center.
- Q9: the page says the VLAN > VPN > router appliance preference applies to duplicates "with the same priority". The quiz infers that a higher MED received from site A makes site B preferred. This is consistent, but no fetched page shows it end to end.
- Q5: the custom route export on the `servicenetworking` peering is not described on the fetched PSA page (it points to "Configure hybrid connectivity"); from the chapter and knowledge.

## Chapter / bank issues
- The chapter says router appliance VMs need IP forwarding. The router appliance overview doesn't mention it (already noted in C-gcp-pcne-5), so it remains unverified.
- The chapter's transitivity table proposes "Exclude export ranges, renumber, or Private NAT" for overlapping VPC spokes. The VPC spokes overview fetched today doesn't describe overlap behavior, so this remains unverified. I did not use it in the quiz.
- The chapter doesn't say that two VPC spokes of the same hub can't be peered (except edge spokes of a star topology), or that a network peered with a VPC spoke can't itself become a spoke (VPC spokes overview). Quiz Q10 relies on the page, and these rules could be added to the 4.4.4 section.
- The mock question `gcppcne-4b-s2s-immutable-recreate` states that data transfer can't be enabled on an existing spoke. The data-transfer page fetched today doesn't say so; not checked further.
