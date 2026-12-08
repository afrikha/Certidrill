# QZ-ccna-auto-63-ip-services-ports — report

File: `content/ccna-auto/quizzes/63-ip-services-ports.yaml` (10 questions, English only, `status: draft`).
Check: `npx tsx factory/check-quiz.ts ccna-auto 63-ip-services-ports` → 0 problem(s), 0 warning(s) (run before and after the candidate reread).

## Layout

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 6.6.1 | 1 | single | SNMP OID (`sysName`, 1.3.6.1.2.1.1.5.0) |
| 2 | 6.7.1 | 1 | single | SCP runs over SSH, TCP 22 (not FTP 21, TFTP 69, NETCONF 830) |
| 3 | 6.6.1 | 2 | single | PAT: an API rate limit per source IP counts all hosts behind one inside global address |
| 4 | 6.6.1 | 2 | single | NTP stratum arithmetic along a chain (answer 4) |
| 5 | 6.7.1 | 2 | single | Syslog collector needs inbound UDP 514 (vs SNMP 161/162, direction) |
| 6 | 6.6.1 | 3 | ordering | Iterative DNS resolution with an empty cache (stub → resolver → root → TLD → authoritative → answer cached) |
| 7 | 6.7.1 | 3 | dragdrop | Destination port of four client commands: explicit port beats scheme, `scp` 22, `ssh -p 830 -s netconf`, RESTCONF 443 |
| 8 | 6.6.1 | 3 | multi (2 of 5) | Name resolution failure + TLS name check: `/etc/hosts` entry or the authoritative resolver; PTR, `verify=False`, TTL wrong |
| 9 | 6.6.1 | 3 | single | SNMP across PAT: traps (outbound, agent-initiated) pass, polls (new inbound flow) match no translation |
| 10 | 6.7.1 | 3 | multi (2 of 5) | ZTP: option 67 URL on TCP 8000 blocked by the firewall; open 8000 or serve on 80 with a port-less URL |

Mock-exam questions of 6.6.1 and 6.7.1 (36 files in `questions/network/ccnaauto-6b-svc-*` and `ccnaauto-6c-port-*`) were read first; none of their decisions is reused with the same answer (no DORA, APIPA, relay, record types, TTL migration, TCP fallback, inside global naming, webhook static PAT, cert/NTP, stratum 16, trap port, NETCONF 830 firewall, URL default port, IANA dynamic range).

## Sources fetched

RFC 1034, 2131, 3417, 3418, 4253, 5426, 5905, 6242, 9110 (rfc-editor.org); Cisco IOS XE 17.18 Programmability CG — Zero-Touch Provisioning; IOS XE 17.x NAT for IP Address Conservation; Catalyst 9300 17.12 Configuring Secure Shell (states that SCP relies on SSH) and Configuring SNMP; man7.org ssh(1) and hosts(5).

## Doubts and unverified points

- **Syslog default transport on IOS XE**: the Catalyst 9300 17.12 "Configuring System Message Logs" page does not state the default transport/port of `logging host`. Q5 therefore states in the stem that the switches send UDP datagrams to the well-known syslog port, and relies on RFC 5426 (UDP 514). The chapter's ports table ("Syslog UDP 514") is consistent with the RFC but its IOS XE default is not confirmed by a fetched Cisco page.
- **SSH default port 22**: the man7 ssh(1) page does not state the default; RFC 4253 §4.1 ("normally listens on port 22") is the reference used.
- **`mib-2` = 1.3.6.1.2.1**: RFC 3418 confirms `sysName ::= { system 5 }` and `system ::= { mib-2 1 }` but imports `mib-2` from SNMPv2-SMI (RFC 2578, not fetched). The full OID is standard and matches the chapter.
- **Page titles**: the two Catalyst 9300 17.12 pages were given as "Network/Security Configuration Guide, Cisco IOS XE Dublin 17.12.x (Catalyst 9300 Switches) - Configuring …"; the browser title may carry a "[Cisco Catalyst 9300 Series Switches]" suffix. The ZTP title is written without the " [Cisco IOS XE 17] - Cisco" suffix, as the sibling quizzes do for the 17.18 programmability guide.
- Q8 assumes the host resolver reads `/etc/hosts` before DNS (stated in the stem; hosts(5) does not describe the nsswitch order).

## Chapter / mock-exam remarks

- Chapter ZTP section: correct per the 17.18 ZTP page (option 67 = script path, option 150 optional list of HTTP/TFTP servers, Guest Shell runs the script). The page also documents Secure ZTP (options 143/136) and DHCPv6 ZTP (Catalyst 9300/9500 only), which the chapter does not mention — not needed at this level.
- No error found in the chapter or in the mock-exam questions read.
