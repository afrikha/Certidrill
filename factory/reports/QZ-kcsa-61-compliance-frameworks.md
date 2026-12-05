# QZ-kcsa-61-compliance-frameworks — report

File: `content/kcsa/quizzes/61-compliance-frameworks.yaml` (10 `single`; objectives 6.1.1 ×3, 6.1.2 ×3, 6.1.3 ×4). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
tag-security.cncf.io: Cloud Native Security Whitepaper (incl. compliance section); cncf.io: The Rosetta Stone Guide to Compliance in a Cloud Native World; csrc.nist.gov: SP 800-190 landing page; nvlpubs.nist.gov: SP 800-190 PDF (first 100k characters); github.com: aquasecurity/kube-bench; kubernetes.io: Auditing (and Admission Control, fetched for chapter 57).

## Mock-exam overlap avoided
Bank covers: minimal host OS, CIS for flags/file permissions, SP 800-190 identification, grouping by sensitivity, who deleted a Secret, HIPAA, CIS finding type, Kyverno background scan evidence, policy as code in Git, SOC 2 report choice, compliant vs secure, PCI DSS identification, GDPR extraterritorial scope, need-to-know → RBAC, tamper-proof audit log, image risk category, control matrix name, PCI scope reduction.
Quiz tests: regulation vs standard (GDPR), immutable containers (rebuild, don't patch), control-matrix row → encryption at rest, shared responsibility on a managed service, unbounded administrative access (orchestrator risk) + least privilege, audit rule order leaking Secret bodies, kube-bench managed-service benchmark, SOC 2 Type I vs Type II, evidence over a period (Git history + audit), reads only visible in the audit log (not in admission policy reports).

## Doubts / unverified
- Q61-01: regulation vs standard distinctions (PCI SSC standard enforced by contracts, ISO/IEC 27001 voluntary/certifiable, SOC 2 attestation) are from the chapter and general knowledge; no accepted-host page states them. The whitepaper cited only lists GDPR and PCI DSS as data protection mandates (it lumps both as "regulatory mandates", which a strict reader could object to; the stem defines "law" explicitly to keep a single answer).
- Q61-03: KMS v2 encryption at rest facts are from the chapter; the Kubernetes "Encrypting Confidential Data at Rest" page was not fetched (reference = Rosetta Stone for the control matrix concept).
- Q61-07: the claim that CIS publishes separate benchmarks for managed services is from the chapter; kube-bench's README only shows job manifests for EKS, GKE, AKS and others (cisecurity.org isn't an accepted reference host).
- Q61-08: SOC 2 Type I (design at a point in time) vs Type II (operating effectiveness over a period) is not on any fetched accepted-host page (the Rosetta Stone guide only covers a Type 1 scope); stated from general knowledge, consistent with the chapter.
- Q61-02/05: SP 800-190 statements (immutability, no SSH in containers, least privilege for unbounded administrative access with the test-team example) come from the fetched PDF; the reference links the csrc landing page, as in the bank.

## Chapter issues
- None wrong. The whitepaper adds two points the chapter could quote: CIS benchmarks are a guide, not a checklist (they don't account for data flows or custom platform usage), and evidence gathering should be automated with non-repudiation guarantees.
- The chapter states SP 800-190 risk names correctly against the PDF (registry: insecure connections, stale images, insufficient authentication and authorization; orchestrator: unbounded administrative access, unauthorized access, poorly separated inter-container network traffic, mixing of workload sensitivity levels, orchestrator node trust).
