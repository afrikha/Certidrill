Network sensors lose sight of what happens inside encrypted sessions and between hosts of the same subnet; endpoint technologies see it from the host itself. A host-based intrusion detection system watches logs, files and processes, antimalware inspects files and behaviour, and a host-based firewall filters each host's own traffic. Each one detects with **rules**, **signatures** or **predictive AI** (machine learning models), and each one produces data a SOC analyst reads. CCNA Cybersecurity items describe an alert or a host's behaviour and ask which endpoint technology produced it, which detection method fits, or what a given control can and cannot see.

<!-- section: detection-methods | objectives: 3.1.1, 3.1.2, 3.1.3 -->
## Rules, signatures and predictive AI

| Method | How it decides | Strength | Weakness |
| --- | --- | --- | --- |
| Signature | Matches a known pattern: a file hash, a byte sequence, a string, a known-bad domain | Precise, few false positives, easy to explain | Misses new and modified threats (zero-days, polymorphic malware); needs constant updates |
| Rule (policy or behaviour rule) | Compares events to conditions written by people: "an Office application starts a script interpreter", "block inbound TCP 445", "alert when a file in `C:\Windows\System32` changes" | Catches techniques, not just samples; enforces policy | Must be written and tuned; too broad creates false positives, too narrow misses variants |
| Anomaly (baseline) | Learns normal behaviour of a host or user and flags deviation | Finds the unknown | Learning period; legitimate change triggers alerts |
| Predictive AI (machine learning) | A model trained on large sets of known-good and known-bad files or behaviours gives a probability that a new item is malicious, often before it runs | Detects never-seen samples and variants; works offline on the endpoint | Probabilistic: false positives and false negatives, hard to explain, can be evaded by adversarial samples, needs retraining as threats drift |

Endpoint products combine them in layers: a hash or signature match blocks known malware cheaply, a machine learning model scores unknown files, behaviour rules watch what the process does once running, and cloud lookups add reputation from millions of other endpoints.

> **Exam trap.** "Signature-based" means a known pattern, so it cannot detect a zero-day by definition. "Predictive" and "machine learning" do not mean "no false positives": a model gives a probability and the threshold trades false positives against false negatives.

<!-- section: hids | objectives: 3.1.1 -->
## Host-based intrusion detection

A host-based intrusion detection system (HIDS) is an **agent** on the host that monitors the host's own activity and alerts; a host-based intrusion **prevention** system (HIPS) can also block (kill a process, deny a file or registry change).

| HIDS monitors | Examples of detections |
| --- | --- |
| Operating system and application logs | Many failed logons then a success (brute force); a new local administrator; a service installed; the audit log cleared |
| File integrity (FIM) | A hash change on a system binary, a web page or a configuration file compared with a stored baseline |
| Registry and configuration | New autorun (Run key), changed security settings |
| Processes and network connections of the host | Unexpected process trees, a process listening on a new port |
| Rootkit and policy checks | Hidden processes or files, insecure configuration |

Windows events a HIDS commonly watches:

| Event ID | Log | Meaning |
| --- | --- | --- |
| 4624 / 4625 | Security | Successful / failed logon |
| 4688 | Security | A new process has been created (with command line if auditing is enabled) |
| 4720 | Security | A user account was created |
| 4697 | Security | A service was installed in the system (needs the Audit Security System Extension subcategory) |
| 1102 | Security | The audit log was cleared |

On Linux, the equivalent sources are the authentication log (`/var/log/auth.log` on Debian and Ubuntu, `/var/log/secure` on Red Hat family systems), the system journal and `auditd` records.

```text
alert=file_integrity_changed  host=web01  time=2026-12-08T03:14:09Z
file=/var/www/html/index.php
sha256_before=9f2c6a0e41d7...  sha256_after=4b81d03f77ca...
user=www-data  process=php-fpm
```

A file integrity alert on a web page at night, changed by the web server's account, points to a web shell or a defacement: something the network IDS may never see if the upload came over HTTPS.

| HIDS | NIDS |
| --- | --- |
| Agent on each host | Sensor on a network segment (SPAN, tap or inline) |
| Sees local events, decrypted data, file and process activity | Sees packets between hosts, across all hosts of the segment |
| Blind to network-only attacks against other hosts; can be disabled by an attacker with admin rights | Blind to encrypted payloads and to traffic that never crosses the sensor |

Endpoint detection and response (EDR) extends HIDS ideas: it records process, file, registry and network telemetry continuously, so the analyst can investigate and respond (isolate the host, kill a process) from a console.

> **Exam tip.** A question that mentions a baseline of file hashes and an alert when a protected file changes is describing file integrity monitoring, a HIDS function. Encrypted traffic, east-west traffic inside a subnet, or a USB-borne infection: the host-based tool is the one that sees it.

<!-- section: antimalware | objectives: 3.1.2 -->
## Antimalware and antivirus

Antivirus originally meant signature scanning of files for viruses; **antimalware** covers all malicious code (worms, trojans, ransomware, spyware, fileless techniques) with several engines. "Next-generation antivirus" adds machine learning and behaviour analysis. Modern products use the terms interchangeably.

