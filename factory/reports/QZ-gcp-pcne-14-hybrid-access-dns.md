# QZ-gcp-pcne-14-hybrid-access-dns — end-of-chapter quiz (2026-12-01)

## Result
- File: `content/gcp-pcne/quizzes/14-hybrid-access-dns.yaml` (10 questions, English only, 7 single + 3 multi; multi at 6, 8, 10; objectives 1.3.5 ×1, 1.3.6 ×2, 1.3.7 ×2, 1.3.8 ×2, 1.3.9 ×3).
- `npx tsx factory/check-quiz.ts gcp-pcne 14-hybrid-access-dns`: 0 problem(s), 0 warning(s).
- The 20 mock-exam questions of 1.3.5–1.3.9 were read; the quiz tests other decisions (DNS peering instead of VPC-to-VPC forwarding + DNS Peer role, alternative name servers for full logging, PSC interface for producer-initiated traffic, Private NAT flow matrix, PSC API endpoint not reachable from peered spokes, internal range automatic allocation, ping vs `generate_204`).

## Pages fetched (docs.cloud.google.com, 2026-12-01)
Private NAT; Access global Google APIs through endpoints; Best practices for Cloud DNS; Private Service Connect; Private services access; VPC Network Peering; Internal ranges overview.

## Doubts / not verified
- Q7 (PSC interface): the fetched page says interface connections are transitive, so the producer reaches networks connected to the consumer VPC (here the data center). The on-premises return path to the interface IP (a `retail-vpc` subnet address, advertised by default) is reasoning, not quoted.
- Q8: the "excluded from export" setting of the NCC VPC spoke is stated in the stem but the exclude-export flag itself was not re-verified (already listed as a doubt in C-gcp-pcne-2). The fetched Private NAT page doesn't state launch stages; NCC and Hybrid NAT use cases treated as GA as in the chapter.
- Q3: "a custom mode network can't be converted to auto mode" (distractor explanation) is from established knowledge; the fetched Subnets page only mentions auto→custom conversion.
- Q9: whether a PSC endpoint address may lie inside a subnet range was not checked; the distractor explanation relies only on "endpoints aren't reachable from peered networks".

## Chapter issues
- None found wrong. The chapter's claim that alternative name servers lose Compute Engine internal names is implied, not stated, by the DNS best-practices page ("forwarding zones preserve access to Compute Engine internal DNS names").
