# Q-ccst-cyber-2a: report

43 standalone questions, English and French, in `content/ccst-cyber/questions/network/`, prefix `ccstcyber-2a-`, all `status: draft`.

- Objectives: 2.1.1 = 21, 2.2.1 = 4, 2.2.2 = 4, 2.2.3 = 4, 2.2.4 = 4, 2.2.5 = 3, 2.2.6 = 3.
- Types: single 32, multi 7 (all "Choose two.", 5 options), dragdrop 3, ordering 1. The task asked for about 31 singles; 32 is within ±1.
- Difficulty: 15 easy, 22 medium, 6 hard (35 / 51 / 14 %).
- Exhibits: 14 questions (Linux `netstat`, `tcpdump`, Windows `arp -a`, `ipconfig`, `ipconfig /all`, `nslookup`, an HTTP request, IOS `show ip nat translations`, a ticket).
- Checks: `CERT=ccst-cyber npx tsx factory/validate.ts --prefix ccstcyber-2a-` reports 0 problems. `npm run -s content:validate -- --cert ccst-cyber --prefix ccstcyber-2a-` reports 0 problems and 0 warnings.
- 2.1.1 covers each protocol the topic names: TCP (SYN flood, mitigations, Telnet hijack), UDP (reflection and amplification), HTTP (cleartext, `Secure` cookie, HTTPS plus HSTS), ARP (cache, DAI, broadcast-domain scope), ICMP (sweep, block-all, tunnel), DHCP (rogue server, starvation, snooping trust, ordering of the response), DNS (poisoning, DNSSEC compared with DoT and DoH, tunneling), plus one dragdrop that matches symptoms to protocols.
- The questions follow the course chapters `21-tcpip-vulnerabilities` and `22-addressing-segmentation`. No answer contradicts them.

## Sources fetched (2026-12-08)

RFC 4987, 4251, 2827, 2644, 4033, 7858, 5452, 4890, 3927, 6105, 8981 (read for checking, not cited), 2131, 4632 and 1918 (rfc-editor.org). Also:

- CISA, "UDP-Based Amplification Attacks"
- OWASP Session Management Cheat Sheet
- Cisco Catalyst 9300 17.12 guides: DAI and port security
- Cisco tech note 217055 on DHCP snooping
- Cisco IOS XE 17.x NAT configuration guide
- NIST SP 800-41 Rev. 1 and NIST SP 800-207 (PDFs, text extracted locally)
- IEEE RA EUI/OUI guidelines (PDF)
- Apple "Use private Wi-Fi addresses on Apple devices"
- Microsoft Learn: `ipconfig` and "Windows Firewall"
- MITRE ATT&CK T1095 and T1071.004 pages

The ATT&CK pages are cited only as references. No answer depends on a technique ID, on a tactic name or on the number of tactics.

## Doubts and deviations

1. **tcpdump output formats were not checked by running tcpdump.** Installing it locally was refused. The formats come from known tcpdump output and the man page examples:
   - `ICMP echo request, id …, seq …, length …`
   - `Flags [S], seq …, win …, length 0`
   - `4411+ TXT? name. (70)`, with the DNS lengths computed for the names shown
   - `UDP, length 1432` with `-q`, in `ccstcyber-2a-udp-reflection`

   The `-q` form is the least certain. A reviewer with tcpdump should check that `-q` prints `UDP, length N` for port-53 traffic.
2. **MAC flooding (`ccstcyber-2a-mac-flooding`).** The Cisco port-security page I fetched does not name MAC flooding or table overflow. The attack description comes from general knowledge and from the course. The page does confirm the default of one secure MAC address, the shutdown violation mode and the per-port limit.
3. **Routers rewrite the layer-2 header (`ccstcyber-2a-mac-remote`).** No fetched page states this in so many words. The cited DAI page only frames ARP within a broadcast domain. A better reference would help if the orchestrator knows one on an accepted host.
4. **PCI DSS scope reduction (`ccstcyber-2a-m-seg-benefits`).** I checked this fact in the PCI SSC information supplement "Guidance for PCI DSS Scoping and Network Segmentation" (December 2016). `www.pcisecuritystandards.org` redirects that PDF to `listings.pcisecuritystandards.org`, a host that `lib/vendors.ts` does not accept. The question therefore cites NIST SP 800-41 only. The orchestrator could add that host.
5. **Windows network profiles (`ccstcyber-2a-m-public-wifi`).** The support.microsoft.com page "Make a Wi-Fi network public or private in Windows" returned 404, so I cite the Learn page "Windows Firewall". It states that the Public profile is for airports and coffee shops and is the default for unidentified networks.
6. **IEEE reference title.** The PDF's heading is "Guidelines for Use of Extended Unique Identifier (EUI), Organizationally Unique Identifier (OUI), and Company ID (CID)", and its XMP title is "IEEE RA Guidelines for Use of EUI, OUI, and CID". I used the heading. The OUI statement says "typically" because MA-M and MA-S blocks share an IEEE RA OUI.
7. **Overlap with other batches.**
   - `ccstcyber-2a-d-seg-zones` places the public website in the DMZ, a decision close to `ccstcyber-2b-dmz-servers-multi` (2.3.1). It is one target among four.
   - I replaced my first 2.2.3 question (isolate unpatchable IP cameras in a VLAN) with a microsegmentation question, because `ccstcyber-1a-iot-cameras-mirai` and `ccstcyber-4a-vm-unpatchable-isolate` already test isolating unpatchable devices.
8. **`show ip nat translations`.** The inside global ports equal the inside local ports, because IOS PAT keeps the original source port when it is free. The course example shows remapped ports (1024, 1025). Both are valid IOS behaviour.
9. **Out-of-scope check.** No question teaches attack tooling, and every exhibit shows defensive observation. Nothing depends on CVSS or NIST SP 800-61 versions.
