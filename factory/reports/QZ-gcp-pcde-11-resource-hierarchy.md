# QZ-gcp-pcde-11-resource-hierarchy — report

File: `content/gcp-pcde/quizzes/11-resource-hierarchy.yaml` (10 questions, 8 single + 2 multi, English only). Check: `npx tsx factory/check-quiz.ts gcp-pcde 11-resource-hierarchy` → 0 problem(s), 0 warning(s).

Objectives: 1.1.1 (q1), 1.1.2 (q2, q10), 1.1.3 (q4, q8), 1.1.4 (q3, q7), 1.1.5 (q6, q9), 1.1.6 (q5). None reuses a decision of the 30 mock-exam questions of 1.1.x.

## Facts verified (pages fetched 2026-12-01)

- Resource hierarchy: projects needed to enable services/APIs and billing; IAM and organization policies inherited.
- VPC Network Peering: non-transitive, works across organizations, doesn't exchange firewall rules.
- Organization Policy overview: IAM = who, Organization Policy = what; not retroactive; dry-run; vmExternalIpAccess example.
- Metrics scope: Monitoring Admin on the scoping project and on each added/removed project; 375 projects by default.
- Artifact Registry: repository location can't be changed after creation.
- Workload Identity Federation for GKE: `principal://…/PROJECT_ID.svc.id.goog/subject/ns/NS/sa/KSA`; Pods on enabled node pools can't use the node service account.
- Privileged Access Manager: entitlements (requesters, approvers, max duration, justification), automatic removal, audit logs; legacy basic roles not supported.
- Observability Analytics (page title "Analyze logs using Logs Explorer and Observability Analytics"): upgrade allowed for project-level, unlocked buckets; linked BigQuery dataset for joins.
- Attach service accounts: the cross-project constraint must not be enforced on the **service account's** project; Service Account User on the account; service agents need Token Creator on the account.
- NCC preset topologies: center/edge groups, hybrid spokes without site-to-site in either group, **topology can't be changed after hub creation**.

## Doubts and unverified points

- PAM overview page doesn't print a launch stage for the core entitlement workflow (several sub-features are Preview: multi-level approvals, scope customization, grant scheduling…). q7 uses only the core workflow (single approver, max duration, justification).
- The NCC page doesn't print the launch stage of preset topologies; the star topology is used in q10.
- q10's distractor (a) relies on "the topology can't be changed after creation", which the chapter doesn't state (within the study guide, NCC is named in 1.1.2).

## Chapter issues (content/gcp-pcde/course/chapters/11-resource-hierarchy.en.md)

- Folder limits "up to 10 levels" and "300 per parent": not stated on the resource hierarchy page fetched; verify on the Resource Manager quotas page.
- Section "Creating and managing service accounts": for cross-project attachment, the chapter mentions the constraint but not that (1) it must be relaxed on the project that **owns** the service account, and (2) the service agent of the target service needs Service Account Token Creator on the account. Worth adding.
- Section "Shared networking": add that a Network Connectivity Center hub's preset topology (mesh/star) can't be changed after creation, and that edge spokes reach only center spokes.
- The PAM row of the IAM table could mention that legacy basic roles (Owner, Editor, Viewer) can't be granted through entitlements.
- Mock-exam question `gcppcde-1a-gke-shared-vpc-service-agents` and the chapter are consistent; no out-of-date fact found in the 1.1.x bank stems read.
