On Cisco Secure Firewall Threat Defense (FTD), managed by the Secure Firewall Management Center (FMC), one access control policy ties together everything topic 2.8 names: access control rules, application visibility and control (AVC), URL filtering, malware protection through file policies, and intrusion prevention through intrusion policies. SCOR questions describe a policy or an event and ask why traffic was allowed, blocked or never inspected. The answer almost always comes from the order of processing and from the action that matched. Facts here follow the FMC 10.0 device configuration guide.

<!-- section: processing-order | objectives: 2.8.1 -->
## The order of traffic handling

| Stage | What it does | What it can do to the connection |
| --- | --- | --- |
| 1. Prefilter policy | Early handling on outer Layer 3 and Layer 4 headers | Fastpath (no further inspection), Block, or Analyze (continue) |
| 2. Security Intelligence | Reputation block lists for IP addresses, URLs and, through a DNS policy, domain names | Block, or log only (monitor-only) |
| 3. Decryption policy | Decides which TLS sessions to decrypt, before the access control rules see them | Decrypt (Resign, Replace Cert, Known Key), Do Not Decrypt, Block |
| 4. Access control rules | Top-down, first match | Allow (with intrusion and file inspection), Trust, Monitor, Block, Interactive Block |
| 5. Default action | Traffic that matched no rule | Block all, Trust all, Intrusion Prevention, Network Discovery Only |

Deep inspection (intrusion and file policies) happens only on traffic that an **Allow** or a bypassed **Interactive Block** rule passes, or that the default action passes with an intrusion policy. By default, the system disables intrusion and file inspection of **encrypted payloads**: traffic left encrypted (no decryption rule, or Do Not Decrypt) is matched on what is visible, not inspected inside. Because decryption is evaluated before the access control rules, a **Trust** rule does not stop a session from being decrypted: to exempt a flow from decryption, use a Do Not Decrypt rule in the decryption policy.

> **Exam trap.** Traffic fastpathed by the prefilter policy skips Security Intelligence, decryption, access control rules, intrusion and file inspection: a Fastpath rule placed for "performance" can silently exempt a malicious host from every later check.

<!-- section: prefilter | objectives: 2.8.1 -->
## Prefilter policy

The prefilter policy is the first stage of access control and uses outer headers only. Its rule actions are **Fastpath** (exempt from all further inspection and control), **Block** (drop without further inspection) and **Analyze** (hand the connection to the rest of access control).

| Rule type | Matches | Notes |
| --- | --- | --- |
| Tunnel rule | Plain-text, passthrough tunnels: GRE, IP-in-IP, IPv6-in-IP, Teredo | Bidirectional by default; can **rezone** the tunnel into a tunnel zone so later rules see the inner traffic per tunnel |
| Prefilter rule | Any other connection that benefits from early handling, on interfaces, networks, VLAN tags and ports | Unidirectional: source-to-destination only |

The default prefilter policy only analyzes plain-text tunnels; a new custom prefilter policy starts with the default action **Analyze all tunnel traffic**.

| Choice | Fastpath (prefilter) | Trust (access control rule) |
| --- | --- | --- |
| Evaluated | First, on outer headers | After Security Intelligence and decryption |
| Skips | Everything: Security Intelligence, identity, decryption, rules, intrusion, file, discovery, rate limiting | Intrusion, file and discovery inspection; identity requirements and rate limiting still apply |
| Use for | Trusted high-volume flows such as backups between data centers | Known flows that still need identity or rate limiting |

<!-- section: access-control-rules | objectives: 2.8.1 -->
## Access control rules and the default action

Rules are evaluated **top-down, by ascending rule number**; the first match handles the connection, except **Monitor**, which logs and lets matching continue. Each policy has two system sections, **Mandatory** then **Default**, which can hold custom categories; rule numbers run across them. When a policy inherits from a parent policy, its rules are nested between the parent's Mandatory and Default sections. A rule matches only when **all** its conditions match: security zones, networks, VLAN tags, users, applications, ports, URLs, dynamic attributes, time. Cisco's example: if a rule's application condition names HTTP but not HTTPS, its URL category and reputation conditions do not apply to HTTPS traffic.

