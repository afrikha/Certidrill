A SOC analyst must name an attack from what it leaves behind: half-open TCP connections, a gratuitous ARP reply for the gateway, `' OR 1=1--` in a URL, or a voice call asking for a password reset. Exam items show a log line, a capture extract or a short story, then ask which attack it is, which CIA property it targets, or which control reveals it.

<!-- section: protocol-attacks | objectives: 2.5.1 -->
## Protocol-based network attacks

A protocol-based attack abuses a protocol that trusts what it receives without authentication: the packets are well formed.

| Attack | Protocol weakness abused | What the analyst sees | Main countermeasure |
| --- | --- | --- | --- |
| ARP spoofing (ARP poisoning) | Unsolicited, unauthenticated ARP replies are accepted | Gratuitous ARP replies; a new MAC address for the gateway's IP | Dynamic ARP Inspection, static ARP entries for critical hosts |
| MAC flooding (CAM table overflow) | The switch's MAC table has a finite size | Thousands of source MACs on one port; unicast flooding | Port security (maximum MAC addresses) |
| DHCP starvation | A DHCP server leases addresses to any client MAC that asks | Bursts of DISCOVER messages with random MACs | Port security, DHCP snooping rate limit |
| Rogue DHCP server (DHCP spoofing) | DHCP does not authenticate servers: a client takes its configuration from whichever OFFER it chooses (RFC 2131 lets it wait for several), so a fast rogue server often wins | OFFERs from an unknown server with another gateway or DNS | DHCP snooping (trusted ports only) |
| DNS spoofing and cache poisoning | Classic DNS over UDP has no authentication of answers | Answers that differ from the authoritative zone | DNSSEC validation, source port randomisation |
| IP address spoofing | Routers do not verify source addresses | Impossible sources (private or own addresses from the internet) | Ingress filtering (BCP 38, RFC 2827), uRPF |
| VLAN hopping (switch spoofing, double tagging) | Dynamic trunk negotiation and the untagged native VLAN | DTP frames from an access port; frames with two 802.1Q tags | Static access ports, unused native VLAN |

> **Exam trap.** A protocol-based attack is not a malformed packet. ARP spoofing, DHCP starvation and DNS spoofing use perfectly valid messages: signatures for invalid fields miss them; anomaly detection catches them.

<!-- section: dos-ddos | objectives: 2.5.1 -->
## Denial of service and distributed denial of service

A denial-of-service (DoS) attack targets **availability**. A **distributed** DoS (DDoS) comes from many sources at once, usually a botnet, so blocking one source address does nothing.

| Category | Resource exhausted | Unit of measure | Examples |
| --- | --- | --- | --- |
| Volumetric | Link bandwidth | Bits per second | UDP floods, ICMP floods, reflection and amplification |
| Protocol (state exhaustion) | Connection tables of servers, firewalls, load balancers | Packets per second | TCP SYN flood, fragmentation attacks, ping of death (historical) |
| Application layer (layer 7) | Web server threads, database, CPU | Requests per second | HTTP GET or POST floods, slow attacks that keep connections open (Slowloris style) |

**SYN flood.** The attacker sends many TCP SYN segments, often with spoofed sources, and never completes the three-way handshake. The server keeps each half-open connection in its backlog until it times out, and the backlog fills:

```text
09:14:02.118 IP 198.51.100.23.40311 > 203.0.113.10.443: Flags [S], seq 1104822, win 64240
09:14:02.118 IP 192.0.2.201.18822 > 203.0.113.10.443: Flags [S], seq 9372110, win 64240
09:14:02.119 IP 203.0.113.10.443 > 198.51.100.23.40311: Flags [S.], seq 552013, ack 1104823
09:14:02.119 IP 198.51.100.77.51022 > 203.0.113.10.443: Flags [S], seq 3021987, win 64240
09:14:02.120 IP 192.0.2.14.61200 > 203.0.113.10.443: Flags [S], seq 7760321, win 64240
```

Many `[S]` from varied sources, the server's `[S.]` (SYN-ACK) answers, and no final ACK: a state-exhaustion attack. SYN cookies avoid storing state until the handshake completes.

**Reflection and amplification.** The attacker sends small requests to open UDP services (DNS resolvers, NTP, memcached, CLDAP, SSDP) with the **victim's address as the spoofed source**. The servers send their larger answers to the victim. Reflection hides the attacker; amplification multiplies the volume (answers much larger than requests). UDP has no handshake to prove the source.

| Indicator | Likely attack |
| --- | --- |
| Large inbound UDP from source port 53 or 123 to a host that sent no queries | DNS or NTP amplification against that host |
| Huge number of SYN, few completed handshakes | SYN flood |
| Normal-looking HTTPS requests at a very high rate to one costly URL | Application-layer DDoS |

