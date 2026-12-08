# QZ-ccst-cyber-21-tcpip-vulnerabilities — report

File: `content/ccst-cyber/quizzes/21-tcpip-vulnerabilities.yaml`, 10 questions (en + fr), objective 2.1.1. Check: `npx tsx factory/check-quiz.ts ccst-cyber 21-tcpip-vulnerabilities` → 0 problem(s), 0 warning(s) (run twice, before and after the candidate reread).

## Layout

| # | Type | Diff. | Decision tested |
|---|---|---|---|
| 1 | single | 1 | Why UDP is easy to spoof (no handshake) |
| 2 | single | 1 | Which ARP behaviour enables poisoning (unsolicited replies accepted) |
| 3 | single | 2 | Smurf: routers that do not forward directed broadcasts |
| 4 | single | 2 | One PC redirected, resolver fine → hosts file (local tampering) |
| 5 | multi | 2 | Hide queries on hotel Wi-Fi → DoT + DoH (not DNSSEC) |
| 6 | dragdrop | 3 | Incident → control (DHCP snooping, port security, DAI, DNSSEC, SYN cookies; HSTS unused) |
| 7 | multi | 3 | Consequences of ARP MITM on HTTP vs HTTPS+HSTS; HSTS ignored over HTTP; DHCP snooping ≠ DAI |
| 8 | ordering | 3 | DHCP starvation then rogue DHCP server (ARP forgery and DHCPNAK as distractors) |
| 9 | single | 3 | Own server abused as DNS reflector → restrict recursion, keep authoritative service |
| 10 | single | 3 | NTP reflection saturating the link; SYN cookies irrelevant; victim vs amplifier |

The 21 mock-exam questions of 2.1.1 were read first; the quiz avoids their decisions (it inverts a few of them: hosts file correct where the mock excludes it, DoT/DoH correct where the mock picks DNSSEC, reflector side where the mock shows the victim side).

## Sources fetched (2026-12-08)

RFC 826, 2131, 2644, 4987, 5358, 6797, 7858, 8484, 8633 (rfc-editor.org); Cisco Catalyst 9300 17.12 DAI and port-security guides; Cisco DHCP snooping tech note 217055; Microsoft Learn `ipconfig`. Facts used: ARP merges sender pairs without a request (RFC 826) and Cisco's "gratuitous reply" wording; directed broadcasts not forwarded by default (RFC 2644); recursion limited to intended clients, DNSSEC enlarges answers (RFC 5358); UA ignores STS header over insecure transport (RFC 6797 §8.1); DoT port 853; NTP/UDP spoofing and amplification (RFC 8633 §2); SYN cookies keep no state, SYN flood targets the backlog not bandwidth (RFC 4987); server with no free address may simply report it, no NAK to DISCOVER (RFC 2131 §4.3.1); hosts file preloaded into the DNS client cache (ipconfig page).

## Doubts and notes

- The CISA "UDP-Based Amplification Attacks" page (used by a mock question) returned "Access Denied" to curl; Q1 and Q10 cite RFC 8633 instead.
- The DHCP snooping tech note says snooping also drops client packets whose source MAC differs from the DHCP client hardware address. The chapter presents port security as the starvation control and does not mention this check. Q6 avoids ambiguity: its starvation incident uses many *source* MAC addresses, and DHCP snooping is needed for the rogue-server incident (no reuse). FIX course (ch21) could mention that snooping helps against starvation too.
- Q4 relies on `ping` using the Windows DNS client (hosts file entries included). The ipconfig page supports the hosts-file preload; that `ping` uses this resolver path comes from general knowledge, not from a fetched page.
- The chapter and the mock exam look correct for what this quiz uses; nothing found out of date.
