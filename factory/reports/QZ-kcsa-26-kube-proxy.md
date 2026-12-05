# QZ-kcsa-26-kube-proxy — report

File: `content/kcsa/quizzes/26-kube-proxy.yaml` (10 `single`, ids kcsa-qz-26-01..10; objectives 2.6.1 ×2, 2.6.2 ×2, 2.6.3 ×6). Check: 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-05)
kubernetes.io: kube-proxy (flag reference), Virtual IPs and Service Proxies, Service, Create an External Load Balancer, Using RBAC Authorization, Security Checklist.

## Doubts and unverified facts
- `loadBalancerSourceRanges` could not be confirmed on any fetched page, so no question relies on it (the chapter mentions it; it is a long-standing field).
- q4: "no NetworkPolicy → every Pod reaches a ClusterIP; NetworkPolicy is enforced by the CNI plugin" is from the chapter; no NetworkPolicy page was fetched.
- q9: the distractor explanation that a NetworkPolicy is not a reliable filter for host-network ports is general knowledge (the NetworkPolicy page, not fetched, says host-network behaviour is undefined).
- q5: `userspace` (removed mode) is used only as a wrong answer.

## Chapter issues (not edited)
- The chapter states that `ipvs` is deprecated since v1.35, disabled by default from v1.40, removed in v1.43, and that `iptables` stays the v1.37 default: confirmed.
- The chapter's NodePort paragraph matches the pages (iptables: all local IPs; nftables: primary IPs). The kube-proxy flag page also says the default is `all` in ipvs mode; the chapter doesn't mention ipvs here (fine).
- The chapter could add that setting `allocateLoadBalancerNodePorts: false` on an existing Service doesn't release node ports already allocated (q10).
- No mock-exam question found wrong or out of date.
