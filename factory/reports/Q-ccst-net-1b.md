# Q-ccst-net-1b — CCST Networking questions, domain `concepts`, prefix `ccstnet-1b-` (EN + FR)

Date: 2026-12-08.

## Output
- 42 questions in `content/ccst-net/questions/concepts/`: 1.4.1 = 21 (`ccstnet-1b-cld-*`), 1.5.1 = 21 (`ccstnet-1b-pro-*`).
- Types: single 31, multi 7 ("Choose two."), dragdrop 3, ordering 1. All or nothing, no NOTE sentence.
- Difficulty: 15 easy / 21 medium / 6 hard (36 / 50 / 14 %).
- 13 questions have exhibits (tickets, firewall rules, a capture summary, a change request, a `tracert` output).
- Checks: `CERT=ccst-net npx tsx factory/validate.ts --prefix ccstnet-1b-` gives 42 files, 0 problem(s). `npm run content:validate -- --cert ccst-net --prefix ccstnet-1b-` gives 0 problems and 0 warnings.
- No ccst-net question existed when I started, so I had no earlier stems to check against. Inside the batch, each question tests a different decision.

## Sources fetched (2026-12-08)
- NIST SP 800-145 PDF, text extracted locally with pdftotext: the five characteristics, SaaS/PaaS/IaaS (what the consumer controls), and the private/community/public/hybrid definitions, with cloud bursting as the example.
- NIST SP 800-46 Rev. 2 PDF, extracted the same way: the telework and remote access definitions, VPN tunnels and portals, MFA recommended, split tunneling (definition, risks, consider disabling it on hotspots), and the dual-interface bridge risk.
- Meraki Cloud Architecture: only management data goes to the cloud, user data does not; devices keep their last known configuration; AES-256 tunnel; the dashboard is browser-based.
- Cisco Secure Client page (title "Secure Client (including AnyConnect)").
- RFCs: 9293 (handshake, reliability, window, RST), 768 (UDP, 8-octet header, no delivery guarantee), 959 (port 21, data port L-1, PASV), 1350 (UDP, port 69, no listing or authentication, 512-byte lock-step), 2131 (ports 67/68, message meanings, relay agents), 1035 (port 53 on UDP and TCP, no UDP for zone transfers, record meanings), 792 (ICMP types 0/3/8/11), 5905 (port 123, strata 1/2–15/16), 9110 (default ports 80/443, "secured" for https), 4253 (SSH on port 22), 3550 (RTP usually over UDP).
- draft-ietf-secsh-filexfer-02 on datatracker: SFTP is the "sftp" subsystem and runs over a secure channel.
- Microsoft Learn `tracert`: ICMP echo with increasing TTL, Time Exceeded, and the output format. The exhibit follows that sample's layout.

## Doubts and choices
- **Port 20.** RFC 959 gives the data port only as "L-1". I state "TCP 20 = FTP active-mode default data port" only in the explanation of distractor d of `ccstnet-1b-pro-sftp-port` (as in the course chapter). No correct answer depends on it.
- **"Hybrid work" has no fetched definition.** NIST defines telework. Hybrid work (office plus remote) comes from general usage and the course chapter. The only question that depends on it is `cld-hybrid-work-meaning`, and its distractors are clearly different ideas.
- **1.4.1 answers inferred from NIST rather than stated on a fetched page:**
  - SaaS: the provider fixes flaws in the application. This is inferred from NIST ("consumer does not manage … individual application capabilities").
  - In IaaS, the customer patches the guest OS. NIST says the consumer "has control over operating systems".
- **Facts not fetched, kept only in explanations of wrong options:**
  - FTP sends credentials in cleartext.
  - HTTP alone does not encrypt.
  - The Meraki dashboard replaces console-by-console configuration.
- **Exhibits:**
  - The browser message "server not found" (`dns-name-fails`) is the user's report in a ticket, not tool output.
  - The capture in `syn-no-reply` is a technician's summary table, not real Wireshark output.
  - Firewall rule tables are generic, not a vendor's CLI.
- **Community cloud** (NIST) is used only as a distractor or unused item. It is not in the objective's list.
- **NTP stratum** question: shuffle is off so strata stay in ascending order. The correct answer is the first option.
- **No question depends on the Catalyst 9200 alternating port-LED meaning.** That LED belongs to another objective.
- **French:** "tunnel partagé (split tunneling)" and "tunnel complet" follow the course chapter; "strate (stratum)", "délai dépassé" and "demande/réponse d'écho" are my translations of the ICMP and NTP terms. Exhibit tables keep "Allow"/"Deny" and "Any" in English, as firewall keywords.
