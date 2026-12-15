# QZ-scor-63-exfiltration — report

File: `content/scor/quizzes/63-exfiltration.yaml`, 10 questions on 6.5.1 (6 single, 2 multi, 2 dragdrop). Check: `npx tsx factory/check-quiz.ts scor 63-exfiltration` → 0 problem(s), 0 warning(s), run after the candidate reread too.

## Plan and difference from the mock exam

The 21 mock-exam questions on 6.5.1 (`questions/access/scor-6b-exf-*`) were read first. The quiz avoids their decisions:

| # | Decision tested | Mock question nearest, and difference |
|---|---|---|
| 1 | RFC 1035 label and name limits explain the query count of a DNS tunnel | none |
| 2 | Secure Access DNS Tunneling VPN category | none on 6.5.1 (scor-4a-sia-legit-sites-categories, objective 4.2.1, asks for other categories) |
| 3 | Many random domains, mostly NXDOMAIN = DGA, not tunneling | dns-query-names (answer: tunneling); this one is the reverse case |
| 4 | Auto-forwarding inbox rule: disable/alert external forwarding; the TCP 25 egress rule does not help | smtp-direct (answer: the egress rule) |
| 5 | Messenger exfiltration after phishing: control on the exfiltration stage (application control + DLP), not anti-phishing | webhook-messenger (asks for the ATT&CK technique) |
| 6 | Which transfers a sensor without decryption can read: TFTP and HTTP; SMTP after STARTTLS cannot | ftp-cleartext (single, answer FTP) |
| 7 | ATT&CK: T1041, T1029, T1011, T1572 (traps T1030, T1052) | the mock tests T1048.003, T1567.002/.004, T1537, T1030 |
| 8 | DNS tunnel through the internal resolvers although port 53 egress is restricted | dns-egress-acl (answer: restrict port 53 to the resolvers); here that is already done and insufficient |
| 9 | Which Cisco product's telemetry yields each finding (DNS-layer, flows, endpoint, XDR correlation); DLP blind to SFTP | channel-control-match maps channels to controls |
| 10 | SSH on TCP 443: application-based rule on any port + endpoint process lineage; TLS decryption does not cover SSH | ssh-egress-acl (port-based ACL from the jump host) |

## Sources fetched (2026-12-15)

- RFC 1035 (rfc-editor.org): labels 63 octets, names 255 octets, UDP 512 octets, TTL signed 32-bit.
- MITRE ATT&CK: T1029, T1011 (T1011.001 Bluetooth), T1041, T1030, T1052, T1572 (tactic Command and Control; SSH port forwarding, DoH), T1567 (M1057, M1021), T1568.002, T1071.004, T1048, T1048.003, T1114.003 (M1042 "Consider disabling external email forwarding", M1047, M1060).
- Talos: "Detecting DNS Data Exfiltration" (2016: the lookup is forwarded to the attacker's name server; long labels, unique subdomains); "Everyday tools, extraordinary crimes" (March 2026: correlation of endpoint, network and cloud telemetry).
- FMC 10.x Application detection page ("identify services running at any port"; SSH listed as an application protocol) and Traffic Decryption Overview (decrypted protocols: TLS up to 1.3, DoH/DoT, FTPS, SMTPS, IMAPS, POP3S, QUIC; "encrypted traffic cannot be inspected"; StartTLS detection).
- Cisco Secure Network Analytics data sheet (NetFlow/IPFIX, alarms on data hoarding and exfiltration); Cisco XDR "Incidents" (correlated events from integrated products, mapped to ATT&CK).
- Secure Access "Threat Category Descriptions" (securitydocs.cisco.com/docs/csa/olh/120966.dita): **WebFetch returned 503 twice**; the page was read with curl (HTTP 200), and the DNS Tunneling VPN, Newly Seen Domains, Dynamic DNS, Command Control Callbacks and Potentially Harmful Domains descriptions used in Q2 and Q9 are quoted from that copy.

## Doubts and unverified points

- Q10: the FMC decryption page does not name SSH; the explanation says SSH is not among the protocols the page lists, which is what the page shows. It is not a Cisco sentence saying "SSH cannot be decrypted".
- Q10: the wording "connection events identify the application protocol" uses a field name I did not see on a fetched page in this run (the application detection page speaks of detecting the application protocol). No answer depends on the field name.
- Q9: XDR incidents are described as "groups of correlated events" from integrated products; the page does not name endpoint, DNS and flow sources specifically. The mapping product → finding follows the chapter's detection table.
- Q4 rests on MITRE T1114.003, a Collection sub-technique; the chapter puts auto-forwarding alerts under email exfiltration controls. Consistent, but the chapter does not name T1114.003.
- Q3 (DGA) tests the chapter's exam tip that distinguishes DGA from tunneling; DGA itself is a command and control technique (T1568.002), not exfiltration.

## Chapter 63 remarks (for FIX-scor-course part 3)

- The chapter says resolving through internal servers is MITRE's mitigation for DNS tunneling, but does not say explicitly that the internal resolver still forwards tunneled queries to the attacker's authoritative server (Talos 2016 says so). One sentence would make clear that restricting port 53 to the resolvers is necessary but not sufficient without DNS-layer security on the resolvers' upstream traffic. Q8 relies on the mechanism the chapter describes ("the corporate resolver, doing its job, forwards each query").
- Possible addition: TLS decryption on Secure Firewall covers TLS-based protocols only (list on the Traffic Decryption Overview page), so SSH/SCP/SFTP content stays opaque; the chapter's protocol table implies it.
- Possible addition: T1114.003 Email Forwarding Rule and MITRE's "consider disabling external email forwarding".
- No statement of the chapter was found wrong.
