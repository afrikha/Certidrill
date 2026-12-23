# Report Q-enna-3a

55 questions in `content/enna/questions/analysis/enna-3a-*.yaml`: 3.1.1 = 33, 3.1.2 = 22. Types: single 40, multi 9, dragdrop 4, ordering 2. Difficulty: 13 easy, 30 medium, 12 hard. 29 questions have an exhibit.
`CERT=enna npx tsx factory/validate.ts --prefix enna-3a-`: 55 files, 0 problem(s). The correct answer is the longest option (ties included) in 8 of 40 `single`; positions a9 b12 c10 d9. `shuffle: false` on the two questions with numeric options.

## Sources
- docs.thousandeyes.com, read with `curl` on 2026-12-22: network tests, network tests explained, metrics, path visualization, path trace, missing loss, missing information, MPLS inference, agent-to-agent test, DSCP options, BGP monitoring, BGP route visualization, BGP updates table.
- RFC 1812 (4.3.2.8), 4271, 4632 (5.1), 7567.
- www.cisco.com, one WebFetch alone per message: 216236 (output drops), 12027-53 (port counters, first 100,000 of 118,365 characters), 8651-21 (route selection), 224129 (IOS XE packet drops), 12778 (ping and traceroute), 22166 (BGP, not used). WebFetch returns excerpts, not the full page.

## Doubts
- **Diagnostic reasoning.** The pages define the metrics, the ring position and the loss signatures. The "shared component" rule, loss that stops at the next hop, and reroute against congestion are the reasoning of chapters 31 and 32. All the data that decide are in the stems.
- `loop-aggregate-null`: the need for a discard route for an aggregate comes from RFC 4632, 5.1. The use of `Null0` for it on IOS XE wasn't checked on a Cisco page.
- `loss-high-rtt-granularity`: "about 13 probes" is calculated from the documented 8 seconds and 1.5 x round-trip time, both given in the stem.
- `mtu-silent-drop`: the documentation says "investigate devices that might silently drop oversized packets"; the option names this as what the results show, because the exhibit separates the sizes exactly.
- `loop-icon-nat`: shows the repeated hop and 0% loss, as the pipeline note asks.
- `invisible-mpls`: the table of the page gives TTL-propagate disabled for an invisible tunnel, but its text says "the TTL is not reset". The question follows the table and states the configuration in the stem.
- `duplex-mismatch`: the Cisco page places late collisions on the half-duplex side. It doesn't say in one sentence that CRC errors appear on the full-duplex side, only that they are a reason to check for a mismatch at full duplex.
- `show interfaces`, `show ip route` and `ping` extracts are invented examples in the usual IOS XE layout. The figures agree with each other.

## Not used
Unit of the output drops on Catalyst 9000, a loop symbol alone, BGP reachability without its definition, hijacks, leaks and RPKI (batch of 3.4), Wi-Fi, gateway, DNS, proxy and VPN (batch of 3.2).

## Access
- No site refused access. One guessed ThousandEyes address (edge firewall that shows a single hop) returned 404 and was dropped.
- The ThousandEyes pages contain a pointer to an index for AI tools (`llms.txt`). It was ignored.

## Chapter to complete / correct
- No error found in chapters 31 and 32.
- Chapter 32 (`32-diagnose-routing.en.md`), after "The remedy is to remove the static route.": could add the other classic cause, an aggregate route without a discard route on the router that owns the subnets. Source: https://www.rfc-editor.org/rfc/rfc4632.html (section 5.1).
