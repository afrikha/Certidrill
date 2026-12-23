"Put a firewall in front" isn't a design. A traditional firewall, a next-generation firewall, an intrusion prevention system and a web application firewall read different things in the same packet, so they stop different attacks. This chapter compares what each one reads, what it misses and how it fails. The firewalls that run on each server or in the network fabric are in chapter 111. The choice from a table of real flows is in chapter 21, and the point where TLS ends in chapter 22.

<!-- section: what-each-reads | objectives: 1.5.1, 1.5.2 -->
## What each one reads

| Technology | Reads | Stops | Doesn't stop |
|---|---|---|---|
| **Traditional (stateful) firewall** | Addresses, ports, state of the connection | Flows that no rule allows; packets that belong to no known connection | An attack inside an allowed flow; another application on an allowed port |
| **Next-generation firewall (NGFW)** | The same, plus application, user, content, and an integrated IPS | A forbidden application on port 443; known exploits | Content it can't decrypt; traffic that doesn't cross it |
| **IPS** (inline) | Content, against signatures, protocol rules or a normal profile | Exploits that it recognizes | New attacks without a matching signature or anomaly |
| **IDS** (on a copy) | The same content | Nothing reliably: it **detects and alerts** | The attack itself |
| **Web application firewall (WAF)** | HTTP requests and responses: URL, headers, parameters, body | Injection, cross-site scripting, abnormal requests to a site or an API | Anything that isn't web traffic; a permitted request made by the wrong person |

"Only the application tier may reach the database port" needs a stateful rule. "Employees may use the approved file sharing service, not the others" needs application recognition. "Block SQL injection in the booking form" needs a reading of the parameters.

> **Exam trap.** The newest technology isn't always the answer. If a stem gives fixed addresses, one port, a very high rate and **no** content requirement, stateful filtering meets it. Deep inspection adds delay and cost.

<!-- section: traditional-nextgen | objectives: 1.5.1 -->
## Traditional or next-generation firewall

