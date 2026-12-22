# QZ-ensld-14-ospf-design — report

File: `content/ensld/quizzes/14-ospf-design.yaml`. 10 questions, all on 1.4.1 (the only objective of the chapter), English only.
Types: 7 single, 1 ordering (07), 1 multi (08), 1 dragdrop (09). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10. Correct letters of the singles: a 2, b 1, c 2, d 2.
`npx tsx factory/check-quiz.ts ensld 14-ospf-design`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 28 bank questions on 1.4.1 (`ensld-1c-ospf*`) were read first. The nearest pairs:

- 06 and `ospf-area-best-external-exit`, `ospf-stub-without-externals`: the bank answers are a normal area and a totally stubby area. Here the answer is a stub area (best exit for internal routes only, LSA limit). `ospf-drag-area-types` also matches a stub area, without costs or counts.
- 07 and `ospf-merger-area-link`: the bank asks whether to use physical links; the quiz asks for the order of the migration.
- 08 and `ospf-lsa-limit-alert-only`: the bank corrects a `max-lsa` command; the quiz limits redistribution at the source.
- 09 and `ospf-abr-pair-black-hole`, `ospf-backbone-partition`: the bank asks for the correction; the quiz asks which failure has which consequence. Cases 2 and 4 rest on the same mechanisms. Case 1 (partition without a range) isn't in the bank.
- 10 and `ospf-range-on-one-abr`, `ospf-range-stable-metric`: same mechanisms (longest match, fixed cost), other decision: two ranges with opposite preferences.
- 05 and `ospf-drain-before-upgrade`: maintenance in the bank, startup before BGP has converged here.

## Sources (fetched 2026-12-22)

- All pages were read with WebFetch, which returns extracts made by a small model, not the full text. www.cisco.com: one call per message.
- RFC 2328 (three parts, about 300,000 of 545,000 characters), 3101, 3509, 5709, 6987.
- Cisco: OSPF command reference A, Areas and Virtual Links (13703), OSPF Stub Router Advertisement (17.x), OSPF Limit on Number of Redistributed Routes (17.x), Link-State Database Overload Protection (Catalyst 9300, 17.12), Routed Access Layer design guide.
- One guessed address (`iro-redist-max.html`) returned 404; the right page was found by search.
- The block limits of 10 and the counts of 06 (362 LSAs) and 10 (82 routes) were recomputed with Python.

## Doubts

- 09, cases 2 and 3: deduced from RFC 2328 (split ranges in 3.7, discard entries in 11.1, preference for intra-area paths in 11). No Cisco page read describes these exact failures. Not tested on a device.
- 10: the design (two /17 ranges with opposite fixed costs on both ABRs) is deduced from the `cost` keyword and from RFC 2328. No Cisco page read shows this exact design.
- 08: the 17.x page says that no more routes are redistributed when the limit is reached. It doesn't say whether a default route or a summary counts; the question uses neither.
- 08: the default value of the limit depends on the release (see below), so the stem says "No limit is configured" and no answer depends on the default.
- 03: replay is not offered as an option, because RFC 5709 says that its mechanism remains exposed to some replays.
- 04: the retailer and its three levels are mine. The Cisco source describes a campus with the ABRs at the distribution level; the criteria come from the chapter.

## Chapter to complete / correct

Chapter `14-ospf-design`:

1. Section `ospf-security-dual-stack`, table row: "Forged or replayed packets | Cryptographic authentication; HMAC-SHA with a key chain (RFC 5709) rather than MD5; never plain text". Qualify "replayed": RFC 5709 says "This mechanism is vulnerable to a replay attack by any on-link node". Authentication blocks forged packets and limits replay; it doesn't exclude it. Source: https://www.rfc-editor.org/rfc/rfc5709.html
2. Section `lsa-scaling-convergence`, table row: "Never redistribute it. Limit with `redistribute maximum-prefix`". Complete it: the limit applies to each redistributing router, no more routes are redistributed once it is reached, and `warning-only` only logs. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-lim-routes-0.html . To verify before adding: a search extract of the Catalyst 9600 guide gives a default limit of 10,240 routes since IOS XE 17.11.1 (page not opened): https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9600/software/release/17-11/configuration_guide/rtng/b_1711_rtng_9600_cg/m9-1711-rt-configuring-ospf-limit-on-number-of-redistributed-routes.html
3. Section `summarization-design`, sentence: "Summarization at every ABR of an area must be identical." Complete it: the ranges must be identical, but their fixed costs may differ on purpose to prefer one ABR for one half of the area (question 10). Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/command/iro-cr-book/ospf-a1.html
4. Section `backbone-abr-placement`, sentence: "A partitioned backbone makes destinations unreachable." Add the reason: an ABR with an active backbone connection examines only the summaries received in area 0, so a link in another area doesn't replace the backbone. Already asked for in `FIX-ensld-bank-routing.md`; question 09, case 4, uses it. Source: https://www.rfc-editor.org/rfc/rfc3509.html
5. Section `summarization-design`, sentence: "By RFC 2328 that metric is the largest component cost, so it can change when a component fails". Already listed in `FIX-ensld-bank-routing.md` (RFC 1583 uses the smallest cost). No question of this quiz depends on it.

No error noticed in the 28 mock-exam questions on 1.4.1. They were read to avoid repetition; their facts were not checked again one by one.
