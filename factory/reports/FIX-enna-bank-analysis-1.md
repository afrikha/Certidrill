# FIX-enna-bank-analysis, part 1 — `enna-3a-*` and `enna-3b-*` (101 questions)

18 files changed. Validator: 55 files and 46 files, 0 problem(s). `content:validate` reports no problem for these files (its remaining lines are quizzes that other tasks still have to write). Ids, types, objectives, difficulty and `status: draft` are unchanged. The right option is strictly the longest in 3 of 40 singles (3a) and 10 of 33 (3b).

## Priorities of the notes

- `enna-3a-loop-aggregate-null`: **settled.** A Cisco page describes this case: default route, unused addresses, loop, static route to Null0 on the router that has the default route. Reference replaced, explanation aligned. The `show ip route` filter was removed and the exhibit is marked as extracts, because the filter would also have shown the local routes. https://www.cisco.com/c/en/us/support/docs/ip/ip-routed-protocols/14956-route-to-null-interface.html and RFC 4632, 5.1
- `enna-3a-duplex-mismatch`: **settled.** Two Cisco pages differ on the side of the CRC/FCS errors: 10561-3 puts FCS and alignment errors on the half-duplex side, 12027-53 names FCS, CRC, alignment and runts as signs on a full-duplex link. The row is now Runts, which both pages accept on the full-duplex side. Late collisions on the half-duplex side are on both pages. https://www.cisco.com/c/en/us/support/docs/lan-switching/ethernet/10561-3.html and https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6500-series-switches/12027-53.html
- `enna-3a-invisible-mpls`: **settled.** The stem now says that the core routers don't decrement the IP TTL and return no label information. Nothing depends on the table or the text that differ. The sentence that a large delay suggests missing nodes was removed: the page says so only without a distance that explains it. https://docs.thousandeyes.com/product-documentation/internet-and-wan-monitoring/path-visualization/troubleshooting/reasons-for-missing-information-on-the-path-visualization-view
- `enna-3b-full-tunnel-saas`: **settled in the stem**: the gateway forwards the traffic to the Internet, and VPN latency is defined. https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/how-endpoint-agents-work/data-collected-by-endpoint-agent
- `enna-3b-proxy-504-one-partner`: **settled in the stem**: the log shows that P1 generated the 504. Route and filter are now only examples. https://www.rfc-editor.org/rfc/rfc9110.html (15.6.5)
- `enna-3b-vpn-pool-overlay`: **settled in the stem**: the pools are different subnets inside the company, and the addresses are kept up to the server. https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/tests-and-network-integrations/endpoint-agent-vpn-support

## Other changes

- `enna-3a-mtu-silent-drop`: a manual payload is 1 to 9,188 bytes, and more than 1,400 bytes needs Enterprise Agents only. The row of 0 bytes is now 100 bytes, and the stem names an Enterprise Agent. https://docs.thousandeyes.com/product-documentation/tests/network-tests
- `enna-3a-white-nodes-allow-ttl`: the stem gives a static one-to-one NAT rule. Without it, the answer could conflict with `enna-1a-hops-hidden-by-nat` (many-to-one NAT). Same page as `invisible-mpls`.
- `enna-3a-covering-prefix-after-withdrawal`: target and /24 moved to the documentation range 203.0.113.0/24, inside 203.0.112.0/20 (recomputed); the stem says that the exhibit compares two rounds. https://docs.thousandeyes.com/product-documentation/tests/bgp-tests/viewing-and-analyzing-bgp-data/using-the-bgp-route-visualization-view
- `enna-3a-failover-updates-read`: option d compares the new route with the old one; the exhibit can't show what was used before 02:00. https://docs.thousandeyes.com/product-documentation/tests/bgp-tests/viewing-and-analyzing-bgp-data/using-the-bgp-updates-table
- `enna-3a-loss-periodic-policing`: explanation, the drop is at the target or just before it, as in the answer. https://docs.thousandeyes.com/product-documentation/internet-and-wan-monitoring/path-visualization/troubleshooting/why-cant-i-see-packet-loss-in-path-visualization
- `enna-3b-root-query-limit`: explanation of option a no longer says that DNS Latency is always ICMP (local probes choose ICMP or TCP). Same page as `full-tunnel-saas`.
- `enna-3b-second-dhcp-server`, `enna-3b-gw-probes-filtered`: an example of a cause is now written as a possibility (RFC 2131; https://docs.thousandeyes.com/product-documentation/end-user-monitoring/viewing-data/endpoint-agent-local-networks-view).
- `enna-3a-assistant-output-drops`, `enna-3a-confirm-congestion`, `enna-3a-dd-interface-counters`: full title of page 224129. https://www.cisco.com/c/en/us/support/docs/routers/asr-1000-series-ios-xe-sd-wan/224129-troubleshoot-interface-packet-drops-in.html
- `enna-3b-tunnel-all-dns-home`: full title of page 116016. https://www.cisco.com/c/en/us/support/docs/security/anyconnect-secure-mobility-client/116016-technote-AnyConnect-00.html

## Not confirmed / left as is

- Reasoning from tables (first bad segment, shared component, reroute against congestion, subtraction of averages): not a quoted sentence, but all the deciding data are in the stems and exhibits. Figures that decide an answer were recomputed and agree.
- `enna-3b-first-dns-server-down` (wait of two seconds) and `enna-3b-dhcp-lease-visitors` (8 hours): values of the stem or of the scenario, not documented defaults. 4 × 60 = 240 is right.
- `enna-3b-duplex-fixed-nic`: the Cisco page, as WebFetch gives it, says that the port can't detect the duplex mode but not that it then falls back to half duplex. The exhibit shows `a-half`, so the answer doesn't depend on it.
- `show` outputs: invented examples in the usual IOS XE layout. The columns of `show interfaces status` are confirmed by 10561-3; the other lines weren't compared with the command reference.
- Titles of the pages 8651-21, 12778, 27470-100 and 216236 weren't read again in this pass. Titles of the ThousandEyes and Meraki pages: compared with the pages, all right.

## Close pairs

Compared by text in 3a and 3b, and by stem and answer with 3c and 3d. No rewrite needed. Closest: `enna-3a-bgp-flat-agents-fail` (where to look) and `enna-3d-bgp-reachability-proof` (what the result proves); `enna-3a-assistant-output-drops` and `enna-3b-crc-old-counter` (an old counter, other counter and other cause); `enna-3a-duplex-mismatch` (cause) and `enna-3b-duplex-fixed-nic` (correction); `enna-3b-vpn-one-isp` and `enna-3b-vpn-one-gateway` (different scope, given in the exhibits).

## Priority for the human review

- `enna-3b-vpn-pool-overlay`: the path inside the company is the answer by elimination; no page describes this case.
- `enna-3a-duplex-mismatch`: two Cisco pages place the CRC/FCS errors differently; the question avoids them, but the course should too.

## Access and deviation

- **Rule broken once**: the pages 224129 and 116016 on www.cisco.com were fetched in the same message. The other www.cisco.com fetches were alone in their message. No curl on this site, no git command.
- The ThousandEyes pages carry a pointer to `llms.txt` for AI tools: ignored. No refusal of access.

## Chapter to complete / correct

- Chapter 32, aggregate without a discard route (already asked by Q-enna-3a): the Cisco source is https://www.cisco.com/c/en/us/support/docs/ip/ip-routed-protocols/14956-route-to-null-interface.html
