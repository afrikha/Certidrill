A perimeter firewall never sees two servers of the same subnet talking to each other, and this is the path an intruder takes after the first compromise. **Cisco Secure Workload** answers with policies enforced on each workload: only the flows an application needs are allowed, and everything else is denied. This chapter covers three decisions: which policy stops lateral movement, how ranks and scopes give the final result on each workload, and how to respond to a known vulnerability. Chapter 36 covers the policy lifecycle: discovery, analysis and enforcement.

<!-- section: lateral-movement | objectives: 3.7.1 -->
## Preventing lateral movement

The goal of segmentation, in Cisco's words, is to "allow only the traffic your organization needs to conduct business, and block all other traffic", with a perimeter at each workload.

| Movement to prevent | Policy to determine | Place |
| --- | --- | --- |
| Development servers to production | Deny between the two environments | High scope, **Absolute** |
| Any server to the administration ports of others | Allow from the jump servers, then Deny from any | High scope, **Absolute** |
| Web tier directly to the database | Allow web to application, application to database, nothing else | Application scope, **Default** rank, catch-all Deny |
| A workload to known malicious addresses | Deny to the built-in **malicious inventory** filter | High scope, **Absolute** |
| Spread from a server under investigation | Temporary Deny for this server | Scope near the top, **Absolute** |

Two properties make this effective against an intruder:

- Policies describe workloads by **labels**, scopes and filters, not by location. Two servers of the same VLAN can be separated, and a rule follows a workload that moves.
- The control is on **both ends**. For traffic to pass, the consumer **and** the provider must each have a policy that allows it.

> **Exam trap.** VLANs and security zones separate networks, not the servers inside them. "Two web servers in the same subnet must not reach each other over SSH" is microsegmentation on the workloads, not a new rule on the firewall that routes the subnet.

<!-- section: policy-elements | objectives: 3.7.2 -->
## Elements of a segmentation policy

| Element | Meaning |
| --- | --- |
| **Consumer** | The client: the workload that starts the connection |
| **Provider** | The server: the workload that receives it |
| **Protocol and port** | The IP protocol and the **listening port of the provider** |
| **Action** | **ALLOW** or **DENY** |
| **Rank** | **Absolute** or **Default** |
| **Priority** | Order inside the rank: a lower number is hit first |
| **Scope** | The policy affects only members of the scope of its workspace |

Consumers and providers are named by groups of workloads:

| Group | Use it when |
| --- | --- |
| **Scope** | The rule concerns a whole environment or application; scopes form a tree |
| **Inventory filter** | The group crosses scopes (every Windows server, every host with a given CVE); discovery never changes it |
| **Cluster** | Similar workloads of **one** scope, usually created by discovery; it can change at the next discovery unless it is approved |

Membership is dynamic. A new server with the label `tier=web` enters the groups that select this label, and receives their policies. The effective query of a scope is its own query **and** those of all its parents. A changed scope query stays in the **draft** state: members, workspaces and clusters change only when the changes are **committed**. **Review query change impact** compares the old and the new query first.

```text
Application: Orders     Workspace scope: Corp:Prod:Orders     Catch-all: DENY
Rank      Priority  Action  Consumer            Provider     Protocol and port
Default   100       ALLOW   Corp:Users          Orders-web   TCP 443
Default   100       ALLOW   Orders-web          Orders-app   TCP 8443
Default   100       ALLOW   Orders-app          Orders-db    TCP 5432
Result: Orders-web to Orders-db on TCP 5432 matches nothing and is denied by the catch-all
```

If the provider belongs to another scope (a shared DNS or directory service), the provider's side must allow the flow too. The simplest solution is to write the policy in a common ancestor scope: one policy covers both ends. With separate workspaces, each side needs its own policy.

> **Exam trap.** "The policy in the consumer's workspace is enforced, but the connection still fails" points to the provider's side. An ALLOW on one end is not enough.

<!-- section: ranks-catch-all | objectives: 3.7.1, 3.7.2 -->
## Absolute, Default, catch-all: who wins

A workload can receive policies from its own scope and from every scope above it. Secure Workload sorts them in one list, and the **first matching policy** decides:

1. **Absolute** policies, from the highest scope to the lowest.
2. **Default** policies, in the reverse direction: from the lowest scope to the highest.
3. The **catch-all** of the lowest-priority enforced workspace to which the workload belongs, normally that of its most specific scope. A workspace with neither Absolute nor Default policies is ignored, catch-all included.

