Troubleshooting a Threat Defense device means choosing the right place to look. The Management Center knows what was configured, deployed and logged; the device CLI knows what is happening now. This chapter gives the method, the tools of each side and the way to tell which of the device's two engines dropped a packet. Packet captures, Packet Tracer, the firewall engine debug and System Support Trace are named here where they belong in the method; the next two chapters teach them.

<!-- section: method | objectives: 3.1.1 -->
## Where to look first

| Question | Start with | Why |
| --- | --- | --- |
| Is the change really on the device? | Deployment status and history in the Management Center | An undeployed change does nothing |
| Which rule handled the connection? | Connection events | They name the rule, the action and the reason |
| Why is there no event? | The rule's logging option | No logging, no event, even for a block |
| Is the device healthy? | Health monitor | CPU, memory, disk, Snort, interfaces |
| Did the packet arrive at all? | Packet capture on the ingress interface | Events exist only for packets the device processed |
| What does the device do with this packet? | Packet Tracer, `show` commands | Real state of routes, NAT, connections |
| Is the Management Center itself cut off from the device? | Device CLI by SSH or console | The GUI shows only the last known state |

Compare the time of the fault with the **deployment history**, and change one thing at a time: a temporary Trust or Allow rule for one test host, placed at the top, says more than a policy opened for everyone.

> **Exam trap.** No connection event does not prove that the packet was allowed, nor that it never arrived. Check the logging of the rule and of the **default action** (often not logged) before concluding.

<!-- section: gui-tools | objectives: 3.1.1 -->
## Management Center tools

The **notifications** area (Message Center) has four tabs: **Deployments**, **Upgrades**, **Health** and **Tasks**. Start there after a failed operation.

| Tool | Use it to |
| --- | --- |
| Deployment preview | Compare pending policy and object changes with the deployed ones, before deploying |
| Deployment history | See who deployed what and when in the last 30 days, open the **transcript** of a failed job, compare versions, roll back |
| Health monitor | Read each device's CPU, memory, interfaces, connections, Snort and **ASP drops** over time, and run the health modules on demand |
| Connection, Security Intelligence, intrusion, file and unified events | Find the rule or signature that acted |
| Packet Capture and Packet Tracer | Capture or simulate traffic on a device without opening an SSH session |
| Snort 3 profiling (CPU and rules) | Find an inspector or an intrusion rule that uses too much CPU (Threat Defense 7.6 or later) |
| Threat Defense CLI page | Run `ping`, `traceroute` and some `show` commands from the browser |
| Troubleshooting files | Generate the archive that Cisco TAC asks for, from the health monitor of the device; do it **before** you change anything, at a time of low traffic |

On the Threat Defense CLI page, `show access-list` works but `show access-control-policy` returns an error. For anything else, open an SSH session.

**Deployment messages.** A validation **error** blocks the deployment; a **warning** does not, and you choose whether to ignore it. In the transcript of a failed deployment, the **CLI Apply** section shows the commands sent and the device's answers: read it before trying again.

**Rollback** returns a device to one of its last 10 earlier deployed versions. It interrupts traffic: connections are closed and routing tables reset. The policies in the Management Center do not change, so the device is marked out-of-date and the next deployment sends the **faulty change again** unless you correct it first. A new deployment is also needed before another rollback. Snort binaries and the geolocation database are not reverted.

> **Exam trap.** After a rollback the problem returns at the next deployment. The rollback repaired the device, not the policy.

<!-- section: cli-modes | objectives: 3.1.1 -->
## The CLI modes of the device

| Mode | Prompt | Enter with | Use |
| --- | --- | --- | --- |
| Threat Defense CLI | `>` | SSH to the device; on some models the console opens FXOS first | Normal mode: `show`, `ping`, `capture`, `packet-tracer`, `configure network`, `system support` |
| Diagnostic CLI | `firepower>`, then `firepower#` | `system support diagnostic-cli`, then `enable` with an empty password | More `show` commands of the data plane, abbreviated commands |
| Expert mode | `admin@firepower:~$` | `expert` | Linux shell, only for a documented procedure or with Cisco TAC |
| FXOS | `firepower#` | `connect fxos` | Chassis: hardware, physical interfaces |

