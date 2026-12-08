Endpoint-based attacks run on a host: they corrupt a program's memory, install malware, open a command-and-control channel to the attacker, or encrypt the victim's data for ransom. Evasion and obfuscation techniques then hide that activity from the sensors a SOC relies on: tunneling inside allowed protocols, encryption, proxies and anonymity networks, and code that does not look like what it does. CCNA Cybersecurity items give a process tree, an endpoint alert, a DNS log or a NetFlow pattern and ask which attack or which evasion technique it shows, and what it means for visibility.

<!-- section: buffer-overflow | objectives: 2.8.1 -->
## Buffer overflows

A buffer overflow happens when a program writes more data into a memory buffer than it holds, overwriting adjacent memory. It is the result of missing bounds checks, typical of C and C++ code (functions that copy without a length limit).

| Type | What is overwritten | Possible result |
| --- | --- | --- |
| Stack-based | Local variables and the saved return address of a function | Execution jumps to attacker-chosen code when the function returns |
| Heap-based | Data structures in dynamically allocated memory | Corrupted pointers, arbitrary write, code execution |
| Integer overflow leading to a buffer overflow | A size calculation wraps around, so too small a buffer is allocated | Later copy overruns it |

Outcomes, from the least to the most severe: a crash (a **denial of service**), information disclosure, or **remote code execution** with the privileges of the vulnerable process. A service running as SYSTEM or root therefore gives the attacker full control.

Operating system and compiler mitigations make exploitation harder without fixing the bug:

| Mitigation | Effect |
| --- | --- |
| Data Execution Prevention (DEP), NX bit | Memory pages for data (stack, heap) cannot be executed |
| Address Space Layout Randomization (ASLR) | Code and libraries load at random addresses, so jump targets are hard to predict |
| Stack canaries (stack protection) | A value placed before the return address is checked before the function returns; a change aborts the program |
| Control-flow integrity (for example Windows Control Flow Guard) | Indirect calls may only go to valid targets |

The real fix is the patch (bounds-checked code, memory-safe languages). Endpoint exploit prevention detects the techniques (stack pivoting, code running from data pages) rather than a specific exploit.

> **Exam trap.** A buffer overflow is a vulnerability in the **code**; the exploit is what abuses it. Patching removes the vulnerability; DEP and ASLR only raise the cost of the exploit. And a crash after a long input string is already an availability impact.

<!-- section: malware | objectives: 2.8.1 -->
## Malware types

Malware is classified by how it spreads and what it does. A single sample often combines several behaviours (a trojan that installs a RAT, a worm that drops ransomware).

| Type | Defining behaviour |
| --- | --- |
| Virus | Attaches to a host file or program; spreads when the user runs or shares it |
| Worm | Self-propagates over the network by exploiting a vulnerability, without user action |
| Trojan | Looks legitimate or useful; carries a hidden malicious function; does not self-replicate |
| Remote access trojan (RAT), backdoor | Gives the attacker remote control or a hidden way back in |
| Rootkit | Hides itself and other malware by modifying the OS (user or kernel mode) or the boot process |
| Spyware, keylogger | Collects user activity, keystrokes, credentials |
| Adware | Displays unwanted advertising; often bundled |
| Bot | Joins a botnet controlled through C2 (DDoS, spam, proxying, mining) |
| Logic bomb | Runs its payload when a condition is met (a date, an account deleted) |
| Fileless malware | Lives in memory, the registry or scripts, using built-in tools (PowerShell, WMI) instead of dropping an executable |
| Cryptojacking (cryptominer) | Uses the victim's CPU or GPU to mine cryptocurrency |
| Dropper, downloader | First stage whose only role is to install or fetch the real payload |

On a host, malware typically shows up as an unusual **process tree** (a document reader or an email client spawning a script interpreter), **persistence** (Run registry keys, scheduled tasks, services, cron jobs), unknown files in user-writable folders, and outbound connections to rare destinations.

```text
WINWORD.EXE (pid 4120)
 └─ cmd.exe /c powershell -nop -w hidden -enc SQBFAFgAIAAoAE4AZQB3AC0ATwBi...
     └─ powershell.exe (pid 5288)  -> TCP 203.0.113.80:443
```

A word processor launching `cmd.exe` and a hidden, encoded PowerShell command that then connects to the internet is a classic malicious-document chain.

<!-- section: c2 | objectives: 2.8.1 -->
## Command and control

Command and control (C2) is the channel an implant uses to receive instructions and send results. It must cross the perimeter, so it hides in protocols that are allowed outbound.

