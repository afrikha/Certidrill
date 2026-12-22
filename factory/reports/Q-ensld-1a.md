# Q-ensld-1a — QUESTIONS, ENSLD (300-420 v1.1), domain `routing`, English only

49 questions in `content/ensld/questions/routing/`, prefix `ensld-1a-`: 1.1.1 = 26, 1.2.1 = 23. Types: single 36, multi 8, dragdrop 3, ordering 2. Difficulty: 11 easy, 25 medium, 13 hard. 14 questions have an exhibit (29 %, slightly under a third). Correct letters of the singles: a 9, b 8, c 10, d 9. `factory/validate.ts` and `content:validate`: 0 problems.

No other question existed in `content/ensld/questions/routing/` when the batch was planned (folder absent): overlap with `ensld-1b-` to `1d-` to be checked in review.

## Sources (read 2026-12-22)
- RFC text (rfc-editor.org): 1195, 1918, 3021, 3277, 3531, 3787, 4193, 4632, 5120, 5302, 5304, 5309, 5375, 5880, 6164, 7381. Read in full or in the relevant sections.
- Cisco IPv6 Addressing White Paper (August 2013): text of the PDF.
- Cisco HTML pages: overload bit, route leaking, attached bit and adjacency tech notes; IS-IS command reference L to V; IOS XE 17.x IS-IS multitopology, IS-IS for IPv6 and IS-IS security chapters; Catalyst 9300 17.9 IS-IS chapter; SD-Access design guide. WebFetch returns extracts made by a small model, and the command reference and the SD-Access guide were read only in their first 100,000 characters.
- Process: www.cisco.com was read with WebFetch only, but some calls were sent two or three at a time instead of one by one (IPv6 pages, then security, adjacency and C9000 pages). No refusal was received. One guessed URL returned 404.

## Doubts avoided or neutralized
- ULA versus IPv4 preference (RFC 10076): not tested; the ULA question uses IPv6-only sensors.
- "/48 is the longest prefix providers accept" (2013 source): given as a fact of the scenario in `v6-smallest-announced-block`, so the answer doesn't depend on it.
- HMAC-SHA for IS-IS on IOS XE, exact `metric-style` transition keywords, and the default route of an overloaded L1/L2 router: not tested.
- IOS XE requires `metric-style wide` for leaking: the narrow-metric question therefore uses the Level 1 to Level 2 direction (RFC 1195, cap at 63).

## Points for review
- `isis-border-l1-link` and `isis-l1-preferred`: the scenarios are mine, deduced from the rules in the sources (summary kept while one component remains; Level 1 preferred over Level 2), not quoted from a Cisco example.
- `v6-growth-gap`: "every second /56" is my arithmetic applied to the white paper's reserved adjacent blocks.
- `isis-multi-fast-stable`: the 300 ms target is mine. RFC 5880 says only that routing hellos detect failures in a second at best.

## Chapter to complete (12-is-is-design)
- Leaked routes rank below both Level 1 and Level 2 routes (RFC 5302, section 3.2). The chapter teaches only Level 1 over Level 2. No answer depends on it, but the explanation of one distractor in `isis-l1-preferred` uses it.
- LAN Automation: a search extract of the SD-Access secure networking guide says that OSPF is now also supported as underlay protocol (Catalyst Center 3.2.3 or later). The chapter's "default" wording remains correct; no question relies on it.
- Chapter 11 says "assign from the leftmost bits first (RFC 3531)": the RFC applies this to the leftmost part of the address and recommends center bits first for the middle parts. Not tested.
