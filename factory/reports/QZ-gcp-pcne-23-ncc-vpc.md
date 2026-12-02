# QZ-gcp-pcne-23-ncc-vpc — report

Quiz: `content/gcp-pcne/quizzes/23-ncc-vpc.yaml` (10 questions, 8 single, 2 multi). Check: 0 problem(s), 0 warning(s).

Pages fetched (2026-12-01): VPC spokes overview; Private Service Connect connection propagation through NCC (`.../concepts/psc-propagated-connection-overview` — the chapter-style URL `psc-propagation-overview` returns an error); Private NAT (nat/docs/private-nat).

## Doubts and possible chapter issues

- Not verified by a fetched page, so kept out of the quiz: the `networkconnectivity.groups.use` permission for cross-project spokes, group auto-accept, the 16-CIDR filter limit and keyword list, the 5–10 minute subnet refresh, the `hubs route-tables routes list` command, overlap checks against networks peered with existing spokes. The chapter states them; worth a check by the course reviewer.
- PSC propagation page: "regional endpoints" propagation is supported (Q9 uses "a regional endpoint for a Google API"); global Google APIs propagation (`--export-psc-global-google-apis`) is Preview (used only as a distractor). Removing a spoke: delete its propagation status entries in the previous hub before attaching it elsewhere, otherwise traffic may still reach the backend — not in the chapter, could be added.
- Private NAT page facts not in the chapter: the `PRIVATE_NAT` subnet size can't be changed after creation (several Private NAT subnets can be assigned to a gateway), destinations through VPC Network Peering aren't supported, and a VM can reach only non-overlapping subnets of connected networks. The chapter's "sized for about twice the ports needed per VM" wasn't seen on the page fetched.
- Q6 relies on general VPC behavior (stateful firewall rules; a missing route drops replies); it isn't stated on one NCC page.
- Q10: the claim that hybrid spokes in the edge group are unreachable from edge VPC spokes follows from "NCC doesn't connect edge spokes to each other" (VPC spokes overview); the star topology page itself wasn't fetched.
