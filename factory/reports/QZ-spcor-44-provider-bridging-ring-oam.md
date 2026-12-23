# QZ-spcor-44-provider-bridging-ring-oam — end-of-chapter quiz, SPCOR, chapter 44

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/44-provider-bridging-ring-oam.yaml`: 4.2.2 (01, 03, 05, 06, 07, 09), 4.2.3 (02, 04, 08, 10). Types: 5 single, 3 multi, 1 dragdrop, 1 ordering.

- Check: `npx tsx factory/check-quiz.ts spcor 44-provider-bridging-ring-oam` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: a, c, b, d, b. The right answer is the longest option in 1 of 5 (02, by 4 characters).
- "RPL" is never used: the quiz always writes "ring protection link".

## Calculations to check again

- 09: fault 1 lasts 1 s, less than the hold-off of 2 s: no switch. Fault 2: protection from 11:00:02 to 11:25:00. Fault 3: from 14:00:02 to 14:11:00. The propagation time of the ring messages is ignored; no option is close to a limit.
- 07: hold-off, block, signal fail, opening by the owner, new path: order of the IOS XE page. The hold-off value is in the stem.

## Doubts

- 10: the page of the ASR 9000 defines a level mismatch as a message of a **lower** level than the one of the MEP, and says that frames of a higher level are always forwarded transparently. The report on PE2 (missing) follows from these two sentences and from the cross-check. No page shows the two outputs together, so PE2 has a table of facts. The row of PE1 keeps the layout of the Cisco 8000 command reference, with counters recalculated (one message each second, 95 s). To read first in the human review.
- 08: "PE1 stops a level 2 message" follows "frames at a lower maintenance level are normally dropped".
- 06: roles of the 802.1ah fields from RFC 7041; principle only, no configuration.
- 05: that a node ignores the ring messages during the guard timer comes from the IOS XE page ("blocks latent outdated messages").
- What a new signal fail does to a running wait-to-restore timer isn't on the two pages read: the third fault of 09 comes long after the second one on purpose.

## Chapter to complete / correct

- Chapter `44-provider-bridging-ring-oam`, section `cfm-configuration`, table row "`V` | Wrong level | The domain level on both sides": optional addition, tested by question 10. Only the side with the higher level reports `V`; the other side lets the messages pass and hears nothing. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/interfaces/configuration/guide/b-interfaces-hardware-component-cg-asr9000-26xx/configuring-ethernet-oam.html
- Nothing false found.

## Access and rules

- The five www.cisco.com WebFetch calls of this chapter were each alone in their message. No `curl` on that site. Pages were read as extracts (first 100,000 characters of the two long ones). The title of the 802.1ad page was put together from the book and chapter titles.
- RFC 6136, 7041 and 7623 were downloaded from www.rfc-editor.org into the private scratch folder.
- No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
