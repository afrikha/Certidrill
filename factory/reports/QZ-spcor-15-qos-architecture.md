# QZ-spcor-15-qos-architecture — end-of-chapter quiz, SPCOR, chapter 15

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/15-qos-architecture.yaml`: 1.4.1 (3), 1.4.2 (3), 1.4.3 (1), 1.4.4 (2), 1.4.5 (1). Types: 7 single, 2 multi, 1 dragdrop. Difficulty 1, 1, 1, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spcor 15-qos-architecture` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, a, d, b, d, c, a. The right answer is the longest option in 2 of 7 (one of them a tie).

## Pages read

- www.cisco.com, with WebFetch (extracts): IOS XE 26 "MPLS DiffServ Tunneling Modes" (first 100,000 characters) and "MPLS Traffic Engineering Class-based Tunnel Selection"; ASR 9000 26.x "Implementing MPLS Traffic Engineering" (first 100,000 characters, not cited).
- RFC texts, relevant sections searched: 3270 (2.6.3), 4125, 4127, 3209 (priorities), 6437, 2597. RFC 2475 and 1633 are cited for the roles that the chapter describes; they were downloaded, not reread in full.

## Doubts

- Position 2: no Cisco page defines the trust boundary between an enterprise and a provider (C-spcor-2, point 8). The stem says who manages CE1.
- Position 5 and 6: all constraints, class types and priorities are given; the numbers were recomputed (4 + 3 + 2 + 3 = 12, then 9 without D2).
- Position 7: the copy of the EXP into the label below, when the penultimate router removes the top label, is in the IOS XE page and in RFC 3270. The capture is invented.
- Position 8: "after input policy changes, output policy changes are ignored" comes from an extract of the CBTS page. The chapter only says that the headend decides with the EXP that it writes.
- Position 10: uniform mode follows RFC 3270 and the IOS XE page, not the IOS XR 7.11 page (C-spcor-2, point 6). The stem says that PE2 receives the EXP, so penultimate hop popping plays no role.
- Not tested: CBTS or PBTS without a default tunnel, default model of IOS XR, the router that sends the explicit null.

## Chapter to complete / correct

- `15-qos-architecture.en.md`, section `tunnel-selection`, table row "Decides with | The EXP that the headend writes in the label". Possible addition: "including the changes of the input policy; an output policy acts too late for the choice." Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-te-tun-select-xe.html
- Same file, section `tunneling-models`, paragraph on penultimate hop popping. Possible addition: "In uniform mode, the router that removes the top label copies its EXP into the label below." Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-diffserv-tun-mode.html

## Access and rules

No refusal, no instruction addressed to an AI noticed. Each www.cisco.com WebFetch of this quiz was alone in its message. No git command, no sub-agent, no page saved in the repository.
