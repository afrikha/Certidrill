Allowing the right user to reach an application is only half of the work: the session itself can carry an exploit, a malicious file or a customer list. This chapter covers two placements of application inspection. For **private applications**, Cisco Secure Access inspects authorized sessions with intrusion prevention (IPS), file controls and data loss prevention (DLP). For **public web applications**, open to anybody on the internet, a web application firewall (WAF) filters HTTP requests and absorbs application-layer floods, next to a network DDoS service. Exam items give a requirement or a symptom and ask which control answers it, and what it needs to work. Rule logic is in chapter 34, DLP classifications in chapter 43, zero trust access in chapter 49.

<!-- section: two-placements | objectives: 3.2.1, 3.5.1 -->
## Private application or public web application

| Question | Private application | Public web application |
| --- | --- | --- |
| Who connects? | Known users, devices, branches | Anybody, bots included |
| First control | A private access rule: without an Allow rule, the traffic is blocked | None by identity: the application must answer strangers |
| Inspection | IPS profile, security profile for private access, real-time DLP rule | WAF rules on HTTP and HTTPS requests |
| Main threat | A compromised device, or data taken by an authorized user | Web attacks and denial of service |
| Where it runs | Secure Access, between the user and the private resource | In front of the application: content delivery edge, application load balancer, ingress gateway |

> **Exam tip.** Look for the audience in the stem. "Employees", "contractors" and "branch" point to private access and its security controls; "customers" and "public website" point to a WAF and DDoS protection.

<!-- section: private-security-controls | objectives: 3.2.1 -->
## Security controls on private access

An **Allow** action is not the end of the evaluation. When a private access rule allows a connection, Secure Access still blocks the traffic that fails the security controls of the rule. Two controls are chosen in the rule itself; the third lives in another policy.

| Control | Where it is configured | What it stops | Actions |
| --- | --- | --- | --- |
| **Intrusion Prevention (IPS)** | IPS profile, selected in the private access rule | Exploits, botnet and command-and-control traffic that match a signature | Block, Log Only or Ignore, per signature |
| **Security profile for private access** | Security profile, selected in the private access rule | Malicious files (**File Inspection**) and unwanted file types (**File Type Controls**: the extension and the real type are checked, so a renamed executable is found), in uploads and downloads | Block |
| **Real-time DLP rule** | Data Loss Prevention policy, separate from the access rules | Sensitive content in files moving to or from the resource | Monitor or Block |

A new private access rule starts with the profiles of the **rule defaults**. A rule left on the default keeps following it: if somebody disables IPS in the rule defaults, every rule that uses the default loses IPS. Cisco recommends not disabling IPS profiles.

Posture works differently. A posture profile is a **matching criterion**: a device that does not meet it does not match the rule. IPS and file inspection are **security controls**: the connection matches the rule, then the content is judged.

```text
Requirement: finance staff use the payroll application; no exploit, no malware,
             no executable, and no export of card numbers

Private access rule   Action: Allow   Source: Finance group   Destination: Payroll (private resource)
  Intrusion Prevention   IPS profile in Prevention mode
  Security Profile       File Inspection on, File Type Controls: executables
DLP policy            Real-time rule   Identities: Finance group
  Destination            Payroll, direction: Download
  Data classification    card numbers     Action: Block
Private resource      Decryption enabled, certificate present
```

> **Exam trap.** DLP is not an option of the private access rule. If card numbers still leave a private application whose rule has IPS and a security profile, the missing piece is a real-time DLP rule that names the private resource.

<!-- section: ips-malware-private | objectives: 3.2.1 -->
## IPS and malware protection in detail

**IPS** compares traffic with signatures. A custom IPS profile has a mode and a signature list:

- **Prevention** mode enforces the action of each signature. **Detection** mode changes nothing in the traffic: signatures that would have blocked are reported in Activity Search as **Allowed (Would Block)**. Use it to measure the effect of a profile before enforcing it.
- The more a Cisco-provided list favors security, the more signatures it sets to **Block**, with more false positives and latency. **Maximum Detection** needs manual validation of its alerts.

**File inspection** uses two engines, and **file analysis** adds a third step:

