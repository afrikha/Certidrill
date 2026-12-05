# QZ-kcsa-64-automation-tooling — report

File: `content/kcsa/quizzes/64-automation-tooling.yaml` (10 `single`; objectives 6.4.1 ×3, 6.4.2 ×3, 6.4.3 ×4; difficulties 1,1,2,2,2,3,3,3,3,3). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
github.com/aquasecurity/kube-bench docs/running.md (Job, logs, hostPID, nodeSelector + tolerations for control plane, managed services); trivy.dev SBOM (`--format cyclonedx|spdx|spdx-json`, `trivy sbom`); github.com/open-policy-agent/gatekeeper audit.md (60 s default, violations in constraint status, `totalViolations`, limit 20); kyverno.io Policy Reports (background scans never block or delete, even with `validationActions: [Deny]`); falco.org Event Sources (`syscall` default, `k8s_audit` via `k8saudit` plugin); github.com/falcosecurity/falco-talon (response engine, events from Falco or Falcosidekick, "Incubating" in the Falco ecosystem).

## Mock-exam overlap avoided
Bank: kube-bench managed service, exit code with WARN, results in Pod logs, hostPID, kubelet evidence; Kubescape for manifests, `--ignore-unfixed`, pipeline bypass, Trivy gate, `trivy fs` config scan; VAP Warn/Audit, Falco alert only, Falco syscall source, Gatekeeper dryrun, prevent/report/detect combination.
Quiz: kube-bench ↔ CIS Benchmark; `--format cyclonedx`; Gatekeeper audit results location; control plane checks need scheduling on control plane node; rescan for new CVEs; `k8saudit` plugin for API-level detection; scan by digest; one run = one node; Kyverno Deny does not touch existing Pods; automated response to Falco alerts.

## Doubts / unverified
- Q64-07 (tag vs digest): the immutability of digests is general knowledge; neither fetched reference states it explicitly (kubernetes.io Images page not fetched to save budget).
- Q64-10: correct option is generic ("a response engine"); Falco Talon is named only in the explanation because its README shows an "Incubating" badge.
- Q64-06: that syscalls of the API server process cannot be used to evaluate object content is reasoned, not quoted.

## Chapter issues
- Kyverno table: modes are written "Audit or Enforce/Deny"; the current docs (Policy Reports) use `validationActions: [Deny]` / `[Audit]` for the current policy types (Enforce/Audit remain for legacy `validationFailureAction`). Worth one sentence.
- Gatekeeper audit: the chapter could add that only the latest run's violations are kept in the status, capped by `--constraint-violations-limit` (default 20), with `totalViolations` giving the full count.
- Nothing wrong found.