> **Exam trap.** DoS and DDoS attack availability, not confidentiality. A DDoS can also be a **smoke screen**: while the SOC handles the flood, the real intrusion happens elsewhere. Keep watching the other alerts.

<!-- section: mitm | objectives: 2.5.1 -->
## Man-in-the-middle attacks

In a man-in-the-middle (MITM) attack, also called on-path or adversary-in-the-middle, the attacker places itself between two parties that believe they talk directly. It can read traffic (confidentiality), change it (integrity) or replay it.

| Technique to get in the path | Layer |
| --- | --- |
| ARP spoofing of the default gateway | Layer 2, same subnet |
| Rogue DHCP server handing out the attacker as gateway or DNS server | Layer 2/3, same subnet |
| Rogue access point or evil twin (same SSID as the corporate network) | Wireless |
| DNS spoofing that resolves a legitimate name to the attacker | Application (name resolution) |
| BGP hijacking of a prefix | Internet routing |

Once in the path, the attacker must defeat encryption. **SSL stripping** rewrites HTTPS links to HTTP so the victim never starts TLS; HTTP Strict Transport Security (HSTS) prevents it. Phishing kits that proxy a real login page are MITM too: they steal the session cookie after multifactor authentication.

> **Exam tip.** Mutual authentication and encryption (TLS with certificate validation, IPsec, SSH with known host keys) defeat MITM. Detection clues: a certificate issued by an unexpected CA, a changed gateway MAC address, a duplicate IP address, or a host key mismatch warning.

<!-- section: web-injection | objectives: 2.6.1 -->
## SQL injection and command injection

Web application attacks arrive inside normal HTTP or HTTPS requests, so a stateful firewall lets them through. The OWASP Top 10:2025 groups SQL injection, command injection and cross-site scripting in **A05:2025 Injection**: untrusted input reaches an interpreter (a database, a shell, a browser) that executes part of it as code.

**SQL injection** inserts SQL syntax into a parameter that the application concatenates into a query. The query `SELECT * FROM users WHERE name = '` + input + `'` with the input `' OR '1'='1` returns every row. Forms of SQL injection:

| Form | How the attacker gets results |
| --- | --- |
| In-band, error-based | Database error messages returned in the page reveal structure |
| In-band, UNION-based | `UNION SELECT` appends the attacker's query results to the page |
| Blind, Boolean-based | The page changes when an injected condition is true or false |
| Blind, time-based | An injected delay function shows whether a condition is true |
| Out-of-band | The database is made to send data over another channel, such as an HTTP request to a server the attacker controls |

**Command injection** passes shell metacharacters (`;`, `&&`, `|`, backticks, `$( )`) to an application that builds a system command from input, chaining a second command after the expected one.

In web server logs the payloads are often URL-encoded (`%27` is `'`, `%20` a space, `%3B` `;`, `%7C` `|`):

```text
203.0.113.66 - - [08/Dec/2026:10:02:11 +0000] "GET /products?id=12%27%20OR%20%271%27=%271 HTTP/1.1" 200 48211
203.0.113.66 - - [08/Dec/2026:10:02:19 +0000] "GET /products?id=12%20UNION%20SELECT%20username,password%20FROM%20users-- HTTP/1.1" 500 1022
198.51.100.9 - - [08/Dec/2026:10:05:40 +0000] "POST /tools/ping HTTP/1.1" 200 734 "host=192.0.2.1%3Bwhoami"
```

The first two lines are SQL injection (a tautology, then a UNION attempt that caused a server error); the third is command injection (`;whoami` after the expected address). The large response (48211 bytes) suggests data was returned.

Controls: parameterised queries (prepared statements) against SQL injection; no shell calls and allow-list validation against command injection; least privilege for the service accounts to limit the impact; a web application firewall (WAF) as a compensating control.

> **Exam trap.** Input validation alone and a WAF are not the primary fix for SQL injection: parameterised queries are. And an encrypted HTTPS connection does not stop injection; it only hides the payload from a network IDS that does not decrypt.

<!-- section: xss-other-web | objectives: 2.6.1 -->
## Cross-site scripting and other web attacks

**Cross-site scripting (XSS)** injects script that other users' browsers run in the context of the vulnerable site: it can steal session cookies not marked `HttpOnly` or act as the user. The victim is the **user's browser**, the vulnerability is in the **web application**.

| Type | Where the script is stored | Delivery |
| --- | --- | --- |
| Reflected (non-persistent) | Nowhere: the server echoes a parameter of the request | A crafted link the victim must click (phishing email, chat) |
| Stored (persistent) | In the application's data (comment, profile, ticket) | Every user who views the page runs it |
| DOM-based | Nowhere on the server: client-side JavaScript writes untrusted data into the page | A crafted URL, often in the fragment after `#`, never sent to the server |

