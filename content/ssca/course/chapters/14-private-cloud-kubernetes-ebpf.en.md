Topic 1.5 asks you to describe the private cloud: hypervisors such as VMware vSphere, and Kubernetes, which orchestrates containers. Topic 1.6 asks how two eBPF-based tools, **Cilium** and **Tetragon**, observe and protect the containers at runtime. The SCOR course explains eBPF itself; here the question is which tool sees, allows or stops what. Both topics are "Describe" level: expect a requirement or a short policy, and a choice between layers or tools.

<!-- section: private-cloud | objectives: 1.5.1 -->
## What makes a cloud private

NIST SP 800-145 defines the deployment models by **who uses the infrastructure**, not by where it stands:

| Model | Provisioned for | Location |
| --- | --- | --- |
| **Private** | The exclusive use of a single organization, for example its business units | On or off premises |
| **Community** | A community of organizations with shared concerns, such as compliance | On or off premises |
| **Public** | Open use by the general public | On the premises of the provider |
| **Hybrid** | Two or more distinct clouds bound together by technology that makes data and applications portable | Several |

A private cloud may be owned, managed and operated by the organization, a third party or both. When the organization runs it, it also carries the layers that a public provider would secure: facilities, hardware, hypervisor and management plane (chapter 13 compares the models).

Two kinds of platform share the hardware:

| | Virtual machines | Containers |
| --- | --- | --- |
| Unit | A full machine with **its own operating system** | A process with its own file system, sharing the **operating system** of the node |
| Isolation | Stronger: applications are isolated between virtual machines | Relaxed: the kernel is common to all containers of the node |
| Manager | Hypervisor (VMware ESX) and vCenter | Kubernetes |

> **Exam trap.** "Private" does not mean "on premises". A cloud hosted by a third party for the exclusive use of one organization is still private.

<!-- section: hypervisor-security | objectives: 1.5.1 -->
## Securing the hypervisor layer: VMware vSphere

**ESX** (ESXi in earlier versions) is the hypervisor that runs on each server; **vCenter** manages the hosts. The first controls protect the host and its management:

| Control | What it does |
| --- | --- |
| **Lockdown mode** (normal or strict) | The host can be accessed only through vCenter by default; **Exception Users** keep direct access for service accounts such as backup agents. **Strict** mode also stops the local console service (DCUI); in **normal** mode, the users listed in `DCUI.Access` can still use it |
| ESX Shell and SSH | Deactivated by default; activate them only for troubleshooting |
| Host firewall | Ports not needed for management are closed by default, and open when a service starts |
| **UEFI Secure Boot** | The host refuses drivers and applications that are not cryptographically signed |
| **TPM 2.0** | Stores measurements of the software that booted, so that vCenter can attest the host |

Virtual machines are isolated from each other in memory and data, but **the virtual network connects them**: a virtual machine can still be attacked by its neighbours. Network controls:

