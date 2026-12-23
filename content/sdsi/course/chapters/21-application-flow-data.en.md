Topic 2.1 gives you application and flow data and asks which security solution protects the application. This chapter covers the firewalls: how to read a flow table, what it proves and what it hides, and how each line leads to a web application firewall, an internal firewall, a host firewall or an egress rule. Chapters 110 and 111 explain what each firewall does. Chapter 22 decides where TLS ends, chapter 23 covers DLP and endpoint controls.

<!-- section: flow-data-sources | objectives: 2.1.1 -->
## What flow data tells you, and what it doesn't

A **flow record** summarizes a communication: source and destination addresses, protocol, ports, packets, bytes, start and end time. Routers, switches and firewalls export it with NetFlow or IPFIX; cloud platforms write flow logs. **Application data** adds what the session carries: the application recognized, the server name, the URL, the user, the process.

| Question | Flow record | Extra data needed |
| --- | --- | --- |
| Who talks to whom, on which port, how much, when? | Yes | None |
| Which application is it really? | No: the port is only a hint | Application recognition by a next-generation firewall, or the process name from an agent |
| Which user? | No, only an address | Identity from a login or an agent |
| Was the web request an attack? | No | Inspection of the decrypted request |
| Did the file contain customer records? | No, only its size | Content inspection (chapter 23) |
| Is this flow legitimate? | No | The owner of the application |

