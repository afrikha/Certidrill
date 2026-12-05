# QZ-kcna-21-networking — report

File: `content/kcna/quizzes/21-networking.yaml` (10 `single`, ids `kcna-qz-21-01`..`10`). Check: 0 problem(s), 0 warning(s).

Coverage: 2.1.1 (q4), 2.1.2 (q1, q6, q10), 2.1.3 (q3), 2.1.4 (q2, q7), 2.1.5 (q5, q8), 2.1.6 (q9). Distinct from the bank: the bank has the AND form of `namespaceSelector`+`podSelector` (q8 tests the OR form), Gateway/HTTPRoute identification (q2 tests GatewayClass), mesh weighted routing (q7 is Gateway API weights without a mesh).

## Verified (pages fetched 2026-12-05)
- Service: node port range 30000-32767 (`--service-node-port-range`); LoadBalancer builds on NodePort and ClusterIP; no built-in load balancer, `.status.loadBalancer` stays empty without an implementation; EndpointSlices follow the selector (q1, q6, q10).
- DNS for Services and Pods: SRV `_port-name._port-protocol.svc.ns.svc.cluster-domain` (q3).
- Gateway API (kubernetes.io): GatewayClass defined by a controller, Gateway API is the successor of Ingress, traffic weighting is standard; HTTP traffic splitting (gateway-api.sigs.k8s.io): `backendRefs` weights 90/10 (q2, q7).
- Network Policies: union of policies; separate `from` items are ORed; `podSelector` alone = policy's namespace (q5, q8).
- Creating a cluster with kubeadm: a CNI Pod network add-on is required; CoreDNS does not start before it (q4).
- Istio Circuit Breaking: DestinationRule with `outlierDetection` (q9).

## Doubts / not verified
- q10: the `kubectl get endpointslices` output (`<unset>` for ports and endpoints) is written from memory of kubectl's printer, not from a fetched page.
- q9: the Istio page doesn't state "no application change" in words; the chapter does (service mesh section).
- The kubernetes.io Gateway API page did not say who creates a GatewayClass; q2 only asks what it defines.

## Chapter issues (`21-networking.en.md`)
- "Ingress ... frozen" and "Endpoints API deprecated since v1.33", "`ipvs` deprecated since v1.35": not re-verified here (the Ingress page and kube-proxy reference were not fetched).
- The chapter doesn't mention that a LoadBalancer Service shows `<pending>` without an implementation, nor the OR/AND YAML trap of NetworkPolicy peers; both are exam favorites and could be added as Exam trap callouts.