```text
Scopes: Corp > Corp:Prod > Corp:Prod:Orders      Workload: a member of Orders
1  Corp              Absolute    DENY   any > malicious addresses
2  Corp:Prod         Absolute    ALLOW  jump servers > Prod  TCP 3389, 22
3  Corp:Prod         Absolute    DENY   any > Prod  TCP 3389, 22
4  Corp:Prod:Orders  Default     ALLOW  application flows
5  Corp:Prod         Default     ALLOW  Prod > monitoring
6  Corp              Default     ALLOW  Corp > DNS
7  Corp:Prod:Orders  Catch-all   DENY
```

| Rank | Written by | Purpose |
| --- | --- | --- |
| Absolute | Security team, high in the tree | Rules that no application may override: zone separation, quarantine, best practices |
| Default | Application team, in the application scope | The precise flows of the application |
| Catch-all | Workspace owner | The rest: **Allow** in higher scopes and during monitoring, **Deny** in the leaf scope once the policy is complete |

An application owner who adds an ALLOW for remote desktop in the Orders workspace changes nothing: line 3 is read first. To grant a real exception, add an ALLOW above it in the same high scope, with a lower priority number.

> **Exam trap.** A broad Deny with the **Default** rank in the root scope does not stop an application team, because Default policies of lower scopes are read first. "Must not be overridden" means Absolute.

<!-- section: enforcement-agents | objectives: 3.7.2 -->
## What the enforcement agent does

The agent receives the policies over a secured channel and translates them into rules of the operating system's own firewall. Agents are installed with the enforcement capability, but enforcement is **disabled by default**: until it is enabled, an agent only observes.

| System | Mechanism | Point to remember |
| --- | --- | --- |
| Linux | `iptables` and `ip6tables` with `ipset`, or `nftables` on recent systems | Dedicated chains; existing rules can be kept with **Preserve Rules**, and are cleared when it is disabled, the default |
| Windows, **WAF** mode | Windows Firewall with Advanced Security | If an allow and a deny overlap, **deny wins** whatever the order; Group Policy can conflict |
| Windows, **WFP** mode | Windows Filtering Platform filters | Follows policy order, first match; overrides Windows Firewall rules; **Preserve Rules** has no effect |
| Kubernetes pods on Windows nodes | Rules on the virtual switch | Needs WFP mode, with **Preserve Rules** off |

Common behavior:

- **Golden rules** are added automatically so that the agent keeps its connection to Secure Workload, even with a Deny catch-all.
- The agent watches the local firewall. If somebody changes a rule by hand, it restores the policy.
- Disabling enforcement removes the rules of Secure Workload from the host.
- Broadcast, multicast and link-local traffic have their own options in the agent profile, enabled by default. If you disable one, a Deny catch-all drops this traffic.
- In an Istio service mesh, the policies must also allow the ports of the sidecar proxies, with the values that the mesh really uses (15006 is the default inbound port).
- On Windows, a policy can also select the application path, the service or the user of the process: the same port can be allowed for one program only.

**Without an agent**, Secure Workload can enforce through other points: cloud-native controls (AWS security groups, Azure network security groups, Google Cloud firewall), Secure Firewall Threat Defense devices through the Management Center, or F5 and Citrix load balancers. An AWS security group holds allow rules only, so everything else depends on a Deny catch-all. In the Management Center, **Merge** adds the rules of Secure Workload to the existing ones and **Override** replaces them; the catch-all is sent only with **Use Secure Workload Catch All**; manual changes to these rules are overwritten at the next update. Agents remain more precise: they also report processes, packages and vulnerabilities.

> **Exam trap.** An "ALLOW jump servers, then DENY any" pair on the same port works as written in WFP mode. In WAF mode, the overlapping Deny takes precedence and administrators lose access.

<!-- section: vulnerability-assessment | objectives: 3.7.3 -->
## Finding vulnerable workloads

The agent reports the installed packages (RPM and dpkg on Linux, the registry on Windows). Secure Workload matches them with known vulnerabilities (CVEs) and shows the result in the workload profile: the vulnerable packages, the processes concerned, and for each CVE its scores, its **Exploit Count** (the number of times that the CVE was seen exploited during the previous year) and **Last Exploited**. The agent profile must have **Package Visibility** enabled, otherwise no CVE is shown. The CVE data is updated every 24 hours; for an air-gapped cluster, an administrator uploads the data packs. Container images can be scanned too, once pod vulnerability scanning is enabled: it is off by default, does not support Windows images, and needs credentials for a private registry.

