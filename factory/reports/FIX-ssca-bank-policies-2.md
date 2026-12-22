# FIX-ssca-bank-policies-2: correction pass, question bank, SSCA domain `policies`, batches 3c and 3d (2026-12-22)

All 104 questions were read. 7 were changed in their content; the others below only have the full title of their reference. Batches 3a and 3b: see the report of the first part.

- `CERT=ssca npx tsx factory/validate.ts --prefix ssca-3c-` and `--prefix ssca-3d-`: 0 problem(s). `npm run -s content:validate -- --cert ssca`: 0 problem(s), 0 warning(s).
- Pages read as WebFetch extracts, not as raw pages.

## Changed files

### Content

- `ssca-3c-ms-aws-policy-set`: the rule that decides (a DENY policy cannot become a security group rule) is now in the stem; the 3.8 page is replaced by the 4.0 lifecycle page (catch-all) and the AWS page (allow rules only). https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html ; https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- `ssca-3c-ms-aws-vpc-open`: rewritten with an exhibit (connector enabled, workspace not enforced, catch-all ALLOW). Both changes are on 4.0 pages: enforcement in the workspace and in the connector, role of the catch-all. The 3.8 page is gone. https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/get-started-with-cisco-secure-workload.html ; https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-agentless-cloud-enforcement`: settled: the 4.0 page gives discovery, review and analysis, then enforcement in the workspace and in the connector; the order of the last two is explicit in 3.9 (read on the opened page) and is now a rule of the stem. "Approve" removed from the review step, because the 4.0 page puts the approval after the analysis. https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/get-started-with-cisco-secure-workload.html ; https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/3_9/cisco-secure-workload-user-guide-on-prem-v39/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-concrete-policies-skipped`: the question asks for the cause and no longer for the remedy; limit of 2.5 MB (about 2,000 policies) added to the explanation. Both facts are on 4.0 pages. https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/monitor-configurations-in-secure-workload.html ; https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/configuration-limits-in-secure-workload.html
- `ssca-3d-enforcement-readiness`: settled on 4.0 pages: check-in every 30 minutes, inactive after more than two missed check-ins, enforcement in the agent configuration, catch-all on Allow at first, analysis kept after enforcement. The 3.9 page is gone. https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/monitor-configurations-in-secure-workload.html ; https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-unused-open-port`: the stem now says that no service has to listen without being used, which explains the opposite result of ssca-5a-unused-port-quarterly (port approved there, closed here). Full title. https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/view-security-dashboard.html
- `ssca-3d-virtual-patch-prerequisites`: two explanations now say "not in the list of prerequisites": the guide does not say more. Full title. https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/integration/fmc/cisco-secure-workload-and-fmc-integration-guide.html

### Reference title only (full page title)

- `ssca-3c-cat-shared-vpn-id`: https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/secure-access-integrations-intro/integrate-catalyst-sd-wan.html
- `ssca-3c-ftd-dia-one-group`: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/cvd/secure-firewall-sdwan-deployment-guide.html
- `ssca-3c-ftd-dia-untrusted-dns`: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/cvd/secure-firewall-sdwan-deployment-guide.html
- `ssca-3c-ftd-pbr-entry-order`: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/cvd/secure-firewall-sdwan-deployment-guide.html
- `ssca-3c-ftd-pbr-no-match-default`: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/cvd/secure-firewall-sdwan-deployment-guide.html
- `ssca-3d-air-gapped-cve-data`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/view-vulnerability-dashboard.html
- `ssca-3d-analysis-tool-match`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-ancestor-not-analyzed`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-approved-but-replaced`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-auto-pilot-old-requests`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-branch-discovery-result`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-catch-all-before-deny`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-compliance-score-zero`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/view-security-dashboard.html
- `ssca-3d-contain-high-no-fix`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-inventory-for-secure-workload.html
- `ssca-3d-csv-selected-servers`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/view-vulnerability-dashboard.html
- `ssca-3d-cvss-attribute-filter`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-inventory-for-secure-workload.html ; https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/view-vulnerability-dashboard.html
- `ssca-3d-delete-old-primary`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-dependency-order`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-ephemeral-port-pool`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-exclude-scanner`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-exploit-count-meaning`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/view-vulnerability-dashboard.html
- `ssca-3d-find-old-tls`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-saas-v40/m-flows.html
- `ssca-3d-finer-clusters`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-first-discovery-wait`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-host-firewall-alerts`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/deploy-software-agents.html
- `ssca-3d-inventory-seen-by-discovery`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-monitoring-view-match`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-inventory-for-secure-workload.html ; https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-saas-v40/m-flows.html
- `ssca-3d-needs-detailed-mode`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-saas-v40/m-flows.html ; https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/deploy-software-agents.html
- `ssca-3d-no-request-received`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-older-version-displayed`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-overall-score-with-na`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/view-security-dashboard.html
- `ssca-3d-package-visibility`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/deploy-software-agents.html ; https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-inventory-for-secure-workload.html
- `ssca-3d-pending-counted-rejected`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-pod-scan-scope`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-inventory-for-secure-workload.html
- `ssca-3d-policies-already-approved`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-policy-template`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-process-on-flows`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/deploy-software-agents.html ; https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-saas-v40/m-flows.html
- `ssca-3d-provider-policy-remains`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-proxied-flow-unknown`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-saas-v40/m-flows.html
- `ssca-3d-quarantine-steps`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-quick-analysis-inbound-deny`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-range-after-scope-change`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-rejected-request`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-reset-escaped-flow`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
- `ssca-3d-response-match`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html ; https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/integration/fmc/cisco-secure-workload-and-fmc-integration-guide.html
- `ssca-3d-responses-from-scores`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/view-vulnerability-dashboard.html
- `ssca-3d-reversed-direction-netflow`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-saas-v40/m-flows.html
- `ssca-3d-score-most-severe`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/view-security-dashboard.html
- `ssca-3d-uncategorized-inventory`: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html

