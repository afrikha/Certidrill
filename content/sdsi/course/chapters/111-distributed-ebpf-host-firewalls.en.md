A central firewall protects what crosses it. Yet the attacker's second step usually doesn't: from the first compromised server, they try its neighbors. Distributed firewalls, host-based firewalls and eBPF bring the decision next to each workload. They differ by the place where the rule is applied, by what they understand, and by who can switch them off. Their use inside container platforms is detailed in chapter 25.

<!-- section: blind-spot | objectives: 1.5.3 -->
## The traffic that the central firewall never sees

**North-south** traffic enters or leaves the data center. **East-west** traffic goes from server to server. Much of the second stays invisible:

```text
Flow                                        Central firewall   Points that can filter it
Internet to web server                      Yes                Central firewall, host
Web zone to database zone                   Yes, if routed     Central firewall, fabric, host
Two servers, same subnet, two machines      No                 Fabric, hypervisor, host
Two virtual machines on the same machine    No                 Hypervisor, host
Two containers on the same node             No                 Kernel of the node
```

NIST says it plainly in [SP 800-41](https://csrc.nist.gov/pubs/sp/800/41/r1/final): an external firewall can't monitor activity that passes directly between virtual machines within a host. You can send this traffic out to a firewall and back (*hairpinning*). [SP 800-125B](https://csrc.nist.gov/pubs/sp/800/125/b/final), its guide for virtual networks, points out the price: more delay, and state that is hard to follow when virtual machines move.

> **Exam trap.** Creating more VLANs isn't microsegmentation. It reduces the size of the zones, but two members of the same VLAN still reach each other. "Two servers of the same tier must not communicate" needs enforcement at the workload.

<!-- section: four-places | objectives: 1.5.3 -->
## Four places to enforce

| Approach | Where the rule runs | Requirement it meets | What it doesn't protect | Failure mode |
|---|---|---|---|---|
| **Host-based firewall** | Operating system of the server or laptop | Physical servers, virtual machines and laptops, wherever they are; rules by program on some systems | Systems where nothing can be installed | An administrator of the host can disable it; agent missing |
| **Distributed firewall in the hypervisor** | Kernel of the virtualization host, in front of each virtual network card | Same-subnet and same-host traffic, without software in the virtual machine | Physical servers; other platforms | Tied to one virtualization platform |
| **eBPF** | Linux kernel of each node | Rules by identity of the workload; view of processes as well as connections | Systems whose kernel doesn't support the tool | Full control of the node defeats it |
| **Network fabric** | Switches able to keep connection state | Servers without agents, high rates | Traffic that stays inside a machine; content | Depends on that generation of equipment |

Cloud **security groups** belong to the same family: a stateful filter around each instance, operated by the provider. They stop at the border of that cloud (chapter 16).

"Distributed" and "host-based" aren't opposites. A host firewall on one server, configured by hand, is host-based only. Add a central policy that computes the rules of a thousand servers, and you get a distributed firewall that uses host firewalls. [Cisco Secure Workload](https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/tetration-analytics/cisco-secure-workload-dsv3a.html) works this way. In the fabric, [Cisco Hypershield](https://www.cisco.com/c/en/us/products/collateral/security/hypershield/hypershield-so.html) applies stateful layer 3 and 4 segmentation on smart switches. Traffic inside one subnet is inspected only if the switch is configured to [send it through the inspection](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/cisco-smart-switches-configuration-guide-for-dpu-security-mode-release-106x/cisco-smart-switch.html) (NX-OS 10.6(x) guide).

<!-- section: distributed | objectives: 1.5.3 -->
## Distributed firewall: one policy, many points

The administrator writes one policy, in terms of roles ("web", "database"). A manager translates it, and each point receives the rules of **its** workloads.

What this changes:

- **The rule follows the workload.** SP 800-125B notes that in a hypervisor firewall, rules and state are attached to the interface of the virtual machine and move with it. With a firewall installed in a separate virtual machine, they don't move automatically.
- **Capacity grows with the servers.** No central device carries all the east-west traffic.
- **The damage is limited.** The loss of one point concerns one host, not the data center.

What it demands (design points to check, whatever the product):

- **Reliable labels.** A wrong label isolates a server, or opens it.
- **A known list of flows.** Without it, the first enforcement cuts a backup or a yearly job.
- **An answer about the manager.** When it is unreachable, do the points keep the last policy? New workloads may get none, and a quarantine decided in the manager may not reach the server. Verify this for the product, and plan another way to isolate a server.

It doesn't replace the edge firewall. Most of these filters decide on addresses, ports and identity. They don't look for exploits in the content of an allowed flow. A stolen but valid service account, used from the right server to the right port, passes as well: the application must still authenticate its callers.

> **Exam trap.** Changing a rule doesn't always cut the sessions already open. AWS documents that [tracked connections](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html) aren't interrupted at once when a security group changes, and that a network ACL can do it. To isolate a compromised server, plan how existing connections are closed.

<!-- section: host-based | objectives: 1.5.3 -->
## Host-based firewall: the last barrier, and a fragile one

SP 800-41 gives its two strengths. A server that accepts only the necessary traffic is protected from **all** hosts, including those in its own subnet. And limiting **outgoing** traffic slows malware that tries to spread. For laptops, it is the only firewall that travels: a personal firewall can use a stricter profile outside the office.

Its weakness is its position. It runs on the system it protects:

| Situation | Effect | Design answer |
|---|---|---|
| Attacker with administrator rights on the host | Can stop or change the firewall | Central monitoring of its state; filter at the **other** end of the flow; network firewall as a second barrier |
| Local administrator opens a port "for a test" | Undocumented exception | Central policy that restores the rule, or that [doesn't merge local rules](https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/rules) with its own |
| Agent absent or stopped | No enforcement, sometimes no alert | Independent inventory compared with the list of agents, because the manager doesn't know the missing ones; restricted zone for hosts without an agent |
| Old or closed system | Installation impossible | Own zone behind a firewall, or enforcement in the fabric |

The Secure Workload agent on Linux, for example, [watches the host firewall](https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/enforce-policies-with-agents.html) and puts its policy back when it finds a change. That corrects an error. It isn't a guarantee against an attacker who controls the system.

> **Exam trap.** "The rule must still hold if the server is fully compromised" excludes a firewall that runs **only** on that server. Look for enforcement outside it: hypervisor, fabric, network firewall, or the destination's own firewall.

<!-- section: ebpf | objectives: 1.5.3 -->
## eBPF: programs in the kernel

[eBPF](https://ebpf.io/what-is-ebpf/) isn't a firewall. It is a technology that runs small programs inside the operating system kernel, without changing the kernel's code or loading a module. A verifier checks each program before it runs: it must end, and it can't access memory freely. The programs attach to events: a packet arrives, a process starts, a file is opened.

Security tools are built on it:

| Need | Type of tool | Example |
|---|---|---|
| Allow or refuse connections between containers, by identity | Network policy | **Cilium** |
| Allow some HTTP methods or paths between services | Network policy with a layer 7 proxy | **Cilium** |
| See or stop a process, a file access, a system call | Runtime security | **Tetragon** |

**Why identity matters.** The [Cilium documentation](https://docs.cilium.io/en/stable/overview/intro/) explains that container addresses may live only a few seconds, and that lists of addresses can't follow. A rule on the identity ("web may call orders") stays valid when containers are replaced.

**Limits:**

- The verifier checks that a program is **safe to run**. It doesn't judge whether its purpose is good. The right to load eBPF programs must stay rare.
- According to [Cilium's threat model](https://docs.cilium.io/en/stable/security/threat-model/), an attacker with root rights on a node can disable the enforcement there. Forbid privileged containers and protect the nodes.
- Containers that use the network of the node aren't covered by the container policies. They need a policy for the host.
- eBPF needs a compatible kernel: check old servers first.

> **Exam trap.** A network policy, even in eBPF, doesn't see that an allowed service started an unexpected program. Connection: network policy. Process or file: runtime security. The stem's noun decides.

<!-- section: choose-and-deploy | objectives: 1.5.3 -->
## Choosing, then deploying without an outage

| If the stem says | Choose |
|---|---|
| Laptops on hotel networks | Host-based firewall, centrally managed |
| Windows, Linux and physical servers, one policy | Agents that drive the host firewalls |
| Virtual machines only, no software inside them | Distributed firewall in the hypervisor |
| Containers replaced all day, rules by service | eBPF network policy by identity |
| Stop an unexpected process | eBPF runtime security, or an endpoint agent |
| No agent allowed, servers on separate machines | Stateful enforcement in the fabric |
| Exploits inside allowed flows | Next-generation firewall with IPS (chapter 110), in addition |

The order of deployment is the same everywhere: **observe** the flows, **validate** them with the application owners, **simulate** the policy, then **enforce** by application, starting with the least critical. Keep a tested way back. The rules that allow administration, name resolution and the manager itself come first; otherwise the policy cuts its own control.

<!-- section: worked-example | objectives: 1.5.3 -->
## Worked example: a payroll provider

```text
R1  Two servers of the same subnet, even on the same machine, talk only if a rule permits it
R2  One policy for Windows and Linux, physical and virtual servers
R3  In the clusters, only the web service calls the payslip service, whatever the addresses
R4  An unexpected program started in a container is stopped
R5  A supplier's sealed appliance accepts no software
```

| Option | Verdict |
|---|---|
| Larger central firewall and smaller VLANs | Fails R1: same-subnet traffic doesn't cross it |
| Distributed firewall in the hypervisor | Fails R2: physical servers. Fails R4 |
| Stateful filtering in the switches | Fails R1 inside one machine. Fails R4 |
| Agents that drive the host firewall, on every system | Fails R5. Fails R4: a firewall refuses connections, it doesn't stop a program |
| **Agents on the servers; eBPF network policy and runtime security in the clusters; own zone for the appliance** | **Meets all five** |

**Choice.** Agents apply one role-based policy (R1, R2). In the clusters, rules use identity (R3) and runtime security stops the program (R4). A network firewall surrounds the appliance (R5).

**What remains open.** An administrator of a server can stop its agent. The destination's agent still refuses the flow, and a stopped agent raises an alert. Exploits inside allowed flows need the IPS of the network firewall.

**If one requirement changes.** With virtual machines only, on one platform, and without R4, the hypervisor firewall would be simpler, and out of reach of the server administrators.

<!-- section: key-points -->
## Key points

- A central firewall sees only what crosses it: not the same subnet, nor the same machine.
- Host-based: everywhere an agent fits, laptops included; an administrator of the host can disable it.
- Hypervisor: no software in the virtual machine, rules that move with it; one platform.
- eBPF: kernel programs used by network policy (connections) and runtime security (processes, files).
- Fabric: no agent; blind inside a machine.
- Distributed means one policy and many points; know what happens without the manager.
- Observe, validate, simulate, enforce.
- These filters complete the edge firewall and IPS; they don't replace them.
