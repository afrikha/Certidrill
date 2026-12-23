At 03:10, a provider's customer calls: the online shop doesn't answer. The 10 Gbps port of the customer is full, and the packets come from thousands of addresses. The engineer on duty must log in to the routers, find where the attack enters and stop it. This chapter follows that night: how access to the routers is protected, for people and for programs, then how to trace the attack back and choose a reaction.

<!-- section: management-plane | objectives: 1.6.2 -->
## The management plane and its doors

The **management plane** is everything that lets people and programs operate a router: SSH sessions, NETCONF, gRPC, SNMP, logs. Whoever controls it controls the other planes too.

Three protections add up: encrypted protocols (SSH, TLS), a limited choice of interfaces and stations for the sessions, and AAA for the user. For the second one, IOS XR has **management plane protection**: the operator names the interfaces that accept management traffic, and the permitted sources. The other interfaces then refuse it. An *in-band* interface also carries customer traffic; an *out-of-band* one carries management only. If the management sessions share the links that an attack fills, the engineer loses access when it is needed most.

<!-- section: aaa-model | objectives: 1.6.2 -->
## AAA: three questions, one list of methods

| Function | Question | Example |
| --- | --- | --- |
| **Authentication** | Who are you? | Username and password, checked by a server |
| **Authorization** | What may you do? | This operator may read the BGP state, but not configure it |
| **Accounting** | What did you do? | Record: user, command, time |

A **method list** gives the sources to ask, in order. In this IOS XR extract, the TACACS+ servers come first and the local users second:

```text
aaa authentication login default group tacacs+ local
aaa accounting commands default start-stop group tacacs+
```

The router uses the second method only when the first one returns an **error**.

| What happens | Result |
| --- | --- |
| The server rejects the password | Refused. The local database isn't asked |
| No server answers | The next method, `local`, is used |

So keep a local emergency account, and keep it in the method list. Without it, an unreachable server locks everybody out.

> **Exam trap.** A reject is an answer, and an answer ends the search. A user refused by the server can't enter with a local account.

**Start-stop** accounting sends a record at the beginning and at the end; **stop-only** sends one at the end. Accounting blocks nothing.

<!-- section: tacacs-radius | objectives: 1.6.2 -->
## TACACS+ and RADIUS

| Point | TACACS+ | RADIUS |
| --- | --- | --- |
| Transport | TCP, port 49 | UDP in its original form |
| Three functions | Separate: each one can use another server or method | Authentication and authorization in the same exchange |
| Protection of the packet | The whole body is hidden with a shared key | Only the password is hidden |
| Each command checked and recorded | Yes | Command accounting isn't supported on Cisco routers |

The original protection of TACACS+ uses MD5, and RFC 8907 calls it **obfuscation**, not encryption. RFC 9887 defines **TACACS+ over TLS 1.3**: TLS encrypts everything, both sides authenticate each other, and the default port is TCP 300. Without TLS, keep TACACS+ on a protected management network.

> **Exam tip.** Authorization or accounting of **each command** points to TACACS+.

<!-- section: xr-task-authorization | objectives: 1.6.2 -->
## Authorization on IOS XE and on IOS XR

**IOS XE** uses privilege levels from 0 to 15. The server can return a level at login, then accept or refuse each command.

**IOS XR** has its own model, based on tasks:

```text
user  ->  user group  ->  task group  ->  task IDs (bgp, ospf...) with read, write, execute, debug
```

- A **task ID** is the permission for one family of commands, for example `bgp`. *Write* includes *read*.
- A **task group** collects task IDs; a **user group** collects task groups.
- Task IDs only grant. None of them denies.

The TACACS+ server can send the rights at login, for example `rwx:bgp,#operator`: read, write and execute on BGP, plus everything of the group `operator`.

If an engineer logs in without a problem but a BGP command is refused, authentication works. Look at the groups and tasks that the server returned.

<!-- section: rest-api-security | objectives: 1.6.3 -->
## Securing a REST API

Programs also enter through the management plane. Controllers and orchestrators offer a **REST API** over HTTP, and so does IOS XE with RESTCONF. IOS XR routers are programmed with NETCONF and gRPC instead (chapters 52 and 54). A stolen API credential is worth a stolen administrator password.

| Threat | Protection |
| --- | --- |
| Credentials or configuration read on the path | **HTTPS only.** RESTCONF requires TLS |
| The client talks to a false server | The client verifies the server's certificate |
| An unknown client | Authentication: a client certificate, or a username or token inside TLS |
| A known client that does too much | Authorization: one account per application, with the smallest role |
| A stolen token | Short lifetime, revocation, no token in URLs, code or logs |
| Malformed data, floods | Input validation, rate limiting |
| "Who changed this?" | Log of each call with the identity and the result |

A **bearer token** works for whoever holds it. RFC 6750 therefore demands TLS and a limited lifetime, and recommends one hour or less. RESTCONF prefers client certificates, and accepts HTTP authentication when they aren't feasible.

| Code | Meaning | Reaction |
| --- | --- | --- |
| `401` | Not authenticated, or the token expired | Authenticate again |
| `403` | Known, but not allowed | Change the role |
| `429` | Too many requests | Wait, then try again |

These are the general HTTP meanings. With RESTCONF, `401` can also mean that a known user isn't authorized. RFC 8040 says so for a read and in its security section, but gives `403` for a refused change.

> **Exam trap.** TLS protects the path. It doesn't decide what the user may do.

<!-- section: ddos-types | objectives: 1.6.4 -->
## What a DDoS attack does

A **denial of service** is **distributed** (DDoS) when many machines attack together, often a *botnet* of compromised hosts. Cisco's guide sorts the attacks into three categories:

