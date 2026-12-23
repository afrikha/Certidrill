A bank buys two services from the same provider: ordinary VPN traffic, and a trading application that needs the lowest delay. Both leave PE1 for PE2. The IGP has only one answer to "how do I reach PE2?", the path with the lowest metric. An **SR policy** gives another answer to the traffic that needs it. This chapter describes what a policy contains, how traffic enters it, and when a central computer, the **PCE**, computes the path instead of the router.

```text
PE1 --10-- P1 --10-- PE2       fiber along the coast:   9 ms + 9 ms
  \                  /
   20              20          direct fiber:            3 ms + 3 ms
     \            /
      ---- P2 ----
```

The loopbacks are 10.0.0.1 (PE1), 10.0.0.2 (P1), 10.0.0.3 (P2) and 10.0.0.4 (PE2). The SID index is the last number, with the default SRGB.

<!-- section: policy-anatomy | objectives: 3.3.3 -->
## The anatomy of an SR policy

RFC 9256 identifies an SR policy by three values:

| Value | Role | Example |
| --- | --- | --- |
| **Headend** | The router where the policy exists | PE1 |
| **Color** | A number that stands for an intention, such as "low delay" | 100 |
| **Endpoint** | The destination of the policy | 10.0.0.4 |

On PE1, color and endpoint are enough. Color 100 to PE2 and color 200 to PE2 are two policies. The number itself has no built-in meaning: the provider decides that 100 is "low delay".

A policy contains one or several **candidate paths**, and each one leads to one or several **segment lists**:

```text
SR policy: color 100, endpoint 10.0.0.4
  candidate path, preference 200: dynamic, lowest delay
      segment list 16003, 16004
  candidate path, preference 100: explicit
      segment list 16002, 16004
```

| Rule | Consequence |
| --- | --- |
| The **valid** candidate path with the **highest** preference is active | 200 wins against 100 while it is valid |
| Only the active candidate path carries the traffic | The other one waits; it doesn't share the load |
| Several segment lists **inside** the active path share the traffic by weight | Weights 3 and 1 give 75% and 25% of the flows |
| If the active path becomes invalid, the next one takes over | A dynamic path can be backed up by an explicit one |

A candidate path can come from the configuration, from PCEP (seen below) or from BGP. Preference is compared first, whatever the source.

The headend doesn't compute an explicit list, but checks it. By RFC 9256, the list is invalid if, for example, it is empty, its weight is 0, or the headend can't reach its first segment.

**The binding SID.** Each policy has a label that stands for it, the **binding SID**. A packet that arrives at the headend with this label enters the policy. Another router can thus use the whole path with one label, and doesn't notice when the path behind it changes.

> **Exam trap.** The state of an SR policy is on the headend only. P2 has no trace of it: it sees packets with ordinary segments. An RSVP-TE tunnel, on the contrary, exists on each router that it crosses.

<!-- section: explicit-dynamic | objectives: 3.3.3 -->
## Explicit or dynamic path

| | Explicit | Dynamic |
| --- | --- | --- |
| The operator gives | The list of segments | An objective and constraints |
| Who finds the list | The operator, or an external tool | The headend, or a PCE |
| When the topology changes | The list stays the same; it becomes invalid if it can't be used | The path is computed again |
| Suits | A path that must be exactly this one | An intention: "the lowest delay" |

The **objective** says what to minimize: the IGP metric, the TE metric or the delay. The **constraints** remove links before the calculation: avoid an affinity (a link color, as in chapter 33), stay under a limit, stay away from another path.

In our network:

| Objective from PE1 to PE2 | PE1–P1–PE2 | PE1–P2–PE2 | Chosen |
| --- | --- | --- | --- |
| IGP metric | 10 + 10 = 20 | 20 + 20 = 40 | Through P1 |
| Delay | 9 + 9 = 18 ms | 3 + 3 = 6 ms | Through P2 |

The headend then translates the path into segments. The list is 16003, 16004: "go to P2, then to PE2". This list is right, because the shortest path from PE1 to P2 is the direct link (20 against 10 + 10 + 20 = 40), and so is the one from P2 to PE2.

The dynamic calculation needs a topology database with the segments, the TE attributes and the delays. The IGP feeds it.

> **Exam trap.** "Lowest delay" doesn't mean "lowest IGP metric". The delay is another attribute of the link, measured and announced separately.

<!-- section: steering | objectives: 3.3.3 -->
## How traffic enters the policy

A policy that is up attracts nothing by itself, just like a TE tunnel. The usual method is **automated steering**, based on the color:

1. PE2 announces the prefix of the trading application, 203.0.113.0/24, in BGP. It attaches the **color extended community** 100.
2. PE1 receives the route: color 100, next hop 10.0.0.4.
3. PE1 looks for a policy with the **same color** and an **endpoint equal to the next hop**. It finds one, and sends the traffic of this prefix into it.

| Route received by PE1 | Policy on PE1 | Path of the traffic |
| --- | --- | --- |
| Color 100, next hop 10.0.0.4 | Color 100, endpoint 10.0.0.4 | The policy, through P2 |
| No color, next hop 10.0.0.4 | Same | The IGP path, through P1 |
| Color 200, next hop 10.0.0.4 | Same | The IGP path: no policy has color 200 |
| Color 100, next hop 10.0.0.5 | Same | The IGP path to 10.0.0.5: the endpoint differs |

