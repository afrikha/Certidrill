Containers are light because they share: one operating system kernel for all the containers of a node, one network for all the pods of a cluster, one API to manage everything. Topic 2.2 asks you to select a design that puts boundaries back into this shared world. This chapter compares those boundaries: which requirement each one meets, what still passes, and how it fails. Segmentation between microservices, with service identities and mutual TLS, is in chapter 24; the way eBPF enforces a rule is in chapter 111.

<!-- section: three-boundaries | objectives: 2.2.2 -->
## Three things are shared, so three boundaries are needed

An attacker who controls one container has three ways to reach the next one:

| Way | What is shared | Boundary that answers |
| --- | --- | --- |
| **Through the network** | The cluster network: by default, every pod can talk to every pod, without encryption | Network policy, microsegmentation |
| **Through the kernel** | The operating system of the node | Separate nodes, sandboxed containers |
| **Through the management API** | The control plane that creates pods and policies | Access rights, admission control |

Closing one way isn't enough. Network policy doesn't stop an attack on the kernel. A separate node doesn't stop a connection to a database elsewhere. Both are useless if the attacker may delete the policy.

By default, notes NIST SP 800-190, the container security guide, an orchestrator can even place a public web server and a financial application on the same host.

Read the stem for the way that worries the customer. "Lateral movement", "scan" and "connect" point to the network. "Escape", "untrusted code" and "shared host" point to the kernel. "A developer changed the rule" points to the API.

> **Exam trap.** "The application runs in containers, so it is isolated" is wrong as a security argument. A container isolates less than a virtual machine, which has its own kernel.

<!-- section: namespace-boundary | objectives: 2.2.2 -->
## A namespace is not a boundary by itself

A Kubernetes **namespace** groups resources and gives a scope to other rules. Access roles, quotas and network policies apply per namespace, which makes it the right place to **attach** controls. Alone, it blocks no connection: a pod in `test` can reach a pod in `payroll`.

| Added to the namespace | What it brings | Without it |
| --- | --- | --- |
| **Role-based access control** | A team manages only its own resources | A team can change or remove the protection of another |
| **Network policy** | Only the listed connections pass | All pods talk to each other |
| **Admission rules on pods** | Dangerous pods are refused at creation | A privileged pod acts almost as part of the host |
| **Quotas** | A team can't use up the cluster | One tenant starves the others |