| C2 characteristic | What it looks like in monitoring data |
| --- | --- |
| Beaconing | Regular connections to the same destination at a set interval (for example about every 60 s), often with random jitter added to blur the pattern; small, similar-sized sessions |
| HTTP or HTTPS C2 | Outbound web traffic to a rare domain, unusual user agent, or TLS to an IP address without a domain name |
| DNS C2 | Many queries to subdomains of one domain, long random-looking labels, many TXT queries |
| Domain generation algorithm (DGA) | Many queries to random-looking, never-seen domain names, most of them NXDOMAIN |
| Fast flux | One domain name resolving to a quickly changing set of IP addresses with very short TTLs |
| Legitimate services as C2 | Traffic to cloud storage, collaboration or social media APIs from a host or process that does not normally use them |

```text
ts=10:00:02 src=10.1.20.15 dst=198.51.100.40 dport=443 bytes_out=412 bytes_in=1290
ts=10:01:03 src=10.1.20.15 dst=198.51.100.40 dport=443 bytes_out=409 bytes_in=1290
ts=10:02:01 src=10.1.20.15 dst=198.51.100.40 dport=443 bytes_out=415 bytes_in=1290
ts=10:03:02 src=10.1.20.15 dst=198.51.100.40 dport=443 bytes_out=411 bytes_in=1290
```

Four flow records about a minute apart, almost identical byte counts, to one rare destination, around the clock: beaconing. NetFlow shows the pattern even though the payload is encrypted.

> **Exam tip.** Blocking the C2 domain or IP address cuts the attacker's control of the implant but does not remove the malware. A DGA defeats static domain block lists, which is why the SOC looks for the **pattern** (many NXDOMAIN answers, high-entropy names) rather than one name.

<!-- section: ransomware | objectives: 2.8.1 -->
## Ransomware

Ransomware encrypts files (or locks systems) and demands payment for the key. It attacks **availability**; modern groups add a **confidentiality** impact through **double extortion**: they exfiltrate data before encrypting and threaten to publish it. Ransomware-as-a-service (RaaS) separates the developers, who maintain the malware and the leak site, from affiliates, who break in and deploy it.

Typical sequence, which gives the SOC several chances to stop it before encryption:

1. Initial access: phishing, exposed RDP or VPN with stolen credentials, exploitation of an internet-facing vulnerability.
2. Discovery, credential theft and lateral movement, often with administration tools already present on the hosts.
3. Data exfiltration to cloud storage or attacker servers.
4. Inhibiting recovery: deleting volume shadow copies, stopping backup services, disabling security tools.
5. Mass encryption, ransom note dropped in each folder.

```text
EventID=4688 NewProcessName=C:\Windows\System32\vssadmin.exe
CommandLine="vssadmin.exe delete shadows /all /quiet" ParentProcessName=C:\Users\Public\svc.exe
```

Shadow copy deletion by an unknown process in a public folder is a high-confidence pre-encryption indicator. Defences: offline or immutable backups tested for restore, patching of internet-facing services, MFA on remote access, least privilege, and endpoint protection that detects mass file modification.

> **Exam trap.** Paying the ransom does not guarantee a working key and does not remove the threat of publication. And encryption by ransomware is an attack on **availability**, unless the question adds exfiltration (confidentiality).

<!-- section: tunneling-encryption | objectives: 2.9.1 -->
## Evasion by tunneling and encryption

Evasion techniques prevent detection or analysis; obfuscation makes data or code unreadable to humans and tools. They do not change what the attacker does, only what the defender sees.

**Tunneling** encapsulates one protocol inside another that the perimeter allows:

| Tunnel | Indicators |
| --- | --- |
| DNS tunneling | High query volume to one domain; long, encoded subdomain labels; many TXT or NULL records; queries sent directly to an external resolver |
| ICMP tunneling | Echo requests and replies with large or variable payloads, data in the payload instead of a fixed pattern |
| HTTP/HTTPS tunneling | Long-lived sessions, constant two-way traffic to one host, unusual methods or headers |
| SSH or VPN tunnels | Encrypted sessions from hosts that should not run them, to unknown destinations, on standard or unusual ports |

```text
08-Dec-2026 11:20:14 client 10.1.20.15#53122 query: mzxw6ytboi4dsmrt.d2luZG93cy1sb2c.t.example.net IN TXT
08-Dec-2026 11:20:14 client 10.1.20.15#53123 query: nfzwgzlsmvxgk3tp.YWRtaW4tcGFzc3c.t.example.net IN TXT
08-Dec-2026 11:20:15 client 10.1.20.15#53124 query: obqxg43xn5zgiidh.ZW5kLW9mLWRhdGE.t.example.net IN TXT
```

