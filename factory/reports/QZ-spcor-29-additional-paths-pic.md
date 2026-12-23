# QZ-spcor-29-additional-paths-pic — end-of-chapter quiz, SPCOR, chapter 29

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/29-additional-paths-pic.yaml`: 2.4.7 (01, 04, 05, 06), 2.4.8 (02, 03, 07 to 10). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering.

- Check: `npx tsx factory/check-quiz.ts spcor 29-additional-paths-pic` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, c, d, a, b, d. The right answer is the longest option in 1 of 6.

## Calculations to check again

- 06: AS 64510: MED 10 (B) against 20 and 15. AS 64511: equal MED, IGP metric 10 (D) against 30. AS 64512: E alone.

## Doubts

- 05: `backup 1 install` was read on Cisco pages today. The meaning of `advertise install` together comes from the chapter and from the separate keywords; the detail of the policy keywords wasn't in the extracts.
- 08 and 09: the reaction of PE1 when only the customer link of PE2 fails, with `next-hop-self`, follows from the next hop staying reachable. The IOS XE page describes the repair by the PE of the failed link and the detection of a lost PE by the IGP, but not `next-hop-self` in detail.
- 10: the exhibit is a cut extract of an output composed from the documented format, not a capture.
- The IOS XR per-neighbor command `capability additional-paths send disable` appears in the contents list of the NCS 5500 reference, but its entry couldn't be read: no question uses it.
- `additional-paths` and session reset on IOS XR: stated in the NCS 5500 reference; the IOS XE page doesn't state it.

## Chapter to complete / correct

- `29-additional-paths-pic`, section `pic-configuration`: optional addition. The IOS XE page says that BGP PIC doesn't work together with BGP best external (an error is displayed), and on another line recommends `bgp advertise-best-external` on the backup PE when local policies choose the primary PE. Don't add a sentence on best external for IOS XE (proposed in Q-spcor-2d) without settling this. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-bgp-mp-pic-0.html

## Access and rules

Each www.cisco.com WebFetch of this chapter was alone in its message; the pages were read as extracts. No `curl` on that site, no refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