Access rights come first: a tenant who can modify the resources of others can disable every other protection. Two rights are [wider than they look](https://kubernetes.io/docs/concepts/security/rbac-good-practices/). Whoever may **create pods** in a namespace gets indirect access to its secrets and service accounts. Whoever may **change the labels of a namespace** may enter a policy that trusts them.

> **Exam trap.** "Put each team in its own namespace" sounds like segmentation. If the requirement is to block traffic between teams, the namespace needs a default deny policy, and a network plugin that enforces it.

<!-- section: network-segmentation | objectives: 2.2.2 -->
## Segmentation of pod traffic

Pods come and go, and their addresses change with them. A rule written with IP addresses is soon wrong. The design therefore describes **what the pod is**, through its labels.

```text
Namespace: payroll                         Default: deny in both directions
From                To                     Port    Reason
app=portal          app=calculation        8443    The portal asks for a pay slip
app=calculation     app=payroll-db         5432    Read and write salaries
all pods            cluster DNS            53      Name resolution
(anything else)     (anything else)        -       Denied
```

Three facts of the standard Kubernetes policy shape this table. Rules only **allow**, and they add up. The sender's outgoing policy and the receiver's incoming policy must **both** permit the connection. And a default deny for outgoing traffic also stops name resolution, hence the DNS line.

Several tools can enforce such a table:

| Option | Requirement it meets | What it doesn't do |
| --- | --- | --- |
| **Firewall at the edge of the cluster** | Control what enters and leaves the cluster | See or block pod-to-pod traffic inside |
| **Standard network policy** | Allow by label, address, port and protocol | Log blocked connections, filter HTTP, write a deny rule |
| **Identity-based policy with eBPF** (Cilium is one example) | The same, plus HTTP methods and paths, outside destinations by domain name, [deny rules](https://docs.cilium.io/en/stable/security/policy/deny/) and rules for the whole cluster | Control what a process does inside its container |
| **Workload microsegmentation platform** (Cisco Secure Workload is one example) | One policy across containers, virtual machines and physical servers | Work without an agent or another enforcement point |
| **Service mesh** (chapter 24) | Mutual authentication and encryption between services | Come without extra complexity |

**Why identity matters.** With address filters, whenever a pod starts or stops, the rules of every node concerned must change. If the policy names an identity derived from labels, a new copy of the portal changes nothing on the nodes that host the calculation service. In return, whoever may change a label may change the access.

**An older firewall outside the cluster** needs a stable source address, which pods don't have. An [egress gateway](https://docs.cilium.io/en/stable/network/egress-gateway/egress-gateway/) sends the traffic of selected pods out through chosen nodes, with a predictable address.

**How fine?** SP 800-190 is pragmatic. Segmentation per application is possible, but for most organizations, networks separated by **sensitivity level**, joined by a few defined interfaces, reduce the risk enough and stay manageable. Choose a rule for each service only if the stem asks for it, as in "each service reaches only its dependencies".

> **Exam trap.** A traditional firewall between two nodes often sees only encapsulated packets from node to node, sometimes encrypted. It can't say which container is speaking. The enforcement point must be in the cluster or on the node.

<!-- section: kernel-isolation | objectives: 2.2.2 -->
## Isolation of the kernel: nodes, sandboxes, clusters

SP 800-190 recommends grouping containers with the **same purpose, sensitivity and threat posture** on a given host kernel. The attacker who breaks out then finds only neighbors of the same level, and leftover data stays in its zone. Virtual machines can serve as these separate nodes.

| Option | Requirement it meets | What remains | Price |
| --- | --- | --- | --- |
| **Shared nodes, restricted pods** | Trusted applications of one level | A flaw in the kernel exposes all the pods of the node | Low |
| **Dedicated nodes per level or tenant** | Two levels never share a kernel | The control plane is still shared; pods of the same level share a kernel | Unused capacity |
| **Sandboxed containers** (a virtual machine or a user-space kernel for each pod) | Run untrusted code next to other tenants | Allowed network connections; shared control plane | Overhead, compatibility |
| **One cluster per tenant** | Tenants share neither nodes nor control plane | Links between the clusters | Many clusters to operate |

The difference between the second and the third row decides many questions. Dedicated nodes separate **groups**. A sandbox separates **each pod**. When customers upload their own code, two customers in the same group are still a danger to each other.

Reserving nodes in Kubernetes takes [two settings](https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/). A **taint** keeps other pods away. The matching toleration only permits the group's pods to use these nodes: without a **required node selection**, they can also start elsewhere.

Kubernetes lets you choose a runtime for each pod, so you pay the overhead of the sandbox only where the code isn't trusted.

> **Exam trap.** Dedicated nodes reduce the damage of an escape, but don't end it. An attacker on a node may use the rights of its agent to go further.

<!-- section: admission-runtime | objectives: 2.2.2 -->
## Before and after the start of the pod

**At creation: admission control.** Kubernetes defines three levels of pod security: Privileged (no restriction), Baseline (blocks known ways to gain privileges, such as privileged mode, the network of the host and directories of the node) and Restricted (current hardening practice, which also refuses root inside the container). Refusing the first two protects segmentation itself. With most plugins, traffic from a pod in **host network** mode is treated as traffic of the node, so rules based on labels don't match it.

**While it runs: runtime security.** Nothing refused at creation tells you what a process does an hour later. A tool such as Tetragon watches processes, files and connections in the kernel, with the name of the pod, and can stop a process.

Scanning the image comes earlier still, in the pipeline (chapters 42 and 44).

<!-- section: failure-modes | objectives: 2.2.2 -->
## How container segmentation fails

- **The policy exists, nothing enforces it.** If the network plugin doesn't support network policies, they are ignored without blocking anything. Test with a connection that must fail.
- **A new namespace is open.** The standard network policy has no default that covers all namespaces. Create the default deny with the namespace, by automation, or use a tool with cluster-wide policies.
- **The change comes late.** Policies are applied to pods eventually, not at the same instant everywhere. Whether a new rule closes a connection already open depends on the plugin.
- **The allowed connection is used.** If the portal may query the calculation service, a stolen portal may too. Limit the operations at Layer 7, and authorize in the application.
- **The rules are too strict on day one.** An unknown dependency breaks. Observe the flows, propose rules, watch what they would block, then enforce, starting with the most sensitive application.

<!-- section: worked-example | objectives: 2.2.2 -->
## Worked example: a payroll service

A company sells payroll as a service. Its applications run in one Kubernetes cluster, and customers can upload scripts that calculate special bonuses.

```text
R1  A stolen portal pod can't open a connection to the salary database
R2  Rules stay correct when pods are replaced, many times an hour
R3  A customer's script that exploits a flaw in the kernel of its node
    reaches neither the salary data nor another customer's script
R4  Two people operate the platform: one cluster only
```

| Option | R1 | R2 | R3 | R4 |
| --- | --- | --- | --- | --- |
| A. One namespace per application, access roles, firewall in front of the cluster | **Fails**: internal traffic is open | No internal rule to maintain | **Fails** | Met |
| B. Default deny and label-based policies, privileged pods refused | Met | Met | **Fails**: shared kernel | Met |
| C. B, plus dedicated nodes for all the scripts | Met | Met | **Fails**: customers' scripts share a kernel | Met |
| D. B, plus sandboxed pods on dedicated nodes for the scripts | Met | Met | Met | Met |
| E. One cluster per customer | Depends on the policies inside | Same | Met between customers | **Fails** |

**D** is the answer. C protects the salary data, but not the customers from each other.

**What remains open in D.** The calculation service still talks to the database: a flaw in it exposes salaries, so its account in the database needs minimal rights. Scripts can use up resources: set quotas. They could also send data outside: deny their outgoing traffic.

**Change one requirement.** If the scripts were written by the company's own team, C would be enough, and simpler.

<!-- section: decision-table | objectives: 2.2.2 -->
## Requirement to design

| Requirement | Design | Tempting but insufficient |
| --- | --- | --- |
| Block traffic between the pods of two teams | Default deny policy with an enforcing plugin | One namespace per team |
| Public and financial applications never share a kernel | Dedicated nodes for each level | Network policy |
| Run customers' code in a shared cluster | Sandboxed pods | Restricted pods on shared nodes |
| Allow only `GET` requests to one service | Layer 7 policy | Rule on port 443 |
| Same policy for containers, virtual machines and physical servers | Workload microsegmentation platform | Kubernetes network policy |
| Pods may call one partner's domain, whose addresses change | Outgoing policy by domain name | List of IP addresses |
| Detect a shell opened in a container | Runtime security | Image scanning, network policy |

<!-- section: key-points -->
## Key points

- Three shared things, three boundaries: network, kernel, management API.
- A namespace carries controls. Without network policy, access rights and admission, it separates names only.
- Write policies with labels and identities, not addresses. Default deny, then the necessary flows, DNS included.
- A policy without an enforcing plugin has no effect: test a connection that must fail.
- Group containers by sensitivity on their nodes; use a sandbox when the code itself isn't trusted; use separate clusters when even the control plane can't be shared.
- Admission decides what may start, runtime security watches what it does.
- For an existing application: observe, propose, test, enforce.