`exit` returns to the previous mode. The prompt `firepower#` looks like an ASA, but you cannot configure policies, NAT or routes from it: configuration comes from the manager. The exception is `configure recovery-config` (version 7.7 or later), for selected changes when the management connection is lost.

Output can be filtered with `| include`, `| exclude`, `| begin` or `| grep`, without quotation marks:

```text
> show access-list | include 10.1.50
> show running-config nat
```

`show running-config` displays what the manager deployed to the data plane; it does not contain intrusion or file policies, which `show access-control-config` names. Do not run it **during a deployment**: Cisco warns that it can make the deployment fail.

> **Exam trap.** `ping 10.20.8.5` uses the **data** interfaces first; `ping system 10.20.8.5` uses the **Management** interface. To test the path to the Management Center from a dedicated Management interface, only the second is right. `traceroute system` follows the same logic. `dig` uses only the Management interface and its DNS servers; for FQDN objects, `show dns` shows what the data plane resolved.

<!-- section: lina-snort | objectives: 3.1.1 -->
## Two engines: Lina and Snort

**Lina**, the data plane, receives the packet, checks existing connections, applies the prefilter policy, NAT, routing and VPN, and sends the packet out. **Snort** inspects what Lina sends it: applications, URLs, users, files, intrusions. Lina drops the packet when Snort returns a block verdict. The rule's action and conditions decide which engine is involved.

| Rule | Lina | Snort |
| --- | --- | --- |
| Prefilter **Fastpath** | Forwards | Never sees the traffic |
| Prefilter **Block** | Drops | Never sees it |
| Access control **Block** with network and port conditions only | Drops the first packet | Never sees it |
| Access control **Block** with an application or URL condition | Permits, and sends to Snort | Blocks once the application is identified, after a few packets |
| **Allow** | Permits, and sends to Snort | Inspects the connection |
| **Trust** | With Security Intelligence enabled, permits and sends the first packets to Snort; otherwise trusts | Checks the first packets, or sees nothing |

This explains two surprises. `show access-list` shows a **permit** for an application Block rule, because the decision belongs to Snort. And a capture shows a TCP handshake that completes before an application is blocked, because Snort needs data to identify it. The same happens to a simple Block rule placed **below** an application or URL rule that can match the same connection: the first packets go to Snort. Place simple rules first.

> **Exam trap.** To count the matches of an access control or prefilter rule, use `show rule hits`. `show access-list` counts the low-level entries generated from the rules, which do not correspond one to one.

<!-- section: cli-commands | objectives: 3.1.1 -->
## Reading the main show commands

| Command | Answers |
| --- | --- |
| `show access-control-config` | Which policy, rules, actions and default action are deployed? |
| `show rule hits` | Is the rule matched, and since when? |
| `show conn address 10.1.0.25` | Does a connection exist, and does Snort inspect it? |
| `show nat detail` | Which NAT rule translates, with which addresses and how many hits? |
| `show route` | Which next hop do the data interfaces use? |
| `show asp drop` | Why does Lina drop packets? |
| `show snort statistics` | How many packets reached Snort or bypassed it, and how many flows did it block? |
| `show snort instances` | Are the Snort processes running? |
| `show disk-manager` | Which storage area is full? |

`show asp drop` gives counters since they were last cleared, not a list of packets. Run it twice while you reproduce the fault, and see which reason increases:

```text
> show asp drop
Frame drop:
  Flow is denied by configured rule (acl-drop)                          412

Flow drop:
  NAT reverse path failed (nat-rpf-failed)                              37
```

- `acl-drop`: a rule enforced by Lina, that is a prefilter Block or a Block with only network and port conditions.
- `nat-rpf-failed`: the two directions of the connection match different NAT rules. Correct the rule order or the missing exemption, or make the client use the mapped address of the server, not the real one.

In `show snort statistics`, **Blocked Packets** were blocked in the data plane and never reached Snort; **Blacklisted Flows** are the flows that Snort dropped. If `acl-drop` does not increase but Blacklisted Flows does, the block comes from Snort: go to the events, then to the engine debug. Packets *bypassed* (Snort Down or Snort Busy) passed without inspection.

In `show conn`, the **N** flag means that Snort inspects the connection:

| Flag | Meaning |
| --- | --- |
| N1 | Inspected; the connection will be preserved if Snort goes down |
| N2 | Snort went down: the connection was preserved but is **no longer inspected** |
| o | Offloaded to hardware |

