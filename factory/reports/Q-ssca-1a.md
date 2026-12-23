# Q-ssca-1a — QUESTIONS, SSCA (300-740 v2.0), domain concepts, 2026-12-22

## Result

- 33 questions in `content/ssca/questions/concepts/`, prefix `ssca-1a-`: 1.1.1 = 10, 1.2.1 = 10, 1.3.1 = 6, 1.3.2 = 7.
- Types: 24 single, 6 multi, 2 dragdrop, 1 ordering. Difficulty: 7 easy, 18 medium, 8 hard. 13 questions have an exhibit.
- `CERT=ssca npx tsx factory/validate.ts --prefix ssca-1a-` → 0 problem(s); `content:validate` → 0 problem(s), 0 warning(s).
- Singles: right answer a 6, b 7, c 6, d 5; it is the longest option in 6 of 24.

## Sources (read 2026-12-22, with curl and its own User-Agent)

- NIST SP 800-207 (PDF): sections 3.4.1, 4.2, 5.2, 7.3.
- CISA model: Microsoft Learn's copy (introduction and the five pillar pages).
- MITRE ATT&CK: mitigation tables of the techniques in the references.
- AWS (IAM, VPC and EC2 user guides), Azure (RBAC, deny assignments, network security groups), Google Cloud (IAM deny policies, Workload Identity Federation, VPC firewall rules).
- Cisco Multicloud Defense user guide on docs.manage.security.cisco.com (egress gateways). www.cisco.com was not needed.
- No access was refused. No instruction addressed to an AI was seen in the parts read.

## Doubts and choices

- **CISA stages** (`ztmm-stage-reading`, `ztmm-devices-optimal`): the wording is Microsoft Learn's copy of the model; www.cisa.gov was not tried, as the pipeline says.
- **`idp-forged-saml`**: the double rotation is ATT&CK's advice for AD FS, so the stem names AD FS. The question doesn't cover the renewal of the Secure Access certificate.
- **`saas-external-sharing`**: per-domain sharing depends on the service, so the stem gives it.
- **`iaas-rogue-idp`**: the pages of the AWS Organizations guide are not accepted by `lib/vendors.ts` (`docs.aws.amazon.com/organizations/`); the references are ATT&CK and the IAM evaluation page.
- **`iaas-metadata-credentials`**: ATT&CK says that a WAF "may help"; the stem therefore asks what reduces the risk.
- No question depends on an old or new ATT&CK tactic name, nor on "multi-cloud defense" as an exam term: the one Multicloud Defense question names the Cisco product.
- Close to other banks, with another decision: `scor-1a-ssrf-metadata` (application fix; here, IMDSv2 and WAF), `scor-1c-zt-order-cisco-steps` (Cisco's steps; here, NIST's).

## Chapter to complete / correct

- **13-public-cloud-requirements**, "A **permissions boundary** or a **service control policy** (SCP) works the other way: only what both allow remains." Not exact for a boundary when a resource-based policy of the same account names the IAM user or the role session: an implicit deny in the boundary doesn't limit that grant. Limit the sentence to identity-based policies. Source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html
- **13**, "Inside one account, permissions from identity-based and resource-based policies add up." Add the cross-account case: both sides must allow. Source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic-cross-account.html
- **13**, table row "What blocks", Azure "Deny assignment, checked first": add that users can't create deny assignments directly. Source: https://learn.microsoft.com/en-us/azure/role-based-access-control/deny-assignments
- **13**, table row "Applies to", Google Cloud "network tag, service account or all": add that anyone who can edit an instance can change its tags, and that service accounts give stricter control. Source: https://docs.cloud.google.com/firewall/docs/firewalls
- **13**, authentication section: external ID for a third party's role, and Workload Identity Federation by name, are tested here and absent from the chapter. Sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html and https://docs.cloud.google.com/iam/docs/workload-identity-federation
- **11**, section on migration: add NIST's advice on the first candidate (low risk, identified subset of users, cloud or remote work) and the basic policies kept in reporting-only mode. Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf, sections 7.3.3 to 7.3.6.
