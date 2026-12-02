# Report — Q-gcp-pcse-1c (GCP-PCSE, domain access, prefix gcppcse-1c-)

48 standalone questions in `content/gcp-pcse/questions/access/` (6 per objective 1.4.4–1.4.8, 1.5.1–1.5.3), single 38 / multi 10, difficulty 10 easy / 24 medium / 14 hard. English only. Validators: `CERT=gcp-pcse npx tsx factory/validate.ts --prefix gcppcse-1c-` and `npm run content:validate -- --cert gcp-pcse --prefix gcppcse-1c-` → 0 problem(s). No course chapter existed for these objectives when the batch was written; no other gcp-pcse stems existed on 1.4.4–1.5.3 (batch 1b was being written in parallel on 1.2.5–1.4.3).

## Facts verified on docs.cloud.google.com (2026-11-30) and decisions

- **Basic roles renamed**: Roles overview now lists Admin / Writer / Reader (`roles/admin`, `roles/writer`, `roles/reader`) as basic roles and Owner / Editor / Viewer as "legacy basic roles". PAM entitlements reject the legacy ones. The batch avoids basic roles in options; the Project Creator page still says the creator gets the (legacy) owner role, which `fp-project-factory` relies on.
- **Preview features kept out of correct answers**: Activity Analyzer and service account insights (both Preview), PAM multi-level approvals, grant scheduling, grant withdrawal and entitlement inheritance (Preview), project liens (Preview), Policy Troubleshooter for PAB and conditional bindings (Preview). PAM two-level approval appears only as a wrong option.
- **Access Context Manager**: `regions` works only for public IPs (private IPs always denied, PGA unsupported); private ranges go in `vpcNetworkSources`; `members` accepts users and service accounts, not groups, gcloud/API only; IAP needs access levels from the organization access policy (scoped policies unsupported) and Chrome Enterprise Premium for device attributes; ACM roles granted on folders/projects have no effect on scoped policies.
- **PAM**: org-level service agent `service-org-ORG_NUMBER@gcp-sa-pam...` used even for project setup; folder setup = PAM Admin + Folder IAM Admin; pending requests expire after 24 h; entitlements don't remove standing bindings; authoritative Terraform overwrites grant bindings.
- **Org policy**: `inheritFromParent: true` merges list policies; boolean conditional policies need exactly one unconditional rule; dry run supports custom, managed and four legacy constraints; Policy Simulator for Org Policy lists existing violating resources.

## Doubts

- `acm-members-or`, `acm-regions-private`: rely on the rule that all attributes of one (non-negated) condition must be met. The overview page states AND/NAND for attributes; no page states it as plainly for the default case.
- `fp-folder-limit`: the limits page gives the 300-child-folder limit but does not say explicitly that it cannot be increased; the explanation is worded to stay within what the page says.
- `pi-orgpolicy-simulator`: the claim that a dry-run policy does not list already-existing violating resources is inferred (dry run logs operations; custom constraints are evaluated on CREATE/UPDATE), not stated verbatim.
- `pam-folder-delegation`: Security Admin on a folder is treated as broader than needed (the docs pair it with organization-level setup); not an explicit "do not use" statement.
- `lp-managed-folder`: Storage Object Creator on a managed folder assumed grantable (docs give Storage Object Viewer as the example role).
