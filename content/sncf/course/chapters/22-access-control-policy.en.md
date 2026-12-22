The access control policy is the parent of almost everything a Threat Defense device does with a connection: it calls the prefilter, decryption, identity, DNS, network analysis, intrusion and file policies, and its rules and default action give the final answer. SNCF questions show a rule table, an event or a trace and ask which rule wins, why traffic was inspected or not, or which policy to change. This chapter places every policy in the packet flow, then covers rule order, actions and early packets. File policies are taught in the malware defense chapter.

<!-- section: packet-flow | objectives: 2.2.1 -->
## Two engines and the packet flow

Threat Defense runs two engines. **Lina** receives the packet, handles interfaces, routing, NAT and the Layer 3 and 4 access list, and forwards or drops. **Snort** does everything that needs Layer 7, then returns a **verdict** that Lina enforces. The access control policy is deployed to both: as the global access list `CSM_FW_ACL_` in Lina, and as access control rules in Snort.

| Stage | Decides | Effect on later stages |
| --- | --- | --- |
| 1. Prefilter policy | Outer headers, Layers 3 and 4 only | **Fastpath** and **Block** end the evaluation; **Analyze** continues |
| 2. Security Intelligence | IP address, URL and domain reputation | Blocked traffic gets no further inspection |
| 3. Decryption policy | Decrypt, do not decrypt, or block TLS sessions | Rules and deep inspection see clear text only if it was decrypted |
| 4. Identity policy | Which user is behind the connection | Makes user conditions usable |
| 5. Network analysis policy | How packets are decoded and normalized | Prepares traffic for intrusion rules |
| 6. Access control rules | First match, top-down | Allow can call file and intrusion policies |
| 7. Default action | Everything that matched no rule | Can call an intrusion policy, never a file policy |

Cisco states that stages 2 to 5 come before the access control rules, but gives no detailed order between user identification and network analysis: do not rely on it. If no decryption policy is associated, access control rules handle encrypted sessions on what is visible. By default, intrusion and file inspection of **encrypted payloads** is disabled.

> **Exam trap.** Security Intelligence, decryption and user identification happen **before** the access control rules. A Trust rule at the top of the policy therefore does not save a connection from a Security Intelligence block, and does not stop it from being decrypted. Only a prefilter Fastpath skips all of them; a **Do Not Decrypt** rule skips decryption alone.

<!-- section: prefilter | objectives: 2.2.1 -->
## Prefilter: Fastpath, Block or Analyze

Every access control policy has exactly one prefilter policy; one prefilter policy can serve several access control policies. Its default action (analyze or block) concerns **plaintext tunnels only**; other traffic that matches no prefilter rule continues.

| Property | Tunnel rule | Prefilter rule |
| --- | --- | --- |
| Matches | Plaintext tunnels: GRE, IP-in-IP, IPv6-in-IP, Teredo | Any connection, on interface objects, networks, VLAN tags and ports |
| Direction | Bidirectional by default, can be made unidirectional | Unidirectional only |
| Extra | Can assign a **tunnel zone** (rezone), usable in access control rules | None |

Prefilter rules use the **outer** header; access control rules apply to the **inner** connections of a plaintext tunnel. After a tunnel is rezoned, its connections no longer match the security zone conditions of access control rules: they match the tunnel zone.

| | Prefilter Fastpath | Access control Trust |
| --- | --- | --- |
| Criteria | Layers 3 and 4 | Any rule condition |
| Skips | Security Intelligence, identity, decryption, access control rules, deep inspection, discovery, rate limiting | Intrusion and file inspection, discovery |
| Still applies | Nothing in Snort | Security Intelligence, decryption, identity requirements, rate limiting |
| Typical use | Backups, trusted scanner, VPN pass-through | A known flow that must keep reputation checks or QoS |

**Analyze** is the way to write an exception: put an Analyze rule for one host above a broad Fastpath rule and that host goes back to normal inspection. Analyze allows nothing by itself; an access control rule must still permit the traffic.

> **Exam tip.** "Block or bypass by address and port, with the least load" is a prefilter answer. "By application, URL, user" can never be: the prefilter policy has no such conditions.

<!-- section: decryption-placement | objectives: 2.2.1 -->
## Where decryption fits

A decryption policy has its own rules and default action, evaluated before the access control rules.

