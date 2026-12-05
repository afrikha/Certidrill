# QZ-kcsa-34-authorization — report

File: `content/kcsa/quizzes/34-authorization.yaml` (10 `single`; objectives 3.4.1 ×2, 3.4.2 ×3, 3.4.3 ×3, 3.4.4 ×2). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
kubernetes.io: Using RBAC Authorization; Authorization.

## Mock-exam overlap avoided
Bank covers: no-opinion → 403, Webhook mode, `--authorization-config` with `failurePolicy: Deny`, ABAC → RBAC, Node mode; RoleBinding to a ClusterRole (scope), subject kinds, immutable `roleRef`, ClusterRole for cluster-scoped resources, `apiGroups` mismatch; `escalate` (roles), `view` excludes Secrets, wildcards, `patch namespaces`, webhook configurations; `can-i --list`, SelfSubjectAccessReview, `--as system:serviceaccount:…`, impersonate permission, `--as-group`.
Quiz tests: additive union, `admin` vs `cluster-admin` in a RoleBinding, ClusterRole + per-namespace RoleBindings (design), SelfSubjectRulesReview, `AlwaysAllow,RBAC`, SubjectAccessReview vs Local/Self variants, `create pods` → ServiceAccount token, aggregated ClusterRoles (`aggregate-to-edit`), `bind` with `resourceNames`, authorizer order (RBAC before Webhook).

## Doubts / unverified
- Q34-02: "`cluster-admin` in a RoleBinding also controls the namespace itself and its quotas" comes from the default-roles table of the RBAC page; the fetched excerpt only quoted the `admin` row (no write to quota or namespace), so the `cluster-admin` wording is from memory of the same table.
- Q34-05: default bindings of `system:authenticated` (discovery, basic-user, public-info-viewer) not re-read in this task.
- Q34-08: states that the `autoupdate: "false"` annotation does not stop aggregation from overwriting rules. The page says the control plane overwrites manual `rules` of aggregated ClusterRoles and that the annotation opts out of start-up reconciliation; it does not state their interaction explicitly.

## Chapter issues
- None wrong. Minor: the chapter says RBAC is enabled with `--authorization-mode=…,RBAC`; the current RBAC page's lead now says to enable it with `--authorization-config` pointing to a file that includes the RBAC authorizer (the flag still works; both cannot be combined). Worth one sentence: `--authorization-mode` and `--authorization-config` are mutually exclusive.
- Escalation table: "`create` on PersistentVolumes" is from the RBAC good-practices page; the Authorization page's workload-escalation list does not mention PVs (consistent, just a different source).
