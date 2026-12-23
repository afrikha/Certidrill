# QZ-enna-32-diagnose-routing — end-of-chapter quiz (2026-12-23)

`content/enna/quizzes/32-diagnose-routing.yaml`: 10 questions on 3.1.2 (7 single, 2 multi, 1 dragdrop). Check: 0 problem, 0 warning. Single answers: d b a c b a c; the right option is never the longest alone (three ties, two of them with four options of equal length). `shuffle: false` on 04 (addresses in ascending order).

## Sources

- `docs.thousandeyes.com`, read with curl: BGP monitoring, visualizing BGP routes, BGP updates table, private BGP monitoring, metrics, path visualization, how path trace works, What is WAN Insights. No refusal. The pages carry a pointer for AI tools: ignored.
- `www.cisco.com`, one WebFetch alone in its message: 8651-21 (route selection). WebFetch gives excerpts, not the full page.
- RFC 4632 (sections 5.1 and 5.2, longest match), searched by keyword.

## Doubts

- 05, 07, 08: reroute against equal-cost paths, and the choice of the team to contact, are the reasoning of the chapter. The deciding data are in the stems.
- 06: the count of a withdrawal and a new announcement as two path changes is documented and given in the stem. That an update with the same AS path and another community isn't a path change follows from the definition ("number of AS path changes").
- 07: the policy (2% of loss) is given in the stem; no duration of the reaction is mentioned.
- 09: the routes are shown as a neutral table, not as an IOS XE output. The Cisco page speaks of a backup route and of a changed distance for static routes, not of a "floating" static route: the term isn't used.
- 10: the stem says that all networks accept both announcements and that no other prefix covers the addresses.

## Chapter to complete / correct

- Nothing found wrong in chapter 32.
- Section `loops-black-holes`: could add the backup static route with a higher distance that creates a loop when the neighbor sends the prefix back. Source: https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/8651-21.html
- Section `bgp-metrics`, after "Look at every prefix that covers the target": could add that a dead link behind an active BGP session is a black hole for a more specific prefix, and that withdrawing this prefix moves the traffic to the covering one. Source: https://www.rfc-editor.org/rfc/rfc4632.html