## Doubts settled without a change

- `ssca-3c-lm-waf-mode-deny-wins`, `ssca-3c-lm-smb-absolute-pair`, `ssca-3c-ms-wfp-mode-reasons`, `ssca-3c-ms-windows-filter-scope`, `ssca-3c-lm-local-rules-flushed`: confirmed on the 4.0 page "Enforce Policies with Agents" (DENY takes precedence in WAF mode, order kept in WFP mode, no Preserve Rules in WFP mode, policy skipped with a synchronization error on Linux, cached policies applied again).
- `ssca-3c-ms-fmc-*` and the five prerequisites of virtual patching: confirmed in the Management Center integration guide.
- `ssca-3c-cat-*`: IPv6 without geolocation, FQDN and identity, default drop, no session with Pass, inspection profile for rules with Inspect: confirmed on the 26.x page. `ssca-3c-cat-shared-vpn-id`: confirmed in the Secure Access help.
- `ssca-3c-ftd-pbr-*`, `ssca-3c-ftd-dia-one-group`, `ssca-3c-ftd-dia-untrusted-dns`: order from the top, fallback to the routing table, user groups and trusted DNS servers confirmed in the SD-WAN guide.
- `ssca-3c-mx-cellular-failover`, `ssca-3c-mx-default-route-hub-rules`, `ssca-3c-mx-fqdn-rule-bypassed`: confirmed on the MX firewall settings page.
- `ssca-3d-overall-score-with-na`, `ssca-3d-compliance-score-zero`, `ssca-3d-score-most-severe`: confirmed on the 4.0 security dashboard page (N/A counts as 0, equal weights by default, 0 when escaped flows exceed permitted flows, most severe CVE).
- `ssca-3d-catch-all-before-deny`: Allow during the monitoring, then Deny, is on the 4.0 lifecycle page.

## Close pairs compared

- With 5a: `3d-unused-open-port` and `5a-unused-port-quarterly` (reason now in both stems); `3d-find-old-tls` (where to look) and `5a-tls-compliance` (reading an export); `3c-lm-firewall-blind-spot` (two connections in an exhibit) and `5a-tool-table-error` (choice of a tool); `3d-overall-score-with-na` (N/A counts as 0 in the overall score) and `5a-parent-scope-score` (average of the descendants for one category): both rules are on the page and do not contradict each other; `3d-package-visibility` and `5a-agent-profile-match`, where Package Visibility is the item that is not used.
- With 5b: no Secure Workload question there, no close pair.
- With the quizzes of chapters 34, 35 and 36: `3c-ftd-pbr-entry-order`, `3c-mx-kiosk-allow-list`, `3c-lm-absolute-in-child`, `3c-lm-firewall-blind-spot`, `3c-ms-global-policy-order`, `3d-ancestor-not-analyzed`, `3d-approved-but-replaced`, `3d-analysis-tool-match`: other facts or another decision, same rules, no contradiction.
- Inside the domain: `3d-catch-all-before-deny` and `3c-lm-catch-all-allow` (the exhibit of the second lists every necessary flow, the first still has one to allow); `3d-approved-but-replaced` and `3c-ms-cluster-to-filter`; `3d-uncategorized-inventory` and `3c-ms-child-scope-members`; `3c-ms-aws-vpc-open` (wrong settings) and `3d-agentless-cloud-enforcement` (order of the work). No rewrite needed.

## Not confirmed / left as is

- The AWS section of the 4.0 connectors page cannot be read: the text returned by the tool ends before it (on-premises and SaaS guides), and the PDF files of the chapter are too large. No answer depends on it any more. "All traffic is allowed on a VPC whose workspace is not enforced" is only a symptom given in the stem of `ssca-3c-ms-aws-vpc-open`.
- The enforcement section of the 4.0 lifecycle page is not readable either. The 3.9 page stays as the second reference of `ssca-3d-agentless-cloud-enforcement`, for the order.
- A remedy for **Skipped** (fewer policies, subnets instead of long lists) was not found on an opened page of release 4.0. The policy discovery checklist only advises at most 500 policies in a scope and the consolidation of similar ones.

## Priority for the human review

- `ssca-3c-meraki-hybrid-spoke-path`: the answer is confirmed, but Meraki still marks the page as a draft, so names and behavior can change.
- `ssca-3c-cat-geolocation-ipv6`: confirmed for release 26.x; a later release could add the condition for IPv6.

## Chapter to complete / correct

- Chapter 36, section on enforcement and follow-up: add that an agent checks in every 30 minutes and becomes inactive after more than two missed check-ins, and that the limit behind **Skipped** is 2.5 MB of policies per agent (7.5 MB on a Kubernetes node). Sources: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/monitor-configurations-in-secure-workload.html and https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/configuration-limits-in-secure-workload.html
- Chapter 36, "**Two switches.** ... For cloud workloads without an agent, it is enabled in the connector, after the workspace.": correct, no change needed.

## Process notes

- **Rules not respected once each:** one `git status` was run at the start, in the same command that listed the files, before the rule was read; one `www.cisco.com` WebFetch (title of the SD-WAN guide) was sent in the same message as a local shell command. The other `www.cisco.com` fetches were alone in their message, and none used curl.
- Two downloaded pages, `119727.html` and `120565.html`, were already at the root of the repository before this task. They are not mine and were left in place: to be removed before a commit.
- No access was refused (one wrong address returned 404). No instruction addressed to an AI was seen.
