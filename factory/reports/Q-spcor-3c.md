# Q-spcor-3c — QUESTIONS, SPCOR (350-501 v1.1), domain `mplssr` (2026-12-23)

49 questions in `content/spcor/questions/mplssr/`, prefix `spcor-3c-`. `CERT=spcor npx tsx factory/validate.ts --prefix spcor-3c-`: `49 files, 0 problem(s)`; `content:validate` on the same prefix: 0 problem, 0 warning.

- Objectives: 3.3.1 18, 3.3.2 13, 3.3.3 18 (the exact counts of the task).
- Types: single 36, multi 8, dragdrop 3, ordering 2. Difficulty: 13 easy, 24 medium, 12 hard. 18 questions have an exhibit.
- Right answers of the singles: a 6, b 11, c 11, d 8. The right answer is the only longest option in 8 of 36; in 9 others it shares the longest length, mostly numbers and label lists.
- Compared by stem and answer with the `spcor-1a-arch-*` questions, the `spcor-3d-*` files, the `spcor-3a-` and `spcor-3b-` files that mention segments, SIDs or SR policies and the SPRI questions on segment routing (`spri-4a-*sr*`, `spri-4b-*`). No decision is tested twice inside SPCOR. At the end, 3a had 58 files, 3b 43 and 3d 55.

## Sources (read 2026-12-23)

- IOS XR segment routing guide, ASR 9000 26.x: `about-segment-routing`, `configure-srgb-srlb`, `configure-sr-for-is-is-protocol`, `configure-sr-for-bgp` (first 100,000 of 100,555 characters), `configure-sr-te-policies` (characters 0 to 300,000 of 385,189). WebFetch returns extracts and summaries made by a small model, not the full text.
- RFC texts by `curl` from www.rfc-editor.org, relevant sections: 8402, 8660, 8665, 8667, 8669, 9087, 9256, 9830.
- Titles: that of `about-segment-routing` was given in full by the tool. Those of the four other Cisco pages were completed on its model: check them at the FIX pass.

## Doubts, to read first in the human review

1. **Exhibits** were built by me, not captured on a router. All are tables of facts except `te-stack-for-vpn-route`, an IOS XR extract with the layout of SPRI chapter 46, shortened.
2. `cp-summary-hides-segment`: RFC 8667 says that the segment goes with the prefix when it is propagated between levels. That a summary has no segment is given in the exhibit.
3. `cp-old-switch-ignores-index`: RFC 8669 gives the rule (ignore the attribute, dynamic local label, outgoing label from the route). "Older switch that ignores the index" is a fact of the stem.
4. `seg-strict-shortest-path` (algorithm 1) and `te-voice-and-backup` (per-flow steering) test facts that the course doesn't teach yet, see below.
5. `seg-share-of-parallel-links`: from RFC 8402, section 3.4.1, named in the stem. I didn't check whether IOS XR lets an operator configure these weights.
6. `te-share-after-list-failure`: that only the valid lists are installed is given in the stem.
7. `te-invalid-segment-lists`, `te-first-path-returns` and `te-no-valid-path-default` name RFC 9256.
8. All the shortest paths, labels, delays and shares were calculated by hand.

No question depends on a doubt of C-spcor-7: nothing on the winner between two prefixes with the same index, on 50 ms, on the PCEP port or on the PCE timers.

## Chapter to complete / correct

No error found. Additions, because the bank tests these facts (`SR/` = https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/):

- `34-segment-routing`, section `segment-types`, after "Algorithm 0 is the normal shortest path": add "Algorithm 1 is the strict shortest path: a router on the way must not replace it by a local policy." Source: https://www.rfc-editor.org/rfc/rfc8402.html (section 3.1.1) and `SR/configure-sr-for-is-is-protocol.html`.
- `34-segment-routing`, section `segment-types`, item "An anycast SID gives redundancy": add "The routers of the group should have the same SRGB, because each of them must be able to read the next label." Source: RFC 8402, section 3.3.1.
- `34-segment-routing`, same section: "One adjacency SID can stand for several parallel links, with weights." Source: RFC 8402, section 3.4.1.
- `34-segment-routing`, section `srgb-arithmetic`: say that the second label of a list uses the block of the router that will read it, not that of the first next hop. Source: RFC 8402, section 3.3.1.
- `34-segment-routing`, section `igp-control-plane`: "Between IS-IS levels, a prefix SID follows its prefix. The SRGB and the adjacency SIDs stay in their level." Source: https://www.rfc-editor.org/rfc/rfc8667.html (sections 2.1.2 and 3.1). Also: the owner of a prefix SID can ask for explicit null (section 2.1.1.3).
- `35-sr-policies-pce`, section `steering`: per-flow steering, where the headend classifies the packets and maps each forwarding class to a policy. Source: `SR/configure-sr-te-policies.html` and https://www.rfc-editor.org/rfc/rfc9256.html (section 8.6).
- `35-sr-policies-pce`, section `policy-anatomy`: the conditions that make an explicit segment list invalid (empty, weight 0, first segment unreachable). Source: RFC 9256, section 5.1.

## Access and rules

- Seven www.cisco.com WebFetch calls, each alone in its message. No `curl` on that site and no web search.
- No refusal, no instruction addressed to an AI seen. No git, no sub-agent, no page saved in the repository.
