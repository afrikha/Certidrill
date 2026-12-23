# Q-spcor-3d — questions, SPCOR, domain `mplssr` (2026-12-23)

55 questions in `content/spcor/questions/mplssr/`, prefix `spcor-3d-`, English only, all `draft`.

| Objective | 3.3.4 | 3.3.5 | 3.3.6 | 3.3.7 |
|---|---|---|---|---|
| Questions | 13 | 12 | 12 | 18 |

- Types: single 40, multi 9, dragdrop 4, ordering 2. Difficulty: 13 easy, 28 medium, 14 hard. 18 questions have an exhibit.
- Right answers of the `single` questions: a 10, b 10, c 11, d 9. The right answer is the only longest option in 8 of 40.
- Check: `CERT=spcor npx tsx factory/validate.ts --prefix spcor-3d-` → `55 files, 0 problem(s)`; `content:validate` gives 0 warnings.
- Compared by keyword (SRv6, Flexible Algorithm, PCE, TI-LFA, micro-segment) with the other files present in `content/spcor/questions/`: no common decision found. The nearest ones are `spcor-1a-arch-srv6-new-vrf-sid` and `spcor-1a-arch-srv6-router-without-srv6`. Other batches were still being written: compare again when they are complete.
- SPRI has questions on the same subjects. I compared the stems of `spri-4c-` and the TI-LFA ones of `spri-4b-` only. Nearest pairs: `spri-4b-ti-lfa-properties` / `tilfa-after-rsvp-bypass`, `spri-4c-us-decode-carrier` / `usid-shift-at-a-waypoint`, `spri-4c-fa-ip-traffic-default` / `fa-traffic-stays-on-default`, `spri-4c-gw-mpls-to-srv6` / `gw-packet-toward-mpls` (other direction).

## Figures recomputed

- Loop-free neighbor: R4 25 < 10 + 20; R3 30 = 30; R5 50 = 50.
- Ring of seven, metric 10: R7 to R5 20 against 50, R5 to R2 30 against 40, R7 to R3 40 against 30, R7 to R2 20 through R1.
- Flexible Algorithm 135: 60 and 40; excluded paths 10 (red) and 20 (R4). Label 16000 + 508 = 16508.
- H.Encaps with three addresses: 40 + 8 + 48 = 96. Block of 48 bits: (128 − 48) / 16 = 5.
- 2001:db8:300::/48 to 2001:db8:33b::/48: 60 locators, inside 2001:db8:300::/40.

## Sources

- www.cisco.com, WebFetch, ASR 9000 segment routing guide 26.x: `configure-ti-lfa`, `configure-sr-pce`, `enabling-sr-flexible-algorithm`, `configure-srv6-micro-sid` (characters 0 to 100,000 and 280,000 to 380,000 of 401,285). The tool returns extracts and paraphrases, not whole pages.
- RFC 4655, 5286, 5440, 5880, 8231, 8281, 8754, 8986, 9252, 9350, 9352, 9800, 9855: the sections used, read as text (`curl` from www.rfc-editor.org).

## Doubts and choices

- **Exhibits are composed**: tables of facts, not device output. None was captured on a router.
- The PCE questions on delegation, revocation and capabilities rest on RFC 8231 and 8281, not on the behavior of IOS XR. The RFCs are named in the stems, except in `pce-update-is-refused`, where the exhibit gives the refusal and its reason.
- `pce-only-pce-fails` depends on no timer: the stem says that R1 keeps the state during the first seconds.
- `pce-no-path-to-other-domain`: a full IS-IS adjacency in domain 2 would also bring the topology. It isn't among the options.
- `tilfa-ring-of-seven`: R1 could also release the packets on R4 (extended P-space). The options contain one valid stack only, and the stem doesn't ask which one the router would choose.
- `tilfa-interface-stays-up`: the need for a detection comes from RFC 9855 ("upon detecting a failure") and RFC 5880. No Cisco page on BFD was opened.
- `tilfa-loss-after-the-repair`: the times are examples. The cause is in RFC 9855, section 1.
- `gw-one-customer-cut-off`: the guide shows a VRF with two sets of route targets on the gateway. The symptom without the VRF is deduced from this, and the exhibit gives the missing VRF.
- `usid-capacity-longer-block` names RFC 9800, because IOS XR uses the F3216 format.
- The page title of `configure-ti-lfa` and `configure-srv6-micro-sid` follows the form used in the SPRI bank: the tool gave the chapter title only.
- Not tested, as the pipeline notes ask: the 50 ms figure, the tiebreaker index, the PCEP port, the PCE failure timers, the SRv6 gateway on IOS XE.

## Chapter to complete / correct

- No error found in chapters 35 (sections on the PCE), 36 and 37.
- `37-srv6.en.md`, section `srv6-intent`, after "The edge must drop packets from outside that are addressed to the SID block, and the block mustn't be announced to external BGP peers." (correct: RFC 8754, section 5.1, and RFC 9252, section 9.2): optional addition, tested by `srv6-protect-the-domain`: "Each router also drops the packets for its own SIDs whose source address isn't in the infrastructure prefix of the domain." Source: https://www.rfc-editor.org/rfc/rfc8754
- `35-sr-policies-pce.en.md`, section `stateless-stateful`, sentence "Delegation is a loan. The PCC can revoke it.": optional addition, tested by `pce-take-back-control`: "except for a policy that the PCE created, as long as the session is up". Source: https://www.rfc-editor.org/rfc/rfc8281 (section 6). The capabilities announced when the session opens (`pce-capabilities-of-a-client`) are absent too: RFC 8281, section 4.
- `36-ti-lfa-flexible-algorithm.en.md`, section `flex-algo-idea`: optional addition, tested by `fa-only-definition-withdrawn`: "Without a valid definition, the routers stop taking part in the algorithm and remove its paths." Source: https://www.rfc-editor.org/rfc/rfc9350 (section 5.3). Section `flex-algo-example`: traffic of an algorithm without a path is dropped (section 14.1), tested by `fa-no-path-left`.

## Access and rules

- Each of the five www.cisco.com WebFetch calls was alone in its message. No `curl` to www.cisco.com, no WebSearch, no refusal.
- No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository. RFC texts and generator scripts are in the private scratch folder.
