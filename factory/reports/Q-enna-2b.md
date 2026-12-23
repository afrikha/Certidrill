# Report Q-enna-2b

42 questions in `content/enna/questions/collection/enna-2b-*.yaml`: 2.3.1 = 18, 2.3.2 = 13, 2.3.3 = 11. Types: single 31, multi 7, dragdrop 3, ordering 1. Difficulty: 10 easy, 21 medium, 11 hard. 14 questions have exhibits.
`CERT=enna npx tsx factory/validate.ts --prefix enna-2b-`: 42 files, 0 problem(s). The correct answer is the longest option in 3 of 31 `single`; positions a7 b10 c8 d6.

## Sources
- docs.thousandeyes.com (network, DNS and voice tests, metrics, NAT traversal, firewall rules), documentation.meraki.com (WAN Health, VoIP Health), RFC 6349: read with `curl` on 2026-12-22. All the cited addresses answered 200.
- No www.cisco.com page was fetched. No site refused access.
- docs.thousandeyes.com pages carry a pointer to `llms.txt` and `.md` versions for AI tools. Ignored.

## Rule not kept
One read-only `git status --short` and one `git branch --show-current` were run in the first message, together with the reading of the instructions that forbid git. None after that.

## Doubts
- `enna-2b-voice-sip-proxy-connect-time`: documented: with a proxy, Connect Time is the handshake with the proxy. That most of the OPTIONS time is spent on the same segment follows from the figures and from the stem (every exchange passes through the proxy).
- `enna-2b-dns-trace-aa-flag`: the documentation says that an answer without the AA flag can come from a server that is spoofed or not authoritative. The stem says that the parent refers to the right server, which leaves its configuration.
- `enna-2b-dns-network-protocol-blocked`: the page gives TCP as the default protocol of the network measurements, but not the port. The stem therefore drops all TCP traffic to the server.
- `enna-2b-voice-buffer-size-rule`: 80 ms and the other sizes are examples; the page doesn't list the values that the setting offers.
- `enna-2b-voice-sip-desired-code`: 405 is an example of code; the page shows 404.
- `enna-2b-net-meraki-uplink-destination`: the page gives no exact name for the field, so the options describe the setting.
- All result tables are invented examples. Calculated: 1,438 - 28 = 1,410; 9,000 - 28 = 8,972; 250,000 bytes at 40 ms = 50 Mbps; loss 1 - (0.90 x 0.70) = 37 %; 9 pairs out of 10 = 90 %.

## Not used
Points listed as unsettled: agent pairs of an agent-to-agent test, start of a DNS Trace (the agent's resolver), number of path traces outside network tests, DNSSEC result of a signed zone without a DS record at the parent, RTP latency as a round trip.

## Neighbor batches
Compared with `enna-1a-`, `enna-3a-`, `enna-3b-`, `enna-3c-` and `enna-3d-` as they were at that time; no other `collection` batch had files yet. Closest pairs, with a different decision: `enna-2b-dns-dnssec-urgent-domain` (which result is urgent) and `enna-3d-dnsh-insecure-status` (meaning of Insecure); `enna-2b-net-both-directions-values` (three rules) and `enna-3a-both-directions-reverse` (loss of one direction).

## Chapter to complete / correct
Nothing wrong was found in chapters 23 and 24. The questions use these documented facts, which the chapters don't give:
- Chapter 23, after "Check the firewall rules, NAT and port forwarding in front of an Enterprise Agent.": add **Behind a NAT**, enabled per agent, on the agent that must receive the test traffic, when its device blocks inbound sessions. Source: https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/configuring/nat-traversal-for-agent-to-agent-tests
- Chapter 23, "With **Prefer SACK**, the agent falls back to SYN by itself, for example if the target doesn't announce SACK support.": add the two other reasons (no SACK response within one second; probe round-trip time much lower than that of the handshake). Source: https://docs.thousandeyes.com/product-documentation/tests/network-tests/network-tests-explained
- Chapter 24, "If a UDP answer is truncated, it continues over TCP.": add that the firewall must also permit TCP 53 to the server, and that a DNS Trace test needs port 53 to all destinations. Source: https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/configuring/firewall-configuration-for-enterprise-agents
- Chapter 24, DNS Trace: add that a zone without a public delegation (internal zone) needs a DNS Server test. Deduced from "from the root domain down". Source: https://docs.thousandeyes.com/product-documentation/tests
