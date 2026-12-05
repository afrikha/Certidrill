# QZ-kcsa-12-infrastructure — report

File: `content/kcsa/quizzes/12-infrastructure.yaml` (10 `single`, ids kcsa-qz-12-01..10). Check: 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-05)
Security Checklist, Securing a Cluster, Ports and Protocols, Network Policies (kubernetes.io); Overview of Cloud Native Security (archived v1.28, GitHub source).

## Doubts and unverified facts
- q3 (hypervisor patched by the provider on rented VMs): standard shared-responsibility reasoning from the chapter; no kubernetes.io page states it explicitly. Reference is the 4Cs page (Cloud layer = trusted computing base), which supports it only indirectly.
- q5: the Ports and Protocols page lists 10257 and 10259 as "used by: Self". It lists etcd as 2379-2380 "used by kube-apiserver, etcd" without splitting client (2379) and peer (2380) ports; the chapter's split is etcd knowledge, not verified on a fetched page, so the quiz avoids it.
- q7: relies on the checklist sentence that many managed distributions expose the API server publicly by default. Endpoint options (private endpoint, authorized networks) are provider-specific and named generically.
- q10: least-privilege cloud permissions are verified ("Kubernetes access to the cloud provider API"); the split of identities between control plane and worker nodes is a reasoning step, not a documented recipe.

## Chapter issues (not edited)
- The chapter doesn't say that a module blocklist in `/etc/modprobe.d/` doesn't affect a module already loaded (Securing a Cluster: Pods can still use modules already loaded manually or by the kernel for a more privileged process). q8 tests it: worth one sentence in section `host-hardening`.
- Section `network-and-identity` doesn't quote the checklist warning that many managed distributions expose the API server publicly by default (q7). Worth adding to `shared-responsibility` or `network-and-identity`.
- Section `metadata-service`, item 4 (provider protections: session token, hop limit) is not on kubernetes.io; unverified here.
- Table of `host-hardening`: "kubelet credentials, kubeconfig files and certificates readable only by root" not verified on a fetched page.
- The NetworkPolicy additivity used in q6 is not in chapter 12 (it is in the KCSA profile traps and the Network Policies page); acceptable for an exam-level question, but a one-line reminder under the egress policy example would help.

## Mock exam
- `kcsa-1a-node-seccomp-default` (objective 1.2.4) tests a kubelet seccomp setting, closer to 1.4.1 / 1.3.2 than to node OS hardening; consider re-tagging.
