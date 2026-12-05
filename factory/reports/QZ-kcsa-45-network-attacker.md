# QZ-kcsa-45-network-attacker — report

File: `content/kcsa/quizzes/45-network-attacker.yaml` (10 `single`; objectives 4.5.1 ×3, 4.5.2 ×3, 4.5.3 ×4). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
kubernetes.io: Network Policies; Kubelet authentication/authorization; Communication between Nodes and the Control Plane; Resource Quotas; Securing a Cluster. docs.cilium.io: Transparent Encryption (Cilium 1.20.5). istio.io: Security (concepts).

## Mock-exam overlap avoided
Bank covers NET_RAW/ARP, node traffic allowed, recycled IP (threat identification), env/DNS discovery, selector hijack, exposed web UI, `kubectl proxy`, kubelet `AlwaysAllow` with authentication, `nodes/proxy` (twice), `ipBlock` source rewrite, Linkerd cert lifetime, mTLS without NetworkPolicy, namespace name label, single db policy. Quiz tests: namespaces not network boundaries, etcd exposure, CNI transparent encryption, `--kubelet-certificate-authority` (MITM), kubelet flag defaults (anonymous + AlwaysAllow), additive policies, `hostNetwork` Pods and NetworkPolicy, mTLS identity as the control, ResourceQuota on node ports/load balancers, namespaceSelector/podSelector AND vs OR.

## Doubts / unverified
- Q03: the Cilium page does not state explicitly that applications need no change; "transparent" encryption at the datapath implies it. The page also lists a third mode, ztunnel (Beta); not used.
- Q07: NetworkPolicy behavior for `hostNetwork` Pods is "undefined" per the docs; the answer is worded as "cannot be relied on", matching the "most common implementation" sentence.
- Chapter claims not verified (not used in the quiz): `NET_RAW` "granted by default by many runtimes"; KubeletConfiguration file defaults (anonymous off, Webhook, `readOnlyPort: 0`).

## Chapter / mock-exam issues
- Cilium now also documents ztunnel-based encryption (Beta); the chapter mentions WireGuard and IPsec only, which is correct for GA modes.
- Nothing found wrong against the fetched pages.