[NIST SP 800-41](https://csrc.nist.gov/pubs/sp/800/41/r1/final) gives the classic example of the second line: instant messaging over port 80. A rule based on the port allows it; a firewall that analyzes the application can refuse it.

Encryption hides content, not flow. Addresses, ports, volumes and times stay visible, so flow data keeps its value when decryption is forbidden.

> **Exam trap.** Flow data **detects**; it doesn't block. A tool that learns normal behavior and raises an alert, such as Cisco Secure Network Analytics, meets "find servers that behave differently". "Prevent" needs an enforcement point: a firewall, an agent or a cloud rule.

<!-- section: blind-spots | objectives: 2.1.1 -->
## Blind spots to check before you design

A rule built on incomplete data blocks something useful or leaves a path open. Check five points:

- **Where was it collected?** A router reports only what crosses it. Two servers of the same subnet can exchange data that no router sees. Cloud flow logs have gaps too: [AWS](https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-limitations.html) doesn't log queries of instances to the Amazon DNS server, nor traffic between two pods that share a network interface.
- **Who opened the connection?** Exporters can write one record per direction. The larger byte count doesn't show the client: a download sends more bytes **to** the client. Pair the two records and find the initiator before you write "allow A to B".
- **Is the address real?** Behind a load balancer, a proxy or address translation, the record shows the address of the intermediary, not that of the user.
- **Was it sampled?** With sampling, some packets aren't observed, so a short flow may be missing. Absence in the table isn't proof of absence.
- **How long was the period?** Two weeks don't show the annual closing or the disaster recovery test.

The method: **observe, validate, then lock down**. [NIST SP 800-207A](https://csrc.nist.gov/pubs/sp/800/207/a/final) describes it for services: build a view of the requests made today, then write the precise policy from it. The middle step matters. An intruder's traffic is in the table too, and "everything we saw" would authorize it.

> **Exam trap.** "Generate the allow list from the last 30 days and enforce it tonight" skips the validation. The next step is a review with the application owner, then a period in monitoring mode, then enforcement.

<!-- section: read-the-table | objectives: 2.1.1 -->
## Reading a table line by line

An order application has a web tier, an application tier and a database. The web tier is a pair of reverse proxies in one subnet. The table joins flow records and application recognition over 30 days.

```text
No  Client (initiator)      Server                   Port  Application  GB to server  GB to client
1   Internet                Web tier                 443   HTTPS        210           4600
2   Web tier                Application tier         8443  HTTPS        190           1900
3   Application tier        Database                 5432  PostgreSQL   40            900
4   Finance workstations    Database                 5432  PostgreSQL   1             60
5   Web server 1            Web server 2             22    SSH          0.2           0.2
6   Database                198.51.100.40 (unknown)  443   TLS          75            1
7   Application tier        Payment partner          443   HTTPS        6             2
```

**Line 1: anyone on the internet, web traffic.** The port must stay open, so a rule on addresses and ports can't separate a customer from an attacker. Requests must be read: a **web application firewall**, placed where the traffic is in clear text, with a network firewall that allows 443 only.

**Lines 2 and 3: expected flows between tiers.** An **internal firewall** between zones allows these two flows and denies the rest. Line 3 isn't web traffic, so a WAF is the wrong tool; a next-generation firewall can check that port 5432 really carries the database protocol, if that traffic is readable.

**Line 4: users directly on the database.** This path avoids the application and all its checks. The best design removes it: a reporting service or a read-only copy. If the business needs it, allow named users to that one database and log their access.

**Line 5: administration between two neighbors.** Both servers are in the same subnet, so the traffic doesn't cross the internal firewall. Only a **host-based or distributed firewall** can refuse it. Administration should come from the management network (chapter 19).

**Line 6: the database opens connections to the internet.** The direction is the clue. A database answers; it has no stated reason to call an unknown address and send 75 GB, about 2.5 GB a day. Two actions: treat it as a possible **exfiltration** and investigate (chapter 31), and change the design so that the database zone has **no outbound path** by default.

**Line 7: a known external service.** Allow this destination only, from the application tier only. An egress rule to "any on 443" would also carry line 6.

**A path that the table doesn't show: DNS.** A server without any direct connection to the internet can hide data in the names that it asks the internal resolver, which queries the internet for it. The sign is a huge number of queries under one unknown domain. [Filter the names](https://attack.mitre.org/mitigations/M1037/) on the resolver: it answers only those that the zone needs.

> **Exam trap.** Line 6 uses port 443 and the application name is "TLS". Neither makes it safe. Unknown destination, unusual initiator and volume decide, not the port.

<!-- section: evidence-to-solution | objectives: 2.1.1 -->
## From evidence to solution

| What the data shows | Solution | What it doesn't protect | Failure mode |
| --- | --- | --- | --- |
| Internet clients, HTTP or HTTPS, attacks in the requests | **Web application firewall** | Protocols other than web; logic errors that look like normal requests | Rules too strict block customers; requests larger than the inspected size may pass |
| Few known addresses, simple protocol, nothing to inspect | **Stateful firewall** | Attacks inside an allowed flow | Broad rules accumulate |
| Unexpected application on an allowed port, known exploits | **Next-generation firewall with IPS** | Encrypted content that isn't decrypted | An inline device that stops can cut the service |
| Traffic between zones that a router or gateway sees | **Internal segmentation firewall** | Servers inside the same zone | Inner rules that rely on the outer firewall become wrong when it changes |
| Traffic between servers of one subnet, or workloads that move | **Distributed or host-based firewall** | A host where the attacker is administrator: the host firewall can be disabled | Agent missing or stopped |
| A server that opens connections outward | **Egress allow list** at a firewall or proxy | Theft through an allowed destination | Forgotten update servers stop working |
| An internet link full of attack traffic | **[Filtering upstream](https://attack.mitre.org/techniques/T1498/)**, by the provider or a mitigation service | Attacks inside a few normal requests | A firewall behind the full link acts too late |
| Odd volumes or times, no permission to block | **Flow analytics** | Nothing is blocked | Alerts without a team to read them |

Two answers often compete:

- **WAF or IPS?** The WAF is specialized in web requests and stands in front of web servers. The IPS covers many protocols with signatures. If the stem says "SQL injection and cross-site scripting in the public site", take the WAF. If it says "known exploits against file servers and mail servers", take the IPS.
- **Network or host firewall?** Ask whether the traffic crosses the network firewall. If it doesn't, no rule there can help. If you may not install agents, for example on a vendor's appliance, move the system to its own zone.

<!-- section: next-change | objectives: 2.1.1 -->
## When the data changes, so does the design

A stem can also give an existing design and new flow data. Look for the line that contradicts the design:

| New data | Contradiction | Change |
| --- | --- | --- |
| Internet addresses reach the web servers without passing through the WAF | The WAF protects only traffic that crosses it | Accept connections from the WAF only. If other customers share a cloud WAF, its addresses don't prove that the request crossed **your** rules: also require, if the service allows it, [a client certificate](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-mtls-authentication.html) installed in your account only |
| Attacks target a form that nobody uses any more | It has no business reason | [Remove it](https://cheatsheetseries.owasp.org/cheatsheets/Attack_Surface_Analysis_Cheat_Sheet.html) instead of filtering it |
| Public traffic moves to an API used by partners | The rules were written for a web site with browsers | Inspection adapted to APIs, and authentication of the calling partner |
| 90 % of internal traffic is now between containers | The internal firewall sees only a small part | Segmentation at the workload (chapters 24 and 25) |
| A nightly backup of 8 TB crosses the IPS | Capacity spent on a known, trusted flow | Precise exception for the two addresses and the port, after a risk decision |

The backup line needs care. An exception saves capacity, but whatever uses the same addresses and port will pass without inspection too. Keep it narrow and record who accepted the risk.

<!-- section: worked-example | objectives: 2.1.1 -->
## Worked example: an online pharmacy

**Requirements.**

- **R1.** Block injection attacks against the public site before they reach the servers.
- **R2.** If one web server is compromised, it must not reach the other servers of its subnet.
- **R3.** The database answers the application tier only.
- **R4.** No server sends data to a destination that isn't approved.
- **R5.** The label printing system, a sealed appliance of a supplier, accepts no added software.

**Flow data.** The three web servers share a subnet and exchange SSH. The label system talks to the application tier on one port and to its supplier on 443. Its own subnet contains nothing else.

| Option | Result |
| --- | --- |
| A. Larger next-generation firewall at the internet edge, with IPS | Internal traffic never crosses it: **fails R2 and R3** |
| B. WAF in front of the site and flow analytics on all segments | R1 is met. Analytics only alerts: **fails R2, R3 and R4**, which require a refusal |
| C. Host firewalls on every server, managed centrally | R2 and R3 are met. **Fails R5**, and address and port rules don't recognize an injection: **fails R1** |
| **D. WAF, host firewalls on the servers, and a zone firewall around the label system with an egress allow list for all zones** | **Meets the five** |

**Choice: D.** The WAF reads the requests (R1). Host firewalls separate neighbors and protect the database (R2, R3). The zone firewall allows the label system its two flows without touching it (R5), and every zone reaches approved destinations only (R4).

**What remains open.** Data can still leave through an approved destination, and a stolen customer account looks normal to the WAF. An attacker who becomes administrator of a server can stop its host firewall, but the egress list on the zone firewall stays: the two barriers are different.

**Order of work.** Collect flows long enough to include the monthly stock report; validate them with the owners; monitor what the rules would block; enforce the egress list and the database rule first, because they close the most serious paths.

<!-- section: key-points -->
## Key points

- A flow record gives addresses, ports, volumes and times. It gives neither the content nor the user, and the port is only a hint of the application.
- Look at the initiator first. A database that opens connections to the internet is an incident to investigate and an egress rule to add.
- Check the collection point, sampling, translated addresses and the length of the period before you write rules.
- Observe, validate with the owner, monitor, then enforce. What was seen isn't always legitimate.
- Public web requests: WAF. Unexpected applications and known exploits: next-generation firewall with IPS. Between zones: internal firewall. Same subnet: host-based or distributed firewall.
- Flow analytics detects; it doesn't block. A full internet link needs filtering upstream.
- A control protects only the traffic that crosses it: close the paths around it.
