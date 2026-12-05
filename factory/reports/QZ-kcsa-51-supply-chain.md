# QZ-kcsa-51-supply-chain

File: `content/kcsa/quizzes/51-supply-chain.yaml` (10 `single` questions; 5.1.1 ×2, 5.1.2 ×3, 5.1.3 ×2, 5.1.4 ×3). Check: 0 problem(s), 0 warning(s).

Pages fetched (2026-12-05): docs.sigstore.dev/about/overview/, slsa.dev/spec/v1.2/threats, slsa.dev/spec/v1.2/build-provenance, fluxcd.io/flux/security/, github.com/spdx/spdx-spec.

## Chapter issues
- SPDX expansion: the chapter says "Software Package Data Exchange". The spdx-spec repository now titles it "System Package Data Exchange" (SPDX 3.x). Worth updating or giving both.
- ISO/IEC 5962:2021: not checked (the README fetched does not mention it). The fact is plausible but unverified here.
- The "Exam trap" on scans vs signatures is good. Q6 builds on it.

## Doubts / unverified
- Q10 (Rekor and an expired Fulcio certificate): the Sigstore overview says only that the log lets a verifier "confirm that the certificate was valid at the time of signing". It does not explain the timestamp mechanism (signed entry timestamp or TSA). The explanation stays at that level.
- Q5 (Flux): the security page says Flux reconciles tenant repositories by impersonating a ServiceAccount named in the tenant's manifests, not under `cluster-admin`. The `serviceAccountName` field is not named in the quiz.
- Q7: assumes the CI signs with one identity for every branch (stated in the stem). With per-ref certificate identities (e.g. GitHub workflow refs), a pinned identity could also catch it.
- Mock-exam questions of 5.1.x: none found wrong. The mock bank cites slsa.dev/spec/v1.0 pages while the chapter cites v1.2. The fetched v1.2 pages are consistent with them.
