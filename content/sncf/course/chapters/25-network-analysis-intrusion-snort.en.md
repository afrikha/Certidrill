Snort is the inspection engine of Threat Defense. Two policies drive it: the **network analysis policy** prepares the traffic (decoding, normalization, protocol inspectors), and the **intrusion policy** looks for attacks in the result. They have similar names, similar base policies, and are attached at different places, which is exactly what questions exploit. This chapter covers the engine, then each policy, then rule tuning. Everything here is Snort 3: from version 7.7, Threat Defense no longer runs Snort 2.

<!-- section: snort-engine | objectives: 2.6.1 -->
## Snort 3 inside Threat Defense

Lina passes a packet to Snort when a policy requires it; Snort inspects it and returns a verdict; Lina forwards or drops. Snort carries out decoding, Security Intelligence, application identification, user and URL conditions, file and intrusion inspection. Intrusion inspection requires the **IPS** license.

| Topic | Snort 2 (history) | Snort 3 |
| --- | --- | --- |
| Process model | Several processes, one packet thread each | One process with several packet threads |
| Memory | Configuration copied for each process | Configuration shared, more memory left for packets |
| Protocol modules | Preprocessors | **Inspectors** |
| Rule updates | SRU | **LSP** (Lightweight Security Package) |
| Rule syntax | Rigid, line escapes | Uniform, free spacing, service rules |
| Rule organization | Categories | **Rule groups** with security levels, including MITRE ATT&CK |

One exception to the process model: on the Secure Firewall 6160 and 6170, Snort 3 runs two processes by default.

**LSP updates** come from Cisco Talos. They bring new and changed intrusion rules, inspector rules and default settings, and can modify every system-provided policy, so they also affect custom policies built on them, even through another custom policy. Affected policies are marked out of date and must be **deployed** again.

**SnortML** runs beside the signature engine. A neural network trained on malicious and normal requests examines HTTP input and gives the probability of an exploit, so it can catch a variant of a known type of attack that no signature describes. It is an inspector (`snort_ml`) with its own intrusion rule, 411:1; enabling the rule also enables the inspector. Which base policies enable it changed between 10.0 and 10.1, so check your policy instead of assuming.

> **Exam trap.** Snort is designed to inspect each flow **once**. If a flow crosses the device twice (another VLAN, a hairpin through a fabric), the second pass can be dropped with `Drop-reason: (stream) Blocked or blacklisted by the stream preprocessor`. The guide's workaround is a prefilter Fastpath rule for one of the passes, not an intrusion rule change.

With **asymmetric routing**, Snort sees one direction only. It still inspects that side, without extra configuration, but with fewer normalizations.

Some changes restart Snort at deployment and interrupt inspection for a short time; changing the total number of network analysis policies in use is one of them.

<!-- section: two-policies | objectives: 2.2.4, 2.4.2 -->
## Two policies, two places

| | Network analysis policy | Intrusion policy |
| --- | --- | --- |
| Question it answers | How is traffic decoded and normalized? | Is this an attack, and what do we do? |
| Contains | Inspector settings | Rule states, groups, recommendations |
| Attached | **Advanced settings** of the access control policy | An access control rule (Allow, Interactive Block) or the default action |
| Selected by | Zone, network, VLAN | The access control rule that matched |
| Paired with | Nothing | A **variable set** |
| Default | **Balanced Security and Connectivity** | The one chosen in the default action |

The device selects the network analysis policy **before** the access control rule, after Security Intelligence and decryption. It therefore cannot depend on the rule, the application or the user. Part of the application-layer preprocessing runs after rule selection, but this does not change how you configure it.

> **Exam trap.** "Use a stricter network analysis policy for the traffic of access control rule 5" is not possible. You select network analysis policies with **network analysis rules**, on zones, networks and VLAN tags only.

Both policies must be consistent: you select them separately, and the system does not coordinate the pair. If an intrusion rule needs an inspector that is disabled in the network analysis policy, the system enables and uses the inspector anyway, while the interface still shows it as disabled. In the other direction, an inspector that finds an anomaly raises an event only if its **inspector rule** is enabled in the intrusion policy; most are disabled by default.

<!-- section: network-analysis-policy | objectives: 2.2.4 -->
## Configuring network analysis

