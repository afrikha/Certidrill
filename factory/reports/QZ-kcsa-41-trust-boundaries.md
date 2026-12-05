# QZ-kcsa-41-trust-boundaries — report

File: `content/kcsa/quizzes/41-trust-boundaries.yaml` (10 `single` questions; check: 0 problem(s), 0 warning(s)).

## Verification (fetched 2026-12-05)
- Communication between Nodes and the Control Plane: hub-and-spoke; API server does not verify the kubelet serving certificate by default (`--kubelet-certificate-authority`); API server proxy connections are plain HTTP; Konnectivity is **Beta since v1.18**.
- Operating etcd clusters for Kubernetes: peer TLS with `--peer-cert-file`/`--peer-key-file` and HTTPS URLs; access to etcd = root, restrict to API servers; dedicated machines.
- Multi-tenancy: node isolation limits an escaped attacker to the node's containers and volumes; kubelet and API server stay shared.
- RBAC Good Practices: create-Pods reaches namespace Secrets and ServiceAccounts; boundaries within a namespace are weak.
- Cloud Native Security Whitepaper: threat modeling is iterative; names STRIDE (or OCTAVE) and MITRE ATT&CK.

## Doubts
- q6: "Pod-to-Pod traffic is unencrypted without a mesh or CNI encryption" comes from the chapter; no fetched page states it in one sentence (Network Policies says NetworkPolicy does nothing TLS-related). Second reference kept for that point.
- The whitepaper speaks of "security boundaries", not "trust boundaries", and does not expand STRIDE; q9 relies on the standard STRIDE definitions.

## Chapter / mock exam
- Chapter table, "API server → kubelet: the kubelet authorizes with the `Webhook` mode" is true only when the kubelet is configured that way; wording could say "should".
- Chapter could state that Konnectivity is still beta (v1.18) — not wrong, just missing.
- No error found in the 4.1.x mock-exam questions.
