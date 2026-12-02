# Report — Q-gcp-pcse-2b (GCP-PCSE, domain boundary, prefix gcppcse-2b-)

50 standalone questions in `content/gcp-pcse/questions/boundary/` (10 per objective 2.1.6, 2.1.7, 2.2.1, 2.2.2, 2.2.3).
Types: single 40, multi 10 ("Choose two.", 5 options, no scoring NOTE because multi is all_or_nothing).
Difficulty: 10 easy, 25 medium, 15 hard. English only. Validators: `factory/validate.ts` and `content:validate` → 0 problem(s), 0 warning(s).
No other gcp-pcse questions existed when the batch was written, so no stem overlap check was possible against the bank.

## Facts checked on docs.cloud.google.com (2026-11-30)

- DNSSEC: 3,000 record set limit for enabling/disabling on existing zones; NSEC3 default; disable order (remove DS first); DS at registrar.
- DNS Armor: GA on 2026-01-16 (Cloud DNS release notes); project-level threat detector, logs to Cloud Logging, asynchronous.
- Response policies: selected Google API host names to restricted VIP; private DNS logging via server policy `--enable-logging`; public zones `--log-dns-queries`.
- Cloud DNS roles (`roles/dns.peer` = only `dns.networks.targetWithPeeringZone`; DNS Administrator includes `dns.networks.bindPrivateDNSZone`).
- `gcp.restrictServiceUsage`, `serviceuser.services` (deny list only for Compute Engine, Deployment Manager, Cloud DNS), `gcp.restrictEndpointUsage`, `iam.managed.disableServiceAccountApiKeyCreation` (enforced by default), `iam.managed.disableServiceAccountKeyCreation`.
- SCC findings API_KEY_APIS_UNRESTRICTED / APPS_UNRESTRICTED / EXISTS / NOT_ROTATED (90 days), DNSSEC_DISABLED, DNS_LOGGING_DISABLED.
- Firewall evaluation order and `BEFORE_CLASSIC_FIREWALL`; implied `goto_next` in hierarchical policies; secure tags vs network tags.
- Health check probe range for internal passthrough NLB and regional internal ALB: the health checks page now lists only 35.191.0.0/16 (no 130.211.0.0/22), so the questions use 35.191.0.0/16 or "the Google Cloud health check range".
- IAM basic roles: Admin/Writer/Reader (`roles/admin`, `roles/writer`, `roles/reader`); Owner/Editor/Viewer are marked legacy.

## Doubts

- `gcppcse-2b-api-apigee-advanced-security`: the Advanced API Security overview describes risk assessment and abuse detection as an add-on, but no launch stage per feature was visible on the fetched page. Assumed GA.
- `gcppcse-2b-ntier-backend-tls`: the "automatic network-level encryption" column of the LB-to-backend table did not render in the fetch; the question relies only on Google's recommendation to use a secure backend protocol when encryption must be auditable.
- `gcppcse-2b-vpcsc-shared-vpc-host`: the fetched page states the host project must be included in the perimeter with Shared VPC; that the denial reason is NETWORK_NOT_IN_SAME_SERVICE_PERIMETER is inferred from the troubleshooting page's definition of that reason.
- `gcppcse-2b-ntier-proxy-only-subnet` reference "Set up a regional internal Application Load Balancer with VM instance group backends": the fetched title had no product suffix; used as returned.
- Objective 2.1.7 ("continually monitoring and restricting configured APIs") is broad: covered Service Usage roles/audit logs, Cloud Asset Inventory feeds, restrict service/endpoint usage constraints, API keys, and one Apigee Advanced API Security question. Reviewer may want to confirm the Apigee angle is in scope.
