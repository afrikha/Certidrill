# QZ-kcsa-56-connectivity — report

File: `content/kcsa/quizzes/56-connectivity.yaml` (10 `single`; objectives 5.6.1 ×2, 5.6.2 ×4, 5.6.3 ×4). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
kubernetes.io: Network Policies; Communication between Nodes and the Control Plane. gateway-api.sigs.k8s.io: Security | Gateway API. docs.cilium.io: WireGuard Transparent Encryption.

## Mock-exam overlap avoided
Bank covers: TLS Secret type, Istio egress bypass, ReferenceGrant for a cross-namespace Secret, `tls-server-name` through a bastion tunnel, FQDN egress, TLS passthrough, Cilium egress gateway source IP, API server proxy plaintext, egress exfiltration threat, `kubectl port-forward`, BackendTLSPolicy, TLS ending at the Ingress.
Quiz tests: WireGuard transparent encryption, NetworkPolicy without an enforcing plugin, DNS blocked by default-deny egress, Gateway API role split (developers write HTTPRoute only), `--kubelet-certificate-authority`, `ipBlock.except` to block the metadata address, additive union of policies, mesh mTLS identity vs CNI node keys, private endpoint + VPN/bastion vs Konnectivity, `allowedRoutes.namespaces.from: Selector`.

## Doubts / unverified
- Q56-06 option b: that an `except` outside `cidr` is rejected by API validation is from memory; the explanation only says it is not a valid way to describe the internet.
- Q56-08: service mesh facts (per-workload certificate identity, mTLS between proxies on the same node, authorization by identity) were not re-fetched from istio.io/linkerd.io; the reference is the Cilium page, which supports the "node keys, same-node traffic not encrypted" half. Adding an Istio security page reference would be better.
- Q56-10: the Gateway API security page shows `from: Selector` and `All` and states that Route attachment is controlled by `allowedRoutes` (not ReferenceGrant); `from: Same` semantics (Gateway's own namespace, also the default) are from memory of the spec, not from the fetched page.
- Q56-09 option d: that the API server of a self-managed (kubeadm) cluster runs on the host network is from memory; the undefined hostNetwork behaviour of NetworkPolicy is on the fetched page.

## Chapter issues
- Correct overall. The chapter says the Konnectivity service is beta: the fetched page confirms "Beta since v1.18" and also says SSH tunnels are deprecated, which the chapter doesn't mention.
- The chapter's Cilium sentence ("transparent encryption (IPsec or WireGuard)") is right, but could add that WireGuard does not encrypt same-node traffic and that node-to-node (host) encryption is a separate, beta option (`encryption.nodeEncryption`).
- The chapter says "the platform team owns the GatewayClass and Gateway"; the Gateway API security page models three or four personas (infrastructure provider, cluster operator, application admin, application developer). Not wrong, simplified.
