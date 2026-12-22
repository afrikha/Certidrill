A capture with trace shows that Snort dropped a packet. Two commands show **why**: `system support firewall-engine-debug` prints how the access control rules are evaluated, and `system support trace` prints the processing of each packet inside Snort with its final verdict. Exam items show a few lines of this output and ask which rule matched, which component blocked the flow, or why the output is empty. This chapter explains when each command helps, how to run it, and how to read it for every rule action.

<!-- section: which-command | objectives: 3.3.3, 3.3.4 -->
## What each command shows

| | `system support firewall-engine-debug` | `system support trace` |
| --- | --- | --- |
| Question answered | Which access control rule does this flow match, and why? | What did Snort do with each packet, and what is the verdict? |
| Content | Rule evaluation: starting rule, conditions still unknown, matched rule, action | Packet (flags, sequence numbers), application, firewall decision, network analysis and intrusion policy IDs, verdict |
| Components visible | The access control rule engine | Also intrusion rules and network analysis inspectors |
| Relation | Can run alone | Offers to run the engine debug at the same time |

Both commands run in the Threat Defense CLI (the `>` prompt) and look at **real traffic** as it passes: unlike Packet Tracer, they create no packet, so somebody has to reproduce the problem while the command runs. Both show only packets that **reach Snort**.

Cisco's data path guides place them in a method: check packet ingress and egress, then the handover to Snort, then Security Intelligence, access control, TLS decryption, active authentication, intrusion policy and network analysis policy. The engine debug is the tool of the access control step; the trace is the recommended first step for intrusion and network analysis problems. If you do not yet know which component is responsible, run the trace and answer `y` to the engine debug question: you get both.

> **Exam tip.** Cisco documents most `system support` commands for use with its support team. These two appear in public troubleshooting guides and change no configuration, but on a busy device an open filter prints a flood of lines. Always filter on the client and the server.

<!-- section: run-commands | objectives: 3.3.3, 3.3.4 -->
## Running them

The commands ask for the flow to monitor. Leave out what you do not know; fill in as much as possible.

```text
> system support trace
Enable firewall-engine-debug too? [n]: y
Please specify an IP protocol: tcp
Please specify a client IP address: 10.1.10.20
Please specify a client port:
Please specify a server IP address: 203.0.113.80
Please specify a server port: 443
Monitoring packet tracer and firewall debug messages
```

`system support firewall-engine-debug` asks the same five filter questions, without the first one, then prints `Monitoring firewall engine debug messages`.

Practical rules:

- The **client** is the host that opens the connection, the **server** is the destination. Reversing them gives no output although the traffic flows.
- Leave the client port empty: it changes with every connection.
- Start the command **before** the user opens a new connection. The rule decision is made on the first packets; an established flow that Snort has already trusted or blocked shows little or nothing.
- On a failover pair, run it on the active unit; in a cluster, on the node that handles the flow.

<!-- section: read-engine-debug | objectives: 3.3.3 -->
## Reading the firewall engine debug

Each line starts with the flow, client address and port, server address and port, then the protocol number (6 for TCP), and ends with the evaluation step. In this example, rule `Block-Web` blocks the application HTTP:

```text
10.1.10.20-32791 > 203.0.113.80-80 6 AS 1 I 0 New session
10.1.10.20-32791 > 203.0.113.80-80 6 AS 1 I 0 Starting with minimum 2, 'Block-Web', and SrcZone first with zones -1 -> -1
10.1.10.20-32791 > 203.0.113.80-80 6 AS 1 I 0 pending rule order 2, 'Block-Web', AppID
10.1.10.20-32791 > 203.0.113.80-80 6 AS 1 I 0 match rule order 2, 'Block-Web', action Block
```

| Text | Meaning |
| --- | --- |
| `New session` | Snort started to evaluate a new flow |
| `Starting with minimum 2, 'Block-Web'` | Evaluation starts at this rule: the rules above cannot match this flow |
| `pending rule order 2, 'Block-Web', AppID` | The other conditions fit, but the application is not identified yet, so Snort waits |
| `match rule order 2, 'Block-Web', action Block` | Final decision: rule and action |
| `using HW or preset rule order 2, ...` | The same for a rule with only addresses and ports |
| `action Audit` | A Monitor rule matched. **Evaluation continues** to the next rule |
| `reset action` | Block with reset |
| `bypass action sending HTTP interactive response` | Interactive Block: the warning page is sent |
| `bypass action interactive bypass` | The user clicked to continue; the flow is then treated as allowed |

