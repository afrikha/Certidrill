# QZ-kcsa-32-pod-security-admission — report

Quiz: `content/kcsa/quizzes/32-pod-security-admission.yaml` (10 `single`, ids kcsa-qz-32-01..10). Check: 0 problem(s), 0 warning(s).

Objectives: 3.2.1 (q1), 3.2.2 (q2, q3, q5, q10), 3.2.3 (q4, q6, q7, q8, q9). Mock-exam decisions avoided (admission stage, PSP manifest, no mutation, fixed levels, PSP RBAC confusion, audit mode, version pin meaning, warn-only, dry-run, existing Pods, cluster defaults, RuntimeClass exemption list, controller SA exemption, Kyverno per-workload exception, VAP for Services).

## Verified (fetched 2026-12-05)
- Pod Security Admission page: modes table; label and `-version` syntax ("pin the policy to the version that shipped with a given Kubernetes minor version", `latest` valid); enforce not applied to workload resources; exemption dimensions; exempt requests skip enforce, audit and warn; warning about exempting end users and controller ServiceAccounts; metadata-only (except seccomp/AppArmor annotations), activeDeadlineSeconds and tolerations updates are exempt; stable since v1.25.
- Pod Security Standards page: host probe control added in v1.34 (used in q10 with `enforce-version: v1.33`).

## Not verified / doubts
- q3: "failed-create events on the ReplicaSet" is standard controller behaviour, not quoted from the fetched page.
- q6: mutation support in Kyverno and OPA Gatekeeper not fetched from their sites (stated in the chapter). The built-in MutatingAdmissionPolicy (stage in v1.37 not verified) is deliberately absent from the options.
- q10: assumes PSA evaluates a pinned version without controls introduced later (the documented meaning of pinning); the exact behaviour of the v1.34 host-probe check under a v1.33 pin was not tested.
- The page does not explicitly say `latest` is the default when no version label is set (the chapter says so; widely documented elsewhere).

## Chapter / mock-exam issues
- None found wrong.