| Action | Behavior | Intrusion and file inspection |
| --- | --- | --- |
| Allow | Passes the traffic | Yes, if an intrusion policy and a file policy are attached; order: network discovery, then file inspection, then intrusion inspection |
| Trust | Passes the traffic without deep inspection | No |
| Monitor | Logs, then evaluation continues with the next rules | No (the traffic is not inspected by this rule) |
| Block / Block with reset | Drops (and resets) without further inspection | No |
| Interactive Block / with reset | Shows a warning page; the user may click through, the rule then acts as Allow | Yes, for bypassed traffic |

| Default action | Effect |
| --- | --- |
| Access Control: Block All Traffic | Block without further inspection |
| Access Control: Trust All Traffic | Trust without further inspection |
| Intrusion Prevention: (a policy) | Allow, as long as the intrusion policy passes it; Balanced Security and Connectivity is offered by default |
| Network Discovery Only | Allow, with discovery only |

Logging of connections handled by the default action is **disabled** at first. Specific rules go before general ones; rules with application conditions take longer to match and belong lower in the policy.

> **Exam trap.** A rule that matches the traffic but has no intrusion policy attached gives **no** IPS protection. And the default action cannot carry a file policy: only rules can.

<!-- section: security-intelligence | objectives: 2.8.1 -->
## Security Intelligence

Security Intelligence is the first phase of access control after prefiltering: it blocks connections to or from IP addresses, URLs and domain names with a bad reputation **before** the more resource-intensive evaluation. Cisco's feeds are updated by Talos from the cloud; custom lists and third-party feeds can be added. Domain blocking requires a DNS policy. Security Intelligence requires the threat defense IPS license.

- A block list can be set to **monitor-only**: connection events are logged for traffic that would have been blocked, and the traffic passes. Cisco's system-provided lists cannot be set to monitor-only.
- The **Do Not Block** list exempts traffic from the block lists, but it does not trust or fastpath it: the access control rules and intrusion policies still inspect it.

<!-- section: avc-url-filtering | objectives: 2.8.1 -->
## Application visibility and control and URL filtering

FTD identifies **applications** with detectors (system-provided ones updated through the vulnerability database and system updates, plus custom detectors). A rule can name applications or use **filters** on their characteristics:

| Characteristic | Values |
| --- | --- |
| Type | Application protocol, client, web application |
| Risk | Very High, High, Medium, Low, Very Low (likelihood of use against your security policy) |
| Business relevance | Very High to Very Low (business use rather than recreational) |
| Categories and tags | Function of the application; descriptive labels |

Identification needs more than the first packet: the system collects connection data, and a client session needs a server response. For encrypted sessions only the certificate is visible, so applications from one vendor can share an identification.

**URL filtering** by category and reputation requires the **URL Filtering license**; manual filtering with URL objects works with any license. Reputation runs from level 0 (Unknown) and 1 (Untrusted) through Questionable, Neutral and Favorable to 5 (Trusted). Choosing a level in an **allow** or **trust** rule also matches less severe reputations; in a **block**, monitor, decrypt or rate-limit rule it also matches more severe ones. Unknown URLs are sent to the Cisco cloud by default and the answer cached. Without decryption, HTTPS is matched on the certificate's subject common name: the full URL path is invisible and subdomains are ignored.

> **Exam trap.** "Block Questionable" in a block rule also blocks Untrusted sites; "Allow Favorable" in an allow rule also allows Trusted sites. To filter on paths inside an HTTPS site, the traffic must be decrypted first: Decrypt - Resign for outbound traffic to external servers; for inbound traffic to your own servers, the 10.x guide lists two inbound decryption types, **Replace Cert** (the default: a certificate and key defined in the decryption rule replace the server's certificate) and **Known Key** (the internal server's own certificate and private key).

<!-- section: malware-protection | objectives: 2.8.1 -->
## Malware protection with file policies

A file policy is attached to an **Allow** or **Interactive Block** rule. Its rules match application protocols, direction and file types:

