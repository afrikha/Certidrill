# QZ-gcp-psoe-12-access-identities — end-of-chapter quiz report (2026-12-01)

## Result
- `content/gcp-psoe/quizzes/12-access-identities.yaml`: 10 questions (`gcppsoe-qz-12-01`..`10`), English only, 8 single / 2 multi (positions 6, 8), difficulties 1,1,2,2,2,3,3,3,3,3.
- Objectives: 1.2.1 (q3), 1.2.2 (q1), 1.2.3 (q2, q8), 1.2.4 (q5, q9), 1.2.5 (q4, q6), 1.2.6 (q7, q10).
- `npx tsx factory/check-quiz.ts gcp-psoe 12-access-identities`: 0 problem(s), 0 warning(s).
- The 34 mock-exam questions of 1.2.1–1.2.6 were read first; decisions here differ (Viewer vs Limited Viewer for an auditor, same-type labels OR, second IdP = second provider in the single pool, default compute SA replaced by a dedicated attached SA, UpdateRule query, folder-level Findings Viewer for a job, immutable `google.subject`, combined allow/deny/global scope semantics, no audit logs for `allUsers` access, 400-group limit).

## Facts verified (WebFetch, docs.cloud.google.com, 2026-12-01)
- Configure feature access: Chronicle Admin/Editor/Viewer/Limited Viewer (no rules, retrohunts)/SOAR Admin; project-level policies.
- Data RBAC overview: same-type allow labels OR, different types AND, deny overrides, global overrides scoped, enriched events, limits 200/300, restricted data access roles.
- Configure a third-party identity provider: one pool per instance, several providers, dedicated org-level pool, SP-initiated only, session 1 h default (15 min–12 h), `google.subject` required, `google.groups` recommended.
- Manage audit logs (SecOps): services, Admin Activity always on (`rules.create`, `feeds.update`), `RuleService.UpdateRule` query example, chronicleservicemanager org-level only.
- Workforce Identity Federation: immutable `google.subject` recommended (changes remove access), 127 bytes, >400 groups fails sign-in, map only needed groups, `google.display_name` not usable in policies, principal formats.
- Best practices for service accounts: avoid keys, dedicated SA per app, avoid default SAs.
- Cloud Audit Logs overview: no audit logs for `allUsers`/`allAuthenticatedUsers` access or unauthenticated callers; Private Logs Viewer; Policy Denied logs.
- SCC access control (org-level activations): Findings Viewer at folder/project, Admin Viewer org-wide.

## Doubts / chapter issues
- **Possible chapter and bank inconsistency (1.2.4):** the fetched SecOps "Manage audit logs" page says Data Access audit logs for SecOps are *enabled by default* (disabling in a customer-owned project needs the SecOps representative), while also saying to enable the `data read` setting to record SIEM search queries. The chapter (and mock question `gcppsoe-1b-udm-search-data-read`) say searches are logged only after Data Read is enabled; re-check which default applies to the bound project. No quiz question depends on it.
- The SecOps MCP page lists `roles/chronicle.admin` as the Chronicle role for MCP; the chapter says "Chronicle roles such as `roles/chronicle.admin` or a custom role" — consistent. The MCP page states only the Chronicle API as the API to enable in the fetched excerpt; the chapter says "enabled with the Google Security Operations API". Not tested here.
- Whether Security Center Findings Editor includes `setMute`/`setState` could not be confirmed (permission list truncated); no question relies on it.
- "Google SecOps APIs used with IAM are in the Alpha launch stage" still appears on the feature-access page (already reported by earlier batches).
