# QZ-ccst-it-33-network-connectivity — report

File: `content/ccst-it/quizzes/33-network-connectivity.yaml`, 10 questions en+fr, ids `ccstit-qz-33-01` to `-10`.
`npx tsx factory/check-quiz.ts ccst-it 33-network-connectivity` → 0 problem(s), 0 warning(s), run before and after the candidate reread. (`content:validate --cert ccst-it` reports 6 problems, all quizzes of other chapters not written yet.)

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 3.3.5 | 1 | single | IPv6 unique local address (`fd…`, `fc00::/7`) vs link-local, global, loopback |
| 2 | 3.3.2 | 1 | single | nslookup `Nonexistent domain` = the server answered, the name is wrong (not `timed out`) |
| 3 | 3.3.8 | 2 | single | `ifconfig` missing (net-tools) → `ip address show` (iproute2) |
| 4 | 3.3.7 | 2 | single | SSID on 5 GHz only invisible to a 2.4 GHz-only adapter |
| 5 | 3.3.1 | 2 | single | Docked laptop with cable + Wi-Fi: undock before testing Wi-Fi (route metric) |
| 6 | 3.3.8 | 3 | ordering | Near-to-far tests: loopback, gateway, internet IP, name |
| 7 | 3.3.4 | 3 | multi (2 of 5) | SLAAC network (no M/O flag) keeps global + link-local addresses while DHCPv6 is down |
| 8 | 3.3.3 | 3 | dragdrop | Four `ipconfig /all` excerpts: APIPA, static wrong subnet, no gateway, correct |
| 9 | 3.3.9 | 3 | single | App listening on 0.0.0.0, share reachable → host firewall inbound rule via owning team (not edge firewall) |
| 10 | 3.3.6 | 3 | multi (2 of 5) | Gateway typed in wrong subnet makes DNS fail too (names fail ≠ DNS fault) |

All 9 objectives covered; positions 6–10 use ordering, multi and dragdrop. The 35 mock-exam questions on 3.3.x were read first; none of their decisions is repeated with the same answer.

## Sources fetched (2026-12-08)

Microsoft Learn: nslookup, netstat, ping, ipconfig, Windows Firewall, "TCP/IP addressing and subnetting - Windows Client", "The Automatic Metric feature for IPv4 routes - Windows Server". Microsoft Support: "Fix Wi-Fi connection issues in Windows" (2.4 GHz-only adapter cannot see a 5 GHz network). man7.org: ip-address(8) (iproute2), ifconfig(8) (net-tools). RFC 1918, 4193, 4861 (M/O flags; neither set = nothing available via DHCPv6), 4862 (link-local formed when the interface is enabled; SLAAC does not need DHCPv6).

## Doubts and unverified points

- **ipconfig output labels** (`DHCP Enabled`, `Autoconfiguration IPv4 Address`, `IPv4 Address`, `(Preferred)`, `Default Gateway`) are not shown on any fetched Microsoft page. They match the chapter's exhibit and the bank's exhibits; no answer depends on the exact layout.
- **netstat output**: the Microsoft page shows no sample output. Q9 gives the listening socket in prose ("local address 0.0.0.0:8080"), not as a netstat output line. The page says nothing about 0.0.0.0 meaning "all IPv4 addresses"; that comes from general knowledge.
- **Q10 exhibit**: the technician's notes say "replies", "no reply" and "timed out". They do not reproduce Windows ping messages, because I could not verify what Windows prints for a gateway outside the subnet. Only nslookup's `timed out` is a documented message.
- **Q5**: the Automatic Metric page shows that Windows gives wireless interfaces higher metrics and sends traffic over the lowest-metric route. The correct answer (undock, then test) holds whichever interface Windows prefers.
- **Q6**: the meaning of `ping 127.0.0.1` (it tests the local TCP/IP stack) is taken from the chapter and general knowledge. I fetched no RFC for 127.0.0.0/8.
- **Q1**: `2001:db8:4c:12::15` stands in for a global address. The explanation says that `2001:db8::/32` is reserved for documentation (BRIEF-CISCO rule 4). `fd4e:21a0:7c3::15` is an invented ULA, needed to show the private range.
- **French**: the exhibit is called « la pièce », as in the ccst-cyber quizzes. Windows output labels stay in English. French Windows UI labels were not needed and were not checked.
- **Chapter and mock exam**: I found nothing wrong. Item PC1 of Q8 (static address mistyped with 30 for 3 in the third number) is close to the mock question `ccstit-3b-static-wrong-subnet` (20 for 2). Here it is only one element of a four-way matching, but a reviewer may want a different slip.
