# Q-scor-3c — questions SCOR, domain `cloud`, objectives 3.5.1, 3.6.1, 3.7.1

69 files `content/scor/questions/cloud/scor-3c-*.yaml`, all `draft`, English only. Validators: `CERT=scor npx tsx factory/validate.ts --prefix scor-3c-` → `69 files, 0 problem(s). Types: single=50 dragdrop=5 ordering=2 multi=12`; `npm run -s content:validate -- --cert scor --prefix scor-3c-` → 0 problem(s), 0 warning(s).

- Per objective: 3.5.1 (Splunk ingestion) 23, 3.6.1 (application and workload security, eBPF) 23, 3.7.1 (DevSecOps) 23.
- Types: single 50, multi 12 (11 "Choose two." with 5 options, 1 "Choose three." with 6), dragdrop 5, ordering 2.
- Difficulty: 18 easy, 34 medium, 17 hard (26 / 49 / 25 %).
- Correct single answers: a 12, b 14, c 12, d 12. After a length pass, the correct option is still the longest in some items, mostly by a few characters or where the options are names or URLs.
- Exhibits: 22 of 69. They are curl commands with HEC JSON responses (the layout of the Splunk and Cisco pages: `{"text":"Success","code":0}`, here with status code 7 "Incorrect index" from Splunk's error table), `inputs.conf` stanzas (documented `[udp://<remote server>:<port>]` form), a short SPL search, an IAM policy in JSON, Dockerfiles, Terraform HCL, Kubernetes YAML (Namespace labels, securityContext, ClusterRoleBinding, pod specs), and some form or settings summaries in plain text. There is no device `show` output.

## Sources fetched (2026-12-15)

- Splunk (help.splunk.com): Set up and use HTTP Event Collector in Splunk Web (10.0), Troubleshoot HTTP Event Collector (status code table), Get data from TCP and UDP ports (10.4), Types of forwarders (10.0), Enable a receiver (10.2), About Data Manager (1.16).
- splunk.github.io: SQS-Based S3 (AWS add-on), Configure Azure Event Hub input (Microsoft Cloud Services add-on), Configure Cloud Pub/Sub inputs (GCP add-on).
- Cisco: Cisco Security Cloud App for Splunk User Guide (PDF on www.cisco.com, text extracted; product list, eStreamer/Syslog/API fields, Multicloud Defense HEC, XDR, Secure Endpoint fields and event types, AI Defense / Isovalent / NVM via HEC, the HF-only modular inputs rule, HEC troubleshooting). developer.cisco.com: Cisco Secure Access Add-On for Splunk.
- ebpf.io: What is eBPF?, eBPF Applications Landscape.
- NIST: SP 800-190 (CSRC page plus PDF text: executive summary, sections 3.1, 4.1, 4.4, 4.5, 4.6), SSDF project page.
- kubernetes.io: Cloud Native Security and Kubernetes, Pod Security Standards (full), Pod Security Admission, Good practices for Kubernetes Secrets, Security Checklist (full), RBAC Good Practices.
- OWASP: Top 10 CI/CD Security Risks, plus CICD-SEC-1, 3, 4, 5, 6, 8 and 9. The individual pages were read on owasp.github.io, because owasp.org answers with a 308 redirect. IaC Security Cheat Sheet.
- HashiCorp (Manage sensitive data), Docker (Build secrets), GitLab (SAST, DAST, Dependency scanning, Secret detection).

## Doubts and points for review

1. **OWASP CI/CD references**: the `owasp.org/www-project-top-10-ci-cd-security-risks/CICD-SEC-0x-...` URLs redirect (308) to `owasp.github.io`, which is not in `lib/vendors.ts`. I cited the owasp.org URLs, which pass the validator and resolve, as Q-scor-1a did for the API Security pages.
2. **HEC status codes**: Splunk's error table has code 4 (403) "Invalid token" and code 21 (400) "Invalid token", and code 1 "Token disabled" and code 22 "Token disabled". I don't know which of the two codes a client gets in each case, so no question depends on the token codes. One explanation says a disabled token returns code 1, which is the first entry in the table. The exhibit uses only code 7, "Incorrect index".
3. **Secure Access webhook UI**: Cisco's add-on guide says to create a webhook for a third-party integration, with the HEC token as the password and an HTTPS endpoint that Secure Access can reach. I did not see the exact field labels, so the exhibit of `scor-3c-secure-access-push-endpoint` is a labelled summary, not a screen copy.
4. **GCP add-on roles**: the permissions page (Setupv3) returned 404, so no question uses the Pub/Sub Viewer or Subscriber roles. `scor-3c-pubsub-subscription` relies only on the input fields documented on the Pub/Sub input page.
5. **Small inferences**:
   - `scor-3c-sqs-s3-scale` explains "no duplicates" by each queue message being processed by one input. The add-on page says only that the input is stateless and that several inputs create no duplicates.
   - `scor-3c-modular-inputs-tier` says universal forwarders do not run these modular inputs, inferred from "no bundled Python" on the forwarder page.
   - `scor-3c-eventhub-role` explains the Monitoring Contributor and Log Analytics Reader distractors with general Azure knowledge; the add-on page names only the Data Receiver role.
6. **Not used, because the facts are contradictory or retired**: RADIUS ports, Duo Trust Monitor, the DLP classification count, Investigate scores, and the Multicloud Defense or Secure Workload specifics, which belong to 3.4.1 (scor-3a/3b). The Secure Endpoint default index ("cisco:se" in the guide, logged by C-scor-4) is also left out. Hypershield and Isovalent product details are not used: eBPF questions rest on ebpf.io, and Isovalent appears only as an HEC-based input of the Cisco app.
7. **Overlap with scor-3a and scor-3b**: their stems (CSPM/CWP/CNAPP categories, runtime alert attributed to CWP, Secure Workload microsegmentation, policy as code) were read. This batch tests other decisions: NIST SP 800-190 countermeasures, eBPF internals, Kubernetes admission, RBAC and Secrets, and CI/CD risks. `scor-3c-workload-concept-match` maps actions to concepts (hardening, microsegmentation, runtime protection, vulnerability management), not to product categories.
8. **Course alignment (FIX-course candidates, chapter 32)**: the eBPF verifier also checks the loader's privileges (CAP_BPF or root), and post-verification hardening (read-only program memory, constant blinding) is not in the chapter. Chapter 34 does not say that Pod Security Admission's enforce mode is not applied to Deployments (only warn and audit are), which `scor-3c-psa-deployment-enforce` tests.
