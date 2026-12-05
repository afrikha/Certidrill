# QZ-kcsa-210-client-security — report

Quiz: `content/kcsa/quizzes/210-client-security.yaml`, 10 `single` questions (2.10.1 ×3, 2.10.2 ×4, 2.10.3 ×3). Check: 0 problem(s), 0 warning(s).

## Verified (fetched 2026-12-05)
- Organizing Cluster Access Using kubeconfig Files: default `$HOME/.kube/config`; `KUBECONFIG` merge (first file wins); untrusted kubeconfig warning; context = cluster, namespace, user.
- Authenticating: CN = username, O = groups; static token file tokens last indefinitely and need a restart to change; OIDC `id_token` can't be revoked, should be short-lived, validated without contacting the provider; client-go credential plugins for protocols not natively supported (LDAP, Kerberos, OAuth2, SAML).
- User Impersonation: `--as` / `--as-group` set the Impersonate-User / Impersonate-Group headers; the `impersonate` verb is required.
- RBAC Good Practices: `system:masters` bypasses RBAC and can't be revoked by removing bindings; impersonate is powerful.

## Doubts / unverified
- Q10: the User Impersonation page doesn't state in one sentence that the impersonated user's identity-provider groups are not added; the answer rests on the header mechanism (groups come only from `--as-group`), which is how the API server works.
- Chapter: ExecCredential `expirationTimestamp`, "private key on disk cannot be password-protected", and the hardening-guide recommendation wording were not re-verified (not used in the quiz).
- Mock-exam questions of 2.10.x: none found wrong.
