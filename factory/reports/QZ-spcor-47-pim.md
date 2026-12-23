# QZ-spcor-47-pim — end-of-chapter quiz, SPCOR, chapter 47

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/47-pim.yaml`, all on 4.4.1. Types: 5 single, 3 multi, 1 dragdrop, 1 ordering.

- Check: `npx tsx factory/check-quiz.ts spcor 47-pim` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, d, a, c, d. The right answer is never the only longest option (tied in 03 and 06).
- Compared with the 23 bank questions of 4.4.1 and with the stems of the SPRI and ENCOR multicast quizzes. Nearest neighbors: `spri-2a-embedded-rp-address` (decodes a group; 06 goes the other way, from the RP to the group, with a /56) and `encor-qz-39-06`, `spri-qz-22-07` (order from the first Register; 09 starts from a source that the RP already knows).

## Calculations to check again

- 06: /56 = 0x38, last digit a, so `ff7e:a38:2001:db8:5:700:0:25`; 0x8a = 138; 0x56 = 86.
- 08: shortest paths calculated by script, no equal costs. To R1: R3 20 (R2), R4 20 (R5), R6 20 (direct), R7 15 (R2), R8 25 (R3, R2). From R5, the shared tree reaches R6 on the direct link (15).
- 10: `233.252.0.128 0.0.0.63` = .128 to .191; `233.252.0.0 0.0.0.127` = .0 to .127.

## Sources (read 2026-12-23, extracts by WebFetch for www.cisco.com)

ASR 9000 PIM command reference, ASR 9000 multicast guide 26.x (first 100,000 characters), IOS XE "Configuring Basic IP Multicast"; RFC 3956, 4607 and 7761 (text).

## Doubts

- 07: the evidence is written in words. The entry without an RPF interface (t2) follows from RFC 7761 (`RPF_interface(RP(G))`, no route to the RP); the display of `show pim topology` in this case wasn't seen.
- 09: the Join of the RP toward a source that it already knows, when the first branch appears, rests on RFC 7761, sections 4.4.2 and 4.5 (the RP keeps the (S,G) state with the null registers).
- 10: a group without an RP is treated as dense on IOS XE when dense fallback isn't disabled. The stem names IOS XR and excludes dense mode.

## Chapter to complete / correct

- `47-pim`, section `bidir`, sentence "The RP address for BIDIR here is 10.0.0.55, another loopback of R5.": add the reason, the same RP can't serve bidirectional and sparse mode groups (tested by 04). Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-multicast/ip-multicast/m_imc_basic_cfg-0.html
- The additions listed in `Q-spcor-4c.md` (Assert, Prune (S,G,rpt)) aren't needed by this quiz.

## Access and rules

Every www.cisco.com WebFetch was alone in its message. No `curl` on that site, no refusal, no instruction addressed to an AI noticed. No git, no sub-agent, no page saved in the repository.
