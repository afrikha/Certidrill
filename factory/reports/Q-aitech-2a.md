# Q-aitech-2a — questions for 2.1.1, 2.2.1 and 2.2.2 (2026-12-23)

## Result
- 43 files in `content/aitech/questions/prompting/`, prefix `aitech-2a-`: 2.1.1 = 16, 2.2.1 = 17, 2.2.2 = 10.
- Types: single 31, multi 8, dragdrop 3, ordering 1. The mix of the task adds up to 42; the 43rd question is a `multi`.
- Difficulty: easy 13, medium 21, hard 9. Exhibits: 14.
- Correct positions of the `single`: a 8, b 7, c 8, d 8. The correct option is strictly the longest in 6 of 31 (4 others have options of equal length: numbers, "Design 3", "Lines 1, 3 and 5").
- `shuffle: false` on 6 questions whose options follow a numeric order.
- `CERT=aitech npx tsx factory/validate.ts --prefix aitech-2a-`: 0 problem. `npm run -s content:validate -- --cert aitech --prefix aitech-2a-`: 0 problem, 0 warning.

## Sources read
| Page | Read as | Used for |
|---|---|---|
| https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-security-reference-architecture.html | WebFetch extracts, one call | persona, instructions, output format, separation of instructions and data, answer when the information is missing, test and iterate, limits of a prompt |
| https://arxiv.org/abs/2406.06608 | abstract, and parts of the PDF | parts of a prompt, template, role, distribution and order of the examples, image modifiers |
| https://arxiv.org/abs/2005.14165 , 2102.09690 , 2110.01691 , 2201.11903 , 2204.13988 , 2307.03172 , 2505.06120 | abstracts | few-shot without weight update, bias of the examples, chain, reasoning steps, image modifiers, position in a long context, several turns |
| https://www.w3.org/TR/speech-synthesis11/ | parts | voice, pace, volume, emphasis, pause, pronunciation |
| https://genai.owasp.org/llm2026/llm082026-hidden-context-exposure/ , https://genai.owasp.org/llm2026/llm072026-misinformation/ | text | critical rules enforced outside the model; claims checked before use, mandatory fields against omissions |

## Figures (invented, recomputed)
- `prompt-version-table`: limit 5 of 200; versions 3 and 4 have 4; 900 < 1,020 tokens.
- `claims-imbalance`: 54 + 19 + 17 = 90; examples 5 + 1 + 1 = 7.
- `chain-under-time-limit`: 2; 4; 4.5; 6.5 s against 5 s; incomplete answers 14, 6, 2, 1 against 3.
- `chain-reliability`: 0.9^4 = 0.6561, 66 of 100 ("independent, never corrected").
- `first-wrong-output`: 3,100 + 2,400 + 1,500 = 7,000; 12 invoices, 11 rows.
- `visible-calculation`: 600 - 480 = 120 characters left; six examples of 100 = 600.

## Doubts
1. **2.2.2, image and audio**: no official page gives a structure. The questions show a fault and ask what to add; none asks for a list, an order or an official name.
2. **`poster-exact-text`**: that image tools misspell text isn't sourced; the test result is in the stem.
3. **`restart-conversation`**: the paper measures the loss over several turns; restarting is the course's advice. The question therefore asks only which step keeps the drafts out of the text sent to the model.
4. **`rule-in-the-middle`**: the paper is about finding information, not obeying a rule. The measured figures in the stem decide.
5. **`three-tasks-one-call`**: numbering the tasks is common practice (chapter 21), without a measured source. The question says "test first", and the limit of one request excludes the other sound option.
6. **`technique-for-need`**: "reasoning steps shown inside one answer" isn't named in the exam topics; it is described, not named.

## Overlap to watch
- `rule-never-broken` (a check outside the model) is close to 2.4.1, and `valid-dates-wrong` (valid shape, false content) to 2.4.2, both in batch `aitech-2b-`. When this batch was finished, the 2b files present were all on 2.3.1: compare once its 2.4 questions exist.
- The chapters' examples (outage message, maintenance notice, ticket labels, chain of comments, contract with a lawyer) aren't reused. The lawyer of `reasons-to-split` is the closest one.

## Chapter to complete / correct
None.

## Access and rules
- One WebFetch call to www.cisco.com, alone in its message. No refusal on any site. Other sites by `curl` with its own User-Agent.
- No instruction addressed to an AI was noticed in the parts read. Pages kept in the private scratch folder only.
- No git command, no sub-agent.
