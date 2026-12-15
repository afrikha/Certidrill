Topic 6.5 asks you to explain how attackers move stolen data out of an organization: DNS tunneling, HTTPS, email, file transfer protocols (FTP, SSH, SCP, SFTP), ICMP, messaging applications, IRC, NTP and cloud storage. The exam expects you to recognize each technique from its traffic pattern, and to choose the control that detects or blocks it. This chapter explains the techniques so that you can recognize and stop them; it gives no attack tooling or working payloads.

<!-- section: exfiltration-model | objectives: 6.5.1 -->
## Exfiltration as the last step of an intrusion

MITRE ATT&CK names the goal of the Exfiltration tactic (TA0010) "The adversary is trying to steal data." By the time data leaves, the attacker has usually already gained access, found the data, and staged it (collected, compressed, often encrypted). Its techniques include:

| ATT&CK technique | What it covers |
| --- | --- |
| T1041 Exfiltration Over C2 Channel | Data leaves through the same channel the malware uses for command and control |
| T1048 Exfiltration Over Alternative Protocol | Data leaves over another protocol than the C2 channel: "FTP, SMTP, HTTP/S, DNS, SMB, or any other network protocol"; sub-techniques for symmetric encrypted, asymmetric encrypted and unencrypted non-C2 protocols |
| T1567 Exfiltration Over Web Service | A legitimate external service: code repositories, cloud storage, text storage sites, webhooks |
| T1537 Transfer Data to Cloud Account | Data copied to another cloud account the attacker controls |
| T1030 Data Transfer Size Limits, T1029 Scheduled Transfer | Small chunks or fixed times to stay under volume thresholds |
| T1052 Exfiltration Over Physical Medium, T1011 Exfiltration Over Other Network Medium | USB storage, Bluetooth: paths that bypass the corporate network |

Command and control techniques carry exfiltration too: T1071 Application Layer Protocol (web, file transfer, mail, DNS, publish/subscribe protocols), T1095 Non-Application Layer Protocol (ICMP, raw UDP) and T1572 Protocol Tunneling (one protocol inside another, such as SSH port forwarding or DNS over HTTPS).

Cisco Talos observes (March 2026) that ransomware operators now exfiltrate mostly with legitimate tools: built-in utilities (PowerShell, robocopy, bitsadmin, curl), third-party sync and backup tools (rclone, Syncthing, restic) and cloud command-line tools (AWS CLI, AzCopy, gcloud). The traffic looks like normal HTTPS to trusted cloud providers, so Talos concludes that "reliable detection requires correlation across endpoint, network, and cloud telemetry", with behavioral signals rather than tool names.

> **Exam trap.** Exfiltration is about the data leaving, not about how the attacker got in. A stem that describes a phishing email followed by large uploads to a file-sharing site asks about the second part: exfiltration over a web service, stopped by DLP and application control, not by the anti-phishing control.

<!-- section: dns-tunneling | objectives: 6.5.1 -->
## DNS tunneling

DNS is allowed almost everywhere and rarely inspected, which makes it the classic covert channel. The attacker registers a domain and runs its authoritative name server. Malware inside the network encodes data into subdomain labels of queries for that domain; the corporate resolver, doing its job, forwards each query to the attacker's server, which decodes it. Replies (TXT records, A records or others) carry commands back. RFC 1035 limits a label to 63 octets and a name to 255 octets, so a file leaves as thousands of queries.

**Signs.** Long subdomain labels with encoded, random-looking strings; a high number of unique subdomains under one domain; high query volume from one host, often from a process that is not a browser; unusual record types for the client (many TXT queries); queries sent directly to external DNS servers instead of the internal resolver. MITRE's detection guidance lists high volume, long subdomain lengths and encoded payload patterns.

**Controls.**
- Force all clients to use the internal or cloud resolver, and block outbound DNS (UDP and TCP 53) from any other host at the firewall. MITRE's mitigation: filter DNS requests to unknown, untrusted or known bad domains, and resolve through on-premise or proxy servers. This step is necessary but not sufficient: the internal resolver still forwards each tunneled query to the attacker's authoritative server (Talos), so restricting port 53 removes direct queries, not the tunnel. The resolvers' own lookups need DNS-layer security or DNS monitoring.
- DNS-layer security: Cisco Secure Access has a **DNS Tunneling VPN** threat category, which "Blocks VPN services that allow users to disguise their traffic by tunneling it through the DNS protocol", next to Command Control Callbacks, Malware, Potentially Harmful Domains, Newly Seen Domains and Dynamic DNS.
- Watch encrypted DNS: DNS over HTTPS (RFC 8484) carries queries inside HTTPS, so a client that uses its own DoH resolver bypasses DNS-layer controls. Block unapproved DoH resolvers and inspect HTTPS where possible.