| Action | Use |
| --- | --- |
| **Decrypt - Resign** | Outbound sessions to external servers: the device re-signs the server certificate with a CA that the clients trust |
| **Decrypt - Replace Cert**, **Decrypt - Known Key** | Inbound sessions to your own servers: with an internal certificate object, or with the server's own certificate and private key |
| **Do Not Decrypt** | Certificate pinning, legal or privacy limits |
| **Block**, **Block with reset** | Refuse the session |
| **Monitor** | Log and continue evaluation |

An Allow rule with an intrusion policy finds nothing in an HTTPS download that was not decrypted. If the requirement is "inspect", change the decryption policy, not the access control rule.

<!-- section: rule-order | objectives: 2.2.1 -->
## Rules, sections and inheritance

A rule matches when **all** its configured conditions match: zones, networks, VLAN tags, users, applications, ports, URLs, dynamic attributes (including security group tags), time range. VLAN tag conditions match only on **inline sets**. A rule with zones is deployed only to devices that have interfaces in them. Rules are numbered from 1 and evaluated top-down; the first match handles the connection, except **Monitor**.

Each policy has a **Mandatory** and a **Default** section. When a policy inherits from a base policy, its rules are nested between the base policy's two sections:

```text
Order  Policy         Section     Can the child policy preempt it?
1      Base (parent)  Mandatory   No
2      Child          Mandatory   -
3      Child          Default     -
4      Base (parent)  Default     Yes
5      Default action (the child's own, or inherited)
```

Corporate rules nobody may override go in the parent's **Mandatory** section; corporate fallbacks go in its **Default** section. The parent can also **lock** Security Intelligence, HTTP responses and advanced settings. The default action can be inherited, but the parent cannot enforce it. A device has only one access control policy.

Order rules so that cheap decisions come first:

1. Monitor rules (see the early packets below for the exception).
2. Blocks and trusts on Layers 3 and 4 only.
3. Blocks on applications and URLs.
4. Allow rules without deep inspection.
5. Allow rules with intrusion and file policies.
6. The default action.

Specific rules go above general ones, otherwise they are **shadowed** and never match. The editor can show redundant and shadowed rules, and hit counts reveal rules that match nothing. A hit count increases on the first packet of a connection; Monitor rules have none.

> **Exam trap.** Deployed rules are normally not applied to **existing** connections; the exception is a connection that is still being inspected, for example by an intrusion policy. After you deploy a new Block rule, a long-lived session can continue until it ends or is cleared: test with a new connection.

<!-- section: rule-actions | objectives: 2.2.1 -->
## What each action really does

| Action | Traffic | Intrusion / file policy | Remember |
| --- | --- | --- | --- |
| **Allow** | Passes | Optional, independently of each other | Order: discovery, then file, then intrusion |
| **Trust** | Passes | No | No discovery either; can keep FTP or SIP secondary channels from opening: use Allow |
| **Monitor** | Not decided | No | Logs the end of the connection, evaluation continues |
| **Block** | Dropped silently | No | On Layers 3 and 4, Lina drops the first packet |
| **Block with reset** | Dropped, connection reset | No | The client fails fast instead of timing out |
| **Interactive Block** | Warning page; the user can continue | Yes, once bypassed | Then behaves as Allow; the bypass lasts 600 seconds by default |
| **Interactive Block with reset** | Same for web traffic | Yes, once bypassed | Resets matching non-web traffic |

Interactive Block only makes sense for web traffic, because it needs a browser page. The system shows **no** response page when an access control rule blocks an encrypted connection that was not decrypted, or when the block happens before the URL is identified. If response pages are enabled, a blocked web request gets the page **instead of** the reset, even with Block with reset; other traffic is reset.

An Allow rule without an intrusion policy still differs from Trust: the traffic can be inspected for discovery data, on networks that the network discovery policy monitors.

> **Exam trap.** File inspection runs before intrusion inspection. A file stopped by the file policy is not examined for intrusions.

<!-- section: early-packets | objectives: 2.2.1 -->
## Packets that pass before a rule is chosen

An application or URL cannot be known from a SYN. If a rule that could match has such a condition, Snort marks it **pending** and lets packets through until it has identified the session. Cisco's guide says this normally takes **3 to 5 packets**, or, for encrypted traffic, until the server certificate has been exchanged.

