# Q-ssca-5a — 36 questions, objectives 5.1.1 (19) and 5.2.1 (17), English only

Check: `CERT=ssca npx tsx factory/validate.ts --prefix ssca-5a-` → 36 files, 0 problem(s).

- Types: single 26, multi 6, dragdrop 3, ordering 1. Difficulty: 9 easy, 18 medium, 9 hard. Exhibits: 17.
- Correct option the longest (ties included) in 7 of the 26 `single`; positions a 6, b 7, c 7, d 6. `shuffle: false` on `parent-scope-score`, `nat-gateway-source`, `behavior-threshold`, `tool-table-error`, `tls-compliance`.

## Sources

- Read as full text (curl): AWS VPC (flow log records, examples, limitations, Traffic Mirroring), Google Cloud (VPC Flow Logs, records, firewall policy rules logging), Cilium (Hubble, CLI, exporter, Layer 7 visibility, introduction), Tetragon (overview, events, process execution, network observability, enforcement), Kubernetes network policies, ThousandEyes tests, Multicloud Defense egress gateways, Secure Access help on securitydocs.cisco.com (119335, 160720, 170704).
- Read through WebFetch, one per message (extracts, not raw text): five Secure Workload pages of release 4.0 (flows, forensics, security dashboard, policy lifecycle, software agents), the Secure Workload data sheet and the Network Visibility Module chapter, all on www.cisco.com.
- No access refused, no instruction addressed to an AI seen. Some guessed addresses returned 404 (Cilium, Google Cloud, securitydocs) and were not used. Azure Network Watcher pages are not accepted by `lib/vendors.ts`: no Azure flow log question.

## Doubts

1. The Secure Workload and Network Visibility Module facts come from WebFetch extracts. Reread on the page first: `parent-scope-score` (average of the descendant scopes with enforced policies), `anomaly-rule-tuning` (severity LOW has no effect on the score; RECORD feeds the score and the dashboard), `nvm-privacy-policy` and `nvm-open-transfer`.
2. `parent-scope-score`: the page doesn't give a weighting between descendant scopes. The question uses a plain average of two scores.
3. `anomaly-rule-tuning`: the dashboard page lists CRITICAL twice in its severity table, so no numeric weight is used.
4. `egress-forwarding-mode`: the page names malicious IP blocking and FQDN filtering for the forwarding mode. The three wrong options are listed there with the proxy and decryption.
5. `escaped-flow-triage`: the guide describes these steps in prose; the order "correct, then analyze the latest policies" is explicit, the first three follow the order of the text.
6. `observe-or-prevent`: Override works only on system calls and security check functions; the explanation says so.
7. `behavior-threshold`: the column "Compared with the baseline" is a help for the reader, not a documented field of a Secure Access report.
8. Exhibits are reduced extracts written for the questions, not captures of a system.

## Overlap with other batches

- Batch 3d already tested the N/A category in the overall score, the empty process fields, Package Visibility, Detailed fidelity and policy experiments. Five planned questions were dropped or replaced for this reason.
- Still close, with a different decision: `unused-port-quarterly` (approve the port) and `3d-unused-open-port` (close the port; its explanation mentions approval); `tls-compliance` and `3d-find-old-tls`; `tool-table-error` (line 3) and `3c-lm-firewall-blind-spot`; `pod-connection-program` and `1b-ebpf-tool-match`.
- No `ssca-5b-` file existed at the time of the comparison: compare the score questions with the dashboards of 5.3.1.

## Chapter to complete / correct

- Chapter 51, row "Agent as a source | Reports the process and its owner | Best evidence": add that **PID/User Lookup** (disabled by default) and **Flow Analysis Fidelity** set to **Detailed** (the default is Conversations) are necessary. https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/deploy-software-agents.html
- Chapter 51, "The client's port is omitted; delay and retransmissions are missing": add that the conversation mode relies on well-known server ports (0–1023), with overrides for custom ports that apply to future flows only, and that proxied flows need the Detailed mode. Add the limits of the ADC, ERSPAN and NetFlow sources. https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-saas-v40/m-flows.html
- Chapter 51, "In Secure Workload, the **network anomaly** score falls when a workload sends unusually large amounts of data.": add the Producer Consumer Ratio (-1 to 1), Non-seasonal Deviation, the actions RECORD and ALERT, severity LOW during tuning, and the retention of 7 days. Add process hash anomalies and forensic events (Privilege Escalation, Unseen Command). https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-saas-v40/m-forensics.html
- Chapter 51 (or the chapter that owns the security dashboard, objective 5.3.1): add that a scope without an enforced workspace takes the average of its descendant scopes with enforced policies, that N/A counts as 0 in the overall score, and that an unused open port (no traffic for two weeks) can be approved on a scope. https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/view-security-dashboard.html
- Chapter 51, "In Secure Access, the alert on **failed private resource access attempts** compares each user of client-based zero trust access with their own past.": add the other behavior analytics (Impossible Travel, Unseen Location Activity, File Operations, Traffic Spike and Destination Monitoring) and the rule "anomalous for the user and above the threshold". https://securitydocs.cisco.com/docs/csa/olh/160720.dita and https://securitydocs.cisco.com/docs/csa/olh/170704.dita
- Chapter 51, row "Network Visibility Module | Data is kept on the device until it reaches a trusted network": add that a record is sent when the connection ends unless periodic flow reporting is enabled, and the choice between excluding a field, anonymizing it and filtering a flow. https://www.cisco.com/c/en/us/td/docs/security/vpn_client/anyconnect/Cisco-Secure-Client-5/admin/guide/b-cisco-secure-client-admin-guide-5-1/nvm.html
- Chapter 51, AWS flow logs: add `tcp-flags` (2 SYN, 18 SYN-ACK), `pkt-srcaddr` / `pkt-dstaddr` on a NAT gateway interface, and the ping example that separates a network ACL from a security group. https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html
- Chapter 51, add Google Cloud: dropped traffic is reported by the destination for ingress and by the source for egress (https://docs.cloud.google.com/vpc/docs/about-flow-logs-records); the implied firewall rules can't be logged, and a long stream gives a single firewall log entry (https://docs.cloud.google.com/firewall/docs/firewall-rules-logging).
- Chapter 14, "It shows flows with the identity and labels of both ends, the DNS and HTTP details, and the verdict of the policy." Correct: HTTP and DNS details need a policy with Layer 7 rules, which also restricts the traffic (https://docs.cilium.io/en/stable/observability/visibility/), and the exporter to files (https://docs.cilium.io/en/stable/observability/hubble/configuration/export/).
- Chapter 13, "Multicloud Defense: SaaS controller, gateways in your accounts; ingress, egress, east-west; proxy mode to inspect content.": add the forwarding mode of the egress gateway and what it can still apply. https://docs.manage.security.cisco.com/multicloud/c-egress.html