| Step | How it decides | Limit to remember |
| --- | --- | --- |
| Cisco AMP | Reputation of the file's hash | Does not run the file; hashes an archive, not the files inside |
| Antivirus scanner | Several engines on the content | Scans the first 50 MB; password-protected archives cannot be scanned; archives nested deeper than 16 levels, corrupt files and files with a scanning error are blocked |
| File analysis with **Cisco Secure Malware Analytics** (optional) | Runs unknown files in a sandbox | Files over 50 MB are not accepted; the first download is not stopped |

A file goes to the sandbox only if AMP does not know it and the antivirus scanner did not block it. The verdict then feeds AMP, so that **later** attempts are blocked. The sandbox region is chosen the first time the feature is enabled in any security profile, and cannot be changed afterwards.

> **Exam trap.** Sandboxing does not protect the first user who downloads a new malicious file. "Block a file already known to be malicious" is file inspection; "learn whether an unknown file is malicious" is file analysis; "block every executable, malicious or not" is a file type control.

<!-- section: decryption-dlp-private | objectives: 3.2.1 -->
## Decryption and DLP for private resources

IPS, file inspection, file type blocking and DLP need clear text. For private access, decryption depends on the **resource**, not on a web decryption list:

1. Decryption is enabled for the private resource when it is configured, with a protocol choice that includes TCP and not UDP.
2. The certificate of the resource is present in Secure Access with its private key, in PEM format, and with the intermediate certificates that complete the chain.
3. Decryption is not disabled in the global settings of the access policy.

DLP also needs HTTPS inspection on the default access policy, or on an access rule for the same identities as the DLP rule.

Two consequences decide many questions. **Do Not Decrypt lists** apply to destinations of internet access rules: to exempt a private application, leave decryption off in the private resource. And private destinations typed **directly** in a private access rule, instead of selected as private resources, are not decrypted. In the same way, traffic allowed by a rule with the **Any** private destination is not evaluated by the DLP policy: select the resources.

Real-time DLP rules can name private resources and resource groups, with the direction **Upload**, **Download** or both. They scan files over HTTP and HTTPS, and over other protocols such as SMB and FTP. They do not scan form data, nor CSV and TXT files, for private resources. Files encrypted with rights management or Microsoft sensitivity labels cannot be opened, so they pass unless another criterion, such as the file label, catches them. This criterion is case-sensitive and takes the **name** of the sensitivity label, not its display name.

| Symptom | First check |
| --- | --- |
| Exploit traffic to a private application is not blocked | IPS disabled in the rule or in the rule defaults; for encrypted traffic, decryption off for the resource or globally |
| Nobody knows whether the sessions are decrypted | **Decryption logging** in the global settings, then the decryption events in Activity Search |
| Activity Search shows **Allowed (Would Block)** | The IPS profile is in Detection mode |
| Malware is stopped on internet downloads, not from a private application | The private access rule has no security profile with File Inspection, or the resource is not decrypted |
| A CSV export from a private application is not blocked by DLP | DLP does not scan CSV files for private resources |
| Too many log entries for ordinary connections | **Log Only Security Events** in the rule |

> **Exam trap.** Turning decryption off globally to repair one application does not disable intrusion prevention, file inspection or file type blocking, but they lose their effect on the **encrypted** traffic of every private resource. Unencrypted traffic is not affected. Turn decryption off for the one private resource instead.

<!-- section: ddos-classes | objectives: 3.5.1 -->
## DDoS attack classes and the control for each

A distributed denial of service (DDoS) attack uses many compromised systems to exhaust a target. What it exhausts decides the control:

| Class | Layer | Example | What is exhausted | Control |
| --- | --- | --- | --- | --- |
| Volumetric | 3 and 4 | UDP reflection | Network capacity | Network DDoS service of the provider |
| Protocol | 4 | TCP SYN flood | Connection state of servers, load balancers, firewalls | Network DDoS service |
| Application layer | 7 | HTTP flood, cache-busting | CPU, database and sessions of the application | **WAF** |

Each request of an **HTTP flood** looks valid. Only the rate, the distribution and the mix of clients reveal the attack: organic growth keeps the usual mix of countries, clients and pages. The traffic volume can stay low. A **cache-busting** attack varies the query string so that every request misses the cache and reaches the origin server.

