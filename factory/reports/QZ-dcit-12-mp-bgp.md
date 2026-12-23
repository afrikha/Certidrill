# QZ-dcit-12-mp-bgp (2026-12-23)

`content/dcit/quizzes/12-mp-bgp.yaml`: 10 questions, objective 1.1.2. `check-quiz.ts dcit 12-mp-bgp`: 0 problem, 0 warning.

- Types: 6 single, 3 multi, 1 dragdrop. Positions 6 to 10: single, multi, dragdrop, multi, multi.
- Right answers of the `single` questions: a, b, b, c, c, d. The right answer is never the longest option.
- Decisions: 0 in the last column of the summary, iBGP routes not passed on, router ID of an IPv6-only VRF, `send-community` on the sender, lower hold time, `disable-peer-as-check` on the spine, `maximum-prefix` and `restart`, stops of a prefix, `next-hop-self all`, three missing lines of an eBGP session between loopbacks.

## Sources read on 2026-12-23

- www.cisco.com, with WebFetch (extracts, not full text): BGP chapter of the unicast guide 10.6(x), advanced BGP 10.2(x), notes 220604, 214619, 25160.
- RFC 4271, 4456 and 4486, with curl from rfc-editor.org.
- No page refused access, and no page contained an instruction addressed to an AI. No git command, no sub-agent.
- **Rule slip, once**: the fetch of note 220604 was sent in the same message as a local shell command (curl from rfc-editor.org). The other www.cisco.com fetches were alone. No effect on the facts.

## Doubts

- Exhibits are built by hand from the layouts of the chapter and of note 220604, with fictional values.
- Question 7: the effect of `restart` and of no option comes from note 25160, written for IOS. The NX-OS guide gives the same syntax (`maximum-prefix maximum [threshold] [restart time | warning-only]`) and the reset of the session when the limit is exceeded, but the extracts don't describe `restart`.
- Question 6: the wording "the last one in the AS path" comes from note 214619. As the report C-dcit-1 asks, the path has a single AS. The note doesn't speak of `allowas-in`; its role comes from the advanced BGP guide.
- Question 10: SPINE-1 waits for the connection and accepts one source address only. The stem says it, because with `update-source` missing on one end, the other end could open the session (doubt 6 of C-dcit-1). No state name is asked for a neighbor without an address family (doubt 4).
- Question 3 says "doesn't come up" and names no state, for the same reason.

## Chapter to complete / correct

- `12-mp-bgp`, section `bgp-missing-routes`, sentence "If one leaf misses the routes of the other leaves, check `route-reflector-client` under **its** neighbor entry on the spine." This symptom doesn't follow when the other leaves are clients: a route reflector sends the routes of its clients to all its other iBGP peers, non-clients included, and the routes of a non-client to all the clients. Only the routes between two non-clients are lost. Write for example: "If several leaves miss the routes of each other, check `route-reflector-client` under their neighbor entries on the spine." Source: RFC 4456, section 6, https://www.rfc-editor.org/rfc/rfc4456.txt . No question depends on this sentence: in question 2, no leaf is a client.
- `12-mp-bgp`, same section, worked case "a next hop that nobody knows": already reported by Q-dcit-1a. No question depends on it.
- `12-mp-bgp`, section `bgp-session-evidence`, table row "6, 1", to add: without an option, the session stays down until someone resets it; `restart` tries again after a time in minutes, `warning-only` keeps the session, and the threshold (75 % by default) only logs a warning. Sources: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/25160-bgp-maximum-prefix.html and the advanced BGP guide 10.2(x), https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/102x/configuration/Unicast-routing/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide-release-102x/m-n9k-configuring-advanced-bgp-102x.html
- No mock-exam question of 1.1.2 was found wrong.