| Technique | How it works | Detects |
| --- | --- | --- |
| Hash signature | Compares the file's hash (SHA-256) with known-bad hashes | Exact known samples only; one changed byte defeats it |
| Pattern signature (byte sequences, strings, YARA-style rules) | Matches code or strings shared by a malware family | Family variants with the same patterns |
| Heuristic (static) analysis | Scores suspicious traits: packing, obfuscated strings, dangerous API imports | Unknown samples with suspicious structure |
| Behavioural analysis | Watches the running process: mass file encryption, code injection into another process, disabling security tools | Fileless and new malware by what it does |
| Sandboxing | Runs the file in an isolated environment and observes it | Malware that reveals itself only when executed (unless it detects the sandbox) |
| Cloud reputation | Sends a hash or metadata to the vendor's cloud for a verdict based on global telemetry | Fresh threats seen elsewhere minutes ago |
| Predictive AI | A machine learning model scores files never seen before, pre-execution | Zero-day and polymorphic samples, with a probability |

A YARA-style pattern rule, as used by malware analysts and many engines:

```text
rule Example_Invoice_Dropper
{
    strings:
        $mz  = { 4D 5A }
        $s1  = "invoice_loader" ascii
        $s2  = "cmd.exe /c powershell" ascii nocase
    condition:
        $mz at 0 and $s1 and $s2
}
```

The rule matches Windows executables (`MZ` header at offset 0) that contain both strings: a pattern signature, which survives recompilation that would change the file's hash.

Actions on a detection: block execution, **quarantine** (move to an encrypted store, restorable), delete or clean, and report the alert to the management console or SIEM. Cisco Secure Endpoint (formerly AMP for Endpoints) adds **retrospective detection**: when a file judged clean earlier is later classified as malicious, the console shows every host where it was seen and can quarantine it. ClamAV, maintained by Cisco Talos, is an open-source signature-based antimalware engine.

> **Exam trap.** Antimalware with only signatures misses fileless attacks that use PowerShell or WMI: no malicious file exists to match. Behavioural rules and memory scanning catch them. Also, a quarantined file is not deleted: it can be restored after a false positive.

<!-- section: host-firewall | objectives: 3.1.3 -->
## Host-based firewall

A host-based firewall filters the traffic entering and leaving **one host**, with rules that can name the **application** or service, not only addresses and ports. It complements the network firewall: it protects the host on untrusted networks (hotel, coffee shop), blocks lateral movement between hosts of the same subnet, which never crosses the perimeter firewall, and logs connection attempts on the host.

| Platform | Host firewall | Read-only checks |
| --- | --- | --- |
| Windows | Windows Firewall (Windows Defender Firewall), enabled by default, with Domain, Private and Public profiles | `Get-NetFirewallProfile`, `Get-NetFirewallRule`, `netsh advfirewall show allprofiles` |
| Linux | Netfilter, managed with `nftables` or `iptables`, or front ends `firewalld` (zones) and `ufw` | `sudo nft list ruleset`, `sudo firewall-cmd --list-all`, `sudo ufw status verbose` |
| macOS | Application Firewall (per application, inbound) | System Settings, Network, Firewall |

Windows Firewall's default behaviour: **block incoming traffic unless it is solicited** (a reply to an outbound connection) **or matches a rule; allow outgoing traffic unless it matches a rule**. The profile applies by network: Domain when a domain controller is reachable, Private for a network set as private, Public for unidentified networks (the most restrictive).

```powershell
Get-NetFirewallProfile | Format-Table Name, Enabled, DefaultInboundAction, DefaultOutboundAction, LogBlocked
Get-NetFirewallRule -Direction Inbound -Enabled True -Action Allow | Format-Table DisplayName, Profile
```

**Logs for the SOC.** Windows Firewall writes to `%windir%\system32\logfiles\firewall\pfirewall.log` (default maximum 4,096 KB), but logs nothing until **Log dropped packets** or **Log successful connections** is enabled. On Linux, rules with a log action write to the kernel log, starting with the prefix the rule sets (here an `iptables` LOG rule with `--log-prefix "FW-DROP "`; some fields shortened):

```text
Dec  8 10:12:44 web01 kernel: FW-DROP IN=eth0 OUT= SRC=203.0.113.50 DST=10.1.20.15 LEN=60 TTL=52 PROTO=TCP SPT=51544 DPT=22 WINDOW=64240 SYN URGP=0
```

An inbound SYN from an internet address to TCP 22 dropped by the host's firewall: one line is noise, thousands from one source across many hosts are a scan or a brute-force attempt.

| Host firewall | Network firewall |
| --- | --- |
| Per host, rules per application and per network profile | Per segment or perimeter, rules per zone, address and port |
| Sees traffic between hosts of the same subnet | Does not see traffic that stays inside a segment |
| Administrators (or malware with admin rights) can disable it locally; manage it by policy | Independent of the host's integrity |

> **Exam trap.** A host-based firewall filters connections; it does not inspect payloads for malware or exploits (that is antimalware or IPS), and with default settings Windows Firewall does not restrict outbound traffic. Malware beaconing out over HTTPS passes it unless an outbound rule blocks that application.

<!-- section: key-points -->
## Key points

- Signatures match known patterns (precise, blind to new threats); rules encode conditions written by people (techniques, policy); predictive AI scores unknown items with a probability (finds variants, produces false positives and negatives).
- HIDS is a host agent watching logs, file integrity, registry, processes; HIPS also blocks; EDR records telemetry and adds response. HIDS sees decrypted, local activity; NIDS sees packets on a segment.
- Key Windows events: 4624/4625 logons, 4688 process creation, 4720 account created, 4697 service installed, 1102 audit log cleared.
- Antimalware layers hash and pattern signatures, heuristics, behaviour, sandboxing, cloud reputation and machine learning; quarantine is reversible; fileless attacks need behaviour detection.
- Host firewalls filter per host and per application, block lateral movement inside a subnet and log attempts. Windows Firewall: inbound blocked unless solicited or allowed, outbound allowed; profiles Domain, Private, Public; logging off until enabled.
