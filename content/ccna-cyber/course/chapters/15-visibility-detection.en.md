An analyst can only detect what the sensors see, and can only act on what the data lets them isolate. This chapter covers four exam topics that build on each other: why visibility is hard on networks, hosts and in the cloud (1.8), how a traffic profile reveals data leaving the organization (1.9), how the 5-tuple isolates one host in a mass of grouped logs (1.10), and how rule-based detection differs from behavioral and statistical detection (1.11). Exam items show a short log extract or a monitoring situation and ask what is missing, what is suspicious or which method would detect it.

<!-- section: visibility-challenges | objectives: 1.8.1 -->
## Challenges of data visibility: network, host and cloud

Visibility means having the data needed to see an activity: the packets, the flows, the logs and the host events, collected at the right place and kept long enough. Each environment loses visibility for different reasons.

| Environment | Typical visibility gaps | What restores some visibility |
| --- | --- | --- |
| Network | Encrypted traffic (TLS, VPN), NAT/PAT hiding internal addresses, tunnels, east-west traffic that never crosses a sensor, high-speed links that sensors drop packets on, asymmetric routing (each direction on a different path) | Sensors at segment boundaries, NetFlow or IPFIX from switches and routers, TLS inspection where allowed, NAT logs, endpoint telemetry |
| Host | No agent installed (unmanaged, IoT, BYOD, contractor devices), logging disabled or too verbose to keep, local logs deleted by the attacker, memory-only (fileless) activity, encrypted disks hiding content from offline analysis | Agent-based endpoint protection and EDR, central log forwarding, process and command-line auditing, host baselines |
| Cloud | Shared responsibility: the provider controls the physical network and the hypervisor, so classic taps and SPAN ports do not exist; resources are short-lived (containers, autoscaling) with changing addresses; traffic between services stays inside the provider; SaaS logs only what the provider exposes | Provider flow logs and audit logs (for example VPC Flow Logs, API activity logs), cloud-native security tools, CASB and API integrations, agents in workloads |

Common causes across all three:

- **Volume.** Collecting everything is expensive; teams sample flows or shorten retention, and the gap appears when an incident is discovered months later. With sampled flow export (for example one packet in 1,000 selected at random), a short session can leave no flow record at all.
- **Time.** Logs without synchronized clocks (NTP) cannot be correlated across devices.
- **Context.** An IP address is not a user. DHCP, NAT and VPN pools reassign addresses, so the analyst needs the lease, translation or session log for the exact time.
- **Blind spots by design.** Traffic between two virtual machines on the same host, or between two containers on the same node, never reaches a physical sensor.

> **Exam trap.** NetFlow, cloud flow logs and firewall connection logs show **who talked to whom, when and how much**, not the content. If the question needs the payload (a file name in an HTTP request, the text of a command), only full packet capture or the application log can answer, and only if the traffic is not encrypted.

<!-- section: data-loss-traffic-profiles | objectives: 1.9.1 -->
## Identifying potential data loss from traffic profiles

A traffic profile is the normal pattern of a host or a network: how much data it sends and receives, to which destinations, with which protocols, at which hours. Data exfiltration usually changes that pattern, even when the content is encrypted.

**The upload-to-download ratio.** A user workstation is a consumer: it downloads much more than it uploads (web pages, email, updates). A server is often a producer. A workstation that suddenly **sends** gigabytes to the internet has reversed its ratio and is the first thing to check.

| Profile indicator | Why it suggests data loss | Benign explanation to rule out |
| --- | --- | --- |
| Large outbound volume from a host that normally consumes | Files are being copied out | Backup job, video conference, legitimate cloud sync |
| Transfers to a new or rare external destination (new country, new ASN, newly registered domain) | Attacker-controlled storage or server | New SaaS adopted by the business |
| Activity outside business hours or from a host whose user is absent | Automated exfiltration or an attacker using a stolen session | Scheduled tasks, maintenance windows |
| Protocol or port unusual for the host (FTP, SSH, high ports, direct IP connections without DNS) | Channel chosen to bypass proxies and filters | Administrator tools |
| DNS anomalies: very long subdomain labels, many unique subdomains of one domain, high volume of TXT queries | DNS tunneling: data encoded in queries to an attacker's name server | Some security and CDN services use long names |
| ICMP packets with large or varying payloads | Data hidden in ICMP echo traffic | Path MTU tests |
| Many small transfers at regular intervals (low and slow) | Exfiltration staged to stay under volume thresholds | Telemetry, heartbeats |
| Uploads to personal cloud storage, webmail or file-sharing sites | Insider data theft | Sanctioned collaboration tools |

