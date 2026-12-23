# QZ-spri-22-pim-sm-asm-ssm — end-of-chapter quiz, SPRI, chapter 22

Date: 2026-12-23. 10 questions in `content/spri/quizzes/22-pim-sm-asm-ssm.yaml`: 2.1.2 (2), 2.2.3 (6), 2.3.3 (2). Types: 6 single, 2 multi, 1 ordering, 1 dragdrop. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 22-pim-sm-asm-ssm` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, a, d, b, c, b. The right answer is the longest option in none of them.

## Worked out by hand

- Position 4: longest match. 10.0.0.2/32 for the RP; 198.51.100.0/28 covers .0 to .15 and contains .10.
- Position 8: `inherited_olist(S,G)` of RFC 7761, section 4.1.6: (*,G) 3, 4, 5, minus the (S,G,rpt) prune on 4, plus the (S,G) join on 6.
- Position 6: querier = lowest address, DR = highest priority, assert = preference before metric.

## Pages read

- IOS XR: ASR 9000 multicast command reference, PIM chapter (most of it); ASR 9000 multicast guide 26.x (first 100,000 characters).
- IOS XE: "SSM Mapping", "Configuring Basic IP Multicast".
- RFC 7761, 4607, 8815, read as text. WebFetch returns extracts, not the whole pages.

## Doubts

- Exhibits are configurations or tables of facts, not device output, except for the configuration syntax.
- Position 10: the IOS XE page gives `ip pim ssm {default | range access-list}`; that a named list is accepted was not read in a sentence. The answer does not depend on it.
- Position 7: the order of the RP events follows RFC 7761, sections 3.2 and 4.4.2. The stem says that R2 joins the source tree as soon as it learns a source.

## Chapter to complete / correct

None found to be wrong. The BSR sentence of the IOS XE page ("highest priority (the lowest priority value)") concerns the candidate RP and agrees with chapter 23.

## Access and rules

- **One slip on www.cisco.com, mine**: the fetch of the "SSM Mapping" page was sent in the same message as a local `grep` in an RFC text. All the other www.cisco.com fetches of this chapter were alone in their message.
- One 404 on a wrong address of the ASR 9000 multicast guide (not a refusal). No 401, 403 or 429. No `curl` on www.cisco.com.
- No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