| Score or attribute | What it tells | Use |
| --- | --- | --- |
| **CVSS** v2 or v3 | Technical severity, 0 to 10 | Baseline; a high score does not mean that attackers use it |
| Exploit Count, Last Exploited | How often and how recently attackers used the CVE | Of two equal severities, treat the more exploited first |
| CVSS attributes (attack vector, privileges required) | How the vulnerability is reached | `NETWORK` with no privilege is the case segmentation reduces most |
| **Cisco Security Risk Score** | Real risk, 0 to 100: Low up to 33, Medium 34 to 66, High from 67 | Prioritization |
| Risk attributes (**Active Internet Breach**, **Easily Exploitable**, **Fix Available**...) | Exploitation and existence of a fix | Choose between patching and containment |

These values can be used in an **inventory filter**, for example one CVE identifier, `CVE Score v3 > 7.5`, or a risk score of 67 or more. The filter is a query, not a fixed list, so a policy based on it can be written before any workload is affected.

> **Exam trap.** Exposure ranks before severity. Between a CVSS 9.8 with no known exploitation on an isolated server and a lower score with **Active Internet Breach** on a server reachable from the internet, the second comes first.

<!-- section: vulnerability-response | objectives: 3.7.3 -->
## Responding: quarantine, virtual patch, patch

| Response | What it does | Choose it when |
| --- | --- | --- |
| Patch | Removes the vulnerability | A fix exists and the application accepts it: always the final goal |
| **Quarantine policy** | Denies the traffic of the workloads in a CVE filter | The workload may be isolated, now or automatically later |
| Restrict the vulnerable port | Denies one service, or limits it to a few consumers | The workload must keep working |
| **Virtual patch** | Publishes the CVEs to Secure Firewall, for its intrusion policies | The service must stay reachable and the traffic crosses a Threat Defense device |

**Quarantine by policy**, in advance or for a detected vulnerability:

1. Create an inventory filter on the CVE or on a score. Leave **Restrict query to ownership scope** unselected, so that the filter finds workloads in every scope.
2. In a scope near the top of the tree, add **two** Deny policies: one with the filter as consumer, one with the filter as provider.
3. Give them the **Absolute** rank and a low priority number, so that they are read before the rest.
4. Review, analyze and enforce the workspace.
5. Create an alert that reports traffic hitting the policy.

```text
Workspace scope: Corp     Inventory filter: Critical-CVE  (risk score of 67 or more)
Rank      Priority  Action  Consumer       Provider       Protocol and port
Absolute  5         ALLOW   Patch-servers  Critical-CVE   TCP 22, 5985
Absolute  10        DENY    Critical-CVE   Corp           Any
Absolute  10        DENY    Corp           Critical-CVE   Any
```

The ALLOW line keeps a path for repair; on Windows it needs WFP mode, because deny wins in WAF mode. A policy added by hand for an immediate threat is removed after remediation, and the workspace is enforced again.

**Virtual patching** needs the agent on the workload, a CVE data pack on the cluster, a workload that uses the Threat Defense device as its gateway, and a network discovery policy in the Management Center that discovers the hosts. A rule selects hosts and CVEs; Secure Workload publishes them to the Management Center, which takes them into account for intrusion policies. The workload itself remains vulnerable, and traffic inside its subnet does not cross the firewall.

> **Exam tip.** Read the constraint. "Cannot be patched for two weeks, must stay online" is a virtual patch or a restricted port; "must be isolated automatically as soon as it is detected" is an Absolute Deny on a CVE filter, prepared in advance.

<!-- section: key-points -->
## Key points

- Lateral movement is stopped on the workloads: allow the needed flows, deny the rest, even inside a subnet.
- Consumer starts, provider listens; the port is the provider's. **Both** sides must allow the flow.
- Order: Absolute from the top down, Default from the bottom up, then the catch-all; first match decides.
- Absolute for zone separation and quarantine, Default for application flows, catch-all Deny in the leaf scope.
- Inventory filters cross scopes and are never changed by discovery; clusters stay in one scope.
- The agent programs the host firewall; enforcement is off by default. On Windows, WAF mode gives priority to deny, WFP mode follows the order.
- Without an agent: cloud security groups, Threat Defense devices or load balancers.
- CVSS gives severity, the Cisco Security Risk Score gives real risk, the exploit count tells how often the CVE was seen exploited in the last year.
- Quarantine: CVE inventory filter, two Absolute Deny policies, alert. Virtual patch: CVEs published to Secure Firewall, for traffic that crosses it.
