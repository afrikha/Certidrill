# QZ-spcor-17-bgp-security — end-of-chapter quiz (2026-12-23)

`content/spcor/quizzes/17-bgp-security.yaml`: 10 questions (single 7, multi 1, ordering 1, dragdrop 1). Objectives: 1.5.3 ×3, 1.5.5 ×3, 1.5.6 ×4. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 1 of 7 singles.

## Rule slip

**Once**, a www.cisco.com WebFetch was not alone in its message: the IOS XE page "BGP Flow Specification Client" went with a local shell command (`grep` in RFC text files). All the other fetches of that site were alone. No `curl` on www.cisco.com.

## Sources (read 2026-12-23)

- www.cisco.com with WebFetch (extracts, not full text): ASR 9000 26.x chapters BGP FlowSpec, OSPF (first 100,000 characters) and Routing Policy (first 100,000 characters), IOS XE FlowSpec client page.
- RFC text files, sections searched and read: 8205 (signed data, target AS), 8955 section 6, 6811 (three states), 7454 section 6.1.4, 6860 (introduction).
- No refusal, no instruction addressed to an AI.

Exhibits are route policies in the form of the guide and tables of facts. Nothing was captured on a router.

## Doubts

1. Question 5: the OSPF chapter doesn't say in words that the adjacency stays up; its verification output shows an adjacent neighbor on an interface with suppression. RFC 6860 hides the prefix only.
2. Question 7: RFC 8205 doesn't describe this scenario. The result follows from the signed data, which contains the "Target AS Number".
3. Question 10: the effect of `local-install` is asked on IOS XE only, because the IOS XR guide marks it as optional. The findings are facts of the exhibit.
4. 1.5.3 has no Cisco definition: each stem says what the provider wants.
5. The full browser titles of the ASR 9000 and IOS XE pages were put together from the book and chapter names.

## Chapter to complete / correct

- Chapter `17-bgp-security`, section `infrastructure-prefixes`, action 4 "RFC 7454 recommends that you refuse your own prefixes from a peer.": optional addition, tested by question 9: the filter must also refuse the more specific prefixes (`198.51.100.0/24 le 32`), because an entry without `le` matches one length only. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html
- Same chapter, section `flowspec-configuration`, sentence "Each client needs two things: the FlowSpec address family with the neighbor, and the local installation of the rules.": the IOS XR guide says "(Optional) Installs the flowspec policy on all interfaces" for `local-install interface-all`. Check whether the second item is needed on IOS XR. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp-flowspec.html
