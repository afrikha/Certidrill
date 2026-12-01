# QZ-gcp-pcne-21-vpc-configuration — end-of-chapter quiz (2026-12-01)

## Result
- File: `content/gcp-pcne/quizzes/21-vpc-configuration.yaml` (10 questions, English only, 7 single + 3 multi; multi at 7, 8, 10; objectives 2.1.1 ×2, 2.1.2 ×2, 2.1.3, 2.1.4, 2.1.5, 2.1.6, 2.1.7 ×2).
- `npx tsx factory/check-quiz.ts gcp-pcne 21-vpc-configuration`: 0 problem(s), 0 warning(s).
- The 34 mock-exam questions of 2.1.1–2.1.7 were read; the quiz tests other decisions (auto mode overlap blocks peering, tags across peering, PGA vs external IP, Security Admin for firewall rules, folder-scoped Shared VPC Admin, exporting network's dynamic routing mode over peering, expansion conflicts, egress + ingress rules between perimeters, private pool to on-premises, landing-zone project in the perimeter).

## Pages fetched (docs.cloud.google.com, 2026-12-01)
Shared VPC; Subnets; Private Google Access; Overview of VPC Service Controls; VPC Network Peering and Private services access (fetched for chapter 14).

## Doubts / not verified
- Q1: "converting an auto mode network to custom mode keeps its subnets and ranges" is established knowledge, not on the fetched Subnets page.
- Q8: the overview page implies but doesn't spell out "egress rule on the source perimeter + ingress rule on the destination perimeter"; it states that bridges are bidirectional and coarser and that ingress/egress rules are recommended. Access levels can also use private IP / VPC network sources in current VPC Service Controls; the distractor explanation rests on identity and service scoping, not on that.
- Q9: the Cloud Router custom advertisement of the PSA range for on-premises access is on the "Configure hybrid connectivity" page, which wasn't fetched; the PSA page confirms custom route export is needed and that Cloud Build uses private services access.
- Q10: "bridges connect projects already in perimeters" is established knowledge.

## Chapter issues
- "Detach a service project with running VMs: not possible until resources are deleted" and "auto mode subnets can be expanded up to /16" are not on the fetched Shared VPC / Subnets pages (already flagged in C-gcp-pcne-2); not tested here.
- The Subnets page also lists "conflict with on-premises ranges reached over Cloud VPN or Interconnect" and "conflict with a static route destination" among expansion blockers; the chapter table mentions static routes but not on-premises (dynamic) ranges — worth adding.
- The chapter's Shared VPC table doesn't mention that a project can't be both host and service project (stated on the Shared VPC page).