A new access control policy uses one default network analysis policy for all traffic. You have three levels of adjustment:

1. Select another system-provided policy as the **Default Network Analysis Policy**.
2. Create a custom policy on a base policy, change some inspectors, and select it as the default.
3. Add **network analysis rules** that apply different custom policies to different zones, networks or VLANs. Rules are evaluated top-down, first match wins; traffic that matches none uses the default policy. The source zone is the one where the traffic **originates**, and VLAN tags match only on inline sets.

Cisco calls level 3 an advanced task. Use it for a real difference in traffic, for example an industrial zone.

```text
Network analysis rules (FMC1, access control policy CORP)
#  Source zone  Destination zone  Networks       Network analysis policy
1  ot-zone      any               10.20.0.0/16   NAP-OT (Modbus, CIP: ports set)
2  any          any               10.1.30.0/24   NAP-Servers
Default network analysis policy: Balanced Security and Connectivity
```

**Inspectors** come in two kinds:

| Kind | Instances | Examples |
| --- | --- | --- |
| **Singleton** | One; the settings apply to all the traffic of the policy | `arp_spoof`, `rate_filter`, `binder` |
| **Multiton** | Several, each for its own network, port or VLAN | `http_inspect`, `ssh`, `iec104` |

The **binder** inspector decides which inspector handles a flow: its rules are read from top to bottom. The autodetection **wizard** examines the first payload and binds the right inspector, so HTTP on an unusual port still reaches `http_inspect`. Autodetection does not work for `modbus`, `cip`, `s7commplus`, `iec104` and `gtp_inspect`: configure their ports. A new instance of a multiton inspector needs a matching binder rule, or the upload fails.

Settings can be edited in the interface or as **JSON**. When you upload JSON, **Merge** keeps the existing overrides, but the file wins for the inspectors it contains; **Replace** removes all previous overrides. Upload only the settings that you change: every uploaded value, even one equal to the default, becomes an override that no longer follows Talos updates.

> **Exam trap.** The **Detection** inspection mode of the network analysis policy is deprecated since 7.4. Cisco recommends **Prevention**, and the change cannot be reverted. To test an inspector rule, set the rule itself to Alert.

<!-- section: base-policies | objectives: 2.4.2 -->
## Base policies

| Base policy | Security level | Choose it when |
| --- | --- | --- |
| **Connectivity Over Security** | 1 | Availability comes first; only the most critical rules block |
| **Balanced Security and Connectivity** | 2 | The normal starting point |
| **Security Over Connectivity** | 3 | Protection matters more than convenience; legitimate traffic may be affected |
| **Maximum Detection** | 4 | Even more rules; possible performance impact |
| **No Rules Active** | - | You build your own policy, or want no inspection |

System-provided policies are not edited: you create a custom policy **based on** one. Create several if servers and users need different protection, and attach each to its access control rules. Each unique pair of intrusion policy and variable set counts against the device's limit.

An intrusion policy also has an inspection mode. In **Prevention**, a Block rule drops; in **Detection**, it only raises an event. Blocking also requires the device to be inline (routed, transparent or inline set).

<!-- section: rule-actions | objectives: 2.4.2 -->
## Rule actions

| Action | Event | Effect on traffic |
| --- | --- | --- |
| **Alert** | Yes | None |
| **Block** | Yes | Drops the packet **and the rest of the connection** |
| **Drop** | Yes | Drops the matching packet only |
| **Reject** | Yes | Like Block, and sends a TCP reset to both hosts |
| **Rewrite** | Yes | Overwrites content, as the rule's `replace` option says |
| **Pass** | No | Passes the packet without evaluating other rules; custom rules only |
| **Disable** | No | The rule is not evaluated |

> **Exam trap.** In Snort 3, **Drop** is the narrow action and **Block** the wide one. To stop the whole session after a match, choose Block, or Reject when both ends must be told.

<!-- section: groups-overrides-recommendations | objectives: 2.4.2 -->
## Groups, overrides and recommendations

The Snort 3 policy editor shows layers. For the action of one rule, the most specific wins:

```text
Priority  Layer             What you change there
1         Rule Overrides    The action of one rule
2         Recommendations   Actions generated from discovered hosts
3         Group Overrides   Security level of a rule group, or include / exclude it
4         Base Policy       Talos defaults
```

