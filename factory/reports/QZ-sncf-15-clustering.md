# QZ-sncf-15-clustering — report

`content/sncf/quizzes/15-clustering.yaml`: 10 questions, all objective 1.3.5, all `status: draft`. `check-quiz.ts`: 0 problems, 0 warnings (run again after the reread).

| Position | Difficulty | Type | Topic |
| --- | --- | --- | --- |
| 01 | 1 | single | Bootstrap setting that is not replicated |
| 02 | 1 | single | Valid interface for the cluster control link |
| 03 | 2 | single | Command that explains why a node left |
| 04 | 2 | single | Interface health check during a topology change |
| 05 | 2 | single | Connection that survives the failure of the control node |
| 06 | 3 | ordering | Election at power-on, failure, return of the old control node |
| 07 | 3 | multi (3) | Functions lost with individual interfaces |
| 08 | 3 | dragdrop | Rejoin behavior of five nodes |
| 09 | 3 | single | OSPF neighbors seen by a router, by interface type |
| 10 | 3 | single | Design choice: capacity with a failed node, node limit, transparent mode |

## Sources

Read with WebFetch on 2026-12-22, one call at a time, no refusal: 10.x Device Configuration Guide `ha-scale-cluster`, the separate cluster guide `ftd-cluster-sec-fw`, Threat Defense command reference `show c`, tech note 216745. WebFetch returns summaries with short quotes, not raw pages; the command reference and the tech note were read only up to character 100,000.

## Choices

- Unsettled point of `factory/cisco8-pipeline.md` (packet that arrives at a node that is not the owner): no answer depends on it. For this reason there is no question on the TCP flow between owner, forwarder and director.
- Closest mock-exam questions: `data-interface-rejoin` (one of the five rows of 08), `late-better-priority` (last step of 06), `throughput-estimate` (10 uses the same 80 percent, with a failed node and other limits), `cluster-individual-ips` (one option of 07).

## Doubts

1. 05: the guide gives the rules (decryption state not synchronized, centralized features dropped, state kept by the backup owner). The table of four connections combines them.
2. 08: the guide says "at 5 minutes, then at 10 minutes, and finally at 20 minutes". It is not clear if these are intervals or times since the failure. The durations in the exhibit give the same answer in both cases.
3. 09: the outputs are written for the question, in the format of IOS XE. The guide says that only the control node runs the process in spanned mode, that a neighbor detects a restart when the control node changes, and that each node is a standalone router with individual interfaces. The number of neighbors is deduced from that.
4. 10: the figures per node are fictional and are not data sheet values. Applying the 80 percent to the nodes that remain is a deduction. "Individual interfaces: routed mode only" comes from the interface monitoring section of `ftd-cluster-sec-fw`.
5. 03: the tech note shows the reason of a departure in `show cluster history` on version 9.12; the command reference only says "event history".
6. Reference title of the command reference: the page title is "show c"; the guide name in front follows the search result.

## Chapter to complete / correct

Chapter `15-clustering`. No error found that changes an answer. G = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/ha-scale-cluster.html

1. Sentence: "With individual interfaces, **each node runs its own routing process** instead of one process on the control node." Add: an external router sees one neighbor with spanned interfaces and one per node with individual interfaces; with spanned interfaces, a change of control node is not transparent (the neighbor detects a restart, OSPF Non-Stop Forwarding addresses it); with individual interfaces, a cluster pool of router IDs is required. Used by 09. Source: G.
2. Sentence: "If a dynamic PAT pool is small, each node receives few ports, and one node can run out while others still have free ports." The first part follows from the port blocks. The second part was not found in the text read: to confirm. No question depends on it. Source: G.
3. Sentence: "Disable the interface health check before a planned topology change, such as adding a switch, then enable it again." Confirmed. The guide also says to disable the monitoring of the interfaces that are disabled. Source: G.
4. Table "Reason for leaving / Automatic rejoin by default": add the failed configuration deployment (nodes where it fails are removed and must be enabled again manually; if it fails on the control node, it is rolled back and no node is removed). Source: G.
5. Sentence: "If all ports of a logical interface fail on one node while the same interface is still up on others, that node leaves the cluster." Confirmed. Could add that one failed member link of an EtherChannel does not remove the node. Used by 08. Source: G.
6. Sentence: "`cluster exec` runs a command on all nodes": `show cluster conn` is in the code block but is not explained. It shows the aggregated number of connections in use for all units. Used by 03. Source: https://www.cisco.com/c/en/us/td/docs/security/firepower/command_ref/b_Command_Reference_for_Firepower_Threat_Defense/s_3.html
