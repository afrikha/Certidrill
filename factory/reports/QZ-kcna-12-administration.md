# QZ-kcna-12-administration — report

Quiz: `content/kcna/quizzes/12-administration.yaml` (10 `single`). `npx tsx factory/check-quiz.ts kcna 12-administration` → 0 problem(s), 0 warning(s).

## Objectives covered

1.2.2 (q1), 1.2.1 (q2, q6), 1.2.3 (q3, q7), 1.2.4 (q4), 1.2.5 (q5, q8), 1.2.6 (q9, q10). The bank covers this chapter densely (about 70 questions); the quiz avoids its decisions and tests: `metadata.namespace`, `kubectl describe` for events, the context namespace as default, minikube add-ons/Dashboard, the state of a node after `drain`, `--dry-run=server` vs client dry run vs `--server-side`, relative paths inside a kubeconfig, kubelet skew during an HA API server upgrade, LimitRange + quota on pre-existing Pods, and quota arithmetic with LimitRange defaults.

## Pages fetched (2026-12-05)

kubernetes.io: Namespaces, Debug Pods, Organizing Cluster Access Using kubeconfig Files, Install Tools, Safely Drain a Node, kubectl apply (reference), Version Skew Policy, Resource Quotas, Limit Ranges. Also minikube.sigs.k8s.io "minikube start" (Dashboard and add-ons facts of q4); it isn't an allowed reference host for the checker, so q4 cites Install Tools (kubernetes.io), which describes minikube as a local cluster for trying Kubernetes and daily development but doesn't mention the add-on catalog.

## Doubts and unverified facts

- q5: "the ReplicaSet's replacements can't land on the cordoned node" is standard behavior; the Safely Drain a Node page states the eviction and the need to uncordon, but not explicitly where replacements go.
- q9/q10 rely on the LimitRanger admission plugin running before the ResourceQuota check (documented as "LimitRange to force defaults on pods that make no compute resource requirements" on the Resource Quotas page, which is the intended combination); the explicit plugin order wasn't fetched.
- q7 is slightly beyond the chapter text (relative file references) but within objective 1.2.3 and taken verbatim from the kubeconfig concept page.

## Chapter issues (12-administration.en.md)

- Version skew section: correct, but it doesn't mention that mixed kube-apiserver versions in an HA cluster narrow the allowed kubelet versions (the oldest instance sets the ceiling), nor that an in-place minor kubelet upgrade isn't supported (drain first). Both are on the Version Skew Policy page.
- "kubeadm bootstraps... Installs no network plugin" and other facts consistent with fetched pages. Nothing out of date found.

No mock-exam question found wrong.