Example: NetFlow summary for one internal host over 24 hours.

```text
Host 10.20.30.41 (Finance workstation), last 24 h
Hour   Destination        Proto  Dport  Bytes out    Bytes in
09:00  198.51.100.20      TCP    443    2.1 MB       48.6 MB
14:00  198.51.100.20      TCP    443    1.4 MB       31.2 MB
02:00  203.0.113.77       TCP    443    6.8 GB       12.3 MB
03:00  203.0.113.77       TCP    443    7.1 GB       11.9 MB
```

The daytime rows match a consumer profile. The 02:00 and 03:00 rows show a new destination, outside business hours, with outbound bytes more than 500 times larger than inbound: potential data loss, even though the payload (TLS on 443) cannot be read. The next step is to identify the destination (reputation, domain, owner), the process on the host that opened the connection and the files it accessed.

> **Exam tip.** In a data-loss item, compare **bytes out** with **bytes in** and look at the **time** and the **destination**. A port number alone (443) proves nothing: exfiltration over HTTPS looks like normal web traffic except for its volume and direction.

<!-- section: five-tuple | objectives: 1.10.1 -->
## Using the 5-tuple to isolate a compromised host

The 5-tuple is the set of five fields that identify a network conversation:

1. Source IP address
2. Source port
3. Destination IP address
4. Destination port
5. Protocol (TCP, UDP, ICMP...)

Firewalls, NetFlow, IDS alerts and proxy logs all record these fields, so the 5-tuple is the common key to group and correlate events from different tools. The method to isolate a compromised host in a grouped set of logs:

1. **Start from what is known to be bad**: an external IP or domain on a threat intelligence list, a destination port used by malware, an IDS alert.
2. **Filter** every log source on that field (destination IP 203.0.113.66, for example).
3. **Group** the remaining records by source IP to see which internal hosts talked to it.
4. **Compare** the other tuple fields: the compromised host usually shows a pattern the others do not (repeated connections, a fixed interval, an unusual destination port, a large byte count).
5. **Pivot** on that source IP: what else did it contact, and what did the host do at that time (process, user, DHCP lease)?

Example: firewall connection logs filtered on a known command-and-control address.

```text
Time      Src IP        Src port  Dst IP          Dst port  Proto  Bytes
10:01:07  10.1.5.23     49811     203.0.113.66    8443      TCP    912
10:06:07  10.1.5.23     49840     203.0.113.66    8443      TCP    904
10:11:07  10.1.5.23     49866     203.0.113.66    8443      TCP    918
10:14:52  10.1.7.40     52114     203.0.113.66    443       TCP    3410
10:16:07  10.1.5.23     49893     203.0.113.66    8443      TCP    911
```

Two internal hosts reached the suspicious address. Host 10.1.7.40 made one HTTPS connection, which could be a user clicking a link. Host 10.1.5.23 connects to the same destination IP, destination port and protocol **every five minutes**, with a new source port each time and almost the same byte count: that is a beacon, the typical pattern of malware checking in with its command-and-control server. 10.1.5.23 is the host to isolate first; 10.1.7.40 still needs a check.

Points the exam tests about the tuple fields:

- The **source port** of a client is ephemeral and changes with each connection; the destination port identifies the service. Grouping on source port alone rarely isolates anything.
- Behind PAT, many internal hosts share one public source IP: outside logs show the translated address, and the **translated source port** plus the NAT log is what leads back to the internal host.
- Intermediaries end the 5-tuple as PAT does: an explicit proxy turns each connection into two (client to proxy, proxy to destination), and a recursive DNS resolver queries other servers on its clients' behalf. Edge records then show the proxy or resolver as the source; its own logs lead back to the client.
- The 5-tuple identifies a conversation, not a user or a process: the host's logs supply those.

> **Exam trap.** The protocol field is the transport protocol (TCP 6, UDP 17, ICMP 1), not the application. "HTTPS" is inferred from TCP plus destination port 443; malware can use port 443 without speaking HTTPS.