- A **rule group** gathers related rules; one rule can belong to several groups. Raising the security level of a group enables more of its rules without touching the others. Excluding a group removes its rules.
- A **rule override** is not changed by later LSP updates. This is useful, and is also how policies become stale: override only where you have a reason.

**Cisco recommendations** compare the hosts that network discovery found (operating systems, servers, clients) with the vulnerabilities each rule covers. You choose the protected networks and a security level.

| Question | Answer |
| --- | --- |
| What must exist first? | Discovered hosts: a network discovery policy that covers those networks |
| Can it disable rules? | Yes, if you accept it with **Accept Recommendation to Disable Rules** |
| Does it change my rule overrides? | No |
| Does it follow network changes by itself? | No: refresh it manually or schedule the task, then deploy |

> **Exam tip.** "Reduce the rule set to what our servers really run" points to recommendations. "One rule gives false positives" points to a rule override, a suppression or a pass rule.

<!-- section: custom-rules | objectives: 2.4.2 -->
## Custom rules

A rule has a **header** (action and traffic) and a **body** (options). Snort 3 adds **service rules**, whose header names an application protocol instead of addresses and ports:

```text
alert http
(
    msg:"LOCAL request to admin script";
    flow:to_server,established;
    http_uri;
    content:"/admin.php",fast_pattern,nocase;
    classtype:web-application-activity;
    sid:1000001;
    rev:1;
)
```

This rule matches HTTP on **any port**, as long as Snort identified the service.

1. Write the rule in a `.txt` or `.rules` file, with a unique `sid` from **1000000** up, and a valid `classtype`.
2. Upload it into a custom rule group. **Merge** adds rules; **Replace** removes the group's existing ones.
3. Include the group in the intrusion policy and set the rule action: uploaded rules are **disabled** by default.
4. Deploy.

A Snort 3 custom rule cannot be edited in place: set it to Disable, delete it and create it again. Snort 2 custom rules can be converted, but the settings of a Snort 2 network analysis policy must be redone by hand.

<!-- section: tuning | objectives: 2.4.2, 2.6.1 -->
## Variables, thresholds and suppression

Rules use variables such as `$HOME_NET` (protected networks), `$EXTERNAL_NET` and `$HTTP_SERVERS`. Cisco strongly recommends that you adapt the default variable set even with system-provided policies: set `$HOME_NET` to your networks, and define `$EXTERNAL_NET` by excluding `$HOME_NET`. Variables that stay too wide cost performance and create irrelevant events.

| Need | Tool |
| --- | --- |
| The same event floods the console | **Threshold**, by source or destination, for a count and a period. **Limit**: only the first events, up to the count. **Threshold**: one event each time the count is reached. **Both**: one event per period, once the count is reached. A rule has one threshold; a new one replaces it |
| A known scanner triggers a rule | **Suppression** for this source address |
| The rule is irrelevant for everyone | Disable it with a rule override |
| Trusted traffic must not be inspected at all | Trust rule or prefilter Fastpath |
| A slow rule delays packets | **Rule latency threshold**: suspends the rule and related rules for a time |
| One packet takes too long | **Packet latency threshold**: stops the inspection of this packet |

Thresholds and suppression act on **events**: the rule is still evaluated.

When an intrusion event is missing, check in this order: Did the connection match an Allow rule with an intrusion policy? Was it decrypted? Is the rule enabled? Do the variables cover the addresses? Was the policy deployed?

<!-- section: key-points -->
## Key points

- Snort 3: one process, many threads, inspectors, LSP updates, rule groups; Snort 2 ended with 7.6. SnortML adds machine learning detection.
- Network analysis policy: selected before the access control rule, by zone, network and VLAN, in the advanced settings. Intrusion policy: attached to a rule or the default action, with a variable set.
- Singleton inspectors have one instance; multiton several; the binder directs flows and the wizard recognizes most protocols; Modbus and CIP need ports.
- Block stops the connection, Drop only the packet, Reject also resets, Pass is for custom rules.
- Priority: rule override, recommendations, group override, base policy.
- Recommendations need discovered hosts and must be refreshed.
- Custom rules: `sid` from 1000000, disabled after upload, not editable.
- Thresholds and suppression reduce events, not inspection.