A stateful firewall decides on five values (two addresses, two ports, the protocol) and follows the connection. Cisco describes the [next-generation firewall](https://www.cisco.com/site/us/en/learn/topics/security/what-is-a-next-generation-firewall.html) as the same functions combined with application awareness, user identity, intrusion prevention and threat intelligence.

| Requirement in the stem | Traditional | Next-generation |
|---|---|---|
| Separate two zones by address and port | Yes | Yes, more than needed |
| Rule by user group, not by address | No | Yes, with an identity source |
| Allow one web application and refuse another, both on 443 | No | Yes |
| Block known exploits between two zones | No | Yes, with its IPS |
| Few milliseconds of delay allowed on a bulk replication flow | Good fit | Only with a precise exception from inspection |
| See inside TLS | No | Only if decryption is designed, allowed and sized (chapter 22) |

What the next-generation firewall depends on:

- **The path.** Two servers in the same subnet exchange traffic that it never sees.
- **Identity.** If the source of user names fails, rules by user no longer match. Decide what happens then: refuse, or fall back to a restricted rule by address.
- **Capacity.** Throughput with all inspections and decryption is lower than with simple filtering. Size it from the figure given **with** the functions that the design enables.
- **Policy.** NIST's [firewall guide](https://csrc.nist.gov/pubs/sp/800/41/r1/final) (SP 800-41) recommends blocking all traffic, in both directions, with exceptions for what is needed. A modern firewall with an *allow any* outbound rule protects little. Permit outbound traffic only from your own source addresses (*egress filtering*): packets with a false source address are dropped.

> **Exam trap.** "Port 443 is allowed, so the traffic is web browsing" is a false deduction. Only the recognition of the application confirms it.

<!-- section: ips-ids | objectives: 1.5.1 -->
## IPS or IDS: placement decides

The same engine can prevent or only detect. The difference is where it stands.

| | IPS, inline | IDS, passive |
|---|---|---|
| Sees | The traffic itself, which must cross it | A **copy**, from a tap or a mirror port |
| On an attack | Can drop it before it arrives | Raises an alert; the packet has already arrived |
| False positive | Blocks legitimate activity | Produces a useless alert |
| Failure or overload | Cuts the traffic, or lets it pass uninspected | Traffic continues; detection is lost |
| Fits | Internet edge, access to critical servers, a virtual shield before patching | Industrial networks, first weeks of tuning, segments where no interruption is accepted |

NIST's [guide to intrusion detection and prevention](https://csrc.nist.gov/pubs/sp/800/94/final) (SP 800-94) recommends inline sensors when prevention is wanted, and passive ones when it isn't. A passive sensor can try to reset a TCP session, but often too late, and not for UDP. The copy matters too: a mirror port can miss packets on a busy switch. A tap copies all the traffic of a link, but installing it interrupts this link.

**Three limits to announce in the design:**

- **Encryption.** A network sensor can't detect attacks inside encrypted traffic. Place it after decryption, or complete it with a sensor on the host.
- **Accuracy.** Signatures recognize what is known. Detection of anomalies can find new attacks, with more false alerts. Both need tuning and a team that reads the alerts.
- **Asymmetric paths.** A sensor that sees half of a conversation analyzes it badly. On Cisco Secure Firewall, put the interface pairs of both paths in one [inline set](https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/interfaces-settings-ifcs-ips.html).

**Fail open or fail closed?** An inline device needs a decision written before the failure:

| Stated priority | Behavior | Consequence to accept |
|---|---|---|
| "Production must not stop" | **Fail open**: traffic passes | It passes **without inspection**; an attacker may try to provoke this state |
| "Nothing uninspected may enter" | **Fail closed**: traffic stops | An outage, reduced by a second device |

An inspection engine that is *down* and one that is *too busy* can have separate settings: decide both. Without power, no setting acts; only a **hardware bypass** keeps the traffic flowing, uninspected. Redundancy doesn't answer the question: when both units are overloaded, the choice comes back.

**Integrated or dedicated?** Cisco considers that the IPS built into the next-generation firewall is enough in most cases. A separate device needs a reason in the stem, such as "without changing the addressing or the firewall in place".

> **Exam trap.** "Detect attacks in the plant without any risk of stopping it" is an IDS on a copy. An IPS "in alert mode" still stands in the path: its hardware can fail. The reverse is also tested: "block" excludes the IDS.

<!-- section: waf-role | objectives: 1.5.2 -->
## What a web application firewall adds

OWASP describes a [WAF](https://community.owasp.org/Web_Application_Firewall) as an application firewall for HTTP that protects **servers**, whereas a proxy generally protects clients. It can be an appliance, a cloud service or a module on the server, and usually works as a reverse proxy.

It applies two models:

| Model | Principle | Strength | Weakness |
|---|---|---|---|
| **Negative** (block list) | Refuse what looks like a known attack | Quick to deploy on many sites | Variants of the attack may pass |
| **Positive** (allow list) | Accept only what the application expects: type, length, characters | Better protection | Must be written, and changed with the application |

A common design uses the first everywhere, and the second for a few sensitive forms or an API with a precise description.

**Virtual patching.** When a flaw is known and the code can't be corrected quickly, a WAF or IPS rule can block its exploitation. OWASP's [cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Virtual_Patching_Cheat_Sheet.html) insists that the vulnerability **remains**: the rule covers only the traffic inspected and the variants recognized. The correction stays in the plan, with a date.

**What it doesn't protect:**

- **Other protocols.** Mail, DNS, remote administration and database connections need other controls.
- **Authorization in the application.** A logged-in customer who changes an identifier in the request, and reads another customer's order, sends a well-formed request. The application must check the [right to the object](https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/).
- **Traffic that goes around it.** If the servers still accept connections from the whole Internet, the WAF is optional for the attacker. Accept only those that come from it. Look for internal paths too: partners on a VPN, or employees whose DNS gives the internal address.
- **What it can't read or doesn't inspect.** It needs clear text, so TLS ends on it or before it. The inspected size also has a limit: [AWS WAF](https://docs.aws.amazon.com/waf/latest/developerguide/waf-oversize-request-components.html), for example, inspects the start of a large body and forwards it entirely, unless a rule handles oversize requests.

**Deployment.** Count or log first, on real traffic. Correct the false positives, then block. Each new version can create new ones, so the WAF belongs in the application's release process.

> **Exam trap.** The IPS of a next-generation firewall has some web signatures, but it doesn't know the parameters that **this** application expects. The WAF doesn't see an exploit against the file server. "Public web application" and "all internal protocols" in the same stem mean both.

<!-- section: decision-table | objectives: 1.5.1, 1.5.2 -->
## Decision table

| If the stem says | Choose | Because |
|---|---|---|
| Two zones, known addresses and ports, no content requirement | Stateful firewall | Meets it with the least complexity |
| Rules by user and application, at the Internet edge | Next-generation firewall | Ports don't show either |
| Known exploits must be blocked between users and servers | IPS inline, usually in the NGFW | Prevention needs to be in the path |
| Alert only, no added risk of outage | IDS on a copy | Its failure doesn't touch the traffic |
| Public site or web API, injection and abnormal requests | WAF | Reads the request |
| Web flaw known, correction in two months | Virtual patch on the WAF, then the correction | Reduces the exposure, doesn't remove the flaw |
| Mail server reachable from the Internet | Firewall, and an email security service (chapter 13) | A WAF reads web traffic only |
| Two servers of the same subnet | Distributed or host-based firewall (chapter 111) | The network firewall isn't on the path |

At the entry of a public application, the layers complete each other: the network firewall allows 443 toward the WAF only, the WAF reads the requests, and an internal firewall lets the web tier reach only the next tier.

<!-- section: worked-example | objectives: 1.5.1, 1.5.2 -->
## Worked example: a hotel group

```text
R1  Booking site and API: refuse any parameter that the application doesn't expect
R2  Head office: web applications allowed by user group
R3  Known exploits against file and mail servers are blocked, not only reported
R4  Door lock network: attacks are detected; no added device may interrupt it
R5  At head office, traffic must stop rather than pass uninspected
```

| Option | Verdict |
|---|---|
| Stateful firewall at the edge, WAF for the site | Fails R2 and R3: neither user, application nor exploit is recognized outside the web site |
| Next-generation firewall with IPS inline everywhere | Fails R1: signatures aren't the expected parameters. Fails R4: it is in the path |
| WAF, and IDS sensors on every segment | Fails R3: an IDS reports. Fails R2 |
| **WAF for the site; NGFW with IPS at head office and in front of the servers, fail closed, in pairs; IDS on a copy in the door lock network** | **Meets all five** |

**Choice.** The WAF uses the positive model on the booking parameters (R1). The NGFW pair handles R2 and R3, and stops traffic if inspection stops (R5). The sensor on a mirror port meets R4.

**What remains open.** An alert in the door lock network blocks nothing: a team must receive it and have a procedure. The WAF doesn't check that a guest may read a booking: this goes back to the developers. Encrypted traffic at head office is inspected only within the limits set in chapter 22.

**If one requirement changes.** If R4 became "attacks are blocked", a zone firewall with tested redundancy would replace the sensor, and the group would accept the risk of a false positive on the locks.

<!-- section: key-points -->
## Key points

- Stateful: addresses, ports, state. NGFW: also application, user, content and IPS. WAF: web requests.
- IPS is in the path and can block; IDS reads a copy and can't cut the service.
- Decide fail open or fail closed from the stated priority, before the failure.
- Inspection needs the traffic to cross the device, in clear text, in both directions.
- WAF: negative model quickly, positive model for precise protection; count first, block later.
- A virtual patch reduces exposure; the flaw remains.
- A WAF doesn't replace authorization in the application and doesn't cover mail, DNS or administration.
- Close the direct path to the servers behind the WAF.
