# QZ-kcsa-35-secrets — report

File: `content/kcsa/quizzes/35-secrets.yaml` (10 `single`; objectives 3.5.1 ×2, 3.5.2 ×4, 3.5.3 ×4). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
kubernetes.io: Secrets; Encrypting Confidential Data at Rest. (Using RBAC Authorization, fetched for chapter 34, is reused for Q35-07.)

## Mock-exam overlap avoided
Bank covers: `subPath` and updates, base64 in Git, `stringData` precedence, missing Secret volume, 1 MiB limit; KMS v1 deprecated, KEK encrypts DEKs, `secretbox` without KMS, automatic reload, default `identity`; volume instead of API access, wiping etcd disks, mount only in the container that needs it, `immutable: true`, namespace separation.
Quiz tests: `dockerconfigjson` type, `--encryption-provider-config`, privileged containers and node-local Secrets, rewriting existing Secrets, `create Deployments` → read Secrets, Secrets Store CSI Driver vs KMS, `get` + `resourceNames` in a Role, host compromise vs local keys (KMS v2), `identity` placed first, rotating an immutable Secret.

## Doubts / unverified
- Q35-06: the Secrets page only links "external Secret store providers" to the Secrets Store CSI Driver; the driver's own docs (mount-only by default, optional sync to Kubernetes Secrets) were not fetched. The stem says no copy may be kept in etcd, which assumes sync is not enabled.
- Q35-07: "`list` returns the full contents of Secrets" is from the chapter / RBAC good practices page, not re-fetched in this task.

## Chapter issues
- Good-practices table: "Mount Secrets as volumes rather than environment variables ... environment variables are not refreshed when the Secret changes". The fetched Secrets page documents volume updates (and the `subPath` exception) but makes no explicit env-vs-volume risk comparison; the claim is standard but its source should be the Security Checklist or Secrets good practices page if the chapter cites one.
- External secret managers: the Secrets page currently places "Consider using external Secret store providers" in its Caution list (linking the Secrets Store CSI Driver), not in "Alternatives to Secrets". Consistent with the chapter.
- Provider table: the doc states `kms` v1 is "deprecated since v1.28" and KMS v2 "stable from v1.29"; matches. The doc also marks `secretbox` as "may not be considered acceptable in environments that require high levels of review"; the chapter could mention it.