- Put management, IP storage and vMotion traffic on separate VLANs or segments. The vMotion network should not be routed, and access to management should go through trusted paths only.
- Set the security policy of the virtual switches. It works at Layer 2 and has three settings: **promiscuous mode** (a virtual adapter receives frames that are not addressed to it), **MAC address changes** and **forged transmits** (frames sent with a source MAC address that is not the adapter's). With **Reject** on forged transmits, the host compares the source MAC address of each frame with the effective address of the adapter and drops the frame if they differ.
- Filter between virtual machines with firewalls or an agent on the workload (Secure Workload, chapters 35 and 36).

> **Exam trap.** Lockdown mode protects access to the **host**. It does nothing against lateral movement between two virtual machines, which needs segmentation.

<!-- section: kubernetes-platform | objectives: 1.5.1 -->
## Kubernetes: components and what to protect

Kubernetes keeps the applications in the state you declare: it schedules containers in **pods**, restarts those that fail, scales them and exposes them as services.

| Component | Role |
| --- | --- |
| **kube-apiserver** | Exposes the Kubernetes API: protect it with authentication and role-based access control (RBAC) |
| **etcd** | Stores all API server data, Secrets included: only the API server and backup tools should reach it, because direct access bypasses RBAC, admission control and the audit log |
| **kube-scheduler**, **kube-controller-manager** | Place pods on nodes; run the controllers |
| **kubelet**, container runtime | On each node: ensure that the pods run; run the containers |
| **kube-proxy** (optional) | On each node: network rules that implement services |

Controls that the platform provides:

- **RBAC with least privilege.** Anyone allowed to create a pod in a namespace can use it to read any Secret of that namespace.
- **Secrets.** By default they are stored **unencrypted** in etcd. Enable encryption at rest, limit access with RBAC and give each Secret only to the containers that need it, or use an external store.
- **Pod Security Standards**, applied to a namespace by the Pod Security admission controller:

| Level | Content |
| --- | --- |
| **Privileged** | Unrestricted; allows known privilege escalations |
| **Baseline** | Prevents known privilege escalations: no privileged containers, no host namespaces, no hostPath volumes |
| **Restricted** | Current hardening practice: Baseline plus non-root user, no privilege escalation, all capabilities dropped (only `NET_BIND_SERVICE` can be added back), a seccomp profile |

Each level is used in one or more modes: **enforce** rejects the pod, **audit** adds an annotation to the audit log, **warn** shows a warning to the user. This label rejects every pod that does not meet Baseline:

```text
pod-security.kubernetes.io/enforce: baseline
```

> **Exam trap.** Admission control decides whether a pod may **start**. It does not watch what the process does afterwards: that is runtime security, the role of Tetragon.

<!-- section: network-policies | objectives: 1.5.1, 1.6.1 -->
## Kubernetes network policies and their limits

By default, a pod accepts and opens every connection. A **NetworkPolicy** selects pods by label; from then on, the pod is isolated in the direction named in `policyTypes`, and only the listed connections are allowed. This policy, applied in a namespace, denies all inbound traffic to its pods:

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny-ingress
spec:
  podSelector: {}
  policyTypes:
  - Ingress
```

Rules to know:

- Policies are **additive**: the result is the union of what they allow. Order does not matter, and there is no deny rule.
- The **egress** policy of the source and the **ingress** policy of the destination must both allow the connection. Replies of an allowed connection are allowed implicitly.
- In one `from` element, a `namespaceSelector` **and** a `podSelector` must both match; written as two elements of the list, either is enough.
- Default deny for egress also blocks DNS, which needs its own rule.
- The network plugin enforces the policy. Without support in the plugin, the object exists but **has no effect**.
- Standard policies work on addresses, labels, ports and protocols. They have no Layer 7 rule, cannot name a service, do not handle TLS and do not log blocked connections.

<!-- section: cilium | objectives: 1.6.1 -->
## Cilium: identity-based network policy

**Cilium** is open source software that connects and secures workloads with eBPF programs in the kernel of each node. It is a network plugin for Kubernetes, enforces its network policies and can replace kube-proxy. Isovalent, which sells the commercial version, is part of Cisco.

**Identity instead of addresses.** Pods are short-lived, and their IP addresses change. Cilium derives a **security identity** from the labels of the pod; pods with the same security-relevant labels share it, and policies apply to the identity. A new replica of a front-end changes no rule on the nodes of the back-end.

**What Cilium adds to the standard policy**, in the resources `CiliumNetworkPolicy` (one namespace) and `CiliumClusterwideNetworkPolicy` (whole cluster):

| Need | Cilium function |
| --- | --- |
| Allow by domain name | `toFQDNs`, with a DNS rule so that the DNS proxy sees the answers |
| Allow only some HTTP methods and paths | Layer 7 rule, enforced by an Envoy proxy on the node |
| Block explicitly | **Deny policies**, which take precedence over allow policies, at Layers 3 and 4 only |
| Encrypt between nodes | Transparent encryption with IPsec or WireGuard |

With WireGuard, packets between two pods of the **same node** are not encrypted. If one rule allows a port without a Layer 7 section and a similar rule adds HTTP conditions, the HTTP conditions have no effect: the wider rule wins.

Example: the pods labeled `app: orders` accept only `GET /public` from the pods labeled `app: web`.

```yaml
apiVersion: cilium.io/v2
kind: CiliumNetworkPolicy
metadata:
  name: orders-read-only
spec:
  endpointSelector:
    matchLabels:
      app: orders
  ingress:
  - fromEndpoints:
    - matchLabels:
        app: web
    toPorts:
    - ports:
      - port: "80"
        protocol: TCP
      rules:
        http:
        - method: "GET"
          path: "/public"
```

The two kinds of refusal look different to the client:

| Violation | Result |
| --- | --- |
| Layer 3 or 4 rule | Packets are **dropped**: the connection times out |
| Layer 7 HTTP rule | The proxy answers **HTTP 403**, access denied |

The **policy enforcement mode** decides what happens to endpoints without a policy: `default` (no restriction until a policy selects the endpoint, then default deny in that direction), `always` (enforcement on all endpoints, even without a matching rule), `never` (no enforcement). To prepare a policy, **Policy Audit Mode** lets all traffic through and logs what Layer 3 and 4 rules would have dropped; nothing is enforced meanwhile, so it isn't meant for production.

<!-- section: hubble | objectives: 1.6.1 -->
## Hubble: seeing the flows

**Hubble** is the observability platform built on Cilium. It shows flows with the identity and labels of both ends and the verdict of the policy. By default, it sees Layers 3 and 4 only: the DNS and HTTP details appear for traffic that matches a Cilium policy with **Layer 7 rules**, and such a policy also restricts what it doesn't list. The Hubble API of one node covers only the traffic seen by the local agent; **Hubble Relay** gives the view of the whole cluster, for the `hubble` command line and for the **Hubble UI**, which draws the service map.

```bash
hubble observe --pod orders --verdict DROPPED
```

A flow marked `Policy denied DROPPED` tells you that a network policy, and not the application, stopped the connection.

Each node keeps its flows in memory, in a **ring buffer** of limited size: the newest events overwrite the oldest. To investigate later, export the flows to a file or a logging system (Hubble Exporter).

<!-- section: tetragon | objectives: 1.6.1 -->
## Tetragon: runtime observability and enforcement

**Tetragon** watches the processes. It uses eBPF to detect process execution, system calls, and access to files and network, and can react **in the kernel**. It filters there too, so only the useful events go up to the agent. In Kubernetes, each event names the pod, namespace and labels, not just a process number.

- Without any policy, Tetragon produces `process_exec` and `process_exit` events: who started what, with which arguments and which parent.
- A **TracingPolicy** adds a hook point (kprobe, tracepoint, uprobe, LSM hook), **selectors** that filter in the kernel (arguments, binary, namespaces, capabilities) and an **action**. `TracingPolicyNamespaced` limits it to one namespace.
- Events are exported as JSON logs or by gRPC, which the `tetra` command line reads.

| Action | Effect |
| --- | --- |
| **Post** (default) | Sends an event; nothing is blocked |
| **Sigkill** | Kills the process that made the call |
| **Override** | The function does not run; the caller gets an error value |

A policy can be in **monitoring** mode, where the enforcement actions are left out, or **enforcement** mode. Start with monitoring to see which legitimate processes match.

Extract of the output for a container that reads a file forbidden by a policy:

```text
read    default/web-1  /bin/cat /etc/shadow
exit    default/web-1  /bin/cat /etc/shadow  SIGKILL
```

> **Exam trap.** Killing a process does not always stop the operation that was already under way. To be sure that it does not complete, combine the signal with **Override**, which works only on system calls and security check functions.

<!-- section: choose-the-layer | objectives: 1.5.1, 1.6.1 -->
## Choosing the right layer

| Requirement | Answer |
| --- | --- |
| Refuse privileged containers when they are created | Pod Security admission, Baseline or Restricted, mode enforce |
| Let a pod call only one external domain | Cilium policy with `toFQDNs` and a DNS rule |
| Kill a process that opens a sensitive file | Tetragon, TracingPolicy with Sigkill, and Override if the read must not happen |
| Run untrusted code next to other tenants | Sandboxed pods: a virtual machine or a user-space kernel for each pod |
| Same segmentation policy for bare metal, virtual machines and containers | Cisco Secure Workload (chapters 35 and 36) |

> **Exam tip.** Look for the noun in the requirement. Connection, port, domain, HTTP path: Cilium. Flow, verdict, service map: Hubble. Process, file, system call: Tetragon.

<!-- section: key-points -->
## Key points

- A private cloud is for one organization, on or off premises, run by itself or a third party.
- Virtual machines have their own operating system; containers share the kernel of the node.
- vSphere: lockdown mode, SSH off, Secure Boot and TPM for the host; separate networks and Reject settings on the virtual switches.
- Kubernetes: protect the API server and etcd; Secrets are not encrypted by default; Pod Security levels are Privileged, Baseline and Restricted, with modes enforce, audit and warn.
- NetworkPolicy: additive, no deny rule, both ends must allow, no effect without a plugin that supports it.
- Cilium: policies on label-based identities, domain names, HTTP rules (403) and deny rules. Hubble shows flows and verdicts, with HTTP and DNS details only where a Layer 7 policy applies; Relay covers the whole cluster.
- Tetragon: process, file and system call events with their pod, and enforcement in the kernel through TracingPolicy (Sigkill, Override).
