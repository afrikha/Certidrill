# QZ-kcsa-29-container-networking — report

Quiz: `content/kcsa/quizzes/29-container-networking.yaml`, 10 `single` questions (2.9.1 ×4, 2.9.2 ×3, 2.9.3 ×3). Check: 0 problem(s), 0 warning(s).

## Verified (fetched 2026-12-05)
- Network Policies: non-isolated by default; additive/union; `policyTypes` default; Ingress-only default deny doesn't affect egress; `to`/`from` selectors in one element (AND) vs separate elements (OR); node traffic always allowed; hostNetwork behaviour undefined, usually treated as node traffic; plugin required; no TLS feature; services can't be targeted by name.
- Services, Load Balancing, and Networking: the three network-model rules; pod network implementation reached through CNI ("CNI plugins"); NetworkPolicy without plugin support has no effect.
- DNS for Services and Pods: `ClusterFirst` is the default; `hostNetwork` + `ClusterFirst` falls back to `Default`; use `ClusterFirstWithHostNet`.
- Cilium docs: Transparent Encryption (IPsec, WireGuard; ztunnel beta); Overview of Network Policy lists "DNS based" L3 policies (`toFQDNs`) and L7 HTTP policies.

## Doubts / unverified
- Cilium `toFQDNs` details (DNS proxy requirement) were not read on the subpage; the quiz only says Cilium has DNS-based egress rules.
- Cilium page notes initial packets to a new remote endpoint may leave unencrypted until keys are learned; the quiz doesn't claim otherwise, but "encrypted on the wire" is the documented intent, not a 100 % guarantee.
- Chapter: "Calico with WireGuard" and the Service CIDR / control-plane port table were not verified (no Calico or Service CIDR page fetched).
- Mock-exam questions of 2.9.x: none found wrong.
