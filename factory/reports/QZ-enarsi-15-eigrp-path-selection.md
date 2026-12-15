# QZ-enarsi-15-eigrp-path-selection — report

File: `content/enarsi/quizzes/15-eigrp-path-selection.yaml`. It has 10 questions: 1.9.3 ×4, 1.9.5 ×3 and 1.9.6 ×3. Positions 6–10 use single, dragdrop, ordering, multi and single. `npx tsx factory/check-quiz.ts enarsi 15-eigrp-path-selection` reports 0 problem(s) and 0 warning(s), both before and after the reread.

## Sources fetched (2026-12-15)
- Cisco tech notes 16406 (Understand and Use EIGRP), 118974 (Troubleshoot EIGRP Common Issues) and 13676-18 (DUAL-3-SIA).
- IOS XE 17.x IP Routing guide: EIGRP chapter and EIGRP Wide Metrics chapter.
- EIGRP command references A–H, I–R and S–V.
- Interface command reference D–E (`delay`).
- RFC 7868.

## Choices made so that no correct answer depends on a contested point
- **Active timer default.** This conflict is logged in the pipeline: the command reference says "disabled by default", while the other sources say 3 minutes. No answer relies on the default. Q8 states `Active Timer: 3 min` as shown by `show eigrp protocols`, and its steps say "half of the active time".
- **Variance boundary.**
  - The command reference and the chapter say the metric must be "lower than" best × variance.
  - Tech note 118974 says "not larger than".
  - No question puts a metric exactly on the boundary.
- **Traffic share counts.** The two tech notes disagree:
  - 16406 says the count is the largest metric divided by each metric, rounded down.
  - 118974 shows counts 120/113 for metrics 409600/434944.
  - No question uses count values, only "the lower metric carries more traffic".
- **Feasible distance after the successor's metric rises.** RFC 7868 says the FD is the lowest distance since the route last went passive, not necessarily the current one. I could not confirm how IOS updates the FD when the successor's own metric increases.
  - No question raises the successor's metric. Q6 lowers a backup path to equal cost. Q9 lowers the neighbor's reported distance.
  - The chapter's Exam tip on 1.9.3 says: "raise the delay on the primary path" to create a feasible successor. That may be wrong if the FD stays at its historical minimum. FIX-course should check it or reword it to "lower the neighbor's reported distance".
- **Default maximum-paths of 4 (Q3).** This comes from the `show eigrp protocols` samples in the IOS XE 17 guide and from tech note 16406 ("up to four routes of equal cost"). No command-reference entry for `maximum-paths` was found in the EIGRP references.
- **Wide metrics (Q4).**
  - The answer rests on two statements in the 17.x Wide Metrics page: the minimum delay is 10 µs, and for bandwidths above 1 Gbps the latency is computed from the bandwidth.
  - The question uses parallel 40/100-Gbps links, so the claim does not depend on the page's loose wording that "10 GE appears as a single GE".
  - The WebFetch summary of that page did not show the rib-scale default of 128, but the command reference (I–R) does.

## Remarks on the chapter
- The chapter's `show eigrp protocols` exhibit is consistent with Cisco's samples.
- Apart from the Exam tip above, I found nothing wrong in the chapter.
- The mock-exam questions on 1.9.3, 1.9.5 and 1.9.6 (11 files) were read. The quiz avoids their decisions:
  - finding the feasible successor in a table;
  - the feasible-successor takeover alone;
  - what the SIA log means;
  - `all-links`;
  - `maximum-paths 1`;
  - computing a metric value;
  - `rib-scale`;
  - the default `traffic-share`;
  - choosing the `delay` command;
  - listing the variance conditions;
  - the minimum variance from a table.

## Exhibits
- The topology tables follow the `show ip eigrp topology all-links` and `active` layouts on the command reference and tech note 118974.
- `show eigrp protocols` follows the sample in the IOS XE 17 guide.
- Interface values are given in prose rather than as invented `show interfaces` output.