The rule name in the match line is usually the answer: a flow blocked by a rule you did not expect, or allowed by a broader rule placed above the specific one. Correct the rule order in the policy, deploy, and repeat the test with a new connection.

> **Exam trap.** `pending ... AppID` is not a block and not an error. Snort needs a few packets to identify the application: 3 to 5 according to the 10.x guide, or the server certificate if the traffic is encrypted (an older tech note says 3 to 10). Until then packets pass, which is why a server may log a TCP connection from a client whose application is blocked.

With a Monitor rule, two matches appear for the same flow, and only the last one decides what happens to the traffic:

```text
match rule order 2, 'Monitor_Rule', action Audit
match rule order 3, 'Trust_Backup', action Trust
```

<!-- section: read-trace | objectives: 3.3.4 -->
## Reading System Support Trace

The trace repeats a group of lines for every packet, in both directions:

```text
10.1.10.20-32791 - 203.0.113.80-80 6 Packet: TCP, ACK, seq 357753152, ack 1283931031
10.1.10.20-32791 - 203.0.113.80-80 6 AppID: service HTTP (676), application unknown (0)
10.1.10.20-32791 > 203.0.113.80-80 6 Firewall: block rule, 'Block-Web', drop
10.1.10.20-32791 > 203.0.113.80-80 6 NAP id 1, IPS id 0, Verdict BLOCKLIST
10.1.10.20-32791 > 203.0.113.80-80 6 ===> Blocked by Firewall
```

- **Packet**: direction, flags and sequence numbers. Follow the TCP handshake here.
- **AppID**: service and application known at this packet. `unknown (0)` on the SYN is normal.
- **Firewall**: the access control decision for the packet: `pending rule-matching`, `allow rule`, `trust/fastpath rule`, `block rule`, `block w/ reset rule`.
- **NAP id** and **IPS id**: the network analysis policy and the intrusion policy that apply to the flow.
- **Verdict**: what Snort tells Lina to do.

| Verdict | Meaning for the flow |
| --- | --- |
| `PASS` | This packet is allowed; Snort keeps inspecting the next ones |
| `PERMITLIST` | The rest of the flow is trusted: Lina forwards it without sending it to Snort |
| `BLOCKLIST` (also shown as `BLACKLIST`) | The flow is blocked: Lina drops this packet and the following ones |

> **Exam trap.** `Verdict PASS` on the first packets does not prove that the flow is allowed. Read down to the last verdict. A `PASS`, `PASS`, `BLOCKLIST` sequence is the normal picture of a Block rule with an application or URL condition.

<!-- section: actions-compared | objectives: 3.3.3, 3.3.4 -->
## What you see for each rule action

The access control policy is compiled for both engines. Some rules are complete in Lina, others are only a permit in Lina and are decided in Snort. That explains what the tools print:

| Policy action | In Lina | Engine debug and trace output |
| --- | --- | --- |
| Prefilter **Fastpath** | Trusted; no Snort inspection | No rule evaluation; at most an "end of flow event from hardware" line |
| **Block** with network and port conditions only | Denied by the access list | **Nothing**: the SYN never reaches Snort |
| **Block** with an application or URL condition | Permitted, sent to Snort | `pending`, then `match ... action Block`, `BLOCKLIST` |
| **Allow** | Permitted, sent to Snort | `allow rule`, `PASS` on every packet, plus any intrusion or file decision |
| **Trust**, with Security Intelligence active | Permitted, sent to Snort | `trust/fastpath rule`, then `PERMITLIST` after the first packets |
| **Trust** with network and port conditions, Security Intelligence disabled | Trusted in Lina | Nothing |
| **Monitor** | Permitted, sent to Snort | `action Audit`, then the match of a later rule, even a simple Block rule: Lina has already permitted the flow |
| **Block with reset** | Permitted, sent to Snort | `reset action`; Snort sends the TCP reset. With only network and port conditions, it answers the SYN, so no handshake completes |
| **Interactive Block** | Permitted, sent to Snort | `bypass action` lines, before and after the user continues |

