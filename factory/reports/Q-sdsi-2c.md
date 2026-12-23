# Report Q-sdsi-2c

39 questions in `content/sdsi/questions/applications/sdsi-2c-*.yaml`: 2.2.2 = 24, 2.2.3 = 15. Types: single 28, multi 7, dragdrop 3, ordering 1. Difficulty: 10 easy, 19 medium, 10 hard. 16 questions have an exhibit.
`CERT=sdsi npx tsx factory/validate.ts --prefix sdsi-2c-`: 39 files, 0 problem(s). The correct answer is the longest option (ties included) in 5 of 28 `single`; positions a7 b7 c7 d7.

## Sources (2026-12-22)
- Read with `curl`, searched for the point: kubernetes.io (network policies, multi-tenancy, runtime class, pod security standards and admission, taints, node assignment, RBAC good practices, service accounts), docs.cilium.io (deny, Layer 3 and 7 policies, egress gateway, policy audit mode), tetragon.io (overview), NIST SP 800-190 (3.3.3, 3.3.4, 4.3.3 to 4.5.2), docs.aws.amazon.com (Lambda guide, security group rules), learn.microsoft.com (Azure Functions security and networking, App Service private endpoint), docs.cloud.google.com (Cloud Run security, ingress, service-to-service).
- www.cisco.com: one WebFetch, alone in its message (Secure Workload data sheet). It is not cited: `sdsi-2b-servers-vms-containers` already asks for one policy over containers, virtual machines and physical servers.

## Doubts
- `old-firewall-one-source`: Cilium documents a short delay before the egress gateway policy applies to a new pod. The question doesn't depend on it.
- `burst-against-database`: with Amazon SQS, reserved concurrency below the maximum concurrency of the event source can throttle messages. The answer says "a maximum number of simultaneous copies" and names no setting.
- `stolen-node-credential`: virtual control planes also separate the API server. They aren't offered as an option.
- `label-opens-the-door`: the label `kubernetes.io/metadata.name`, set by Kubernetes, would be another way to select a namespace. It isn't an option.
- `private-network-no-exit`: the security group and the routes are in the exhibit, so the missing exit is the only cause.
- `review-three-gaps`, finding 6: Kubernetes advises against volume types that use node resources. That the shared directory avoids the network policies follows from it; no page says it in these words.
- `sensor-on-every-host`: the stem gives the fact that customers have no access to the hosts of the functions.
- `hostile-queue-message`: the path of the message is in the stem, as the pipeline notes ask.

## Not used
Pods on the host network under a network policy, open connections after a policy change, Azure plans, limits and reuse of execution environments, mutual authentication in Cilium, Secure Workload for functions.

## Overlap checked
Compared with the `sdsi-2a-` and `sdsi-2b-` files present at the time. The ordering item was replaced (pod security levels instead of a default deny), because `sdsi-2b-segment-running-application` has the same steps.

## Access
No site refused access. The AWS and Microsoft pages carry a pointer to a Markdown version or an index for AI tools; it was ignored.

## Chapter to complete / correct
- No error found in chapters 25 and 26.
- Chapter 25, section `kernel-isolation`, after the sentence "Dedicated nodes separate **groups**.": add that a taint keeps other pods away, but a toleration alone doesn't keep the group's pods on its nodes; a required node selection is also needed. Source: https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/
- Chapter 25, section `namespace-boundary`, after "Access rights come first: a tenant who can modify the resources of others can disable every other protection.": add that the right to create pods in a namespace implicitly gives access to its secrets, and that whoever may change the labels of a namespace may widen a policy that trusts them. Source: https://kubernetes.io/docs/concepts/security/rbac-good-practices/
- Chapter 25, section `network-segmentation`: add the egress gateway (fixed source address for selected pods) and the explicit, cluster-wide deny of some plugins. Sources: https://docs.cilium.io/en/stable/network/egress-gateway/egress-gateway/ and https://docs.cilium.io/en/stable/security/policy/deny/
- Chapter 26, section `event-sources`, after "This bucket of this account may call it": explain why the account is needed (the identifier of a bucket holds no account number, and a deleted name can be taken by another account). Source: https://docs.aws.amazon.com/lambda/latest/dg/permissions-function-services.html
- Chapter 26, section `network-path`: add that a connection to a public subnet gives a Lambda function no internet access, and that public access must be disabled beside a private endpoint. Sources: https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html and https://learn.microsoft.com/en-us/azure/app-service/overview-private-endpoint
