# Q-spri-1c: questions for objectives 1.5.7 to 1.5.10 and 1.6.1 to 1.6.5

Date: 2026-12-23. 60 files in `content/spri/questions/unicast/`, prefix `spri-1c-`, all `draft`, English only.

- Per objective: 1.5.7 6, 1.5.8 6, 1.5.9 10, 1.5.10 9, 1.6.1 4, 1.6.2 3, 1.6.3 8, 1.6.4 6, 1.6.5 8.
- Types: 44 single, 10 multi, 4 dragdrop, 2 ordering. Difficulty: 15 easy, 30 medium, 15 hard. 29 questions have an exhibit (task: about a third), 15 lines at most.
- Correct answers of the `single` questions: a 9, b 12, c 13, d 10. The correct option is the longest in 6 of 44.
- Check: `CERT=spri npx tsx factory/validate.ts --prefix spri-1c-` gives `60 files, 0 problem(s)`.
- Calculations done by hand: dampening ceilings and reuse time, 6to4 prefix, tunnel MTU, FlowSpec order and validation, MAP-T ports. No script and no second reader checked them.
- Compared with the other batches by file name and keyword (dampening, FlowSpec, 6PE, 6to4, NAT64, MAP-T, communities), not stem by stem. Two of my drafts were replaced because they repeated `spri-1b-order-graceful-shutdown` and `spri-3a-test-on-new-community`. Nearest neighbor left: `spri-3a-dd-drop-by-attach-point` contains the fact that `drop` exempts a route from dampening; `spri-1c-damp-policy-pass-default` asks for the correction of a `pass`.

## Rule breaches

- **One www.cisco.com fetch in the same message as a shell command**: the tech note `28784-bgp-community.html`, sent with a local grep of chapters and questions. The other www.cisco.com fetches (about 24) were alone in their message.
- Never curl on www.cisco.com. No git command. Nothing saved in the repository except the questions and this report.

## Sources

Cisco pages read with WebFetch (extracts, not the raw page): the IOS XE, IOS XR and command reference pages cited in the questions. RFCs read as text from rfc-editor.org: 1997, 2439, 3056, 4213, 4798, 6052, 6146, 7196, 7526, 7597, 7599, 7999, 8092, 8200, 8201 (search for Packet Too Big only), 8326, 8642, 8955, 9117, 10085. No refusal, no robot check. No instruction addressed to an AI noticed.

## Doubts

- **Page titles**: the exact title of the BGP command reference chapter (`bgp-s1.html`, cited by `damp-suppress-ceiling` and `damp-dampened-paths`) wasn't read; the reference gives the title of the book. Other Cisco titles may differ slightly from the browser title.
- **Exhibits**: no command was run on a device. The outputs follow Cisco samples or the course, with other values. The `0!` of `dyn-xr-no-route-policy` follows chapter 15.
- `damp-suppress-ceiling`: the ceiling rule is in the stem. The command reference output (12000 with 15/750/60) agrees with it. The question assumes that the penalty can reach 24,000 on IOS XE: no page read gives an internal maximum, and RFC 7196 warns that such a constant exists in implementations.
- `damp-dampened-paths`: the Cisco sample prints the Reuse value as `00:18:4`; the exhibit uses `00:18:40`.
- `dyn-persistent-restart-timer`: the guide says that the persistence timer must be longer than the restart timer. The behavior when both are equal wasn't checked; the question calls it insufficient.
- `comm-xr-keeps-no-export`: the list of communities that IOS XR keeps comes from RFC 8642 (2019), and the stem gives the rule.
- `comm-xe-reflector-strips`: the rule for IOS XE comes from the tech note, not from a test with a route reflector.
- `fs-validation-feasible`: rule b.2 of RFC 9117 (empty AS path) is applied as written. What each system does by default wasn't checked.
- `v6acl-packet-too-big`: the messages are blocked by the explicit `deny ipv6 any any` in the exhibit.
- `mapt-allowed-source-port`: the exhibit is a table of facts with a share ratio of 8. The IOS XE sample uses 16; the calculation is the one of RFC 7597.

## Chapter to complete / correct

- `18-bgp-limits-dampening-dynamic`: "Instead of numbers, `bgp dampening route-policy NAME` (IOS XR) or `bgp dampening route-map NAME` (IOS XE) applies different values to different prefixes." To complete: in the IOS XR policy, `drop` exempts the route, `pass` or `done` without `set dampening` applies the default parameters, and the last `set dampening` wins. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html
- `18-bgp-limits-dampening-dynamic`: "RFC 2439 gives the highest possible penalty: reuse × 2^(maximum suppress time ÷ half-life)." The result is right, but the RFC prints the formula as `reuse * (exp(T-hold/decay-half-life) * log(2))`, which isn't the same expression. Better evidence: `show ip bgp dampening parameters` displays `Max suppress penalty: 12000` with the default values. Sources: https://www.rfc-editor.org/rfc/rfc2439.txt and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/command/irg-cr-book/bgp-s1.html
- `16-multihoming-communities`: the table after "The names with a fixed meaning need no agreement on a value" doesn't contain BLACKHOLE. To complete: 65535:666, honored only if the neighbor may advertise a covering prefix and both sides agreed on it for the session. Two questions use it. Source: https://www.rfc-editor.org/rfc/rfc7999.txt
