# Report Q-enna-4a

45 questions in `content/enna/questions/insights/enna-4a-*.yaml`: 4.1.1 = 24, 4.1.2 = 21. Types: single 32, multi 8, dragdrop 3, ordering 2. Difficulty: 11 easy, 23 medium, 11 hard. 17 questions have an exhibit.
`CERT=enna npx tsx factory/validate.ts --prefix enna-4a-`: 45 files, 0 problem(s). The correct answer is the longest option (ties included) in 6 of 32 `single`; positions a7 b10 c8 d7. `shuffle: false` on the five questions whose options are ordered values or times.

The task's mix adds up to 46 (33 + 8 + 3 + 2), so one `single` fewer was written.

## Sources
- docs.thousandeyes.com, read with `curl` on 2026-12-22: alerts, creating and editing alert rules, global and location conditions, dynamic baselines, adaptive detection, severity, alert metrics reference, default rules, clearing, device layer view, BGP monitoring, single prefix, BGP alerts, RPKI, Internet Insights (overview, terminology, alert rules, affected tests), Event Detection, metrics, network tests.
- RFC 6811 and RFC 7908, read for the RPKI states and the types of leaks (not cited).
- No page of www.cisco.com was needed.

## Doubts
- `both-directions-loss`: the reference says "a combined probability from two independent one-way packet streams". The value 11.6% is calculated from it, and the sentence is in the stem.
- `consecutive-minutes`: the count that starts again after a minute with 2 monitors follows from "consecutive minutes". The page has no example with an interruption.
- `dd-tcp-symptoms`: the reference lists the error types without defining them. A TCP reset as type Connect and a failed TLS negotiation as type SSL are the reading of chapter 41.
- `rpki-own-announcement`, `mitigation-preparation`: the effect of the ROA follows from the RPKI page and RFC 6811.
- `no-outage-isnt-proof`: that a small fault can stay invisible follows from the thresholds of the terminology page. No page gives this case.
- `leak-same-origin`: **Path Length** detects similar leaks only if the path becomes longer than usual. The normal maximum is in the stem.
- Reachability has two definitions: the stem gives the one used when it decides the answer.

## Not used
Clearing with fewer agents than the condition, BGP persistence in rounds, a baseline per agent, default severities, the effect of a proxy on the rules, temporary test rules and notifications (batch of 4.4), SNMP details, MPLS, VPN and flow data (batch of 4.1.3).

## Access
- No site refused access.
- The ThousandEyes pages contain a pointer to an index for AI tools (`llms.txt`). It was ignored.

## Chapter to complete / correct
- No error found in chapters 41 and 42.
- Chapter 41 (`41-alerts-network-conditions.en.md`), after the table of the section `tcp-performance`: add that the loss of an agent-to-agent test in both directions is a combined probability, higher than the loss of either direction. Source: https://docs.thousandeyes.com/product-documentation/alerts/creating-and-editing-alert-rules/alert-metrics-reference
- Chapter 41, sentence "**Capacity** estimates the size of the link; **Available Bandwidth** estimates what is free.": add that only Enterprise Agents report them. Source: https://docs.thousandeyes.com/product-documentation/tests/thousandeyes-metrics-what-do-your-results-mean
- Chapter 42 (`42-alerts-bgp-internet-insights.en.md`), sentence "Add a separate BGP test for the prefix, with its own rule.": add that the option **Include covered prefixes** must be enabled in this test. Source: https://docs.thousandeyes.com/product-documentation/tests/bgp-tests/monitoring-a-single-prefix
- Chapter 42, section `routing-conditions`: add the use of Reachability above 0% for a prefix that nobody should announce. Source: https://docs.thousandeyes.com/product-documentation/tests/bgp-tests/bgp-alerts
