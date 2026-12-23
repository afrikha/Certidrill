# QZ-spcor-211-route-advertisement-faults — end-of-chapter quiz, SPCOR, chapter 211

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/211-route-advertisement-faults.yaml`, all 2.6.2. Types: 6 single, 2 multi, 1 ordering, 1 dragdrop.

- Check: `npx tsx factory/check-quiz.ts spcor 211-route-advertisement-faults` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, d, a, c, b, d. The right answer is never the longest option.

## Calculations to check again

- 04: 198.51.100.128/26 is in 198.51.100.0/24 (`le 26` accepts lengths 24 to 26) and not in 198.51.100.0/25 (.0 to .127).
- 10: the two /26 routes, .0 to .63 and .64 to .127, have only PE5 as their source; for the /24, MED 10 (PE4) against 100 (PE5), same neighboring AS.

## Doubts

- 03: "connected prefixes stay reachable with the overload bit" is taken from RFC 3277, section 2 ("the LSP should only be used to obtain reachability to locally connected networks"). The legend of `ATT / P / OL` is written in the exhibit; the part of the IS-IS guide read today shows the column without defining it.
- 05: the attached bit and the leaking from level 2 to level 1 were read in the ASR 9000 26.x guide; the leaking only in the section on several level 1 areas.
- 06: an outbound policy missing on IOS XR means that nothing is sent: RFC 8212, the chapter and A-spcor.md; the IOS XR guide page wasn't opened again today.
- 07: RFC 2328, section 3.1: the backbone contains all the area border routers, and a virtual link establishes the connectivity. The exact behavior of a Cisco router without a backbone link (no type 3 LSA) isn't on a page read today; the stem gives the symptom.
- 10: the routes received by AS 64511 are given in the exhibit; the effect of `summary-only` comes from the NCS 5500 reference.

## Chapter to complete / correct

- `211-route-advertisement-faults`, section `ospf-missing`, sentence "If this address is on a link outside OSPF, put the link in OSPF, as a passive interface if necessary.": already reported by Q-spcor-2e as not confirmed. No question of this quiz rests on it.
- Same chapter, table line "Redistributed route present on Level 2 routers, absent from Level 1": the default level is a doubt of C-spcor-6. No question rests on it.

## Access and rules

Each www.cisco.com WebFetch of this chapter was alone in its message; the pages were read as extracts. RFC texts were read with `curl` from www.rfc-editor.org. No `curl` on www.cisco.com, no refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
