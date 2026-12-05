# QZ-kcsa-55-pki — report

File: `content/kcsa/quizzes/55-pki.yaml` (10 `single`; objectives 5.5.1 ×3, 5.5.2 ×4, 5.5.3 ×3). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
kubernetes.io: Certificates and Certificate Signing Requests; Certificate Management with kubeadm; Authenticating; PKI certificates and requirements. cert-manager.io: Annotated Ingress resource; Certificate resource.

## Mock-exam overlap avoided
Bank covers: external CA mode, Secret holding cert-manager keys, `check-expiration`, `expirationSeconds` capped by signing duration, CSR create/approve escalation, front-proxy CA, ingress-shim with ClusterIssuer, ClusterIssuer for many namespaces, renewal at 2/3, `system:masters` leak, 1-year kubeadm leaf expiry, `apiserver-kubelet-client`.
Quiz tests: CN/O mapping, auto-approved signer, ACME vs CA/SelfSigned issuer, etcd CA separation, pending kubelet-serving CSRs, containment of a non-`system:masters` leaked cert through RBAC, approver RBAC (approval subresource + `approve` on signers, not `sign`), restart static Pods after `certs renew`, namespaced `Issuer` annotation from another namespace, cluster CA key in a cert-manager CA ClusterIssuer (bypasses CSR approval and CertificateSubjectRestriction).

## Doubts / unverified
- Q55-03: ACME issuer facts (HTTP-01/DNS-01, Let's Encrypt) are from the chapter; the cert-manager ACME issuer page was not fetched (the reference is the Ingress page). 
- Q55-06, option a: "an approved CSR can't be turned into a denied one" is from memory (approval conditions are not reversible); the fetched page does not state it. The decisive fact (no revocation; certificate valid until expiry) is quoted on the Authenticating page.
- Q55-09: what the shim does when the Issuer is missing (Certificate created but never ready) is inferred; the Ingress page only says a namespaced Issuer must be in the Ingress's namespace.
- Q55-10: "CertificateSubjectRestriction only checks CSRs for `kube-apiserver-client`" is from the CSR page's signer description; cert-manager CA issuer behaviour with an arbitrary subject is from the Certificate resource page (CA issuer honours requested usages).

## Chapter issues
- Chapter table says admin and component kubeconfig certificates are signed by the cluster CA and lists `admin.conf` and `super-admin.conf` together. Correct, but the PKI page now stresses that kubeadm's `admin.conf` uses `O=kubeadm:cluster-admins` (bound to `cluster-admin` by RBAC, so it can be cut off) while only `super-admin.conf` is in `system:masters`. Worth one sentence.
- The PKI page lists `kube-apiserver-kubelet-client` with `O=system:masters` in the generic table (kubeadm uses `kubeadm:cluster-admins`); the chapter doesn't mention its group. Fine for KCSA.
- New on the CSR page: the `kubernetes.io/kube-apiserver-serving` signer is stable in v1.37 (signing and approval outside kube-controller-manager); the chapter's built-in signer table omits it.
- The chapter does not mention the CertificateSubjectRestriction admission plugin (blocks `system:masters` CSRs for `kube-apiserver-client`), which the bank question on CSR escalation relies on implicitly.
