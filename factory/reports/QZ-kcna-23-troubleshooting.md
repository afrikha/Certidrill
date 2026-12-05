# QZ-kcna-23-troubleshooting — report

File: `content/kcna/quizzes/23-troubleshooting.yaml` (10 `single`, ids kcna-qz-23-01..10). Check: `npx tsx factory/check-quiz.ts kcna 23-troubleshooting` → 0 problem(s), 0 warning(s).

Coverage: 2.3.1 (q1), 2.3.2 (q2, q6, q7), 2.3.3 (q3, q8), 2.3.4 (q4, q9), 2.3.5 (q5, q10). The mock bank already covers this chapter thoroughly (8 questions per objective). The quiz tests other decisions: Event types, CreateContainerConfigError, tcpSocket probe, app bound to loopback, missing CNI plugin, imagePullSecrets namespace, Deployment container exiting 0 (restartPolicy Always), default liveness `timeoutSeconds`, client using targetPort instead of port, and kube-controller-manager down.

## Pages fetched
kubectl events reference; Configure Liveness, Readiness and Startup Probes; Pull an Image from a Private Registry; Kubernetes Components; Network Plugins; ConfigMaps; Deployments; Service; Debug Services.

## Unverified or partly verified facts
- q2: the fetched part of the ConfigMaps page does not name the `CreateContainerConfigError` status for a missing ConfigMap or Secret. The fact comes from the chapter and from standard kubelet behavior.
- q5: the exact kubelet/containerd message (`NetworkReady=false ... cni plugin not initialized`) is from memory of real clusters. The fetched part of the Network Plugins page says only that a CNI plugin is required.
- q4: Debug Services covers testing Pods directly by their IP, but not applications bound to 127.0.0.1. That cause comes from the chapter's symptom table.
- q8: only the `timeoutSeconds` default (1 s) was confirmed on the probes page. The question sets `periodSeconds` and `failureThreshold` explicitly so that no other default matters.
- q10: the Components page says only that kube-controller-manager "runs controllers". The fact that the Deployment and ReplicaSet controllers are among them is standard knowledge.

## Chapter / mock exam
No error found in the chapter against the pages fetched. No mock-exam question was found wrong.
