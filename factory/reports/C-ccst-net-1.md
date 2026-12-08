# C-ccst-net-1 — CCST Networking course, chapters 00, 11, 12, 13 (EN + FR)

Date: 2026-12-08.

## Files written

- `content/ccst-net/course/chapters/00-getting-started.en.md` / `.fr.md` (no objective; follows the az-900 model and the ccst-cyber 00 chapter: format, reading questions, confusing pairs, names and versions, study plan; no key-points section, like both models)
- `content/ccst-net/course/chapters/11-network-models.en.md` / `.fr.md` (1.1.1 in 5 sections)
- `content/ccst-net/course/chapters/12-performance-network-types.en.md` / `.fr.md` (1.2.1 in 3 sections, 1.3.1 in 3 sections)
- `content/ccst-net/course/chapters/13-cloud-services.en.md` / `.fr.md` (1.4.1 in 5 sections)

Checks: `npx tsx factory/check-cert.ts ccst-net 00-getting-started 11-network-models 12-performance-network-types 13-cloud-services` → 0 problems for these chapters; `npm run content:validate -- --cert ccst-net --course --chapters ...` → 0 problem(s) in these chapters (29 problems elsewhere in the certification are other agents' chapters still being written).

## Sources fetched (2026-12-08)

- https://software.es.net/iperf/invoking.html — iperf3: default server port TCP 5201, `-s`, `-c`, `-t` default 10 s, `-u`, `-b` (default 1 Mbit/s for UDP), `-R` (server sends), `-P`. Output format checked by running iperf 3.16 locally (loopback): the summary lines (`[ ID] Interval Transfer Bitrate Retr`, `sender`/`receiver`, `iperf Done.`) are copied from that format; the values in the chapter (941/938 Mbits/sec, 1.10/1.09 GBytes over 10 s) are illustrative, arithmetic checked (iperf uses binary units).
- https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf — NIST SP 800-145: definition, five essential characteristics, SaaS/PaaS/IaaS, private/community/public/hybrid.
- https://documentation.meraki.com/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/Meraki_Cloud_Architecture — only management data goes to the Meraki cloud; user data does not; devices keep their last known configuration when the cloud is unreachable.
- https://www.cisco.com/site/us/en/products/security/secure-client/index.html — product name "Cisco Secure Client (including AnyConnect)".
- Exam facts of chapter 00 come from `factory/reports/R-cisco-5.md` §2 and the CCST facts there (checked 2026-12-08), not re-fetched.

Suggested `course.yaml` references (I did not edit course.yaml): 13-cloud-services → the NIST SP 800-145 PDF and the Meraki Cloud Architecture page; 12-performance-network-types → the iperf3 "Invoking iperf3" page.

## Doubts and points not verified on a fetched page this session

- Written from standard knowledge, not fetched: OSI/TCP/IP layer names (RFC 1122 uses "link" for the lowest TCP/IP layer; the chapter says "network access (also called link)"); Ethernet frame fields and sizes (preamble 7, SFD 1, 6+6+2, 46–1500, FCS 4, 64–1518 bytes), EtherTypes 0x0800/0x86DD/0x0806; IPv4 header ≥ 20 bytes, protocol numbers 1/6/17; IPv6 header 40 bytes; MAC address formats per OS; OUI 24 bits. I am confident of them but did not fetch IEEE 802.3 or RFC 791 (the IEEE standard is not freely readable).
- Windows `ping` output format written from memory (no Windows host here); values chosen so the average is exact (196/4 = 49).
- "About 940 Mbit/s" for a single TCP stream on gigabit Ethernet: derived from frame overhead, matches common measurements, no Cisco page fetched.
- Propagation about 200,000 km/s in fiber (5 ms per 1,000 km), geostationary altitude about 36,000 km, serialization 1,500 bytes = 12 µs at 1 Gbit/s: arithmetic and physics, not fetched.
- Cisco three-tier campus (access, distribution, core; collapsed core): Cisco design-guide vocabulary from knowledge, not fetched.
- Windows 10 end of support "October 14, 2025" in chapter 00: not fetched by me (same statement as the ccst-cyber 00 chapter).
- Cloud product examples (Amazon EC2, Azure Virtual Machines, Google Compute Engine, Azure App Service, Google App Engine, Microsoft 365, Webex) used as well-known examples; names not fetched.
- Chapter 00 lists Cisco Packet Tracer as a practice tool without claiming its price or licence.
- The OSI mnemonic is English ("Please Do Not Throw Sausage Pizza Away") in both languages, presented in French as an English mnemonic.
- The topic text says `show interface status`; the chapter uses the full IOS form `show interfaces status` (the chapter on show commands should state that both are accepted as abbreviations).
- Length: the chapters are about 1,500–2,100 words including tables and code (above the BRIEF's 600–1,200 for fundamentals), in line with the other CCST chapters already written; prose alone is shorter.
- French: "accounting" in AAA follows objectives.yaml ("traçabilité"); "débit" for throughput and "bande passante" for bandwidth follow content/glossary.yaml; "cœur réduit (collapsed core)" and "tunnel partagé (split tunnel)" are my translations, with the English term in parentheses.
