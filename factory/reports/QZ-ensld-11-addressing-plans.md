# QZ-ensld-11-addressing-plans — report

File: `content/ensld/quizzes/11-addressing-plans.yaml`. 10 questions, all on 1.1.1 (the only objective of the chapter), English only.
Types: 7 single, 1 multi (06), 2 dragdrop (07, 09). No ordering. Difficulty: 1, 1, 1, 2, 2, then 3 for 06 to 10. Correct letters of the singles: a 2, b 2, c 1, d 2.
`npx tsx factory/check-quiz.ts ensld 11-addressing-plans`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 26 bank questions on 1.1.1 (`ensld-1a-*`) were read first. The nearest pairs:

- 05 and `v4-multi-oversized-summary`: the bank asks how the core forwards; the quiz asks which summary and reservation to choose.
- 06 and `v6-growth-gap`: the bank asks for the allocation step; the quiz checks whether each reserved neighbor completes an aligned pair.
- 09 and `v6-block-hierarchy`: the bank asks for the smallest plan that meets everything; the quiz asks which requirement each plan fails.
- 10 and `v4-region-site-size`: both size stores and a region from host counts. The quiz decision is which free range of a fragmented register can hold an aligned block.

## Sources (fetched 2026-12-22)

- WebFetch extracts (made by a small model, not the full text): RFC 1918, 4193, 4291, 4632, 6177, 6598, 7381.
- Cisco IPv6 Addressing White Paper (August 2013): WebFetch could not read the PDF itself, so the relevant sections were read in the text of the PDF file that WebFetch saved. One www.cisco.com call in total, but it was sent in the same block as calls to rfc-editor.org.
- The arithmetic of 06, 07, 08 and 10, and the block ends of 05, were recomputed with Python's `ipaddress`. The capacities in 09 were computed by hand.

## Doubts

- 01: the stable summary comes from RFC 4632, section 5.4 (an aggregate is withdrawn only when all components are unreachable). The campus scenario is mine.
- 02 and 09: RFC 7381 recommends nibble boundaries for DNS delegation. One hexadecimal digit per level is the chapter's rule and simple arithmetic.
- 09: RFC 7381 says that each site should get at least a /48. The quiz uses /52 to /56 per site, as the chapter and the Cisco paper do. The answers depend only on the requirements in the exhibit.
- Not tested, as listed in the pipeline notes: ULA or IPv4 preference (RFC 10076), and the RFC 3531 bit order. Question 04 combines ULA and global addresses but doesn't depend on address selection.

## Chapter to complete / correct

Chapter `11-addressing-plans`:

1. Section `ipv6-structure`, sentence: "Leave gaps: give a site every second or fourth block, or assign from the leftmost bits first (RFC 3531), so that a block can double in place and keep a single summary." Add that the gap must complete an aligned pair: a block can double only with the neighbor that shares its shorter prefix (4 with 5, a with b, never 1 with 2). Question 06 tests this; it can be deduced from the IPv4 alignment rule of the chapter, but the IPv6 section doesn't say it. Source: https://www.rfc-editor.org/rfc/rfc4632.html
2. Same sentence, RFC 3531 part: already listed in the pipeline notes (leftmost bits first applies to the left part only). Not read again here. Source: https://www.rfc-editor.org/rfc/rfc3531.html
3. Section `ipv6-prefix-sizes`, sentence: "A /48 for every site is simple but no longer a rule: RFC 6177 withdrew the "/48 for everyone" default and asks for enough space for several years of growth." Complete it: RFC 7381, the enterprise guideline that the chapter cites, still says "each site should get at least a /48". The chapter should give both positions and say why the worked example uses a /56. Source: https://www.rfc-editor.org/rfc/rfc7381.html

Cisco white paper, for information: Table 11 reserves 2001:db8:1220::/44 for the growth of San Francisco (2001:db8:1210::/44). These two blocks don't form an aligned /43, and the same fault appears in the table's other pairs. Don't copy that table into the chapter. Source: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Aug2013/CVD-IPv6AddressingWhitePaper-AUG13.pdf

No error found in the 26 mock-exam questions on 1.1.1.
