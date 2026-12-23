# Q-spri-4b — 53 questions, domain `mplssr` (2026-12-23)

## Result
- 53 files `content/spri/questions/mplssr/spri-4b-*.yaml`: 4.2.2 (8), 4.2.3 (11), 4.2.4 (10), 4.3.1 (11), 4.3.2 (13).
- 38 single, 9 multi, 4 dragdrop, 2 ordering. Difficulty 12 / 28 / 13.
- `CERT=spri npx tsx factory/validate.ts --prefix spri-4b-`: `0 problem(s)`.
- Correct options of the 38 singles: a 8, b 9, c 10, d 11. The correct option is the only longest one in 6 of them.
- Compared with the `spri-4a-` and `spri-4c-` files present when I finished (by search on SRGB, TI-LFA, mapping server, on-demand color): no shared decision found. `spri-4a-` had no 4.2.1 question yet: compare its label calculations with `swap-between-srgbs`, `index-in-second-range` and `valid-sid-values`.

## Pages read
- IOS XR (`XRS/`, ASR 9000 26.x): `configure-srgb-srlb`, `configure-ti-lfa`, `configure-sr-mapping-server`, `configure-sr-te-policies` (whole page, in four parts), `configure-sr-for-is-is-protocol`, `configure-sr-for-ospf-protocol`.
- IOS XE (`XES/`): `m_seg-routing-isis`, `m_isis-tilfa-frr`, `m_ospfv2-link-protection-ti-lfa-frr`, `m-pce-delegated-asr-sr`, `m_sr-te-on-demand-next-hop` (no color on this page, not cited).
- RFC 8660, 8661, 9256, 9855, 3032 (parts, as text).
- WebFetch returns extracts made by a small model, so the wording of the Cisco pages was not seen in full. I didn't get complete `show` outputs: the exhibits are tables of facts or configurations, not device output.

## Doubts
1. Page titles: for `configure-sr-for-is-is-protocol`, the tool gave only the start of the title, and I completed it on the model of the OSPF chapter. For three IOS XE pages, I put the guide name before the chapter name. Check them in the FIX pass.
2. `which-routes-are-steered` and `border-router-changes-next-hop`: the return to the IGP path without a match comes from RFC 9256 §8.8.1 and the CO flag section of the IOS XR page.
3. `same-binding-sid-twice`: the page calls the allocation "best-effort" and also says that a policy stays down when its label isn't available. The stem gives the `fallback-dynamic` option, so the answer doesn't depend on this.
4. `reload-on-one-router-only`: the page says that an overlapping `mpls label range` ends the preservation of the default blocks. That LDP then took labels of the block is the consequence drawn in the question; the stem gives the failure in the log.
5. `affinity-bit-mismatch`: "IS-IS announces the bit positions, not the names" is given in the stem. I read no page that says it in these words.
6. `same-index-twice`: only the effect is asked (RFC 8660 §2.5), not the winner.
7. `repair-without-tunnel`, explanation of the wrong option on the missing prefix SID: from the restriction of the IOS XE OSPF page (a tunnel needs the node SID), applied to IS-IS.
8. `order-ldp-to-sr`: no Cisco page gives the whole procedure. The order follows from the dependencies (RFC 8661) and from the constraints in the stem.
9. The repair lists, metrics, labels and shares were worked out by hand, not on a router.

No question depends on a tiebreaker index, on the 50 ms figure, on the choice between several colors on IOS XR (RFC 9256 or IOS XE is named) or on the word `name` of an affinity.

## Chapter to complete / correct
- `45-ti-lfa-ldp-migration.en.md`, section `repair-list`, table row "| B | Adjacency SID R3–R4 | 24034, 16002 | R3 pops 24034 and must use the link to R4. R4 pops 16002 |". RFC 9855 §7.1, item 1: when the active node segment uses penultimate hop popping and the repair list ends with an adjacency segment that terminates on the penultimate node of this segment, the active segment MUST be popped before the repair list is pushed. R4 is the penultimate node for R2, so the RFC gives 24034 alone. Check, or move the destination one router behind R2 (the question `stack-with-adjacency-sid` does this). Source: https://www.rfc-editor.org/rfc/rfc9855
- No other error found in chapters 44 to 46.

## Access and rules
- **One slip**: the first fetch of `configure-sr-te-policies.html` was sent in the same message as a WebFetch of rfc-editor.org. The 16 other www.cisco.com fetches were alone in their message.
- No refusal, no `curl` to www.cisco.com, no instruction addressed to an AI noticed. No git, no sub-agent, no page saved in the repository.
