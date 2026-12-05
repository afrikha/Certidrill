# QZ-kcsa-63-supply-chain-compliance — report

File: `content/kcsa/quizzes/63-supply-chain-compliance.yaml` (10 `single`; objectives 6.3.1 ×4, 6.3.2 ×4, 6.3.3 ×2; difficulties 1,1,2,2,2,3,3,3,3,3). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
slsa.dev v1.2 Build: Track Basics (L0–L3 requirements, signed provenance from L2, L3 secret isolation, Build and Source tracks), Build: Verifying artifacts (signature, builder.id, subject, buildType/externalParameters, resolvedDependencies optional); tag-security.cncf.io SSCBPv2 (single-use workers, network limited to trusted sources, reproducible builds on independent builders, VEX, supplier SBOMs, verification at the deployment gate); docs.sigstore.dev Verifying Signatures; github.com/sigstore cosign verify-attestation doc (identity/issuer and their `-regexp` variants, one of each required for keyless); kyverno.io ImageValidatingPolicy (stable since Kyverno v1.20, attestors, attestations, CEL on predicate); trivy.dev SBOM.

## Mock-exam overlap avoided
Bank: provenance content, SLSA scope limits, L1 requirement, externalParameters repository check, builder.id field; verify-attestation meaning, attestation storage, subject digest, re-verification at admission, policy-controller opt-in label; SSCBP trust principle, publisher, key compromise, source stage, TUF.
Quiz: SBOM formats; SLSA tracks; VEX; build stage (single-use runner, network limits); lowest level against post-build tampering (L2); L2 vs L3 (signing secret exposed); keyless identity regexp `.*`; reproducible builds against a compromised builder; Kyverno ImageValidatingPolicy vs VAP/PSA/Falco; full verification procedure.

## Doubts / unverified
- Q63-07 is close in spirit to the bank's externalParameters question (pinning the expected source) but tests the cosign keyless identity, a different mechanism and trap.
- Q63-09: "ValidatingAdmissionPolicy cannot fetch registry attestations" is reasoned from how VAP works (CEL on the request object); not quoted from a fetched page.
- Q63-01 reference (Trivy SBOM page) supports the formats only as Trivy outputs; SPDX = Linux Foundation and CycloneDX = OWASP are from the chapter, not re-fetched.

## Chapter issues
- None wrong. SSCBP v2 says verification at the deployment gate "can supplement, but not replace" verification at the end of the pipeline; the chapter could add that nuance.
- The chapter's Kyverno row ("`ImageValidatingPolicy`, or `verifyImages` rules in older policies") matches the docs; ImageValidatingPolicy is stable (`policies.kyverno.io/v1`) since Kyverno v1.20.
