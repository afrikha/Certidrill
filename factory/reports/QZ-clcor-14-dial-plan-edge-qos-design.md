# QZ-clcor-14-dial-plan-edge-qos-design — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/14-dial-plan-edge-qos-design.yaml`: 10 questions. Objectives: 1.1.7 (4), 1.2.1 (3), 1.1.9 (3). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 2 of the 6 `single` questions, by 2 and 6 characters.

## Sources read

- www.cisco.com pages, through WebFetch, which returns extracts: validated design 14, chapters Call Control (characters 50,000 to 150,000 of 242,646), Bandwidth Management (0 to 100,000 of 160,501) and Collaboration Edge (0 to 100,000 of 129,607); MRA guide X15.2, overview (read, not cited); Troubleshooting Guide 12.5(1), Dial Plans and Routing Issues. Preferred Architecture 15: PDF saved by WebFetch, whole text read.

## Doubts and choices

- The dial plan and QoS details come from the **release 14** validated design. The questions name Unified CM 15, as the chapter does; the Preferred Architecture 15 confirms the principles (+E.164, classes of service, EF, AF41, AF42).
- **Extension 9115** (04): the stem says that the 911 pattern is urgent and that the phones send digit by digit, as C-clcor-2 asks. The answer doesn't rest on a tie.
- **Tie between partitions** (08): one wrong option rests on the order of partitions, documented in the Troubleshooting Guide 12.5(1).
- **SIP trunk over Internet access** (05): the Preferred Architecture places CUBE in the DMZ for the trunk of a provider. The validated design 14 only says "central site".
- **Admission control and priority queue** (10): both limits are documented; that they should agree is the principle of the chapter. The figures (20 and 40 calls) are in the exhibit.
- Nearest mock questions: `clcor-1a-overlapping-extension-range` (04 asks what the caller gets), `clcor-1b-dscp-by-traffic` and `clcor-1b-wred-two-video-classes` (03 asks which traffic gives way, without thresholds), `clcor-1b-eleventh-call` (10 has a limit that is too high), `clcor-1b-unmanaged-computers` (09 follows a packet).

## Access

- **Rule slip**: the pages Collaboration Edge and MRA overview were requested by two WebFetch calls in the same message, although the rule allows one www.cisco.com call per message. Both answered normally. The other www.cisco.com calls of this chapter were alone in their message.
- No curl on that site, no git, no sub-agent, no refusal. No instruction addressed to an AI in what was read.

## Chapter to complete / correct

- **14-dial-plan-edge-qos-design**: no wrong sentence found. The supplements of Q-clcor-1b for the sections `expressway` and `edge-devices` remain valid.
- Optional, section `qos-design`, after "On Unified CM, *Enhanced Locations* describes sites and the links between them, with one amount of bandwidth for audio and one for video.": the model is static, so it must be updated when a link changes. Source: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/14/collbcvd/bwmgmt.html .
