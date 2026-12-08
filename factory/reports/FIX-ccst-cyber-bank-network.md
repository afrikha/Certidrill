# FIX-ccst-cyber-bank-network: correction pass, question bank, domain `network` (2026-12-08)

Scope: `content/ccst-cyber/questions/network/` (105 files: 43 `ccstcyber-2a-`, 62 `ccstcyber-2b-`). Every English stem, option, explanation and exhibit was reread with its French counterpart; a script compared the numbers, addresses and code spans of each English/French pair (no mismatch). `npm run -s content:validate -- --cert ccst-cyber`: 525 files, 0 problem(s), 0 warning(s) (the one quiz problem reported, `quizzes/53-incident-response.yaml` missing, belongs to another task).

## Changed files (en + fr)

- `ccstcyber-2b-8021x-roles-match.yaml`, `ccstcyber-2b-8021x-steps-order.yaml`, `ccstcyber-2b-nac-mab-printer.yaml`: reference title completed with "[Cisco Catalyst 9300 Series Switches]", as the page shows it. The page also confirms EAPOL/CDP/STP only before authentication and the MAB fallback after an 802.1X timeout. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/configuration_guide/sec/b_1718_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html
- `ccstcyber-2b-ids-mode-alert.yaml`, `ccstcyber-2b-ips-block-inline.yaml`: reference title completed with "[Cisco SD-WAN]". The page confirms "In IDS mode, the engine inspects the traffic and reports alerts, but does not take any action to prevent attacks". https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/security/ios-xe-17/security-book-xe/intrusion-prevention.html
- `ccstcyber-2b-sae-offline-guessing.yaml`: the explanation of option d ("security guidance is to disable WPS") rested on no fetched page. It now says only that WPS is another way to join and leaves the WPA2 handshake, and so offline guessing, unchanged. The answer does not change. https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9100ax-access-points/wpa3-dep-guide-og.html
- `ccstcyber-2b-saas-customer-tasks-multi.yaml`: removed the unsourced sentence "Most cloud incidents come from this customer side". The rest matches SP 800-145 (consumer manages only limited user-specific settings). https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf
- `ccstcyber-2a-ip-rogue-ra.yaml`: the exhibit is now introduced as an excerpt of `ipconfig`. Windows with privacy addresses also prints a "Temporary IPv6 Address" line, and the exhibit omits it along with other lines. Source: https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig

## Doubts from the Q reports, settled

- 2a item 1, `tcpdump -q` format (`ccstcyber-2a-udp-reflection`): confirmed in tcpdump's `print-udp.c` (current source). With `-q`, UDP prints `UDP, length N`, port 53 included, so the exhibit stays as written. The DNS query lengths `(70)`, `(65)`, `(64)` in `ccstcyber-2a-dns-tunnel` were recomputed (12-byte header + QNAME + 4, no EDNS) and are correct.
- 2b item 1, AP answering directed probes for a hidden SSID (frame 3 of `ccstcyber-2b-ssid-capture-probe`, option e of `ccstcyber-2b-ssid-hidden-effects-multi`): Meraki "How to Configure Hidden SSIDs" says beacons carry a null SSID and that a client with a mismatched name "does not receive a response from the AP when it probes for the wireless network", which implies a response when the name matches. Kept.
- 2b item 3, NAC page title: the page still carries "NAC explained: Control who connects to your network [Guide] - Cisco". It confirms deny, quarantine and posture checks. Kept.
- 2b `mac-filter-private-address`, rule "second hex digit 2, 6, A or E": this follows from the IEEE U/L bit (0x02) and I/G bit (0x01) of the first octet, so it is kept. The answer also rests on the exhibit (the listed address is labelled as the phone's), not on this rule alone.
- Settled rules: no question in this domain depends on CVSS or SP 800-61 versions, password length, PSI, the ATT&CK tactic count or names, the smoke/water detector classing or Nmap output. The two ATT&CK pages (T1071.004, T1095) are cited only as references. No answer depends on a technique ID. No retired product name is used.
- Exhibits rechecked: every CIDR range and count (/23, /27, /30, /32), the ACL wildcards, the first-match and direction logic, the implicit deny, PAT translations, the RFC 1918 boundaries and the locally administered bit of 3A:… are correct.

## Near-duplicates (item 4)

Batches 2a (2.1–2.2) and 2b (2.3–2.5) share no objective. Within each batch, two pairs were examined and judged to be different decisions, so they were left as is:
- `2b-mac-filter-spoofing` (diagnose how a filter was bypassed) vs `2b-mac-filter-radius-spoof` (judge whether moving the list to RADIUS removes the weakness);
- `2b-ips-block-inline` (choose a technology for a requirement) vs `2b-ids-mode-alert` (interpret an alert with a false-negative distractor).

A reviewer who prefers stricter separation could rewrite one question of each pair. The 2a dragdrop `d-symptom-protocol` repeats in one line each the symptoms of the single questions (SYN flood, ARP, rogue DHCP, DNS). That is normal for a matching item, and it was kept.

## Not confirmed / left as is

- `ccstcyber-2a-mac-flooding`: no fetched Cisco page names MAC flooding or table overflow. The port-security facts (one secure MAC by default, violation modes) are confirmed. The attack mechanism (flooding when the table is full) is basic switch behaviour. Kept.
- `ccstcyber-2a-mac-remote` and `2a-m-mac-facts` option e: routers rewriting the layer-2 header is fundamental, but no fetched page says so in so many words. The DAI reference is weak; the orchestrator could supply a better accepted source.
- `ccstcyber-2a-m-seg-benefits`: PCI DSS scope reduction was checked by the 2a agent on the PCI SSC scoping supplement. Its PDF redirects to `listings.pcisecuritystandards.org`, which is not accepted, so the question still cites SP 800-41 only.
- `ccstcyber-2b-hypervisor-bare-metal`: the "type 1 / type 2" labels are not on SP 800-125, which says "bare metal" and "hosted". The answer is decided by "bare-metal", which the source confirms.
- `ccstcyber-2a-dhcp-starvation`: "starvation is often the first step before a rogue DHCP server" is not on a fetched page. It is explanation context and does not decide the answer.
- The sshd and Apache log lines and the generic firewall, NAC and capture tables (2b) are fictional summaries in standard formats. No answer depends on a product-specific field.
