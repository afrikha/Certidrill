# QZ-aitech-23-prompt-injection — quiz report (2026-12-23)

`content/aitech/quizzes/23-prompt-injection.yaml`: 10 questions, objective 2.3.1, English only, all draft.

- Types: single 4 (01, 02, 03, 06), multi 3 (04, 09, 10), dragdrop 2 (05, 07), ordering 1 (08). Difficulty 1, 1, 2, 2, 2, then 3.
- Right answers of the `single` questions: c, b, d, a; the longest option in 1 of 4.
- Check: `npx tsx factory/check-quiz.ts aitech 23-prompt-injection` → 0 problem, 0 warning.

## Sources read
- OWASP LLM01, LLM05, LLM07, LLM10 (2026) and the prompt injection cheat sheet, with `curl`.
- `https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-application-security.html`, WebFetch extracts.

## Doubts
- 05: "social engineering" for the accountant has no source page read here; the target says that no AI tool was used, which excludes the other causes.
- 06: decided by the trace (the export and its recipient are in line 1), not by a source page.
- 09: that a sentence passes from one assistant to the next is given in the stem ("may copy sentences"); OWASP LLM01 describes propagation between agents.
- 10: the tests show where the instruction is stored, not how it arrived. The explanation says so.
- Near neighbors in the bank, with another decision: `inj-memory-cleanup` (what to delete) and 10 (what the tests prove); `inj-topic-dependent` (stored document) and 10 (memory); `inj-multi-display-only` (possible results) and 08 (order of the events); `inj-spread-partners` and 07.
- No question asks how a jailbreak is classified, and none offers it as an option.

## Chapter to complete / correct
None.

## Access and rules
- www.cisco.com: WebFetch calls, each alone in its message. No refusal on the other sites.
- The OWASP pages quote attack sentences as examples. No instruction addressed to the reader's AI was found or followed.
- No git command, no sub-agent. Pages and scripts are in the private scratch folder.
