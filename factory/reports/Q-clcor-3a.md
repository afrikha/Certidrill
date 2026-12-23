# Q-clcor-3a — questions, CLCOR, domain callcontrol (3.1.1, 3.2.1), 2026-12-23

52 questions in `content/clcor/questions/callcontrol/`, prefix `clcor-3a-`, English only.

| Objective | Questions | single | multi | dragdrop | ordering |
|---|---|---|---|---|---|
| 3.1.1 | 28 | 21 | 4 | 2 | 1 |
| 3.2.1 | 24 | 17 | 4 | 2 | 1 |

- Difficulty: 13 easy, 26 medium, 13 hard. 23 questions have an exhibit.
- The task suggests 9 `multi`; there are 8 (38 single, 4 dragdrop, 2 ordering as asked).
- The correct answer is the only longest option in 4 of 38 `single` questions. Positions of the correct answer: a 9, b 11, c 10, d 8.
- Check: `CERT=clcor npx tsx factory/validate.ts --prefix clcor-3a-` gives 0 problem; `content:validate` gives 0 problem and 0 warning.
- The pattern exhibits were replayed with a short script (reachable patterns, numbers accepted, longer possible matches). It is a check of the arithmetic, not of a real cluster.

## Pages read (WebFetch extracts of www.cisco.com)

- Unified CM 15: system configuration guide (call routing, partitions, autoregistration); feature configuration guide (external call transfer restrictions, call forwarding, ad hoc conferencing, FAC and CMC).
- Preferred Architecture 15 overview (PDF, text extracted from the copy that the tool saved), validated design 14 (security, first 100,000 characters), validated design 12 (call control, first 100,000 characters, not cited).
- Troubleshooting guide 12.5 (dial plans), notes 22325, 200477 and 119337, call detail records guide 14.
- Old guides that still open: design guide 5.x (dial plan, first 200,000 characters), system guide 4.2 (partitions and CSS), administration guide 4.1(3) (trunk).

## Doubts

1. **Facts found only in old guides.** Closest match counted by numbers accepted, and line CSS before device CSS (already accepted, see C-clcor-4 and C-clcor-5). Also used here: a hunt pilot overrides the partitions of the member lines (`hunt-pilot-members`, design guide 5.x); **Significant Digits**, then **Prefix DN** (`significant-digits`, guide 4.1(3)); a phone that reports each key against one that sends a block (`kpml-or-block`, design guide 5.x). The stems of the first two say "a Unified CM cluster", without a release.
2. **Drop Ad Hoc Conference.** The guide for 15 recommends the default, Never, to avoid conferences that end by accident; the validated design 14 recommends *When No OnNet Parties Remain in the Conference* against toll fraud. `conference-drop` gives the two requirements that decide. The guide also says that the parameter isn't supported on some SIP phones (7940, 7960, third-party) and has no effect with routes learned by ILS: not tested.
3. **Call detail records enabled by default?** The guide 14 extract says yes, a search extract of other guides says no. Not tested.
4. **Call Forward All and Block OffNet to OffNet Transfer.** The page speaks of transfers only. It doesn't say in these words that forwarding isn't concerned. No question asks it. `direct-hairpin` concerns a call without any transfer.
5. **`closer-beats-block`** applies the documented rules (closest match, then order of partitions) to a blocking pattern; no Cisco page shows this exact case.
6. **`translation-opens-exit`** applies the documented rule on the CSS of a translation pattern to a call from a trunk; same remark.
7. Call records and settings in the exhibits are rebuilt as short tables; they aren't copies of a screen.

## Overlap with other batches

Compared with `clcor-3b-` (3.3.1, 3.3.2). A question on blocking premium numbers was replaced, because `clcor-3b-rp-block-premium` tests the same decision. Batches 3c to 3f had no file at that time: 3c and following should avoid the decisions of `line-first-not-closer`, `closer-beats-block`, `remove-wait`, `night-schedule` and `code-stops-forwarding`.

## Access

- **One slip**: the WebFetch of the call detail records guide went out with a local `ls` in the same message. Every other www.cisco.com fetch was alone. No `curl` on that site.
- No refusal, no page with an instruction to an AI in the extracts. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- `35-authorization-codes-toll-fraud`, section `offnet-transfer`: "Set the service parameter **Drop Ad Hoc Conference** to **When No OnNet Parties Remain in the Conference**." Add that the default is Never and that the guide recommends it to avoid conferences that end by accident, so the change is a choice against fraud. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/cucm_mp_a61d542b_00_ad-hoc-conferencing-12-0.html
- `35-authorization-codes-toll-fraud`, section `offnet-transfer`, table row "Gateway or trunk | **Call Classification**: OnNet, OffNet or Use System Default": add that calls from an OffNet trunk give the outside ring and calls from an OnNet trunk the inside ring. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/cucm_mp_e7a4c89c_00_external-call-transfer-restrictions-12-0.html
- `35-authorization-codes-toll-fraud`, section `fraud-paths`, table row "Unknown phone that registers itself": add the order (partition, CSS, device pool, enable, disable as soon as possible). Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_0100001.html
- `31-digit-analysis`, section `process`, table "The chosen entry": there is no row for a hunt pilot (hunt list, line groups; the partitions of the member lines aren't checked). Source: https://www.cisco.com/en/US/docs/voice_ip_comm/cucm/srnd/5x/50dialpl.html
- `31-digit-analysis`, section `process`, step 1 ("A call arrives with digits and with the CSS of the caller"): for a trunk, add **Significant Digits** (final digits kept), then **Prefix DN**, before the analysis. Source: https://www.cisco.com/en/US/docs/voice_ip_comm/cucm/admin/4_1_3/ccmcfg/b06trunk.html
