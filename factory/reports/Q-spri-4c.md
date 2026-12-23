# Q-spri-4c — questions, SPRI, domain `mplssr`

Date: 2026-12-23. 61 questions in `content/spri/questions/mplssr/`, prefix `spri-4c-`, English only, all `draft`.

| Objective | 4.3.3 | 4.3.4 | 4.3.5 | 4.4.1 | 4.4.2 | 4.4.3 | 4.4.4 |
|---|---|---|---|---|---|---|---|
| Questions | 9 | 6 | 6 | 10 | 9 | 9 | 12 |

- Types: single 45, multi 10, dragdrop 4, ordering 2. Difficulty: 15 easy, 31 medium, 15 hard. 21 questions have an exhibit.
- Right answers of the `single` questions: a 10, b 12, c 13, d 10. The right answer is the longest option in 10 of 45.
- Check: `CERT=spri npx tsx factory/validate.ts --prefix spri-4c-` → `61 files, 0 problem(s)`; `content:validate` gives 0 warnings.
- `spri-4a-` and `spri-4b-` were still being written at the end of this task. I compared the 74 files present by name and keyword (PCE, disjoint, SRLG, SRv6, Flexible Algorithm, SID depth) and found no common decision. Compare again when they are complete, mainly the on-demand template and `pcep` with `pce-interdomain-path` and `pce-policy-sid-depth`.

## Figures recomputed

- Disjoint pair: shortest path 10 + 10 + 10 = 30; without its links only R1–R3 and R2–R6 remain; the pair costs 50 + 50.
- SRLG pairs: A+B 45 (share 20), A+C 50 (share 10), B+C 55, A+D 65.
- Summary of 2001:db8:10::/48 to 2001:db8:17::/48: /45; the /44 also covers 18.
- MTU: 1500 + 40 + 8 + 3 x 16 = 1596. End.X path: R2 to R4 20 through R3 against 30.
- Flexible Algorithm: 2000 + 9000 = 11,000 against 4000 + 3000 = 7000 microseconds.
- Micro-segments: (128 − 32) / 16 = 6 identifiers; five used leaves one; eight need two addresses.

## Sources

- Cisco, WebFetch: chapters SR-PCE, SR-TE policies (characters 100,000 to 200,000), Tree SID (whole), SRv6 micro-SID (0 to 200,000 and 260,000 to 360,000), Flexible Algorithm, TI-LFA (ASR 9000, 26.x); MPLS-TE (0 to 200,000); IOS XE SRv6 (first 100,000). The tool returns extracts, not whole pages.
- RFC 5440, 8231, 8281, 8754, 8986, 9252, 9350, 9352, 9524, 9800, read as text with `curl` from rfc-editor.org.

## Doubts and choices

- **Exhibits are composed**, not captured on a router. `fa-read-database` is a shortened form of the `show isis flex-algo` layout of the guide, with other values. The other evidence is given as tables of facts or configuration.
- `pce-strict-no-new-path` says "strict" without asking for the command (doubt 5 of C-spri-9).
- `pce-state-sync-one-way`: the Tree SID chapter says that `state-sync` on one PCE only synchronizes in one direction. The stem gives the symptom and doesn't ask which direction works.
- `srlg-cheapest-pair` and `pce-disjoint-costs`: the stem says that the SR-PCE minimizes the total cost of the pair. No page read states it.
- `gw-one-way-routes`: the guide shows both sets of route targets for import and export. The symptom of a missing export target is deduced from the ordinary import rule, and the stem gives the targets that each side imports.
- `tree-static-two-faults` and `tree-leaf-no-delivery`: the symptoms are deduced from the required configuration. The stem gives the evidence.
- `dp-single-segment-packet`: RFC 8986 says that the SRH "MAY" be omitted, so the stem says that R1 leaves out the headers that it doesn't need.
- `fa-unsupported-constraint`, `fa-definition-election`, `cp-sid-not-resolvable` and `dp-protect-sid-block` rest on RFCs, named in the stem.
- Page titles of the ASR 9000 chapters follow the form seen for the Flexible Algorithm chapter. For the other chapters the tool gave the chapter title only.
- Not tested, as the pipeline notes ask: several colors on IOS XR, the word `name` of an affinity, the command for strict disjointness, the IS-IS command that advertises SRLG for SR-TE, the default hop limit, TI-LFA priorities.

## Chapter to complete / correct

- No error found in chapters 47, 48 and 49.
- Optional addition to `47-pce-srlg-tree-sid.en.md`, section `pce-configuration`: "`timers delegation-timeout` (60 seconds by default) is the time that a delegated policy stays up without a PCE; `maximum-sid-depth` limits the number of SIDs, and the PCE answers that there is no path when the limit is exceeded." Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html
- Optional addition to the same section, line on `state-sync`: "Configure it on both SR-PCEs: on one side only, the state passes in one direction." Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-tree-sid.html
- Optional addition to `49-micro-sid-flex-algo-gateway.en.md`, section `flex-algo-definition`: "`prefix-metric` in the definition makes the border routers advertise the metric of the algorithm with a prefix of another area." Sources: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/enabling-sr-flexible-algorithm.html and RFC 9350, section 13.1.
- Optional addition to `48-srv6-control-data-plane.en.md`, section `headers-forwarding`: the filter on the SID block at the edge of the domain. Source: RFC 8754, section 5.1.

## Access and rules

- Every www.cisco.com WebFetch was alone in its message. No `curl` to www.cisco.com, no refusal, no WebSearch.
- No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository. RFC texts and generator scripts are in the private scratch folder.