<!-- section: detection-methods | objectives: 1.11.1 -->
## Rule-based detection versus behavioral and statistical detection

NIST SP 800-94 (Guide to Intrusion Detection and Prevention Systems) describes the two families behind this topic.

**Rule-based (signature-based) detection.** "A signature is a pattern that corresponds to a known threat. Signature-based detection is the process of comparing signatures against observed events to identify possible incidents." A Snort rule matching a byte sequence, an antivirus hash, a SIEM rule "five failed logins then a success" and a blocklist of known-bad domains are all rule-based. SP 800-94 adds that signature-based detection is "very effective at detecting known threats but largely ineffective at detecting previously unknown threats, threats disguised by the use of evasion techniques, and many variants of known threats": renaming `freepics.exe` to `freepics2.exe` defeats a signature looking for the first name.

**Behavioral and statistical (anomaly-based) detection.** "The process of comparing definitions of what activity is considered normal against observed events to identify significant deviations." The system builds **profiles** of normal behaviour for users, hosts, connections or applications during a **training period** (days, sometimes weeks), then uses statistical methods to flag deviations: a host that suddenly opens 2,000 connections, a user who sends ten times their usual number of emails, a server whose CPU stays at 100 %.

| Criterion | Rule-based (signature) | Behavioral and statistical (anomaly) |
| --- | --- | --- |
| Compares events with | Known patterns of attacks or policy violations | A baseline of normal activity |
| Detects unknown (zero-day) threats | Poorly | Yes, if the threat changes behaviour |
| Detects variants and evasion | Poorly: a small change defeats an exact signature | Better: behaviour often stays abnormal |
| False positives | Low for well-written signatures | Higher: any unusual but legitimate activity triggers alerts |
| Explaining an alert | Easy: the alert names the rule and the matched content | Hard: the analyst sees "deviation" and must find why |
| Set-up | Signatures must be written and updated continuously | Needs a training period and periodic re-baselining |
| Main weakness | Blind to what has no signature yet | Baseline poisoning: malicious activity present during training, or increased slowly, becomes "normal" |

Profiles can be **static** (regenerated only on request, so they drift out of date) or **dynamic** (adjusted constantly, but an attacker who raises activity slowly can teach the profile that it is normal). A monthly maintenance job missed during training will trigger alerts when it runs: a classic false positive of anomaly detection.

In practice, tools combine both. An NGFW or IPS uses signatures for known exploits and protocol analysis, while a network behaviour analysis tool fed by NetFlow and a user and entity behaviour analytics (UEBA) module in the SIEM supply the statistical side. Sliding window anomaly detection (topic 1.3) is one statistical technique: it compares recent activity within a moving time window with the baseline.

| Situation | Best method |
| --- | --- |
| Block a known exploit with a published CVE and a vendor signature | Rule-based |
| Detect a new ransomware strain with no signature that encrypts thousands of files per minute | Behavioral |
| Spot a service account that starts logging in at night from a new subnet | Behavioral (UEBA) |
| Alert on any Telnet session, which policy forbids | Rule-based |
| Notice a host whose DNS query volume is ten times its 30-day average | Statistical |

> **Exam trap.** "Behavioral" does not mean "no false positives". Anomaly detection catches the unknown at the cost of **more** false positives; signature detection has fewer false positives but more **false negatives** for new attacks.

<!-- section: key-points -->
## Key points

- Visibility gaps: network (encryption, NAT, tunnels, east-west, asymmetric routing), host (no agent, disabled or deleted logs, fileless activity), cloud (no taps, shared responsibility, ephemeral resources, provider-defined logs).
- Flow and connection logs show who, when and how much, never the content.
- Data loss shows in the profile: reversed upload-to-download ratio, new destinations, off-hours transfers, unusual protocols, DNS or ICMP tunneling, low-and-slow transfers.
- 5-tuple = source IP, source port, destination IP, destination port, protocol; filter on the bad indicator, group by source, compare patterns (beacon intervals, byte counts), pivot.
- Signature detection: known threats, few false positives, blind to new variants. Anomaly detection: baseline plus statistics, catches unknown threats, more false positives, vulnerable to baseline poisoning.