Those packets are not ignored. The advanced setting **Intrusion Policy used before Access Control rule is determined** inspects them. The access control default action does **not** apply to them. Best practice: select the same intrusion policy as in the default action; in a deployment without intrusion inspection, select **No Rules Active**.

Three consequences appear in questions:

- A Block rule on an application lets the TCP handshake complete. Lina holds this rule as a `permit`, because only Snort can decide. Exception: a rule limited to the application's **default ports** can be enforced without letting the first packets pass.
- A connection that ends up matching a **Trust** rule can show an **Intrusion Block** reason: an application rule placed above kept the session pending, and the early intrusion policy dropped it. Move the Layer 3 and 4 Trust rule above the application rule.
- A **Monitor** rule with a Layer 7 condition also lets early packets pass, even if a later rule would block them.

The trace of a real packet shows the pending state, then the verdict (lines shortened, from a Cisco tech note):

```text
firepower# show capture CAPI packet-number 1 trace
Type: SNORT
Result: ALLOW
AppID: service unknown (0), application unknown (0)
Firewall: pending rule-matching, id 268435461, pending AppID
Snort Verdict: (pass-packet) allow this packet

firepower# show capture CAPI packet-number 3 trace
Type: SNORT
Result: DROP
AppID: service HTTP (676), application unknown (0)
Firewall: block rule, id 268435461, drop
Snort Verdict: (block-list) block list this flow
Drop-reason: (firewall) Blocked by the firewall preprocessor
```

With a Layer 4 Block rule, the first SYN is dropped in the `ACCESS-LIST` phase with `Drop-reason: (acl-drop) Flow is denied by configured rule`, and there is no Snort phase.

<!-- section: inspection-logging | objectives: 2.2.1 -->
## Default action, inspection and logging

| Default action | Result | Inspection |
| --- | --- | --- |
| **Block all traffic** | Block | None |
| **Trust all traffic** | Trust | None |
| **Intrusion prevention** | Allow if the chosen intrusion policy passes it | Discovery and intrusion |
| **Network discovery only** | Allow | Discovery |

To inspect files on traffic that currently reaches the default action, add an Allow rule at the bottom with a file policy: the default action cannot carry one. Each unique **pair** of intrusion policy and variable set counts as one policy, and the number a device supports depends on its model.

A very large flow can overload Snort: **elephant flow detection** (Snort 3) can **bypass** it (no more inspection) or **throttle** it (slower, still inspected) when Snort is under stress. It does not apply to fastpathed, trusted or encrypted flows.

Logging is separate from matching. Logging of the default action is disabled at first. New rules do not log either, unless an administrator changes that preference (possible since 10.1); Monitor is the exception.

| Rule action | Logging available |
| --- | --- |
| Block, Block with reset | Beginning of the connection |
| Allow, Trust | Beginning or end; a TCP connection trusted on its first packet gives only an end event |
| Interactive Block | Beginning when the warning page appears; beginning or end once bypassed |
| Monitor | End, always |

Prefer the **end** for allowed traffic, when the application and URL are known, and avoid logging both. A missing connection event is not proof that traffic was dropped: check the rule's logging first.

> **Exam tip.** To find which rule matched, read the action, reason and rule name in the connection event. If they are not clear, run `system support firewall-engine-debug`, or `system support trace` with the firewall debug enabled. Fastpathed connections never reach Snort, so they do not appear there.

<!-- section: key-points -->
## Key points

- Order: prefilter, Security Intelligence, decryption, user identification, network analysis, access control rules, default action.
- Fastpath skips everything after it. Trust skips intrusion, file and discovery inspection, not Security Intelligence, decryption, identity or rate limiting. Analyze continues.
- Prefilter: outer headers, Layers 3 and 4. Access control: inner connections, every condition.
- First match wins, except Monitor. Parent Mandatory, child Mandatory, child Default, parent Default, default action.
- Allow and Interactive Block can carry intrusion and file policies; the default action takes only an intrusion policy. Discovery, then file, then intrusion.
- Early packets are inspected by the **Intrusion Policy used before Access Control rule is determined**, not by the default action.
- Interactive Block: 600-second bypass by default, no page for undecrypted HTTPS.
- Layer 4 blocks are dropped by Lina at the first packet; Layer 7 blocks need Snort and a few packets.
- New rules do not affect existing connections, except those still being inspected; shadowed rules never match; blocks log at the beginning.