The ordinary VPN of the bank simply has no color. No access list is needed on PE1, and the choice is made for each prefix.

**Per-flow steering.** A color gives one treatment to a whole route. If voice and backup traffic go to the same prefix, the headend classifies the packets at the ingress, and each **forwarding class** leads to its own policy.

**On-demand next hop (ODN).** With 200 PEs and three intentions, a manual policy for each pair would be endless. With ODN, the headend holds one **template per color**. When a route arrives with color 100 and a new next hop, PE1 creates the policy for this next hop. When no route needs it any more, PE1 removes it.

**If no candidate path is valid**, the policy goes down, and by default the traffic returns to the IGP path. The operator can choose to drop it instead, for a service that must never use another path.

> **Exam tip.** Keep the two functions apart. ODN **creates** the policy; automated steering **puts the traffic** in it. Automated steering also works with a policy configured by hand.

<!-- section: te-compared | objectives: 3.3.3 -->
## SR policy or RSVP-TE tunnel

| | RSVP-TE tunnel | SR policy |
| --- | --- | --- |
| Path written in | The state of each router of the path | The packet, as a segment list |
| Signaling along the path | Path and Resv, with refreshes | None |
| Equal-cost paths | One tunnel, one path | A node SID uses all of them |
| Bandwidth reservation by the routers | Yes, at each hop | No: a central controller must keep the account |
| Usual steering | Static route or autoroute | BGP color |
| Protection against a failure | Backup tunnels | TI-LFA on each router (chapter 36) |

When a requirement says "each router of the path must reserve bandwidth", RSVP-TE is the answer. When it says "no state in the core" or "a path for each customer route", the answer is an SR policy.

<!-- section: pce-pcc-roles | objectives: 3.3.5 -->
## PCE and PCC: who computes, who installs

A headend computes well what it sees. It doesn't see another IGP domain, nor the paths of the other headends. A **path computation element** (PCE) does.

| Element | Role |
| --- | --- |
| **PCE** | Computes paths from a database of the topology. Cisco's is the **SR-PCE**, a function of IOS XR |
| **PCC**, path computation client | The headend. It asks for paths, and **installs** them |
| **PCEP** (RFC 5440) | The protocol between them, client and server over TCP, port 4189 |
| **IGP or BGP-LS** | How the PCE learns the topology: as a member of the IGP, or by BGP link state from a router of each domain |

The PCE isn't on the path of the packets. It computes, and the PCC pushes the labels.

> **Exam trap.** PCEP carries requests, reports and paths. It doesn't bring the topology to the PCE. If the PCEP session is up and the PCE finds no path across two domains, look at BGP-LS.

**Where can the PCE be?** RFC 4655 describes several architectures:

| Architecture | Description |
| --- | --- |
| Composite | The router contains its own PCE: the headend computes alone |
| External | The headend asks a PCE that is another machine |
| Multiple PCEs | Each PCE computes a part of the path. They can also talk to each other |

<!-- section: stateless-stateful | objectives: 3.3.5 -->
## Stateless, stateful, and who decides

A **stateless** PCE answers a question and keeps nothing. A **stateful** PCE (RFC 8231) also knows the paths that are in use, because the PCCs report them. So it can coordinate them: two paths that share no link, from two different headends, or a new distribution of the traffic. The SR-PCE is stateful.

| Mode | Who creates the policy | Exchange |
| --- | --- | --- |
| **Request** | The PCC | PCReq: "a path to PE2, lowest delay". PCRep: the path |
| **Delegation** | The PCC, which lends control of the path | PCRpt: "here is my path, you may change it". PCUpd: the PCE changes it |
| **PCE-initiated** (RFC 8281) | The PCE | PCInitiate: "create this path". PCRpt: the PCC confirms and reports its state |

The words to recognize:

- **Report** (PCRpt) always goes from the PCC to the PCE.
- **Update** (PCUpd) goes from the PCE to the PCC, for a delegated path only.
- **Delegation** is a loan. The PCC can revoke it, except for a policy that the PCE created, while the session is up (RFC 8281).
- **Initiate** (PCInitiate) suits an application that asks the controller for a path, without any policy configured on the router.

Update and initiation are two separate **capabilities**, announced when the PCEP session opens. The PCE can create policies only on a PCC that announced the second one.

**When the PCE fails.** The paths already installed don't depend on it at each packet, so traffic continues. The PCC waits for a time, then can delegate its paths to a second PCE. For this reason, a provider deploys at least two, which exchange their states.

| Requirement | Choice |
| --- | --- |
| Lowest delay inside one IGP area | The headend computes alone |
| A path across several IGP domains | PCE, with the topology by BGP-LS |
| Two paths without a common link, from two different headends | Stateful PCE |
| An application must create paths by itself | PCE-initiated policies |

<!-- section: key-points -->
## Key points

- An SR policy is headend, color, endpoint. It exists on the headend only.
- The valid candidate path with the highest preference carries the traffic; weights share it between the segment lists of this path.
- Explicit: you give the list. Dynamic: you give the objective and the constraints.
- Automated steering: color of the BGP route = color of the policy, **and** next hop = endpoint. Otherwise, the IGP path.
- ODN creates policies from a template for each color.
- The PCE computes, the PCC installs. PCEP carries the exchange; the IGP or BGP-LS brings the topology.
- PCRpt: PCC to PCE. PCUpd and PCInitiate: PCE to PCC. The PCC can take back the delegation of its own policies.
