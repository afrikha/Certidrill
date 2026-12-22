Correlation makes the Secure Firewall Management Center react to events by itself. You describe a situation (an event with certain properties, a host that breaks a baseline, traffic that leaves its usual pattern) and the response to launch. The exam tests the pieces and their order: what a rule can be based on, how to stop it from firing a hundred times, the difference between a correlation rule and a compliance allow list, and why a traffic profile triggers nothing in its first days.

<!-- section: building-blocks | objectives: 2.3.3 -->
## The building blocks

| Piece | Role |
| --- | --- |
| **Correlation rule** | Describes an event and conditions; generates a **correlation event** when it triggers |
| **Compliance allow list** | Describes what hosts may run; generates an **allow list event** when a host stops complying |
| **Traffic profile** | Baseline of normal traffic; a correlation rule can trigger when traffic deviates from it |
| **Response** | An alert or a remediation, alone or in a **response group** |
| **Correlation policy** | Groups rules and allow lists, links them to responses, and is activated or not |

The work always goes in the same order:

1. Create the rules, allow lists and, if needed, traffic profiles.
2. Create the responses: alert responses and remediation instances.
3. Create a correlation policy, add the rules and allow lists, and set priorities.
4. Attach responses to each rule or allow list in the policy.
5. **Activate** the policy.

Correlation runs on the Management Center, on the events it receives. It is not an inline control: the packets that caused the event have already been handled by the access control policy. Processing starts as soon as the policy is activated, and changes to an active policy take effect immediately.

> **Exam trap.** A perfect rule that is in no active correlation policy does nothing. When "the rule never triggers", check first that it was added to a policy and that this policy is active. Then check that the system collects the event at all: connection logging, discovery event logging, licence.

**Priorities** go from 1 to 5. The priority of a rule or allow list overrides the default priority of the policy. A priority is a label for sorting events, not an order of evaluation: when one event triggers several rules, **all** the responses attached to them are launched.

<!-- section: correlation-rules | objectives: 2.3.3 -->
## Correlation rules

Choose the base event first, because it decides which conditions are available.

| Base event | Typical use |
| --- | --- |
| Intrusion event | An attack of high impact against a server group |
| Malware event | Detection by the network, by endpoints, or retrospective |
| Discovery event | A new host or a new server port appears |
| User activity | A login by a given user |
| Host input event | A host attribute or vulnerability was changed by hand or by import (not the *definition* of a user-defined attribute, nor a vulnerability impact qualification) |
| Connection event | Traffic to a country, a port or an application, or of an unusual size |
| Traffic profile change | Volume or rate leaves the learned baseline |
| VPN troubleshooting event | A problem reported on a VPN |

A condition has a category, an operator and a value; conditions are joined with AND or OR. You then add constraints:

| Constraint | What it adds | Not available with |
| --- | --- | --- |
| **Host profile qualification** | The host involved must have certain properties in its profile (operating system, criticality, an application) | Malware events, traffic profile changes, detection of a new IP host |
| **User qualification** | The user involved must have certain properties (name, department) | Traffic profile changes, user activity |
| **Connection tracker** | After the first match, the system watches later connections and triggers only if they reach a count, a volume or a number of hosts in a given time | Malware events, traffic profile changes, VPN troubleshooting events |
| **Snooze period** | After triggering, the rule stays silent for an interval, even if the condition is met again | |
| **Inactive period** | The rule does not trigger during planned windows (daily, weekly, monthly) | |

A host profile qualification can use only what discovery has learned. If host discovery is off for a network, a rule that requires "operating system is Windows" never matches its hosts.

**Connection tracker example.** A security team wants an alert when an external host opens a connection to the DMZ and then opens more than 50 others within five minutes. A plain rule on connection events would trigger on every connection. With a tracker, the first connection starts the counter. The rule triggers as soon as the condition is met; if the five minutes pass first, no correlation event is generated. You can also ask the system to decide only at the end of the interval.

```text
Rule: DMZ-Connection-Burst
Base event            A connection event occurs
Condition             Initiator IP is not in 10.0.0.0/8
                      AND Responder IP is in 192.0.2.0/24
Connection tracker    Same initiator, Number of Connections > 50
                      within 5 minutes
Snooze                30 minutes
Response in policy    Email alert to the SOC
```

| Need | Constraint |
| --- | --- |
| One alert instead of hundreds for the same scan | Snooze period |
| No alert during the Sunday backup | Inactive period |
| Alert only if the target runs a given operating system | Host profile qualification |
| Alert only after more than 500 MB in ten minutes | Connection tracker |
| Alert only for members of the finance department | User qualification |

> **Exam trap.** Snooze and inactive periods look alike. **Snooze** starts when the rule triggers and limits repetition. An **inactive period** follows the calendar, whether the rule has triggered or not. An interval of 0 removes a snooze.

You can create a rule without the licence of the feature it uses, but it does not trigger. Very complex rules on very frequent events (connections above all) can slow the Management Center down.

<!-- section: allow-lists | objectives: 2.3.3 -->
## Compliance allow lists

An allow list turns the question around: instead of describing the bad event, you describe the **permitted** state of hosts. Everything else is a violation. It has two parts.

**Targets** say which hosts are evaluated: addresses or ranges, refined by host attribute or VLAN, with possible exclusions. **Host profiles** say what the targets may run:

| Host profile | Meaning |
| --- | --- |
| **Global** | What is allowed on every target, whatever its operating system; each list has exactly one |
| **Operating system-specific** | Allows that operating system, and what may run on it; belongs to one list |
| **Shared** | Same idea, reusable in several lists; editing it changes every list that uses it |
| **Built-in** | Shared profiles supplied with the system; can be reset to factory defaults |