Log indicators: `%3Cscript%3E` (an encoded `script` tag), `javascript:` or handlers such as `onerror=` in a parameter. Controls: context-aware output encoding, input validation, a Content Security Policy (CSP) header, and the `HttpOnly` and `Secure` cookie flags.

Other web attacks the exam may place next to them:

| Attack | Mechanism | Key distinction |
| --- | --- | --- |
| Cross-site request forgery (CSRF) | A page on another site makes the logged-in victim's browser send a state-changing request to the target site | Abuses the site's trust in the browser; no script runs on the target site. Anti-CSRF tokens and `SameSite` cookies stop it |
| Directory (path) traversal | `../` sequences (`%2e%2e%2f` encoded) reach files outside the web root | Reads files such as `/etc/passwd` |
| Server-side request forgery (SSRF) | The server is made to fetch a URL the attacker chooses, such as an internal service or a cloud metadata address | The server, not the browser, sends the request |

> **Exam trap.** XSS runs in the **victim's browser**; SQL injection runs in the **database**; command injection runs in the **server's operating system**; CSRF sends a forged **request** without injecting any script. Read where the payload executes.

<!-- section: social-engineering | objectives: 2.7.1 -->
## Social engineering, manual and generative AI

Social engineering manipulates people through trust, authority, urgency, fear or curiosity.

| Attack | Channel and target |
| --- | --- |
| Phishing | Mass email that imitates a trusted sender and leads to a credential page or a malicious attachment |
| Spear phishing | Phishing tailored to one person or team, using researched details |
| Whaling | Spear phishing aimed at executives |
| Business email compromise (BEC) | Email from a spoofed or compromised executive or supplier account asking for a wire transfer or a bank detail change |
| Vishing | Voice calls (a fake help desk, bank or executive) |
| Smishing | SMS or messaging apps |
| Pretexting | An invented scenario (auditor, new employee, vendor) that justifies the request |
| Baiting | Infected USB drives or "free" downloads left for victims |
| Tailgating and piggybacking | Physical entry by following an authorised person through a controlled door; sources differ on whether the person's consent separates the two terms |
| Watering hole | Compromise a website the target group visits |
| Pharming | Redirect a legitimate name to a fake site (DNS or hosts-file poisoning) |
| MFA fatigue (push bombing) | Repeated push approval requests until the user accepts one |

**Generative AI** changes the scale and quality of social engineering, not its principles:

| Capability | Effect on the attack | What still helps |
| --- | --- | --- |
| Large language models writing messages | Fluent, personalised spear phishing at the scale of mass phishing, in any language; spelling mistakes are no longer a reliable clue | Check the sender domain, headers (SPF, DKIM, DMARC results) and the link target, not the writing quality |
| Voice cloning | A vishing call in the voice of a known executive or colleague, from a few seconds of recorded speech | Call back on a known number; verification phrases; no approval of payments by voice alone |
| Deepfake video | A video meeting where "the CFO" asks for an urgent transfer | Out-of-band confirmation; a second approver for payments |

Phishing-resistant MFA (FIDO2 security keys, passkeys, certificate-based authentication) defeats credential phishing that relays one-time codes or push approvals, because the authenticator is bound to the real site's origin.

> **Exam tip.** Identify the attack by its channel and target: email to many is phishing, to one person spear phishing, to an executive whaling; phone is vishing, SMS is smishing; a fabricated story is pretexting. A generative AI variant keeps the same name: a cloned-voice call is still vishing.

<!-- section: key-points -->
## Key points

- Protocol-based attacks (ARP spoofing, DHCP starvation, rogue DHCP, DNS spoofing, VLAN hopping) abuse unauthenticated messages; the packets are valid.
- DoS and DDoS target availability: volumetric (bps), protocol (pps, SYN flood), application layer (rps). Reflection spoofs the victim as source; amplification uses larger answers.
- MITM (on-path) attacks start with ARP or DHCP spoofing, rogue APs, DNS spoofing or BGP hijacking; TLS with certificate validation, HSTS and IPsec defeat them.
- SQL injection runs in the database (fix: parameterised queries), command injection in the server's shell (fix: no shell calls, allow-lists), XSS in the victim's browser (fix: output encoding, CSP, `HttpOnly`). All three are in OWASP Top 10:2025 A05 Injection.
- Name social engineering by channel and target. Generative AI removes spelling clues and adds voice clones and deepfakes; out-of-band verification and phishing-resistant MFA remain the answers.
