# C-gcp-psoe-1 — course report (2026-12-01)

## Result
- Files: `content/gcp-psoe/course/chapters/00-getting-started.en.md`, `11-detection-response-tooling.en.md`, `12-access-identities.en.md`, `21-log-ingestion-parsers.en.md` (English only, no `.fr.md`).
- `npx tsx factory/check-cert.ts gcp-psoe 00-getting-started 11-detection-response-tooling 12-access-identities 21-log-ingestion-parsers`: 0 problems in these chapters (54 remaining in other chapters not yet written). `npm run content:validate -- --cert gcp-psoe --course --chapters ...`: 0 problem(s).
- Prose length (code and table rules excluded, rough count): 00 ≈ 1,280; 11 ≈ 2,300 (slightly above the 2,200 target: 8 objectives); 12 ≈ 1,840; 21 ≈ 2,230.
- No questions existed in `content/gcp-psoe/questions/` (nothing to grep).

## Facts verified (docs.cloud.google.com, fetched 2026-12-01)
- Stats search sections (filter, match, outcome, dedup, order asc default, limit), functions, `by`/`over every` granularities, results only after ingestion processing (statistics-aggregations-in-udm-search).
- Parser extensions: one per log type, no-code (up to 10 fields) vs code snippet, overwrite/precedence, Append/Replace for repeated fields, 30-day sample prerequisite, cannot read ingestion labels, cannot unset hostname, forward-only, log replay through support (using-parser-extensions).
- Prebuilt parser updates: fourth week of the month, Pending, early activation ~20 min, Compare parsers, auto-update opt-out, one rollback, ~30 min, one custom parser per log source (manage-parser-updates).
- Direct ingestion of Google Cloud data: per organization, roles/chroniclesm.admin|viewer, default filters (audit activity/system_event, DNS), SCC Premium findings toggle without custom filters, finding classes, Cloud Asset Metadata (Standard or Premium, all types at once), Option 2 via Cloud Storage for exclusions/namespaces/labels/MSSP, licence change stops ingestion without recovery (ingest-gcp-logs).
- Bindplane collector/server, Google Edition vs Enterprise (Google Edition), gateway mode, `windowseventlog` receiver with `raw: true`, Chronicle exporter fields, gRPC auth file vs HTTPS service account with Chronicle Editor; Ingestion API deprecated, discontinued 2027-07-20 (use-bindplane-agent).
- Feature RBAC roles chronicle.admin/editor/viewer/limitedViewer/soarAdmin, project-level, delegated admin by IAM condition (configure-feature-access).
- Data RBAC: labels, AND/OR/deny logic, restrictedDataAccess(+Viewer), global overrides scoped, limits 200/300 (datarbac-overview).
- SecOps MCP server: remote, `/mcp` regional endpoint, OAuth scope, roles/mcp.toolUser + mcp.tools.call, separate WIF provider required, SOAR migration prerequisite (use-google-secops-mcp).
- Workforce Identity Federation for SecOps: org-level dedicated pool, SAML/OIDC, SP-initiated only, session 1 h default (15 min–12 h), required mappings, gcloud commands (configure-authentication).
- SecOps audit logs: services, Admin Activity always on, searches logged only with Data Read, Logs Explorer query (reference/audit-logging).
- Content Hub content and sources, permissions (secops/content_hub). ATI prioritization models and Enterprise Plus licence (ati-prioritization). GTI score 0–100 for domains/IPs/hashes/URLs (understand-ic-score).
- SCC tiers, detector list and Compliance Manager for new activations reused from the gcp-pcse course chapter 42 (not re-fetched).

## Doubts
- **Content Hub (unified SecOps platform page) is under Pre-GA terms** and needs a Chronicle API feature flag. The exam guide names Content Hub (1.1.2), so the chapter teaches it; question writers should avoid making a Pre-GA-only aspect the deciding answer, and re-check the stage.
- The feature-access page says "Google SecOps APIs used with IAM are in the Alpha launch stage" — unclear whether this is stale; not mentioned in the chapter.
- Data RBAC: the chapter says the scope is attached to the role binding as an IAM condition; the fetched excerpt confirmed the role names but not the condition syntax (no syntax given in the chapter).
- SecOps audit logging page says Data Access logs are "enabled by default" yet that UDM searches are logged only when Data Read is enabled on the Audit Logs page; the chapter states only the second point.
- No-code parser extension format: the page listed JSON, XML and CSV and also said XML is not supported; the chapter says "structured logs" without listing formats.
- Not verified on a fetched page (written from general knowledge, kept generic): Gemini natural-language search, case summaries and rule generation in SecOps; SOAR shared integration instances and remote agents; Chrome Enterprise reporting connector to SecOps; GTI API key authentication; SOAR mapping of IdP groups to SOC roles/permission groups/environments; UDM search `nocase` and regex syntax; Triage and Investigation Agent launch stage (only referenced, no stage claim).
- Event Threat Detection log sources (VPC Flow, DNS, firewall, NAT; Cloud SQL exfiltration needs Data Access logs) taken from the gcp-pcse chapter, not re-fetched.
- Word count of chapter 11 slightly above the 2,200 target.
