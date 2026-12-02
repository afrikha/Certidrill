# Q-gcp-psoe-1b — questions report (2026-12-01)

## Result
- 40 questions in `content/gcp-psoe/questions/platform/`, prefix `gcppsoe-1b-`, English only.
- Per objective: 1.1.8: 6, 1.2.1: 6, 1.2.2: 6, 1.2.3: 6, 1.2.4: 6, 1.2.5: 5, 1.2.6: 5.
- Types: single 32, multi 8 (no scoring NOTE: `multi` is all_or_nothing in the blueprint). Difficulty: 8 easy / 20 medium / 12 hard.
- `CERT=gcp-psoe npx tsx factory/validate.ts --prefix gcppsoe-1b-`: 0 problem(s). `npm run content:validate -- --cert gcp-psoe --prefix gcppsoe-1b-`: 0 problem(s), 0 warning(s).

## Overlap with other batches (checked against 1a, 2a, 2c, 3a, written at the same time)
- Dropped because they duplicated a decision already in the bank: Mandiant feeds to `GTI_IOC` (= 2c-gti-ioc-feed-migration), legacy Ingestion API to Chronicle API (= 2a-custom-app-chronicle-api), ATI curated detections vs a hand-maintained list (close to 1a-c2-dns-ati), TTP-based detection rather than IOCs (close to 3a-gti-ttp-hypothesis).
- Kept, with a different decision: `exclude-noisy-data-access` (project can't disable an org-level Data Access config, so an exclusion filter on `_Default`) vs 2a-exempt-backup-principal (org-level exemption); `gcs-default-audit-statements` vs 2a-iam-changes-admin-activity / 1a-data-access-storage-reads (statements on what default logging records).

## Facts verified (docs.cloud.google.com, fetched 2026-12-01)
- Feature RBAC roles and limitedViewer exclusions, custom roles, Project IAM Admin with a condition on grantable roles in a shared project (configure-feature-access).
- Data RBAC: labels, AND/OR, deny overrides, restrictedDataAccess / restrictedDataAccessViewer, global overrides scoped, multiple scopes = combined data, conditional binding doesn't override unconditioned binding of the same role (datarbac-overview, configure-datarbac-users).
- Data RBAC impact: scoped rules, unscoped data tables only for global users, curated detections global only, SIEM only (SOAR not covered), search limited to scope (datarbac-impact).
- SecOps audit logs: services, chronicleservicemanager org-level only, Admin Activity always on (rule creation), searches logged only with Data Read (reference/audit-logging).
- MCP server: remote, `/mcp`, OAuth 2.0 + IAM, `roles/mcp.toolUser`, enabled with the Google Security Operations API (+ Chronicle API), separate WIF provider required (use-google-secops-mcp).
- WIF for SecOps: dedicated org-level pool in the same organization, SP-initiated only, session 1 h default, 15 min–12 h (configure-authentication). WIF general: `google.subject` required, `google.groups`, display name not usable in policies, principal/principalSet formats, attribute conditions required for multi-tenant IdPs (iam workforce-identity-federation).
- ATI: Enterprise Plus licence, curated rule sets, composite rules, IOC Matches page (applied-threat-intel-overview). BYOL GTI integration recommended against for Enterprise Plus (ATI recommended) (gti-byol, fetched but not cited).
- Deprecations: Mandiant legacy feeds → GTI_IOC; Ingestion/Backstory API EOL 2027-07-20; SOAR Analyst/Viewer/Engineer IAM roles removed Aug 2026 (deprecations).
- Own threat intel feeds: matching IoC log type (STIX…), ENTITY_CONTEXT entities, interval start/end, generic log type fails parsing (integrate-threat-intel-feeds).
- GTI SOAR integration: API Key/API Root, actions Enrich Entities, Get Related IOCs, Submit File, Set DTM Alert Analysis, Search ASM Issues (marketplace-integrations/google-threat-intelligence).
- Bindplane exporter: gRPC with ingestion authentication file, HTTPS with a service account with Chronicle Editor (use-bindplane-agent).
- SCC roles at org/folder/project, Findings Viewer at project restricts view (access-control-org). Cloud Audit Logs: Data Access off by default except BigQuery, union across hierarchy, Private Logs Viewer, public resources not logged (logging audit pages). Service account best practices incl. key-creation constraint.

## Doubts
- Reference title for `use-bindplane-agent`: the fetched excerpt showed the heading "Deploy the Bindplane agent for collection", not the `<title>`; the reference uses that heading + the usual suffix.
- `mcp-prerequisites`: the doc names `roles/chronicle.admin` or a custom role as the Chronicle role for MCP; the option says "a Chronicle role that allows the operations that the tools perform" to avoid claiming Viewer is enough.
- `unconditioned-binding-global`: the doc says an unconditioned binding of the same role always grants access; that an unconditioned Restricted Data Access binding exposes every scope is an inference.
- `exclude-noisy-data-access`: exclusion filters on `_Default` for Data Access entries are standard Cloud Logging behaviour but were not re-fetched; whether a project-level `exemptedMembers` entry can reduce an org-enabled log type was not checked, so it is not offered as an option.
- `ati-instead-of-byol`: relies on the BYOL page's statement that ATI is the recommended solution for Enterprise Plus; BYOL deployment details (GitHub scripts) are not tested.
- "Google SecOps APIs used with IAM are in the Alpha launch stage" still appears on the feature-access page (same doubt as the course report); questions don't depend on it.
- Whether the `GTI_IOC` feed is available on Standard/Enterprise licences was not verified; no question depends on it.