An operating system that has no profile is not allowed: creating a profile is how you permit it. When you add a target, you can **survey the network**: the system reads the network map and creates one profile per detected operating system, allowing everything it found there. Prune the result, or today's bad habits become the baseline. A default allow list with settings recommended by Cisco Talos is also provided; it targets all monitored hosts.

Each list adds a host attribute with one of three values:

| Value | The host... |
| --- | --- |
| **Compliant** | Is a valid target and respects the list |
| **Non-Compliant** | Is a valid target and violates it |
| **Not Evaluated** | Is not a target, is still being evaluated, or is not known well enough |

Evaluation starts when the list joins an active correlation policy. After that, the system evaluates a host again when its operating system changes, a server port opens or closes, a server changes, a new client, web application or protocol appears, or a jailbroken mobile device is detected.

> **Exam trap.** The **initial** evaluation marks hosts Non-Compliant but generates **no allow list events** for them, so no response is launched. The same is true when you save changes to a list in use, or to a shared host profile that it uses. Events come only when a host *goes out of* compliance later. To find the hosts that were already bad, look at the host attribute or the violations, not at your alerts.

Allow lists rely on network discovery: hosts and applications must be discovered on the target networks. When information is partial, the system does not record a violation: a host whose operating system is not identified yet stays compliant. ARP, IP, TCP and UDP are always permitted.

<!-- section: traffic-profiles | objectives: 2.3.3 -->
## Traffic profiles

A traffic profile is a statistical picture of connection data over a **profiling time window (PTW)**. Conditions and a host profile qualification can limit it to part of the traffic, for example connections to one server farm.

| Setting | Default | Range or advice |
| --- | --- | --- |
| Profiling time window | One week | From one hour to several weeks |
| Sampling rate | Five minutes | Up to one hour |
| Data points | 2,016 with the two defaults | At least 100 recommended: with one-hour samples, a window of more than four days |
| Inactive periods | None | Data is collected but not used in the statistics, for example during nightly backups |

The profile needs **end-of-connection** events logged to the Management Center database: only the end of a connection gives its duration and volume. An access control rule that logs only the beginning of connections, or sends its log only to a syslog server, starves the profile.

After activation, the profile **learns for the length of its PTW**. Rules written against it are evaluated only when this period is over. Deactivating a profile deletes its data, so reactivating it starts a new learning period. While a profile is active, only its name and description can be changed.

A correlation rule based on a traffic profile change compares current traffic with the profile. It can use:

- **Raw values**: more than a given number of connections or bytes.
- **Standard deviations** from the mean: for example, three standard deviations above, which adapts to the normal variation of the site. To detect drops as well as rises, the rule needs an upper and a lower limit.
- **Velocity data**: the rate of change between data points, to catch a sudden rise rather than a high level.

<!-- section: responses | objectives: 2.3.3 -->
## Responses: alerts and remediations

| Response | Effect |
| --- | --- |
| Alert response | Sends email, SNMP, syslog or webhook messages from the Management Center |
| Nmap scan | Scans the host to refresh its operating system and servers |
| Set attribute value | Writes a host attribute on a host involved in the event, for example to tag a suspect; one remediation per value |
| Cisco IOS null route | Adds a null route on a router, by Telnet with level 15 access. Four types: **Block Source**, **Block Destination**, and the **Network** version of each, which takes a mask and blocks the whole range |
| Cisco ISE Adaptive Network Control (ANC) | Applies or clears an ANC policy in ISE, for example quarantine (chapter 43) |

An email alert needs a mail relay host in the system configuration. A remediation is always configured in an **instance** of its module: one instance per router, for example. Each run produces a **remediation status event** with the result, which is the first place to look when nothing happened on the router.

Limits that decide questions:

- The null route drops traffic sent **to** the address, not traffic that comes from it. It has no timeout: someone must remove the route on the router.
- An Nmap remediation is not launched for a **traffic profile change**. More generally, avoid Nmap as a response to frequent events: scans take time and resources.
- Do not use a remediation based on the **destination** with discovery or host input events: these events concern the source host.
- ISE-PIC, the passive identity version of ISE, cannot run the ISE remediations: a full ISE is needed.

A **response group** launches several responses together, such as an email and a quarantine. A deactivated group launches nothing.

> **Exam tip.** Translate the requirement word by word. "When a server starts listening on a new port" is a discovery event. "Any workstation that runs something not on our approved list" is a compliance allow list. "Traffic far above normal" is a traffic profile plus a rule on its change. "Isolate the infected laptop automatically" is a malware or intrusion rule with an ISE ANC remediation.

<!-- section: key-points -->
## Key points

- Rules and allow lists work only inside an **active** correlation policy; changes to it are immediate.
- Eight base event types: intrusion, malware, discovery, user activity, host input, connection, traffic profile change, VPN troubleshooting.
- Host profile qualification is not available for malware events, traffic profile changes or new IP hosts; connection trackers are not available for malware, traffic profile and VPN troubleshooting events.
- Snooze limits repetition after a trigger; inactive periods follow a schedule.
- Allow list = permitted operating systems, applications and protocols for target hosts; values Compliant, Non-Compliant, Not Evaluated.
- The first evaluation of an allow list creates no events; only later changes do.
- Traffic profile: one-week window and five-minute samples by default, end-of-connection logging to the Management Center, no trigger before the learning period ends.
- Responses: alerts and remediations (Nmap, set attribute, IOS null route, ISE ANC), configured in instances, with a remediation status event for each run.
