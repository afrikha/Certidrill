# QZ-ensld-16-bgp-scaling-load-sharing — report

File: `content/ensld/quizzes/16-bgp-scaling-load-sharing.yaml`. 10 questions, English only. 1.5.4: 01, 03, 04, 08, 09, 10. 1.5.5: 02, 05, 06, 07.
Types: 7 single, 2 multi (04, 08), 1 dragdrop (06). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10. Correct letters of the singles: a 1, b 2, c 2, d 2.
`npx tsx factory/check-quiz.ts ensld 16-bgp-scaling-load-sharing`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 17 bank questions on 1.5.4 and 1.5.5 (`ensld-1d-rr-*`, `-confed-*`, `-ls-*`, `-dd-ibgp-scaling`) were read first. The nearest pairs:

- 04 and `rr-next-hop-policy`: both have control-plane-only reflectors; the bank asks for next-hop-self, the quiz for placement and sizing.
- 06 and `ls-multipath-attributes`, `ls-reflector-one-path`: the same rules (equal MED, equal IGP metric, hidden path) are used, as a diagnosis of four networks with one change each. This is the closest overlap.
- 07 and `ls-two-providers-both-ways`: both announce an aggregate and specific prefixes. The bank gives the split; the quiz asks for the split that respects a load limit.
- 08 and `confed-merged-regions`: the bank chooses the confederation; the quiz repairs one.

## Sources (read 2026-12-22)

- WebFetch extracts made by a small model, not the pages themselves: RFC 3345, 4456, 4632, 5065, 7454, 7911, 9107; Cisco tech notes 13753, 13762 and 26634 (first 100,000 characters); IOS XE 17.x "iBGP Multipath Load Sharing" and "Configuring Internal BGP Features". RFC 4271: extract truncated before section 9, so not cited.
- Section 11 of RFC 4456 was also read as text, downloaded with curl from www.rfc-editor.org. No curl on www.cisco.com, and one www.cisco.com call per message. In one message, the call to note 13753 was sent next to a call to rfc-editor.org.
- 10 was checked with a small simulation of the five routers (random message order): the initial design never converges; the four options converge as the explanations say; the failure of each border router was simulated too.

## Doubts

- 05: the page says that a multipath router announces only its best path. That R9's traffic still uses both links is deduced from R4's forwarding table.
- 08: RFC 5065 (5.1, 5.2) says that NEXT_HOP may have to be set by policy with separate IGPs. The page of the command `neighbor next-hop-self` was not found (the command reference pages opened don't contain it), so its use between member ASs on IOS XE was not confirmed there. The question names no command.
- 09: the topology is ours. RFC 4456 (section 11) and RFC 9107 give the rule (congruent topology, hop-by-hop forwarding); the loop itself is deduced hop by hop.
- 10: the scenario follows the "Type I churn" of RFC 3345 with other values. RFC 3345 calls comparing all MEDs "probably a bad idea" and says that ignoring MED may not be feasible; the exhibit therefore says that no provider has a MED agreement.
- No question depends on `multipath-relax` (pipeline notes) or on the point about cluster IDs below.

## Chapter to complete / correct

Chapter `16-bgp-scaling-load-sharing`:

1. Section `route-reflector-design`, to check: "Different cluster IDs | Each keeps the other's copy: two clusters that share clients" and "Neither is wrong." Cisco's note 26634 says "Clients must not peer with iBGP speakers outside the client cluster", which excludes clients shared by two clusters. The chapter should mention this older rule, or say why the design is accepted today. The bank question `ensld-1d-rr-crossed-session-loss` rests on the same point. Source: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/26634-bgp-toc.html
2. Section `path-hiding`, to complete: "It can be avoided by not accepting MED, by setting LOCAL_PREF at the border, or by sending more paths." RFC 3345 (2.3) gives as preferred solution IGP metrics that are higher between clusters than inside them, and also cites the comparison of all MEDs, with a warning. Explain the cycle in one sentence too (the MED of one path eliminates another one, which changes the comparison with a third). Question 10 uses it. Source: https://www.rfc-editor.org/rfc/rfc3345.html
3. Section `inbound-load-sharing`, to complete: "Without a block larger than a /24, specifics aren't usable." Add the IPv6 equivalent, /48. Source: https://www.rfc-editor.org/rfc/rfc7454.html (6.1.3)
4. Section `confederation-design`, to complete: "with one IGP per member AS, set the next hop at the boundary." Say that it is needed in both directions: toward the other member AS and toward the iBGP peers. Source: https://www.rfc-editor.org/rfc/rfc5065.html (5.1, 5.2)
5. Section `load-sharing`, to complete: "Multipath changes forwarding only: the router still advertises one best path." Add the consequence: a router behind it needs no multipath if the next hop is the multipath router. Question 05 uses it. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-multi-load-0.html

Mock-exam questions: no error found in the 17 questions, apart from the point to check in 1.
