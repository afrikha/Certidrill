# QZ-ccst-cyber-22-addressing-segmentation — report

File: `content/ccst-cyber/quizzes/22-addressing-segmentation.yaml`, 10 questions, en + fr, all `draft`.
Check: `npx tsx factory/check-quiz.ts ccst-cyber 22-addressing-segmentation` → 0 problem(s), 0 warning(s), before and after the candidate reread.

## Layout

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 2.2.1 | 1 | single | `127.0.0.1` in a server log = loopback, the server itself |
| 2 | 2.2.6 | 1 | single | RFC 1918 address on hotel Wi-Fi ≠ trusted (private) network |
| 3 | 2.2.4 | 2 | single | smallest prefix for 51 hosts (/26) |
| 4 | 2.2.2 | 2 | single | MAC allow list bypassed by a cloned MAC address |
| 5 | 2.2.3 | 2 | single | "no network path at all" → air gap (vs VLAN+ACL, DMZ, microsegmentation) |
| 6 | 2.2.5 | 3 | single + exhibit | port forwarding replaced by static NAT exposes every port |
| 7 | 2.2.1 | 3 | multi (2 of 5) + ipconfig exhibit | IPv6 temporary addresses vs logs; global addresses reachable without NAT |
| 8 | 2.2.4 | 3 | multi (2 of 5) | 16 unaligned addresses (.40–.55) need two /29, not one /28 |
| 9 | 2.2.5 | 3 | ordering (5 of 8) | abuse report → time zone → NAT log → DHCP log → MAC → isolate |
| 10 | 2.2.3 | 3 | dragdrop (reuse) + rule exhibit | first-match inter-zone rules: /28 too wide, guest "Any" destination needs a deny above |

Every chapter objective is tested (2.2.1, 2.2.4, 2.2.5, 2.2.3 twice; 2.2.2, 2.2.6 once). Positions 6–10 use multi, ordering and dragdrop. I read the 22 mock-exam questions for 2.2.x first. None of their decisions is reused: the mock exam already covers APIPA, DHCP attribution, dual-stack firewall, rogue RA, MAC facts, flooding, randomization and remote MAC, PAT ≠ firewall, port-forward RDP, reading live `show ip nat translations`, RFC 1918 picks, public Wi-Fi actions, private source at the edge, the zone dragdrop, segmentation benefits, microsegmentation, VLANs without filtering, and CIDR count, /32 partner, /23 range and prefix dragdrop.

## Pages fetched (references)

- rfc-editor.org: RFC 6890, RFC 1918, RFC 4632, RFC 8981.
- learn.microsoft.com: Windows Firewall overview (the Public profile is designed for hotels, airports and coffee shops, and is the default for unidentified networks).
- documentation.meraki.com: MAC-Based Access Control Using Cisco ISE - MR Access Points ("an attacker can easily gain network access by spoofing the MAC address of previously authenticated clients").
- csrc.nist.gov: air gap glossary.
- www.cisco.com: IOS XE 17 NAT configuration guide (static NAT = one-to-one mapping; dynamic translations time out when idle).
- nvlpubs.nist.gov: SP 800-41 Rev. 1. This is a PDF, read with pdftotext. It says NAT is "a form of routing, not a type of firewall", a NAT "must report the private address in the logs", rulesets should be "as specific as possible", some firewalls check rules "in a sequential manner until a match is found", and firewalls belong between internal networks with different security requirements.

## Doubts / unverified

1. **Q7 exhibit, `Temporary IPv6 Address` label of Windows `ipconfig`.** Seen only in user-posted outputs on Microsoft Q&A, which is not an accepted host. No reference page documents the output format. The layout follows mock `ccstcyber-2a-ip-rogue-ra`. No answer depends on the exact spacing.
2. **Q7, "connections typically use the temporary address".** RFC 8981 says temporary addresses are "typically employed for initiating outgoing sessions" and lets implementations prefer them by default. It gives one day as the default preferred lifetime. That Windows prefers them by default is general knowledge, not taken from a fetched Microsoft page.
3. **Q6, static NAT exposes every port.** The Cisco page says only "one-to-one mapping between the inside local address and an inside global address". The "every port" consequence is the chapter's table (static NAT vs port forwarding) plus that definition; Cisco does not state it in those words.
4. **Q9, "NAT translation log".** No vendor command or log format is shown on purpose: no fetched Cisco page documents translation logging. The need to log private addresses comes from SP 800-41. The fact that the live table loses old entries comes from the Cisco statement on idle timeouts.
5. **Q4, MAC cloning source.** CISA's "Securing Wireless Networks" page recommends MAC filtering without mentioning spoofing, so it was not used. The Meraki guide is the only accepted-host source found for the spoofing warning.

## Chapter / mock-exam remarks (no edit made)

- Chapter 22 (MAC section): "The first 24 bits (the OUI) identify the manufacturer" is true only for universally administered addresses; randomized (locally administered) addresses carry no OUI. Mock `ccstcyber-2a-m-mac-facts` already words it carefully ("typically"). → FIX-ccst-cyber-course: add "for a manufacturer-assigned address".
- Chapter 22 (MAC flooding): "floods frames to every port" should read "every port of the VLAN" (mock `ccstcyber-2a-mac-flooding` says so). Minor.
- No error found in the 22 mock-exam questions of 2.2.x.
