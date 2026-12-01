# QZ-gcp-pcne-15-gke-network-design — end-of-chapter quiz (2026-12-01)

## Result
- File: `content/gcp-pcne/quizzes/15-gke-network-design.yaml` (10 questions, English only, 7 single + 3 multi; multi at 6, 8, 10; objectives 1.4.1 ×2, 1.4.2 ×2, 1.4.3 ×2, 1.4.4, 1.4.5, 1.4.6, 1.4.7).
- `npx tsx factory/check-quiz.ts gcp-pcne 15-gke-network-design`: 0 problem(s), 0 warning(s).
- The 28 mock-exam questions of 1.4.1–1.4.7 were read; the quiz avoids their decisions (always-allowed control plane sources, ordering of "disable external endpoint then authorized networks", Services range sizing at creation, IPv6 Services range, per-node block at 64 Pods, regional external GatewayClass for TLS residency, PUPI peering/reachability, in-place private node conversion in Shared VPC, combined primary + Pod sizing at 64 Pods).

## Pages fetched (docs.cloud.google.com, 2026-12-01)
VPC-native clusters (alias IPs); About network isolation in GKE; About Gateway API; VPC Network Peering (shared with chapter 14/21).

## Doubts / not verified
- Q8 option d (true): "workloads can no longer reach internet hosts in the PUPI range" is derived from routing (the subnet route for the PUPI range keeps the traffic inside the VPC); the fetched pages state only that PUPI ranges aren't announced to or reachable from the internet. PUPI ownership not being required is established knowledge.
- Q7: the regional external Application Load Balancer also needs a proxy-only subnet in the region; not stated in the quiz because the fetched Gateway API page doesn't mention it.
- Q10: the subnet primary range also holds internal load balancer addresses; the stem excludes them to keep the arithmetic exact.

## Chapter issues
- The network-isolation page doesn't say that authorized networks don't apply to the DNS-based endpoint (the chapter's "Exam trap" states it); it describes authorized networks only for IP-based endpoints, so the chapter claim is consistent but not quoted.
- The chapter's 1.4.4 row "PSC: control plane endpoint address from the node subnet unless a private endpoint subnet is specified" isn't covered by the fetched network-isolation page; not tested.
- The chapter says non-RFC 1918 ranges such as `100.64.0.0/10` for Pods; the fetched VPC-native page only says non-RFC 1918 ranges need extra steps, without naming 100.64.0.0/10. Not tested in this quiz.
