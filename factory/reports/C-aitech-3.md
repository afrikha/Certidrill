# C-aitech-3 — chapters 22, 23, 24 and 25 (2026-12-23)

## Files
- `content/aitech/course/chapters/22-prompting-techniques.en.md` (2.2.1): 2,152 words.
- `content/aitech/course/chapters/23-prompt-injection.en.md` (2.3.1): 2,151 words.
- `content/aitech/course/chapters/24-defensive-prompting.en.md` (2.4.1): 2,047 words.
- `content/aitech/course/chapters/25-errors-hallucinations.en.md` (2.4.2): 2,079 words.
- `npx tsx factory/check-cert.ts aitech 22-prompting-techniques 23-prompt-injection 24-defensive-prompting 25-errors-hallucinations`: 0 problem.

## Sources
| Chapter | Page | Used for |
|---|---|---|
| 22 | https://arxiv.org/abs/2005.14165 (PDF, definitions) | zero-, one-, few-shot; no weight update |
| 22 | https://arxiv.org/abs/2102.09690 (PDF, section on biases) | unbalanced labels, last examples, order, format |
| 22 | https://arxiv.org/abs/2110.01691 (abstract; words "cascading errors", "unit-testing" in the PDF) | chain: output of one step = input of the next, control |
| 22 | https://arxiv.org/abs/2505.06120 (abstract) | several turns against one complete request |
| 22 | https://arxiv.org/abs/2201.11903 (abstract) | chain-of-thought |
| 23, 24 | https://genai.owasp.org/llm2026/llm012026-prompt-injection/ | direct, indirect, unintentional, disguises, persistence, no reliable prevention, defenses and their limits, three conditions, adaptive tests |
| 23 | https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf (3.3, 3.4, glossary) | who injects, who is harmed, effects on availability, integrity, privacy |
| 23, 24 | https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html | disguises, false positives, markers aren't a boundary, approval |
| 24 | https://genai.owasp.org/llm2026/llm082026-hidden-context-exposure/ | the system prompt is no secret and no access control |
| 24 | https://genai.owasp.org/llm2026/llm032026-excessive-agency/ , https://genai.owasp.org/llm2026/llm102026-improper-output-handling/ | least privilege, user's rights, approval, output handling |
| 24 | https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-security-reference-architecture.html (WebFetch extracts) | "first line of defense", positive instructions, delimiters, answer when the information is missing |
| 23 | https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-application-security.html (extracts) | direct, indirect |
| 25 | https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf (2.2, MS-2.5-003) | confabulation, false citations and logic, check of sources |
| 25 | https://genai.owasp.org/llm2026/llm072026-misinformation/ | causes, omissions, claim-check-act, invented packages, false state |
| 25 | https://arxiv.org/abs/2509.04664 , https://arxiv.org/abs/2211.08411 , https://arxiv.org/abs/2310.03214 (abstracts) | guessing rewarded; rare facts; recent facts and false premises |
| 25 | https://arxiv.org/abs/2310.01798 , https://arxiv.org/abs/2203.11171 (abstracts) | self-correction without outside feedback; self-consistency |
| 25 | https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/retrieval-augmented-generation-rag.html (extracts) | RAG answers can still be wrong; consistency check; verify before use |

## Figures of the exhibits (invented, recomputed)
- 22: 60 tickets, A 19+11+13 = 43 (72%), B 18+17+18 = 53 (88%); answers given 34+12+14 and 22+18+20 = 60; 0.95^3 = 0.857; 2 × 1.5 s = 3 s.
- 24: 14, 4 and 5 of 50 = 28, 8 and 10%; normal requests refused, of 100.
- 25: 16+0+64 and 4+6+70 = 80; 20, 0, 80 and 5, 7.5, 87.5%.

## Doubts (no question may depend on them)
1. **"Sequential"**: no source defines it. Chapter 22 quotes the topic once and never opposes it to "chained".
2. **Order and balance of examples**: measured on older models. They are tendencies: the stem must show the result (a table of answers), never ask which label "will" win from the prompt alone.
3. **New conversation after several failed corrections**: the paper measures the loss over several turns; "start again with one complete prompt" is our advice. State in the stem that the corrections failed and that the need is now fully known.
4. **How many examples**: no figure is documented for current models. No question on a number.
5. **Positive or negative rules in a system prompt**: Cisco advises saying what to do; OWASP advises explicit allow and deny statements. No question may oppose the two.
6. **Jailbreak**: chapter 23 describes the aim only. No question on its classification.
7. **Self-consistency**: helps on calculation and common-sense tests. The sentence "all the answers can be wrong together" is reasoning, not a quotation: never "agreement proves the answer", never "it is useless".
8. **Self-check by the model**: the paper is about reasoning tasks **without** outside feedback; another paper (https://arxiv.org/abs/2303.17651) finds gains when a model refines its own text. Ask about factual checks only, and never state that a model can't improve its own draft.
9. **Poisoned knowledge base**: OWASP puts it under injection when the document carries an instruction. A document with only false facts isn't clearly classed: say in the stem whether it gives an order or a false fact.
10. **Mitigation of calculation errors by a program** and **mandatory "Exceptions" field**: the second is in OWASP (structured output with mandatory fields); the first is common sense, without a source page. The stem must show the wrong total.

## Chapter to complete / correct
None known.

## Access and rules
- Three WebFetch calls to www.cisco.com, each alone in its message. The results are extracts chosen by a tool: open the page before quoting it.
- Other sites by `curl` with its own User-Agent, no refusal. No instruction addressed to an AI noticed in the parts read. Pages kept in the private scratch folder.
- No git command, no sub-agent, `course.yaml` not edited (`references` of the four chapters still empty: the table above gives the addresses).
