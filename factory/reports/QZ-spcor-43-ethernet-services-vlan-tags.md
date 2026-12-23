# QZ-spcor-43-ethernet-services-vlan-tags — end-of-chapter quiz, SPCOR, chapter 43

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/43-ethernet-services-vlan-tags.yaml`: 4.2.1 (01, 03, 06, 09), 4.2.4 (02, 04, 05, 07, 08, 10). Types: 5 single, 2 multi, 2 dragdrop, 1 ordering.

- Check: `npx tsx factory/check-quiz.ts spcor 43-ethernet-services-vlan-tags` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, d, a, c, b. The right answer is the only longest option in none of them (in 01 and 02 it shares the length of others).

## Tags to check again

- 05: A 20 → pseudowire 30 → B 30; answer 30 → 30 → 20.
- 08: 20/5 → `pop 1` → 5 → opposite of `pop 2` on PE2 adds 30 and 5 → 30/5/5.
- 10: customer A 20 → kept → partner circuit adds 100 → 100/20; back: `pop 1` removes 100 → 20. Option a gives 100, c gives 100/100/20, d gives 100.

## Doubts

- 08: the stem says that the engineer gave the same MTU to the two circuits. Without this, 1504 against 1500 would keep the pseudowire down. The three tags are the arithmetic of the documented operations; no page shows this case.
- 09: the MTU values 1504 and 1500 are given in the targets. They come from the outputs of the tech note.
- 06: "one port, several VLAN services" follows RFC 8214 and the chapter (EVPL, EVP-LAN).
- Exhibits are composed with the syntax of the tech note, nothing was captured on a router. The third part of the note (from character 200,000) wasn't read today, so no question uses `ethernet egress-filter`.

## Chapter to complete / correct

None. The additions listed in Q-spcor-4b remain.

## Access and rules

- The two www.cisco.com WebFetch calls of this chapter were alone in their messages. No `curl` on that site. Pages were read as extracts.
- RFC 3985, 4762 and 8214 were downloaded from www.rfc-editor.org into the private scratch folder.
- No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
