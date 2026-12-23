# Q-spcor-3b — questions, SPCOR, domain `mplssr` (MPLS OAM, traffic engineering, fast reroute)

Date: 2026-12-23. 59 questions in `content/spcor/questions/mplssr/`, prefix `spcor-3b-`, English only, all `draft`.

| Objective | 3.1.5 | 3.2.1 | 3.2.2 | 3.2.3 |
|---|---|---|---|---|
| Questions | 15 | 10 | 18 | 16 |

- Types: single 43, multi 10, dragdrop 4, ordering 2. Difficulty: 15 easy, 29 medium, 15 hard. 18 questions have an exhibit.
- Right answers of the `single` questions: a 9, b 10, c 12, d 12. The right answer has the longest length in 11 of 43, ties included (8 of them are ties of short values).
- Check: `CERT=spcor npx tsx factory/validate.ts --prefix spcor-3b-` → `59 files, 0 problem(s)`. `content:validate`: 0 warnings.

## Sources (read 2026-12-23)

- With WebFetch, which returns extracts of a page and not its full text:
  - IOS XR, ASR 9000 26.x: MPLS OAM; MPLS-TE (characters 0 to 200,000 of 253,968); RSVP (first 100,000 of 103,748); loop-free alternate. MPLS OAM command reference (first 100,000 of 119,632).
  - IOS XE 26: LSP ping and traceroute; fast reroute link and node protection; TE enhancements.
  - The MPLS-TE command reference was opened from character 85,000. It gave no `show` output and no question cites it.
- RFC 2205, 3209, 3630, 4090, 5286, 5305, 5712 and 8029, downloaded with `curl` from www.rfc-editor.org and read in part.

## Figures recomputed

- `igp-te-metric-missing`: 40, 27, 20 and 25. `igp-bandwidth-by-priority`: 6 Gb/s fits at priorities 0 to 4.
- `rsvp-refused-same-priority`: 10 - 4 - 3 = 3 Gb/s at priority 4. `rsvp-change-of-path-and-size`: 7 on the common link, 5 on the old one. `rsvp-auto-bandwidth-two-thresholds`: change 50, limits 40 and 60.
- `oam-sweep-and-vpn-size`: 1496 + 4 - 8 = 1492. `frr-stack-node-repair`: 24066 above 24034.
- `frr-lfa-*`: inequalities 1 and 3 of RFC 5286. The distances respect the triangle inequality.

## Doubts and choices

1. **Exhibits.** They are composed. The only full device layout is `frr-database-ready`, with the columns of the IOS XE page. The `ping mpls` extracts of `oam-fec-not-in-table` and `oam-ping-with-ttl` are shortened, with the code meanings of the IOS XE page. All the others are tables of facts.
2. `oam-penultimate-break`: the IOS XR reference says that `force-explicit-null` detects a break at the penultimate hop. That the basic ping still succeeds is given in the stem. The reason in the explanation is reasoning, not a sentence of the page.
3. `oam-one-destination-fails`: the IOS XE page says that the hash isn't predictable. The stem gives the result per address, so the question doesn't depend on it.
4. `rsvp-more-traffic-than-reserved`: the stem says that no router limits the traffic to the signaled value, as doubt 6 of C-spcor-7 asks.
5. `frr-choose-among-backups`: the preference for a limited backup tunnel is in the stem. The order "next-next hop first" comes from the IOS XE page and isn't in the stem.
6. `frr-only-headend-configurable`: "usually slower than a local repair" is only in the explanation. The IOS XR page separates end-to-end protection from local repair, but gives no such comparison in the extract.
7. `rsvp-two-tunnels-announced`: rests on one rule of the IOS XE page (the tail closest to the destination). It concerns steering into the tunnel, filed under 3.2.2 as in chapter 33.
8. `frr-next-hop-is-tail`, `frr-headend-in-other-area`, `frr-protection-flags`: they rest on RFC 4090 only.
9. **Page titles**: the book name in front of the IOS XE titles follows the form of the other batches. Check them in the FIX pass.
10. `igp-wide-metric-migration` is close to three `spcor-2a-` questions on the metric styles. Those ask for a command on one router, this one for the procedure of the whole network.
11. Not tested, as asked: `mpls oam` on the other routers, which message reserves, the 50 ms, the refusal of a setup priority better than the holding one, the missing LDP link as a cause of `B`.
12. Close to SPRI (`spri-4a-`): LSP ping, preemption, MTU. The situations and the decisions differ. Compared with the `spcor-3a-`, `spcor-3c-` and `spcor-3d-` ids present at the end (3d was incomplete): no same subject seen.

## Chapter to complete / correct

No sentence found wrong. Optional additions, tested by the bank:

- `32-unified-mpls-oam`, section `lsp-ping`: add "`force-explicit-null` detects a break at the penultimate hop" (https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-oam-commands.html) and "`reply mode router-alert` is for a headend that gets no reply in the default mode; LSP ping to a PE loopback doesn't validate the VPN" (https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-em-lsp-ping-atom.html).
- `33-traffic-engineering-frr`, section `igp-extensions`, after "It can't compute a complete path to a tail in another one.": add that border routers named as loose hops complete the path (https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-te.html), and that IS-IS uses the normal metric when the TE metric is absent (https://www.rfc-editor.org/rfc/rfc5305.txt, section 3.7).
- `33-…`, section `priorities-make-before-break`: add soft preemption and automatic bandwidth (same IOS XR page).
- `33-…`, section `frr-link-node`: add path protection (same IOS XR page), RSVP hellos behind a switch and the preference for next-next-hop backup tunnels (https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-te-frr-node-prot-0.html), and the absence of node protection when the next hop is the tail (https://www.rfc-editor.org/rfc/rfc4090.txt).
- `33-…`, section `lfa-idea`: add the node-protecting condition (https://www.rfc-editor.org/rfc/rfc5286.txt, section 3.2).

## Access and rules

- Every www.cisco.com WebFetch was alone in its message, and there was no `curl` on that site. No WebSearch.
- No refusal, and no instruction addressed to an AI noticed in the extracts.
- No git command, no sub-agent, no page saved in the repository. RFC texts and generator scripts are in the private scratch folder.