So an empty output has several possible causes: wrong or reversed filters, no new connection, a flow that bypasses Snort (Fastpath), or a drop in Lina. To separate them, go back to the tools of the previous chapter: an ingress `capture` with trace shows whether the packet arrived and whether the ACCESS-LIST phase dropped it, and `show access-list` shows whether the rule was deployed as `deny`, `permit` or `trust` with its hit count.

> **Exam trap.** "The trace shows no output, so Snort dropped the packet" is wrong. Snort cannot drop a packet it never received. No output with a working filter points to Lina or to a flow that bypasses Snort.

<!-- section: intrusion-nap | objectives: 3.3.4 -->
## Finding intrusion and network analysis drops

Here the trace shows more than the engine debug. The access control rule can say `allow` while an intrusion rule drops the packet. The trace names the event as generator ID, signature ID and revision:

```text
Event: 2000:1000000:3, Action block
Verdict: blacklist
Verdict Reason: ips, block
```

How to use the numbers:

- **Generator ID 1 or 3**, or 2000 for the custom rule in this example: an intrusion rule. Look up the rule in the intrusion policy used by the matched access control rule.
- **Another generator ID**, such as 129 for TCP stream events: a network analysis inspector, called a preprocessor in Snort 2 documents. The setting is in the **network analysis policy**, and changing the access control rule does not help.
- **"Would drop"** instead of drop: the policy detects without blocking, so the cause of the outage is elsewhere.

The trace is also the tool for **silent drops**. A suppressed intrusion rule can drop traffic without an intrusion event, and with `tcp.block` in the `normalizer` inspector of the network analysis policy, Snort drops abnormal TCP packets even if the corresponding rules are not enabled. The Management Center then shows nothing, but the trace still shows the drop.

The usual correction for a false positive is narrow: a new access control rule for the affected hosts, with an intrusion policy where the offending rule is disabled, or a network analysis policy that applies only to those networks. Disabling intrusion prevention for everybody "fixes" the ticket and removes the protection.

<!-- section: method | objectives: 3.3.3, 3.3.4 -->
## A troubleshooting sequence

A user at 10.1.10.20 cannot open an application on 203.0.113.80.

1. **Events first.** Look for the flow in the unified events. A Block with a rule name and a reason may be enough.
2. **No event?** Logging may be disabled for the rule. Capture on the ingress interface with trace and reproduce the problem.
3. **ACCESS-LIST phase says DROP:** the decision is in Lina. Check prefilter and access control rules with network and port conditions.
4. **SNORT phase says DROP:** run `system support trace` with the engine debug, then open a new connection.
5. **Read the last verdict and the line above it.** `Firewall: block rule` points to access control; an event with a signature ID to the intrusion policy; another generator ID to the network analysis policy.
6. **All verdicts are PASS:** the firewall is probably not the cause. Compare the ingress and egress captures and look at the return path.

If policy is suspected but not proven, Cisco's guide suggests a temporary Trust or Allow rule for this flow above the Block rules. Trust also removes deep inspection, while an Allow rule with an intrusion policy keeps it. Keep the rule specific and delete it after the test.

<!-- section: key-points -->
## Key points

- Engine debug: which access control rule matches and why. Trace: every packet with application, policy IDs and verdict; it can include the engine debug.
- Both need live traffic that reaches Snort, a filter with the real client and server, and a **new** connection.
- `pending ... AppID` means that Snort is still identifying the application; the first packets pass.
- `action Audit` is a Monitor rule: evaluation continues and a later rule decides.
- `PASS` concerns one packet; `PERMITLIST` trusts and `BLOCKLIST` blocks the rest of the flow.
- No output: check the filters, Fastpath, and rules that Lina enforces alone (Block on addresses and ports).
- Intrusion or network analysis drops show an event with generator and signature IDs, even when suppression hides the event in the Management Center.