| Category | How it works | First visible effect |
| --- | --- | --- |
| Volume | Many packets or connections: UDP flood, SYN flood, amplification | Full links, exhausted servers or devices |
| Application | Valid-looking requests, such as HTTP GET | Server busy, while the links look normal |
| Low rate | Few connections, kept open very slowly | Server without free connections, almost no traffic |

**Amplification** uses innocent servers. The attacker sends small requests with the **victim's address as the source**, and the servers send their large answers to the victim. For example, 200 machines at 1 Mbps make 200 Mbps of requests. If each answer is 50 times larger than its request, the victim receives 200 × 50 = 10,000 Mbps: the port of our customer is full.

- The victim sees the addresses of the servers that answered, never those of the attacker's machines.
- The attack needs **spoofed** source addresses. A provider that checks the source of its customers' packets (uRPF, chapter 19) stops such requests at their origin.

The target isn't always a customer. Packets addressed to a router can exhaust its processor: LPTS and CoPP answer this case (chapter 16).

> **Exam trap.** A filter on the customer's router doesn't save a full access link: the packets have already used it. The provider must act before that link.

<!-- section: six-phases | objectives: 1.6.4 -->
## Six phases, in this order

| Phase | Work | In our case |
| --- | --- | --- |
| 1. Preparation | Tools, contacts and training | NetFlow active, trigger router ready |
| 2. Identification | Notice that something is abnormal, against a known baseline | Customer's call, traffic graphs |
| 3. Classification | Describe the attack: addresses, protocol, ports, sizes | UDP from source port 53 to 203.0.113.10 |
| 4. **Traceback** | Find where it enters the network | Two peering routers |
| 5. Reaction | Stop it or reduce it | A filter or a black hole at these routers |
| 6. Postmortem | Learn, and improve the preparation | A better baseline, a shorter procedure |

Classification gives the description that the traceback looks for. Traceback gives the routers where the reaction must act.

<!-- section: traceback | objectives: 1.6.1 -->
## Traceback: from the victim to the entry point

**Traceback** means following the attack traffic back toward its source. For a provider, the practical goal is precise: *which routers and which interfaces let it into my network?* There are two ways:

- **Hop by hop.** Start at the router next to the victim, find the interface that receives the attack, go to the neighbor behind it, and repeat.
- **Straight to the edge.** Look for the attack on the entry points directly.

| Tool | What it shows | Limit |
| --- | --- | --- |
| **NetFlow** | For each flow, the **input interface**, addresses, protocol, ports and volume | Must be active before the attack; often sampled |
| **Classification ACL** | Entries that permit and count; `log-input` also records the input interface | Manual work, one interface after the other |
| **Backscatter** | Which edge routers drop the attack | Needs a black hole and a sinkhole; made for spoofed sources |

A flow collector gives this view of the packets toward 203.0.113.10:

| Router | Input interface | Leads to | Volume toward the victim |
| --- | --- | --- | --- |
| PE1 | GigabitEthernet0/0/0/1 | Another customer | 2 Mbps |
| PE2 | HundredGigE0/0/0/3 | Peer AS 64510 | 7,000 Mbps |
| PE3 | HundredGigE0/0/0/5 | Peer AS 64511 | 3,000 Mbps |

The attack enters through PE2 and PE3.

**Backscatter traceback** needs a *sinkhole*: a part of the network that attracts chosen traffic so that it can be analyzed.

1. The edge routers drop the packets toward the victim, with a black hole.
2. For the dropped packets, they send ICMP unreachable messages to the source addresses, which are false.
3. The sinkhole advertises unused address ranges, so it receives the messages sent to those false addresses.
4. The **source address of each ICMP message** is the edge router that dropped the packet: an entry point.

> **Exam trap.** The source address of an attack packet proves nothing, because it can be spoofed. The input interface says where the packet really came in.

Beyond PE2, only AS 64510 can continue the search, so the contacts of phase 1 matter. `traceroute` isn't a traceback tool: it shows a path toward a destination, not the path that a spoofed packet took to arrive.

<!-- section: reaction | objectives: 1.6.4 -->
## Choosing the reaction

| Situation | Reaction | Price |
| --- | --- | --- |
| The attack is described by a few fields | ACL, or BGP FlowSpec to distribute the rule (chapter 17) | Work on each router for an ACL |
| The link stays full and other customers suffer | **Destination black hole** (RTBH, chapter 19) | The victim is unreachable: the attack is "completed" |
| A limited number of source addresses | **Source black hole**, with uRPF (chapter 19) | Everything from and to these sources is lost |
| The flood must be reduced, not removed | Rate limiting | Drops good and bad packets alike |
| The service must stay available | **Scrubbing**: a center separates the two and forwards the legitimate traffic | Special equipment, a detour |

That night, the engineer limits the flood (UDP, source port 53) on PE2 and PE3 and warns the two neighbors. Blocking the sources would be a poor choice: they are thousands of real DNS servers.

> **Exam tip.** "The other customers must recover at once" accepts a destination black hole. "The shop must continue to sell" excludes it.

<!-- section: key-points -->
## Key points

- The next method is used when servers don't answer, never after a reject.
- TACACS+ uses TCP 49, separates the three functions and handles each command.
- IOS XR grants task IDs through task groups and user groups; IOS XE uses privilege levels.
- A REST API needs TLS, authentication, authorization and short-lived tokens.
- Amplification sends large answers to a spoofed source: the victim.
- Traceback looks for the entry interface, with NetFlow, ACLs or backscatter.
- A destination black hole saves the network, not the victim; scrubbing keeps the service.
