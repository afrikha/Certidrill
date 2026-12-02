# QZ-gcp-pcse-41-security-automation — report

File: `content/gcp-pcse/quizzes/41-security-automation.yaml` (10 questions, 8 single + 2 multi; 4.1.1 ×2, 4.1.2 ×3, 4.1.3 ×2, 4.1.4 ×3). Check: 0 problem(s), 0 warning(s).

## Decisions kept away from the mock exam
The bank has about 40 questions on 4.1.x. The quiz tests other decisions: On-Demand Scanning of a local image (vs automatic scanning, Binary Authorization), retagging doesn't need a new attestation (digest binding), `--binauthz-evaluation-mode=PROJECT_SINGLETON_POLICY_ENFORCE` vs `POLICY_BINDINGS` values, OS policy assignment to keep a package removed, dry-run (`dryRunSpec`) for a custom constraint, stale automatic scanning results after 30 days without a pull (On-Demand Scanning of the stored image), causes of a rejection with two required attestors (missing attestation, rebuilt digest), patch jobs limited to one project on a Shared VPC, one posture per resource (add a policy set to the deployed posture), `ALLOW` vs `DENY` semantics of a custom constraint.

## Chapter issues against current docs (not edited)
- **Attestation signer roles**: the chapter lists `roles/cloudkms.signerVerifier`, `roles/containeranalysis.notes.attacher` and `roles/binaryauthorization.attestorsViewer`. "Create attestations" (docs.cloud.google.com/binary-authorization/docs/making-attestations, fetched 2026-12-01) lists `roles/containeranalysis.notes.attacher` on the note and `roles/containeranalysis.occurrences.editor` on the attestation project (plus KMS signing). The chapter misses `occurrences.editor`; not used in the quiz.
- **Custom constraints `methodTypes`**: "Create custom constraints" says in its field table that `methodTypes` "can only be CREATE", while its own example uses `CREATE` and `UPDATE`. The chapter (and Q10) use `CREATE` + `UPDATE` as the docs' example does; Q10 doesn't depend on `UPDATE` support. Worth a check of the service-specific supported-resources page.
- **Custom constraints limit**: the docs say most resource types support up to 20 custom constraints; the chapter doesn't mention it (fine for the exam).
- **Postures**: "Security posture overview" says the posture service requires Premium **or Enterprise** with organization-level activation, 100 postures per organization, 400 policies per posture; the chapter says Premium only (consistent with treating Enterprise as deprecated).
- **Binary Authorization exempt patterns**: the chapter doesn't explain that `*` matches only the given directory and `**` matches subdirectories (Policy YAML reference); a classic trap that could be added.

## Doubts / unverified
- Q4 relies on an OS policy package resource with desired state "removed": the chapter says policies declare packages "present or absent"; the fetched "About OS policies" page confirms packages and 60-minute enforcement but doesn't spell out the desired-state values.
- Q7 relies on every attestor of `requireAttestationsBy` being required: the Policy YAML reference implies it ("if all required attestors have not authorized the image", deployment is blocked) without stating it as a rule.
- Q6: On-Demand Scanning of a registry image confirmed ("locally or in your registry"); the exact `--remote` flag wasn't verified, so the option doesn't name it.