| File rule action | Effect | License beyond IPS |
| --- | --- | --- |
| Detect Files | Logs the file type, transfer continues | None |
| Block Files | Blocks the file type (reset recommended) | None |
| Malware Cloud Lookup | Gets and logs the cloud disposition of the file, transfer continues | Malware Defense |
| Block Malware | Computes the file's SHA-256, queries the cloud and blocks malware (reset recommended) | Malware Defense |

When several file rules match, **Block Files** wins over **Block Malware**, then **Malware Cloud Lookup**, then **Detect Files**. Dispositions are Clean, Malware, Unknown, Unavailable or Custom Detection; the custom detection list forces Malware and the clean list forces Clean. Advanced analysis adds three tools:

| Tool | What it does |
| --- | --- |
| Spero analysis | Examines structural characteristics (metadata, header information) of executable files; the result is submitted to the cloud's Spero heuristic engine |
| Local malware analysis | Lets the device inspect executables, PDFs, office documents and other files locally with a Talos rule set, without querying the cloud |
| Dynamic analysis | Submits eligible files for behavioral analysis to **Cisco Secure Malware Analytics** (formerly Threat Grid), in the cloud or on premises, where they run in a sandbox; it returns a threat score, and a file whose cloud verdict is Unknown is treated as malware if its score reaches the threshold set in the file policy |

Depending on the options enabled, files are inspected in this order: Spero analysis and the cloud lookup, then local malware analysis, then dynamic analysis. When the cloud changes the verdict of a file queried in the past week, the system receives a **retrospective** disposition.

<!-- section: intrusion-prevention | objectives: 2.8.1 -->
## Intrusion prevention

Intrusion policies require the threat defense IPS license and run on traffic passed by an Allow rule or by the Intrusion Prevention default action; each rule can use a different policy. A **network analysis policy** first decodes and normalizes the traffic (Balanced Security and Connectivity by default).

| Base policy | Emphasis |
| --- | --- |
| Connectivity Over Security | Only the most critical blocking rules |
| Balanced Security and Connectivity | Speed and detection; the default in most cases |
| Security Over Connectivity | Security over user convenience; more rules, more false positives |
| Maximum Detection | Even more emphasis on security, greater operational impact |
| No Rules Active | Starting point for a custom policy |

The **variable set** defines `$HOME_NET` (protected networks) and `$EXTERNAL_NET`: set them to your addressing, or rules match the wrong direction. On inline interfaces the system can drop traffic; for network analysis policies, Detection inspection mode is deprecated since FMC 7.4.0 and Prevention is recommended.

> **Exam tip.** "Inspect allowed traffic for exploits" means attach an intrusion policy to the Allow rule; "stop known malware in downloads" means a file policy with Block Malware; "stop users visiting gambling sites" means a URL category condition; "stop a peer-to-peer client" means an application condition.

<!-- section: key-points -->
## Key points

- Order: prefilter, Security Intelligence, decryption, access control rules top-down, default action. Fastpath skips everything; Trust skips deep inspection only.
- Rule actions: Allow (inspection possible), Trust, Monitor (continues), Block, Interactive Block; Mandatory then Default sections.
- Default actions: Block All, Trust All, Intrusion Prevention, Network Discovery Only; no file policy on the default action.
- Security Intelligence: Talos feeds, monitor-only option, Do Not Block does not trust.
- AVC filters: type, risk, business relevance, categories, tags. URL filtering: category and reputation (URL Filtering license), certificate-based without decryption.
- File policies: Block Files, Block Malware, Malware Cloud Lookup, Detect Files (in that precedence); Malware Defense license; Spero (executable structure), local analysis (Talos rules on the device), dynamic analysis (Secure Malware Analytics sandbox, threat score); retrospective dispositions.
- Decryption: Resign for outbound, Replace Cert (default) or Known Key for inbound; encrypted payloads are not inspected by default; Trust does not prevent decryption, Do Not Decrypt does.
- Intrusion: IPS license, base policies from Connectivity Over Security to Maximum Detection, `$HOME_NET` and `$EXTERNAL_NET`.
