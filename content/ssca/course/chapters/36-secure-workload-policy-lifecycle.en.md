Chapter 35 covers the design side of Cisco Secure Workload: agents, labels, scopes, microsegmentation and the response to vulnerabilities. This chapter follows one application through the policy lifecycle: observe its traffic, discover the policies it needs, review and approve them, test them against live traffic, then enforce them without breaking the service. Exam items show a stage of that cycle (a policy that vanished after a new discovery run, a table of escaped flows, two contradictory policies) and ask for the next action or the policy that wins.

<!-- section: observe-application | objectives: 3.7.4 -->
## Observing the application before writing policy

Discovery depends on the traffic and the inventory behind it. Three views matter:

| View | What it shows | Use it to |
| --- | --- | --- |
| Inventory of the scope | The workloads that belong to the scope | Check that every server of the application is a member before discovery |
| Flow search | Flow observations: a one-minute aggregation for each unique flow, with consumer, provider, scopes, ports, processes and users | Investigate one flow or one workload |
| Conversations (in a workspace) | The flows used by policy discovery, aggregated without the consumer port | See which traffic produced a discovered policy |

A **consumer** is the client side of a conversation and a **provider** the server side. Secure Workload assigns these roles to every unicast flow. Software agents give the most reliable signals; when they are missing, the product uses user-defined overrides and heuristics, which are not fully accurate. A server port declared through OpenAPI corrects **new** flows only, so run discovery on a period after the correction. The **Confidence** column of the discovered policies shows the doubtful ones: a low confidence may come from a wrong direction, port or protocol. Examine their conversations, then edit or delete them.

Agents also add what the network cannot see: the forward and reverse **process** fields of flow search (for example `java` or `nginx`) are available only from software agents, with **PID/User Lookup** and the **Detailed** flow analysis. The default fidelity, **Conversations**, leaves out the client port, retransmissions and round-trip time. For a flow through an HTTP proxy, the agent adds a related flow to the real destination; if the request names a domain, the provider address is unknown and the domain name is filled in.

<!-- section: workspaces | objectives: 3.7.5 -->
## Workspaces: where policies live

A **workspace** holds the policies, clusters and analysis results of one scope.

| | Primary workspace | Secondary workspace |
| --- | --- | --- |
| Number per scope | One | Any number |
| Live policy analysis, quick analysis | Yes | No |
| Enforcement | Yes | No |
| Cross-scope policy requests (provided services) | Yes | No, so experiments notify nobody |
| Deletion | No: make it secondary first | Yes, unless another workspace refers to it through a provided service |
| Typical use | The real policy of the application | Trying another discovery configuration |

**Toggle Primary** switches a workspace between the two roles at any time.

> **Exam trap.** If the enforcement or live analysis option is unavailable for a well-reviewed policy set, look at the workspace type first. Only a primary workspace can be analyzed live and enforced.

<!-- section: policy-discovery | objectives: 3.7.4, 3.7.5 -->
## Automatic policy discovery

Automatic policy discovery reads the existing successful conversations and proposes **allow** policies for them. A conversation counts if at least one endpoint is a current member of the scope within the selected time range. Discovery works from flow summaries computed every six hours, so on a new deployment it cannot run until the first summary exists. Inventory without an agent is used only if a cloud connector manages it, if it is container-based, or if it communicates with a workload of the scope.

**Main choices of a discovery run:**

| Setting | Effect | Decision |
| --- | --- | --- |
| Time range | Last 30 days by default | Include periodic traffic such as quarterly reports; exclude dates before a change of the scope definition |
| Single scope | Policies and clusters for the workloads that belong to **no child scope** (uncategorized inventory) | Detailed segmentation of an application |
| Branch of the scope tree | Policies for the whole branch, all in its top scope, without clusters | A coarse start; reserved to root scope owners and site administrators |
| External dependencies | Ordered list of scopes, each Coarse (whole scope) or Fine (inventory filters or clusters); the first match is used | Keep specific scopes above the root scope |
| Exclusion filters | Matching conversations create no policy and no cluster, but stay visible, marked as excluded | Leave out scanners or traffic you do not want to allow |
| Cluster granularity | Fine: more, smaller clusters. Coarse: fewer, larger ones | Match the tiers of the application |
| Port generalization | Replaces many server ports of a workload by a range | Applications with dynamic ports |
| Service discovery on agent | Agents report the full port range of the services, not only the ports seen | The same |
| Policy compression | Replaces similar policies of several clusters or child scopes by one at the parent level | Fewer policies to maintain |
| Redundant policy removal (branch only) | Deletes the policies that a broader one already covers | Turn it off, with compression, to see the detailed policies and their conversations |