> **Exam tip.** "Thousands of queries for long random subdomains of one rarely seen domain" is DNS tunneling. "Queries to many random domains that do not exist" is a domain generation algorithm (DGA) looking for its C2 server. Both show up in DNS telemetry; only the first carries data out.

<!-- section: web-cloud-messaging | objectives: 6.5.1 -->
## HTTPS, cloud storage and messaging applications

**HTTPS.** Uploads over TLS look like any other web traffic and hide their content. Exfiltration over HTTPS goes to attacker servers, to compromised sites, or to legitimate services. Without decryption, the network sees only the destination (SNI, IP address, reputation), the volume and the timing. Controls: TLS decryption on the secure web gateway or firewall for the categories where it is allowed (Secure Firewall decrypts TLS up to 1.3, DNS over HTTPS and over TLS, FTPS, SMTPS, IMAPS, POP3S and QUIC; other encrypted traffic, such as SSH, can be allowed or blocked but not inspected), data loss prevention (DLP) on the decrypted content, destination reputation and category filtering, and alerts on outbound volume that departs from the host's baseline (uploads larger than downloads).

**Cloud storage.** ATT&CK T1567.002 cites Dropbox and Google Docs; Talos adds rclone and cloud command-line tools copying archives to storage buckets. The problem is that the same services are often sanctioned for business. Controls: keep users on the organization's tenant (tenant controls), block unsanctioned storage applications, inspect uploads with DLP (Cisco Secure Access Real Time rules for traffic through its proxy, SaaS API rules for files already in sanctioned tenants), and restrict cloud permissions (MITRE M1022 and M1018: access control lists on cloud storage, temporary credentials).

**Messaging applications and webhooks.** Chat and messenger services (consumer messengers, collaboration tools) accept file uploads and expose bot and webhook APIs. ATT&CK lists T1567.004 Exfiltration Over Webhook, and a procedure example uses the Telegram API with a bot token to upload stolen data. To the network, it is HTTPS to a well-known SaaS domain. Controls: application control that identifies the messaging application and blocks file transfer or the whole application, DLP on uploads, and endpoint telemetry that shows which process opened the connection.

> **Exam trap.** Blocking a destination IP address does not stop HTTPS exfiltration to a cloud service: the service has many addresses and legitimate users need some of them. The answers that work are identity- and content-aware: application control, DLP on decrypted traffic, tenant controls.

<!-- section: email-file-transfer | objectives: 6.5.1 -->
## Email and file transfer protocols

**Email.** Data leaves as attachments or message bodies, sent from the corporate mail system, from webmail, or directly over SMTP by malware (ATT&CK cites malware with "routines for exfiltration over SMTP, FTP, and HTTP"). An attacker with a mailbox's credentials can also create an inbox or transport rule that forwards mail to an outside address (ATT&CK T1114.003 Email Forwarding Rule, a Collection technique that keeps working after a password reset). Controls: outbound DLP on the mail system, auditing forwarding rules and alerting on or disabling automatic forwarding to external addresses (MITRE M1042), and blocking outbound SMTP (TCP 25) from every host except the mail servers.

**FTP.** FTP (TCP 21 for control) sends credentials and data in cleartext; MITRE's detection guidance cites unencrypted transfers (TFTP, FTP, HTTP) of configuration files, routing tables or logs to untrusted addresses, such as a router running `copy run ftp:`. Because it is cleartext, an IPS or DLP can read the content. Control: block outbound FTP and TFTP except to known servers.

**SSH, SCP and SFTP.** SCP and SFTP run inside SSH (TCP 22), so the content is encrypted and the firewall sees only an SSH session. SSH port forwarding (T1572) can also tunnel other protocols. Signs: SSH sessions from workstations to the internet, long sessions with large outbound volume, SSH on unusual ports, transfer tools started by unexpected parent processes. Controls: allow outbound SSH only from administrative jump hosts to known destinations, identify SSH as an application whatever the port, and monitor process-to-network activity on endpoints.

| Protocol | Content visible to the network? | First control |
| --- | --- | --- |
| SMTP (no TLS), FTP, TFTP, HTTP | Yes | IPS or DLP inspection, egress filtering |
| HTTPS, SMTP with TLS | No, unless decrypted | Decryption with DLP, reputation, volume baselines |
| SSH, SCP, SFTP | No | Egress filtering by source and destination, endpoint telemetry |

<!-- section: icmp-irc-ntp | objectives: 6.5.1 -->
## ICMP, IRC and NTP covert channels

