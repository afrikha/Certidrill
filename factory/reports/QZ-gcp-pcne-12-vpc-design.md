# QZ-gcp-pcne-12-vpc-design — report

File: `content/gcp-pcne/quizzes/12-vpc-design.yaml` (10 questions, English only, 8 single + 2 multi at positions 8 and 10; q8 is "Choose three" with 6 options). Check: `npx tsx factory/check-quiz.ts gcp-pcne 12-vpc-design` → 0 problem(s), 0 warning(s).

Coverage: 1.2.1 (q1), 1.2.2 (q3, q7), 1.2.3 (q2, q9, q10), 1.2.4 (q5), 1.2.5 (q4), 1.2.6 (q6, q8). Decisions differ from the mock-exam questions of 1.2.x (cross-organization Shared VPC, reserved addresses, NCC mesh, >1,600-byte egress, inter-region cost with global routing, PBR scoped to VLAN attachments, immutable NCC topology, ILB-next-hop route over peering, IPv6 access type, Hybrid NAT).

## Chapter out of date or imprecise (docs fetched 2026-12-01)

- §interconnect-networks says VPC spokes export subnet routes only; the NCC overview also lists producer VPC spokes and NCC Gateway spokes as spoke types, which the chapter doesn't mention (not wrong, incomplete).
- §ipam, Private NAT paragraph: consistent with the Private NAT and Hybrid NAT pages. Neither page states a launch stage; the profile doesn't list Private NAT as Preview, so it was used as a correct answer (q10). Worth a check on the release notes.
- §appliance-insertion: the chapter's note that `--next-hop-other-routes=DEFAULT_ROUTING` "exempts the appliances' own subnet" is an inference; the PBR page shows skipping by source range but doesn't present it as an appliance-loop fix. Since appliances forward packets with the original source address, a source-range skip on the appliance subnet would not match forwarded traffic; recommend rewording (use network tags on the PBR, or put appliances in separate VPCs).

## Doubts / not verified

- q6 option a ("a static route can't override a subnet route") follows the chapter's exam trap; the exact current rule (static routes with destinations equal to or inside a subnet route) was not re-fetched.
- q7: the topologies page says the preset topology can't be changed but doesn't spell out the migration; "create a new star hub and recreate the spokes" is the inferred path.
- q8: the peering page confirms that a local route with an identical destination always wins over an imported one, that ILB-next-hop static routes need export/import custom routes, and that tagged routes and the default internet gateway route are never exchanged.