A **cluster** groups workloads that behave alike, for example the web tier. You can edit its query, and you can use inventory filters instead when a group must be reused.

**Review and approval.** Discovered policies are suggestions. Open a policy's ports, view the conversations behind it, delete what should not be allowed, then **approve** what is right:

- An approved policy is protected from changes by later discovery runs, if both its ends are approved clusters, approved inventory filters or accepted policy requests.
- Policies created by hand, accepted requests and uploaded policies (unless marked `approved: false`) count as approved.
- An approved cluster keeps its query. After a change of its members, run discovery again.
- If an **older version** is displayed when discovery starts, the later versions are deleted: select the latest one first.
- **Carry over approved policies** is enabled by default.
- Everything not approved can be replaced by the next run.

> **Exam trap.** "The policies we corrected last week disappeared after we ran discovery again" means that they, or the clusters at their ends, had not been approved.

> **Exam trap.** Discovery allows what it observed. If an unwanted connection was active during the time range, it becomes a proposed allow policy: discovery saves typing, not the review.

<!-- section: policy-order | objectives: 3.7.5 -->
## Policy attributes and global order

A policy has a consumer, a provider, a protocol and port, an action (allow or deny) and a rank: **absolute** or **default**. The **catch-all** of the workspace applies to traffic that no policy matches.

A workload can belong to several scopes, so Secure Workload sorts the policies of all primary workspaces into one list. The first matching policy decides. For the parent scope `Apps` and its children `Apps:HR` and `Apps:Commerce`, in that order of priority:

```text
Order  Group      Workspaces, first to last
1      Absolute   Apps, Apps:HR, Apps:Commerce
2      Default    Apps:Commerce, Apps:HR, Apps
3      Catch-all  Apps:Commerce, Apps:HR, Apps
```

The order of scopes is **reversed** for default policies. This is the key to choosing the rank:

| Requirement | Policy |
| --- | --- |
| The security team forbids a protocol everywhere and no application owner may reopen it | Absolute deny in the parent scope |
| A general rule applies until an application owner decides otherwise | Default policy in the parent scope; the child's policy is read first |
| Block everything the application does not need | Catch-all set to Deny in the application's workspace |

The catch-all that applies to a workload is that of the lowest-priority enforced workspace it belongs to. A workspace that contains neither an absolute nor a default policy is ignored, catch-all included.

> **Exam trap.** A parent's default deny does not stop a child scope from allowing the traffic, because the child's default policy comes first. A rule that nobody may override must be absolute, in the highest scope that covers the workloads.

<!-- section: cross-scope | objectives: 3.7.5 -->
## Policies between two scopes

When the consumer and the provider belong to different scopes, creating the policy in the consumer's primary workspace generates a **policy request** for the provider's scope; requests go to providers only.

| Provider's answer | Result |
| --- | --- |
| Accept | A matching policy is created in the provider's workspace; the consumer's policy is marked accepted |
| Reject | No policy is created or changed; the consumer's policy stays as it is |
| A matching policy already exists | The request is marked resolved |
| No primary workspace in the provider's scope | No request is sent: create the workspace first |

If the consumer deletes its policy later, the provider's policy remains: each side cleans up its own.

**Auto-pilot rules** accept or reject future requests automatically; they do nothing for requests already received. Both primary workspaces must be enforced for the pair of policies to be active.

> **Exam trap.** The application team enforced its workspace and still cannot reach a shared database in another scope: check the request on the database side and whether that workspace allows the connection.

<!-- section: analysis | objectives: 3.7.5 -->
## Validating with live policy analysis

**Live policy analysis** compares real traffic with the analyzed policies without blocking anything. Start it once the policies are reviewed, before enforcement, and analyze the other relevant workspaces too: those of the parent scopes and of the other end of the connections. Each flow receives a result:

| Result | Network | Analyzed policies | Reading before enforcement |
| --- | --- | --- | --- |
| Permitted | Allowed | Allow | Nothing to do |
| Escaped | Allowed | Deny | It would be blocked: legitimate traffic needs a policy, unwanted traffic confirms the design |
| Rejected | Dropped | Deny | Already blocked, and the policies agree |

