# QZ-kcsa-52-image-repository

File: `content/kcsa/quizzes/52-image-repository.yaml` (10 `single`; 5.2.1 ×3, 5.2.2 ×4, 5.2.3 ×3). Check: 0 problem(s), 0 warning(s).

Pages fetched (2026-12-05): kubernetes.io Images (title "Images | Kubernetes"), Validating Admission Policy (stable since v1.30), goharbor.io Tag Immutability Rules, Project Configuration, Configure Proxy Cache, Create Project Robot Accounts.

Decisions already tested by the mock bank (pull secret type, pull-only account, defaults, `Never`, tag+digest, promotion, mirroring, immutability vs replication, block vulnerable pulls) or by quiz 15 (rescans, tenant cache/AlwaysPullImages, VAP init containers, SA imagePullSecrets) were avoided.

## Chapter issues
- Harbor "Signature enforcement" row: the fetched Project Configuration page does not show a cosign/signature enforcement option. It links to "Implementing Content Trust", and in one place says "Prevent vulnerable images from running" also prevents un-signed images. That is inconsistent on Harbor's own page. Recheck the chapter row against the current Harbor docs.
- Credential verification: the chapter says `KubeletEnsureSecretPulledImages` is beta and enabled by default since v1.35. This matches the Images page, which also gives the default policy `NeverVerifyPreloadedImages`. The chapter could mention that default.

## Doubts
- Q9 assumes the Harbor setting acts only on pulls (page: "Images cannot be pulled if their level is equal to or higher than the selected level"). Running containers are unaffected, which follows from that statement.
- Q6 tests a string prefix without a trailing slash. Its theme is close to quiz 15 Q10 (VAP prefix with init containers), but it tests a different trap.
