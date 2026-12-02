# QZ-gcp-pcne-25-gke-pod-networking — report

File: `content/gcp-pcne/quizzes/25-gke-pod-networking.yaml` (10 questions, 8 single / 2 multi). Check: 0 problem(s), 0 warning(s).

## Coverage
2.4.6 (Q1, Q7), 2.4.7 (Q4), 2.4.8 (Q5, Q10), 2.4.9 (Q2, Q8), 2.4.10 (Q6), 2.4.11 (Q3, Q9). Mock-exam decisions were avoided (no repeat of policy logging, default destinations, PUPI/Cloud NAT, Autopilot EgressNATPolicy, health checks, Calico two steps, same-item selectors, egress DNS, stub domain on kube-dns, NodeLocal conntrack, additive VPC scope, node recreation).

## Pages fetched (2026-12-01)
Dataplane V2 concepts and how-to, IP masquerade agent, network policy how-to, flexible Pod CIDR, multi-Pod CIDR, Cloud DNS for GKE, kubernetes.io Network Policies (additive rule).

## Chapter issues against current docs
- **Max Pods per node**: the docs now say Standard clusters can be configured up to **512** Pods per node (257–512 = /22 per node). The chapter's table says "up to 256". Update it.
- **ip-masq-agent ConfigMap deletion**: the chapter says "Deleting the ConfigMap restores the defaults". The docs add a condition: this works only while the DaemonSet is present. Deleting both the DaemonSet and the ConfigMap does **not** restore default SNAT, and with no DaemonSet a node pool upgrade with `--disable-default-snat` unset is needed. Add this nuance.
- **Dataplane V2 on existing clusters**: the fetched pages say only that Dataplane V2 "can only be enabled when you create a new cluster". The chapter's mention of a Preview in-place migration wasn't seen on these pages. Not wrong for the exam, since the answer is the same, but check it.
- **Cloud DNS for GKE**: the fetched page doesn't state "no DNS Pods to scale". It says kube-dns keeps running after the switch until it is scaled to zero. The chapter's table row is a reasonable inference but wasn't verified.
- **DNS scope**: confirmed that the scope can't be changed once set (Q3), and that VPC scope ignores the kube-dns ConfigMap (Q9). The docs say "apply these configurations directly on Cloud DNS" but don't name forwarding zones explicitly. Q9 uses a private forwarding zone, which is the standard Cloud DNS way to forward a domain.
- New docs facts that the chapter could mention: regional clusters up to 65,000 nodes need scale-optimized mode, which disables network policy enforcement. `CiliumClusterwideNetworkPolicy` raises the 1,000-node limit to 5,000.

## Doubts
- Q10's distractor about VPC firewall rules is worded on granularity (Pods move, nodes are shared), not on a claim that the firewall never sees Pod traffic.
- Q6, distractor a: `gcloud compute networks subnets expand-ip-range` expands the primary range only. I know this but didn't re-fetch the VPC page for it.
