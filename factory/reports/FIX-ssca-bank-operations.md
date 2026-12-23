# FIX-ssca-bank-operations: correction pass, SSCA question bank, domain `operations`

Date: 2026-12-22. All 68 questions (`ssca-5a-` 36, `ssca-5b-` 32) read; ids, objectives, types, difficulty and `status: draft` unchanged. 2 files changed.

## Changed files

- `ssca-5a-hubble-one-node`: rewritten, because it asked the same decision as quiz 14 question 2 (local Hubble API, then Hubble Relay). It now asks why a flow of the morning is missing in the afternoon: newer events have overwritten it in the ring buffer. The correct option is now b. https://docs.cilium.io/en/stable/internals/hubble/ and https://docs.cilium.io/en/stable/observability/hubble/
- `ssca-5a-observation-count`: the exhibit columns "Fwd bytes" and "Rev bytes" are now "Bytes sent" and "Bytes received", because the page doesn't confirm the short names. The answer doesn't change. https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-saas-v40/m-flows.html

## Doubts of the Q- reports settled without a change

- `ssca-5a-parent-scope-score`: reread on the page. "For scopes without enforced workspaces, the score will be computed as the average of descendant scope scores with enforced policies." The page mentions no weighting. A category without a score (N/A) counts as 0 in the overall score only. https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/view-security-dashboard.html
- `ssca-5a-anomaly-rule-tuning`: reread in the forensics chapter of the 4.0 SaaS guide. An event with the severity LOW doesn't contribute to the score, which is recommended for rules that are still being tuned; RECORD feeds the score and the dashboard; ALERT sends to the alerts page.
- `ssca-5a-nvm-privacy-policy`: reread. An anonymized field is sent as a hash, which still correlates the records of one endpoint; a flow filter applies to entire flows; the policy depends on the network type. https://www.cisco.com/c/en/us/td/docs/security/vpn_client/anyconnect/Cisco-Secure-Client-5/admin/guide/b-cisco-secure-client-admin-guide-5-1/nvm.html
- `ssca-5a-nvm-open-transfer`: reread on the same page. By default, a flow is sent at the end of the connection; with an interval, also at the beginning and at each interval.
- `ssca-5a-escaped-flow-triage`: the steps are in this order in the policy lifecycle chapter.
- `ssca-5b-alert-action-wrong-org`: the guide of the app says that the action applies only to the organization selected in the Dashboard Settings, and that the first organization added is selected. https://developer.cisco.com/docs/cloud-security/cisco-cloud-security-app-for-splunk/
- `ssca-5b-app-role-incidents`: the role table of the same page gives exactly these rights to `cs_supervisor`.
- `ssca-5b-web-block-firewall-event`: the two exceptions are on the page, and the exhibit excludes the first. https://securitydocs.cisco.com/docs/csa/olh/152901.dita
- `ssca-5b-report-question-match`: the pages of the individual reports, not cited, confirm the pairs: terabytes for each tunnel group and billing period (https://securitydocs.cisco.com/docs/csa/olh/170551.dita), bandwidth of proxy requests for each category (https://securitydocs.cisco.com/docs/csa/olh/119402.dita), access scopes (https://securitydocs.cisco.com/docs/csa/olh/119401.dita).

## Close pairs compared

- 5a and 5b with 3d (scores, dashboards): `ssca-5a-parent-scope-score` with the questions of 3d on a compliance score of 0 and on N/A in the overall score; `ssca-5a-unused-port-quarterly` (approve the port) with `ssca-3d-unused-open-port` (close it), where each stem gives the reason; `ssca-5a-tls-compliance` with `ssca-3d-find-old-tls`; the questions on processes. Different decisions, no contradiction.
- Quiz 14 question 2 and `ssca-5a-hubble-one-node`: same decision, not named in the reports. The bank question is rewritten. It also stays different from `ssca-5a-hubble-flows-kept`, which asks for the component that exports the flows.
- Quizzes 51 to 53 against the bank, all the pairs named in the QZ- reports. The closest are 53-10 and `ssca-5b-push-event-content` (same examples of events, another question), 53-08 and `ssca-5b-managed-bucket-key-expired`, 52-03 and `ssca-5b-zta-enrollment-history`, 51-08 and `ssca-5a-behavior-threshold`. The decision differs each time. Kept.

## Not confirmed / left as is

- The exhibits are reduced extracts written for the questions, not captures. The bytes columns of `ssca-5a-observation-count` don't have the labels of the product.
- `ssca-5a-behavior-threshold`: the column "Compared with the baseline" is a help for the reader. The rule (anomalous for the user and above the threshold) is documented.
- `ssca-5b-own-bucket-properties`: the page names only the periods and Object Lock as unsupported and is silent on the other properties, as the explanation says.

## Priority for the human review

- `ssca-5b-alert-action-wrong-org`: confirmed, but on one page only, the guide of a Splunk app that changes often.
- `ssca-5b-app-role-incidents`: same page, same reason.
- `ssca-5a-hubble-one-node`: new question, not yet read by anyone else.
- The four questions to reread (`parent-scope-score`, `anomaly-rule-tuning`, `nvm-privacy-policy`, `nvm-open-transfer`) are confirmed and don't need the priority list.

## Chapter to complete / correct

- **Chapter 14 (`14-private-cloud-kubernetes-ebpf`)**, "The Hubble API of one node covers only the traffic seen by the local agent": add that Hubble keeps these events in a ring buffer in memory, where new events overwrite the oldest, so that an old flow is missing unless the exporter writes the flows to a file. Source: https://docs.cilium.io/en/stable/internals/hubble/

## Access

- `www.cisco.com`: read with WebFetch only, one page alone per message (extracts, not full pages): security dashboard, forensics, network flows, software agents, policy lifecycle, data sheet, Network Visibility Module. The last 42,895 characters of the software agents page were not read, and the policy lifecycle page was read from character 200,000. No refusal.
- The other pages (securitydocs, developer and XDR sites, AWS, Google Cloud, Cilium, Tetragon) were read with curl and its own User-Agent. No refusal. Titles compared with the pages.
- ThousandEyes pages contain a pointer for AI tools. Ignored.