A WAF works on HTTP and HTTPS requests; it does not add network capacity. Microsoft states that a perfectly tuned WAF can still be bypassed by a volumetric attack on its public IP address. The two services are therefore combined: AWS Shield with AWS WAF, Azure DDoS Protection with Azure Web Application Firewall. Cisco's cloud WAF service also has both: network DDoS protection, and application-layer **Web DDoS Protection** as an option.

> **Exam trap.** "The internet link is saturated by UDP traffic" is never a WAF answer, even if the target is a web application. "Bandwidth is normal, but the search page receives far more GET requests than usual" is.

<!-- section: waf-mechanisms | objectives: 3.5.1 -->
## How a WAF resists an application-layer flood

| Mechanism | What it does | Best against |
| --- | --- | --- |
| Rate-based rule | Counts requests per key (source IP, header, country) over a window, then acts above a limit | A client that sends far more than a person would |
| Challenge or CAPTCHA | Asks the browser to prove that it is one; people pass | Botnets mixed with real users |
| Bot rules | Recognize known bad bots | Automated clients with a known reputation |
| Learned baseline (anti-DDoS rule set) | Compares traffic with its usual level and penalizes the clients behind a surge | Distributed floods that fixed limits miss |
| Match rules on IP, country, header, URI or client fingerprint | Block an identified signature | An attack already analyzed; the fingerprint stays the same when the tool changes its addresses |
| Managed rules (SQL injection, cross-site scripting) | Block exploits | Application attacks: keep them enabled, but they do not target floods |

Details that change an answer:

- **Counting key.** If the WAF sits behind a proxy or a content delivery network, the source address is the proxy's: count on the forwarded client address (for example the `X-Forwarded-For` header), otherwise all clients share one counter. A count per country has the same effect: over the limit, the whole country is blocked.
- **Scope.** With a scope-down statement, a rate rule counts and limits only one path, such as sign-in, with a lower limit. Without it, a client over the limit is blocked everywhere, sign-in included.
- **Two levels.** AWS recommends a second rate rule after the blocking one, with a lower limit and a CAPTCHA or Challenge action.
- **Learning.** A learned baseline needs time and traffic: on Azure Application Gateway, at least 24 hours without detection. Assign the rule set before an attack.
- **Precision.** Rate limits are approximate. AWS WAF, for example, looks back over a window of 1 to 10 minutes (5 by default) and does not guarantee an exact limit.
- **API routes.** Challenges are designed for HTML pages. Azure WAF, for example, does not support them on API calls: use rate limits there.
- **Test, then enforce.** Start with an action that only counts or logs, tune the limit on normal traffic, then block. A WAF policy left in detection mode stops nothing.

**Protect the origin.** The WAF helps only if the traffic crosses it. If the origin server accepts connections from the whole internet, the flood can go straight to it. Restrict the origin to the addresses of the WAF or the edge service, cache what can be cached, and keep spare capacity.

> **Exam trap.** After a WAF is deployed, "requests that never appear in the WAF logs still overload the server" is not a tuning problem: the origin is reachable directly. Lock it down before changing any limit.

<!-- section: key-points -->
## Key points

- Private application: private access rule, then IPS profile, security profile for private access and real-time DLP. Public application: WAF plus network DDoS protection.
- Allow does not skip inspection: traffic that fails the security controls of the rule is blocked. Posture is a matching criterion, not a security control.
- IPS Detection mode reports **Allowed (Would Block)**; Prevention mode enforces.
- AMP judges the hash, the antivirus scanner the content, Secure Malware Analytics the behavior of unknown files, for later downloads only.
- Decryption for private access is set on the private resource, with its certificate. Do Not Decrypt lists are for internet rules; destinations typed directly in the rule are not decrypted. Without decryption, IPS and file controls act only on unencrypted traffic.
- DLP for private resources: files, in both directions, over HTTP, HTTPS, SMB or FTP; no form data, no CSV or TXT.
- Volumetric and protocol attacks go to the network DDoS service; HTTP floods and cache-busting go to the WAF.
- Close direct access to the origin server.