<!-- section: isolate-phase | objectives: 3.1.1 -->
## Isolating the policy that drops the traffic

Cisco's data path method checks the components in a fixed order, which is a troubleshooting order and not the exact order of processing.

| Step | Component | Evidence | Temporary test |
| --- | --- | --- | --- |
| 1 | Packet ingress and egress | Capture on both interfaces | None: if the packet does not arrive, the fault is elsewhere |
| 2 | Hand-over to Snort | Trace in a capture | Prefilter Fastpath rule for one test host |
| 3 | Security Intelligence | Security Intelligence events | Add the address to the Do Not Block list |
| 4 | Access control policy | Connection events, `system support firewall-engine-debug` | Trust rule at the top for the test host |
| 5 | Decryption policy | Decryption fields of connection events | Do Not Decrypt rule for the test host |
| 6 | Active authentication | User field of events, identity rules | Exempt the test host in the identity policy |
| 7 | Intrusion policy | Intrusion events, `system support trace` | Allow rule without an intrusion policy |
| 8 | Network analysis policy | `system support trace` | Go back to a policy supplied by Cisco |

The Fastpath test splits the problem in two. If the traffic works with Fastpath, the cause is in Security Intelligence, decryption, access control or inspection. If it still fails, look at routing, NAT or the network. Remove the test rule afterwards: fastpathed traffic is not inspected at all.

A deployment can itself cause a short fault. Some changes **restart Snort**. On routed and transparent interfaces, by default, existing TCP and UDP connections continue without inspection during the restart, while **new** connections are dropped. "New sessions fail for a few seconds after a deployment" is this behavior, not a bad rule.

> **Exam trap.** A Trust rule matches, yet the event shows an intrusion block. Before the rule is known, the first packets are inspected by the policy set in **Intrusion Policy used before Access Control rule is determined**. A rule that waits for application identification, placed above the Trust rule, delays the decision: move the Trust rule above it.

<!-- section: management-connection | objectives: 3.1.1 -->
## When the device and the manager lose each other

The device and the Management Center communicate through an encrypted tunnel (**sftunnel**), on **TCP 8305** by default. When it fails, the device goes on forwarding traffic with its last deployed policy, but you cannot deploy to it and its events do not arrive.

1. `show managers`: which Management Center is the device registered to?
2. `show network`: address, gateway and state of the Management interface.
3. `ping system` with the Management Center's address: basic reachability.
4. `sftunnel-status-brief`: state of the control channel (A: policies, state) and of the event channel (B: events), registration, last disconnection and its reason.
5. TCP 8305 allowed in both directions on every firewall between them.

| Finding | Likely cause |
| --- | --- |
| Registration never completes | Different registration key (`Failed to authenticate peer` in the log); different or missing NAT ID when one side has no address the other can reach |
| `SSL handshake failed` in the log, but TCP 8305 is open | A link on the path has a smaller MTU, and the tunnel packets can't be fragmented: lower the MTU with `configure network mtu` |
| Connection lost just after a deployment, manager reached through a **data interface** | The deployment changed that interface or its route: `configure policy rollback` on the device restores the previous deployment |
| Device connected, no events | Event channel down, logging not sent to the Management Center, or disk full |
| Health alert "Drain of unprocessed events" | Too much logging: log at the end of connections only, not at both ends |

> **Exam trap.** Do not delete and add the manager again as a first step. `configure manager delete` returns the device's configuration to the factory default.

<!-- section: key-points -->
## Key points

- GUI: configured, deployed and logged state. CLI: live state. Check deployment and logging before the packets.
- The browser CLI runs only `ping`, `traceroute` and some `show` commands; SSH gives the rest.
- Rollback changes the device, not the policy: correct the policy before the next deployment.
- Modes: `>`, diagnostic CLI with `system support diagnostic-cli`, `expert` with TAC, `connect fxos`. Policies are never configured at the CLI.
- Lina drops for prefilter Block and network or port Block rules (`acl-drop`); Snort drops for application, URL, intrusion and file decisions.
- `show rule hits` for rules, `show conn` N flags for Snort, `show asp drop` for Lina drops, `ping system` for the Management interface.
- Isolate step by step from ingress to network analysis, with a test limited to one host.
