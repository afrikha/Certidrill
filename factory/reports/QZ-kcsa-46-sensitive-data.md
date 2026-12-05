# QZ-kcsa-46-sensitive-data — report

File: `content/kcsa/quizzes/46-sensitive-data.yaml` (10 `single`; objectives 4.6.1 ×3, 4.6.2 ×3, 4.6.3 ×4). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
kubernetes.io: Good practices for Kubernetes Secrets; Secrets; Encrypting Confidential Data at Rest; Auditing; Configure Service Accounts for Pods; Using Node Authorization; Pod Security Standards; Securing a Cluster. trivy.dev: Secret - Trivy.

## Mock-exam overlap avoided
Bank covers base64, ConfigMap readable with `view`, hostPath persistence, literal env values, tmpfs, API export of KMS-encrypted Secrets, `edit` role, `pods/exec`, `list`, `/proc/<pid>/environ`, EncryptionConfiguration file permissions, `identity` first, KMS vs host disk, `resourceNames`. Quiz tests: secrets baked in images, Secrets Store CSI Driver, unencrypted etcd snapshot, rewriting existing Secrets, audit level for Secrets, Pod `automountServiceAccountToken` overriding the ServiceAccount, unlisted ConfigMaps not encrypted, removing workload creation from developers, removing the old provider too early, Job creation under Restricted.

## Doubts / unverified
- Q01: the Trivy page confirms that image files are scanned for exposed secrets; the chapter's claim that a secret deleted in a later layer remains in an earlier one was not verified on a fetched page and is not used.
- Q05: the Auditing page shows `secrets`/`configmaps` at `Metadata` in its example policy but does not state the reason; the explanation says only that the example uses it.
- Q10: "a Secret volume can only reference a Secret of the Pod's namespace" is not quoted on the fetched excerpt (only stated for `imagePullSecrets`); it follows from the volume having only `secretName`. Standard fact, kept.
- Page title "Configure Service Accounts for Pods" taken from the URL's known title; the fetch result did not echo it.
- Chapter claim not verified: KMS v2 "stable since v1.29".

## Chapter / mock-exam issues
None found wrong against the fetched pages.
