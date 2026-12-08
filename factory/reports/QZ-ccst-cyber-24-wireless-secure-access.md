# QZ-ccst-cyber-24-wireless-secure-access — report

File: `content/ccst-cyber/quizzes/24-wireless-secure-access.yaml`, 10 questions in English and French, ids `ccstcyber-qz-24-01` to `-10`.
Check: `npx tsx factory/check-quiz.ts ccst-cyber 24-wireless-secure-access` gives 0 problems and 0 warnings. I ran it before and after rereading the quiz as a candidate.

## Plan

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 2.4.3 | 1 | single | Why rename a factory SSID |
| 2 | 2.5.4 | 1 | single | What a NAC posture assessment checks |
| 3 | 2.4.2 | 2 | single | No WPA3: WPA2 with AES only, not mixed TKIP+AES |
| 4 | 2.5.3 | 2 | single | Split tunnel to full tunnel so browsing passes the web filter |
| 5 | 2.5.1 | 2 | single | A standard ACL over-blocks (source only), so use an extended ACL |
| 6 | 2.4.1 | 3 | single | Spoofed allowed MAC plus a known PSK, so change the passphrase |
| 7 | 2.5.4 | 3 | single | Guest web portal for unmanaged visitor devices (least effort, terms of use) |
| 8 | 2.4.2 | 3 | multi (2 of 5) | Which audit findings WPA3-Personal fixes (SAE, mandatory PMF) |
| 9 | 2.5.2 | 3 | multi (3 of 6) | Stateful firewall rules: direction of initiation, no return rules |
| 10 | 2.5.1 | 3 | dragdrop (reuse) | First match, wildcard 0.0.0.127, protocol mismatch, implicit deny |

All 7 objectives are covered. Positions 6–10 use multi and dragdrop. No question reuses the decision or answer of a mock-exam question for these objectives; I read all 41 of them first.

## Sources fetched

- CISA, "Securing Wireless Networks": default SSID reveals the router type and its known vulnerabilities.
- Cisco, "NAC explained…": posture evaluates compliance with the security policy; guest access through a self-service portal, kept separate from employee access; deny or restrict.
- Meraki, "Wireless Fundamentals: Encryption and Authentication": TKIP is susceptible to attacks; AES/CCMP is stronger; hidden SSID shows in probe and association frames.
- Cisco, "Configure Secure Client with Split Tunneling on an ASA": split tunnel vs tunnel-all definition.
- Cisco, "Configure IP Access Lists": standard vs extended, ranges, implicit deny, first match, wildcard (0.0.0.127 example).
- Meraki, "MAC-Based Access Control Using Cisco ISE": MAC spoofing, no encryption.
- Cisco, "WPA3 Deployment Guide": PMF mandatory for WPA3; SAE limits offline dictionary attacks.
- Meraki, "802.11w Management Frame Protection MFP": deauthentication and disassociation frames are protected against forgery.
- Cisco, "What Is a Firewall?": stateful inspection monitors a connection from opening to close.
- Wi-Fi Alliance security page; NIST glossary (forward secrecy); RFC 7664; RFC 7296; Cisco "What is a VPN": read for checks, not cited.

## Doubts and unverified points

- **Return traffic (Q9).** The Cisco firewall page says stateful inspection tracks connections but never states in so many words that replies are allowed automatically. That statement rests on chapter 24, the same basis as mock question `ccstcyber-2b-firewall-stateful-return`.
- **Posture examples (Q2).** The Cisco NAC page does not name antivirus or patches as posture checks; these examples come from the chapter. The correct option is worded as "meets the security policy, such as…".
- **Forward secrecy left out on purpose.** The chapter explains forward secrecy as "a passphrase found later does not decrypt traffic captured earlier". No fetched page says that. Cisco and Meraki only say "provides forward secrecy", and the NIST glossary definition is worded differently. No question depends on it.
- **IPsec ports left out on purpose.** RFC 7296 §2.23 lets an initiator use UDP 4500 from the start, and lets either side UDP-encapsulate ESP even without NAT. A "which ports must the firewall allow" question would therefore be arguable. FIX-course: the chapter line "IKE … UDP 500, and UDP 4500 when NAT is in the path; ESP (IP protocol 50)" could say that, with NAT, ESP travels inside UDP 4500.
- **Clientless VPN not used as an answer.** From memory and not fetched: Cisco Secure Firewall ASA removed clientless SSL VPN in 9.17. Chapter 24's "Clientless (SSL/TLS)" row may present a feature Cisco no longer offers → FIX-ccst-cyber-course: verify, and if confirmed, keep it only as a generic concept.
- **WPS not used.** No fetched page on an accepted host covers the WPS PIN weakness. This is the same gap Q-ccst-cyber-2b reported.
- **Exhibits.** The Q6 router client list and the Q8 findings list use generic layouts I wrote; they are not a vendor's output format. The Q5 and Q10 ACL commands follow the syntax on the fetched tech note. Q10 arithmetic: 0.0.0.127 covers .0–.127, checked twice.