A flow is marked as dropped only when a Secure Workload agent reports it. Otherwise it is marked pending, or allowed when the evidence supports it; a pending flow counts as permitted or rejected, according to the policy. Filter out TCP flows with a reset (RST), often connections that were never established, to concentrate on the escaped flows that matter.

```text
Consumer      Provider      Port       Result     Decision
hr-web        hr-db         TCP 5432   Permitted  none
hr-backup     hr-db         TCP 5432   Escaped    legitimate: add an allow policy
hr-web        lab-test      TCP 22     Escaped    not needed: keep it denied
```

Two related tools answer other questions:

- **Quick analysis** tests one hypothetical flow against the current policies, in a primary workspace, without live traffic. The first outbound match **and** the first inbound match must allow it.
- **Policy experiments** replay the past flows of a chosen period against a version of the policies, for example to include last month's closing jobs.

Analysis does not follow your edits. After a change, choose **Analyze Latest Policies**; each analysis creates a new version. Cisco recommends leaving the analysis running after enforcement too.

> **Exam trap.** You added the missing policy, but the flow still appears as escaped. The analysis is still using the previous version: analyze the latest policies.

<!-- section: enforcement | objectives: 3.7.5 -->
## Enforcement and follow-up

**Before enforcing**, check that:

1. agents are installed on the workloads of the scope, active and able to enforce: an agent checks in every 30 minutes and is **inactive** after more than two missed check-ins;
2. live analysis shows no legitimate escaped flow over a period that covers the application's cycle;
3. policies inherited from parent scopes have been reviewed, because they apply to the same workloads;
4. the catch-all is chosen. Cisco suggests **Allow** while you monitor the traffic, then **Deny** when no necessary traffic reaches it.

**Two switches.** Enforcement is enabled in the workspace **and** in the agent configuration profile, where it is off by default. For cloud workloads without an agent, it is enabled in the connector, after the workspace.

**The enforcement wizard** starts from the primary workspace. You choose the **version** of the policies to enforce, so you can also return to an earlier one, and can add other workspaces. **Accept and Enforce** then sends the new firewall rules to the affected workloads.

| Version | Origin |
| --- | --- |
| `v*` | A policy discovery run |
| `p*` | A published version: each new analysis creates one |

**On the workload**, the agent translates the policy for the local firewall (`iptables` or `nftables` on Linux; Windows Firewall or the Windows Filtering Platform on Windows). If the agent finds that the enforced rules were changed locally, it applies its cached policies again.

**After enforcing**, check that:

- every agent received the policies: the enforcement status shows whether agents enforce and whether the policies were pushed;
- the **concrete policies** of a workload profile match your intent: only policies of enforced workspaces appear there;
- no policy is **Skipped**: this status means that the size limit of the agent is reached and the policies were not sent. In release 4.0, it is 2.5 MB (about 2,000 policies), or 7.5 MB on a Kubernetes node;
- no enforcement alert is raised: **Workload Firewall** (the firewall of the host is off) or **Workload Policy** (its rules differ from the policies);
- no unexpected escaped or rejected flow remains. An escaped flow now means that traffic the policies deny still passes: check first that the workspaces with the required policies are enforced; a rejected flow may be an application that lacks a policy. The **Segmentation Compliance Score** compares escaped with permitted flows, and is 0 when the escaped ones are more numerous.

> **Exam trap.** The workspace is enforced, yet one server still accepts denied connections. Look at that server's agent: its configuration profile may not enable enforcement, or it may not have received the policies.

<!-- section: key-points -->
## Key points

- Cycle: verify inventory and flows, discover, review and approve, analyze live, enforce, verify, then rediscover when the application changes.
- Only the primary workspace of a scope is analyzed live and enforced; secondary workspaces are for experiments.
- Discovery proposes allow policies from observed traffic (last 30 days by default); extend the range for periodic traffic.
- Approve policies and the clusters at their ends, or the next discovery run may replace them.
- Global order: absolute (parent first), default (child first), catch-all. The first match decides.
- Absolute deny in a high scope for rules nobody may override; default policies for rules an owner may refine.
- Escaped means allowed by the network but denied by the policies; rejected means denied by both. Only an agent's report marks a flow as dropped.
- Analyze the latest policies after each change, in the parent scopes too.
- An agent checks in every 30 minutes; **Skipped** policies mean that its size limit is reached.
- Enforcement needs the workspace and the agent profile; set the catch-all to Deny only when no necessary traffic reaches it.
