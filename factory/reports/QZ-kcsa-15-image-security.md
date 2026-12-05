# QZ-kcsa-15-image-security — report

File: `content/kcsa/quizzes/15-image-security.yaml` (10 `single`; objectives 1.5.1 ×2, 1.5.2 ×2, 1.5.3 ×3, 1.5.4 ×3). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
- kubernetes.io: Images; Admission Control in Kubernetes; Security Checklist; Good practices for Kubernetes Secrets.
- docs.sigstore.dev: cosign signing overview. trivy.dev: SBOM - Trivy.

## Mock-exam overlap avoided
The bank already covers multi-stage builds, build secret mounts, non-root USER, distroless, kubelet credential verification (default policy), pull Secret on the CLI, node-level credentials, `latest`, verify-then-pin, digest pinning trade-off, digest vs signature, CI gate, registry/runtime rescans and remediation. The quiz tests other decisions: secret deleted in a later layer, `ENV` secrets in the image config, tag+digest pull behaviour, ServiceAccount `imagePullSecrets`, SBOM lookup, unchanged digest newly flagged, admission-time signature verification, AlwaysPullImages with `NeverVerify`, and a ValidatingAdmissionPolicy that ignores init containers.

## Doubts / unverified
- Chapter: "Kubernetes itself signs its release images and binaries with cosign keyless signing" and the `cosign verify --certificate-identity/--certificate-oidc-issuer` flags were not on the pages fetched (not used in the quiz).
- Chapter: Harbor blocking pulls above a severity threshold not verified on goharbor.io (not used).
- The Images page is internally inconsistent: its "Updating images" intro says the default pull policy is `IfNotPresent`, while the defaulting rules give `Always` for `:latest` or no tag. The chapter follows the detailed rules (correct).
- The Images page also states that `imagePullPolicy` is set at object creation and not updated when the tag later changes (e.g. to `:latest`); the chapter could add this trap.
- Q15-10 relies on the CEL expression shown; the policy binding is described in prose, not shown.

## Chapter / mock-exam issues
None found wrong against the fetched pages.