**ICMP.** Echo request and echo reply messages carry a data field that ping fills with filler bytes; a tunnel fills it with data. MITRE notes that ICMP "is not as commonly monitored as other Internet Protocols such as TCP or UDP". Signs: ICMP to internet hosts at high rates or with larger or variable payloads instead of the fixed-size pings of the operating system, ICMP generated by user processes (scripts, shells) rather than system tools, echo replies that are not mirrors of the requests. Controls: allow outbound ICMP only from the hosts that need it, limit allowed types and sizes at the firewall, inspect with IPS signatures.

**IRC.** Internet Relay Chat is an old but still observed C2 and exfiltration channel: ATT&CK lists several malware families that "used IRC for C2". IRC servers have long listened on TCP 6667 for plaintext, and RFC 7194 assigns TCP 6697 for IRC over TLS. A business network rarely needs IRC: block it by application identification, not only by port, since servers can listen on any port.

**NTP.** NTP uses UDP 123. Its packet has a 48-octet header followed by optional extension fields (RFC 5905), and timestamps and extension fields can be abused to hide small amounts of data in what looks like time synchronization. Signs: NTP traffic to servers outside the approved list, NTP from hosts that are not time clients, many packets or extension fields where a client normally polls at long intervals. Controls: point all devices to internal NTP servers, allow outbound UDP 123 only from those servers, and authenticate NTP where supported.

> **Exam tip.** For every covert channel the generic defense is the same: allow the protocol only between the hosts that need it (egress filtering), then compare what you see with what normal looks like for that protocol (packet sizes, rates, directions, process). A protocol that "must be allowed everywhere" is the one to watch.

<!-- section: detect-stop | objectives: 6.5.1 -->
## Detecting and stopping exfiltration

| Signal | Where it is seen | Cisco example |
| --- | --- | --- |
| Queries to tunneling services, C2 domains, newly seen domains | DNS-layer security | Cisco Secure Access threat categories, Investigate |
| Sensitive content in uploads, mail, SaaS | DLP on decrypted traffic and SaaS APIs | Cisco Secure Access DLP |
| Unsanctioned applications (storage, messengers, IRC, SSH to the internet) | Application control | Cisco Secure Firewall AVC, Cisco Secure Access application policies |
| Unusual volume, direction, rate or protocol per host | Flow telemetry (NetFlow, IPFIX) | Cisco Secure Network Analytics, Cisco XDR |
| Unexpected process opening the connection, staging (compression, archives) | Endpoint telemetry (EDR) | Cisco Secure Endpoint |
| The whole chain across these sources | Correlation | Cisco XDR incidents, Splunk Enterprise Security detections |

MITRE's mitigations for exfiltration over alternative protocols summarize the toolbox: Data Loss Prevention (M1057), Filter Network Traffic (M1037), Network Intrusion Prevention (M1031), Network Segmentation (M1030), plus access control lists and identity controls on cloud storage. Talos adds that single events are weak signals; cumulative transfers per host and destination, tools launched by unexpected parent processes or from unusual directories, and destinations unusual for the tool or the organization are strong ones when combined.

> **Exam trap.** No single product sees everything. Encrypted exfiltration hides content from the network, so the network sees only volume and destination; the endpoint sees the process but not the destination's reputation. Questions that ask how to detect a low-and-slow transfer to a trusted cloud service point to correlation (XDR or SIEM) rather than one sensor.

<!-- section: key-points -->
## Key points

- ATT&CK TA0010: over C2 channel (T1041), over alternative protocol (T1048: FTP, SMTP, HTTP/S, DNS, SMB), over web service (T1567: cloud storage, code repositories, webhooks), to a cloud account (T1537), size limits and scheduled transfers.
- DNS tunneling: data in long encoded subdomains, replies in TXT or other records; controls: internal resolvers only and block outbound 53 (necessary, not sufficient: the resolver forwards the queries), DNS-layer security (DNS Tunneling VPN category), control DoH.
- HTTPS, cloud storage, messengers: content hidden by TLS; controls: decryption with DLP, application control, tenant controls, volume baselines.
- Email: outbound DLP, audit and restrict external auto-forwarding (T1114.003), block direct SMTP from hosts. FTP is cleartext (inspectable); SSH, SCP and SFTP are encrypted (control by source, destination and endpoint telemetry).
- ICMP: payloads in echo messages, watch size and rate; IRC: TCP 6667, 6697 with TLS (RFC 7194), block by application; NTP: UDP 123, header plus extension fields, allow only to approved servers.
- Detection needs correlation of DNS, flow, endpoint and cloud telemetry; Talos: legitimate tools and trusted clouds make behavior, not tool names, the signal.
