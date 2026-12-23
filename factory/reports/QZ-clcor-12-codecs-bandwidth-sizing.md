# QZ-clcor-12-codecs-bandwidth-sizing — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/12-codecs-bandwidth-sizing.yaml`: 10 questions. Objectives: 1.1.2 (3), 1.1.3 (5), 1.1.4 (2). Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 2 of the 7 `single` questions. All the bandwidth, erlang and call admission figures were recomputed with a script; the three rows of the Erlang B table agree with the sizing guide.

## Sources read

- www.cisco.com pages, through WebFetch, which returns extracts: per-call bandwidth note 7934; System Configuration Guide 15, chapters 0111 (regions) and 01101 (Enhanced Locations). Sizing Guide 15: PDF saved by WebFetch and searched as text.
- RFC 3551 (G.711, G.722) and 4568 (80-bit authentication tag).

## Doubts and choices

- **Change of a region during calls** (08): no page read says what happens to calls in progress. The stem states that they keep their codec.
- **Value of a G.729 call in the locations** (08 and 10): the extract gives 80 kbps for G.711 only. The 24 kbps of G.729 is in the exhibit.
- **Call admission control and Layer 2** (10): that Unified CM counts Layer 3 values follows from its 80 kbps for G.711 and from note 7934. The exhibit gives both values, so the answer needs no outside fact.
- **Erlang B, 5 %**: the guide's column "0.05%" is a misprint for 0.5 % (see C-clcor-1) and isn't used.
- Closest mock-exam questions: `clcor-1a-region-filter-then-prefer` (05 has no codec left), `clcor-1a-erlang-trunk-lines` (09 compares two trunks with one), `clcor-1a-g711-40ms-ethernet` (06 has one item with 40 ms).

## Access

- Every www.cisco.com WebFetch was alone in its message. No curl on that site, no git, no sub-agent, no refusal. No instruction addressed to an AI in what was read.

## Chapter to complete / correct

- **12-codecs-bandwidth-sizing**, section `link-admission`: optional. After "This count uses Layer 3 values, 80 kbps for G.711: an audio link of 160 kbps accepts two calls.", say that the priority queue of the router also carries the Layer 2 header: 25 calls take 2,000 kbps in the location and 2,180 kbps on Ethernet. Sources: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_01101.html and https://www.cisco.com/c/en/us/support/docs/voice/voice-quality/7934-bwidth-consume.html .