Every query carries new random-looking labels under the same parent domain, with TXT records: data is being encoded into DNS names (Base32 and Base64 fragments). Each query is valid DNS, which is why a firewall that allows UDP 53 lets it through.

**Encryption** hides content. TLS-encrypted C2 or exfiltration defeats payload signatures (an IDS sees only the handshake and metadata); a password-protected archive attached to an email cannot be scanned by the email gateway's antimalware engine. What remains visible: the 5-tuple, volumes and timing (NetFlow), the server name in the TLS ClientHello unless Encrypted Client Hello is used, and the certificate on TLS 1.2 connections.

> **Exam trap.** Encryption is a legitimate security control used by attackers too. The answer to encrypted traffic is not "block all encryption" but TLS inspection where policy allows, endpoint telemetry (which sees the data before encryption), and metadata analysis (flows, certificate and server name, timing).

<!-- section: proxies-obfuscation | objectives: 2.9.1 -->
## Proxies, anonymity networks and obfuscation

**Proxies** hide the attacker's real source address and the true destination of traffic.

| Technique | Effect on investigation |
| --- | --- |
| Open or anonymising proxy, VPN service | Logs show the proxy's address, not the attacker's |
| Chained proxies, compromised hosts used as relays | Each hop needs another log source or another organisation's cooperation |
| Tor (onion routing) | Layered encryption through three relays; the destination sees only the exit node's address; internally, connections to known Tor entry nodes indicate Tor use |
| Residential proxy networks | Attack traffic comes from consumer IP addresses with good reputation |
| Content delivery networks and cloud fronting | C2 traffic goes to a large, trusted provider's addresses, so IP reputation and blocking fail |

**Obfuscation** of code and data:

| Technique | Purpose |
| --- | --- |
| Encoding (Base64, hexadecimal, URL encoding, XOR) | Hide strings and commands from simple signature matching, for example PowerShell `-EncodedCommand` (`-enc`) with a Base64 string |
| Packing and crypters | Compress or encrypt an executable so its code is unpacked only in memory |
| Polymorphic and metamorphic code | Each copy differs (new encryption key, or rewritten code), so a file hash or byte signature matches one sample only |
| Living off the land (LOLBins) | Use signed system tools (PowerShell, `certutil`, `rundll32`, `mshta`, WMI) instead of malware files |
| Anti-analysis | Detect sandboxes or virtual machines and stay dormant; delay execution |
| Anti-forensics | Clear event logs (Security log event 1102, "The audit log was cleared"), change file timestamps (timestomping), delete tools after use |

**Network IDS evasion** abuses differences between how the sensor and the target process traffic: fragmentation and overlapping segments that the IDS reassembles differently from the host, traffic too slow or spread out to cross a threshold (low and slow), floods that overwhelm the sensor (resource exhaustion), and TTL tricks so that the IDS sees packets the target never receives.

> **Exam tip.** Match the technique to the evasion goal: tunneling hides the **protocol**, encryption hides the **content**, proxies and Tor hide the **source**, obfuscation and polymorphism hide the **code** from signatures, and log clearing hides the **evidence**. Behaviour-based detection and endpoint telemetry are the common answers.

<!-- section: key-points -->
## Key points

- Buffer overflows write past a buffer (stack, heap); results range from a crash (DoS) to remote code execution. DEP/NX, ASLR, stack canaries and CFI raise exploitation cost; patching fixes the flaw.
- Worm = self-propagating, virus = needs a host file and user action, trojan = disguised, RAT = remote control, rootkit = hides, fileless = memory and built-in tools, dropper = first stage.
- C2 appears as beaconing (regular, similar sessions), DNS anomalies (long labels, TXT, DGA NXDOMAIN bursts), fast flux, or traffic to rare or abused cloud services; NetFlow reveals the pattern even when encrypted.
- Ransomware attacks availability; double extortion adds a confidentiality impact. Shadow copy deletion and backup tampering precede encryption. Offline, tested backups are the key defence.
- Tunneling hides a protocol inside an allowed one (DNS, ICMP, HTTPS); encryption hides content; proxies, Tor and CDNs hide the source; encoding, packing and polymorphism defeat signatures; LOLBins and anti-forensics hide the activity.
