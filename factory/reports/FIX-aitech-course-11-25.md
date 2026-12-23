# FIX-aitech-course-11-25 — correction pass, chapters 11 to 25 and their quizzes (2026-12-23)

11 chapters and 11 quizzes (110 questions) read in full. No wrong statement and no wrong answer found. 7 chapters and 1 quiz changed: 12 short edits in the chapters, most of them for a gap that a question relies on, and one quiz question. Every chapter stays under 2,200 words (longest: 12, with 2,179).
Checks: `check-cert.ts aitech` → 0; `check-quiz.ts aitech` → 0 problem, 0 warning; `content:validate -- --cert aitech` → 0 problem, 0 warning.

## Changed files

- `12-hosting-options.en.md`, `cost`: above the capacity, the local cost rises by a whole server (orchestrator's note, FIX-aitech-bank-models, `aitech-1a-corrections-change-ranking`); a minimum commitment is billed even in quiet months (orchestrator's note, quiz 12-10). Both follow from the figures given in the questions; the Cisco page doesn't discuss commitments. Hosted, cloud, edge and output-price sentences of the chapter compared with the page: right. https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-stack.html
- `13-context-tokens-responses.en.md`, `variation`: says that a temperature of 0 is often described as deterministic, and that tests still found variations. https://blogs.cisco.com/ai/the-fundamentals-of-ai-what-every-curious-person-should-know-about-how-language-models-work , https://arxiv.org/abs/2408.04667
- `14-model-hubs-selection.en.md`, `safe-download`: new row on an account name that somebody else takes over, with the same version label; key point: record the hash (orchestrator's note, FIX-aitech-bank-models, `aitech-1b-hub-altered-behavior`). https://genai.owasp.org/llm2026/llm042026-supply-chain/ (Model Namespace Reuse)
- `16-embeddings-vector-databases.en.md`:
  - `maintenance`: why removing forbidden passages after the search is weaker (quiz 16-08), and a table row on a change of reading rights (quiz 16-07). https://genai.owasp.org/llm2026/llm092026-vector-and-embedding-weaknesses/
  - `embeddings`: "always of the same length for a given model" replaced by "whose length doesn't depend on that of the text", which is all that quiz 16-01 needs. Precaution, not a reported error: some models let the user choose the length (general knowledge, no page read for it).
- `21-prompt-structure.en.md`, `text-structure`: when a text can contain several dates, say which one the field expects (`aitech-2a-valid-dates-wrong`, rewritten by FIX-aitech-bank-prompting). OWASP names ambiguous prompts as a cause. https://genai.owasp.org/llm2026/llm072026-misinformation/
- `24-defensive-prompting.en.md`:
  - `separate-data`: everything written by an outsider goes inside the marks, subject line included (quiz 24-08). https://genai.owasp.org/llm2026/llm012026-prompt-injection/ , https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-security-reference-architecture.html
  - `limit-damage`: a tool that stays can be narrowed to a closed choice (quiz 24-09). https://genai.owasp.org/llm2026/llm032026-excessive-agency/ (avoid open-ended tools, strict schema for the parameters)
- `25-errors-hallucinations.en.md`, `verification`: for a wording that must never change, the model chooses the number of an approved text and the application displays it (quiz 25-10). Reasoning; the nearest source is the separation of generation and execution. https://genai.owasp.org/llm2026/llm072026-misinformation/
- `quizzes/14-model-hubs-selection.yaml`, 14-03: the answer rested on a rule that no page states (a missing licence isn't a permission). The stem now says that the company's lawyers accept only rights granted in writing; explanation of option b adapted. Answer unchanged. https://huggingface.co/docs/hub/repositories-licenses

Chapters 11, 15, 22 and 23, the ten other quizzes, `factory/profiles/aitech.md` and the bank: unchanged. No edit makes a bank question wrong.

## Points of the reports, settled

- C-, Q- and QZ- reports of these chapters: "Chapter to complete / correct" says none, except the optional sentence on commitments (QZ-12), now added. FIX-aitech-bank-models: two optional sentences, both added. FIX-aitech-bank-prompting: none.
- Orchestrator's notes on 00/11-13, 14-16/21 and 22-25: the chapters and quizzes read respect them (window "input and output together", no mandatory component of RAG, no official list for image or audio, agreement neither a proof nor useless, no claim that fine-tuning can't bring facts).
- The other quiz doubts: the stem or the exhibit already gives the deciding fact, so no change.
- References to and from other chapters (31 to 65): the subject named exists in the chapter named, judged on section titles only.
- Figures of the chapters and quizzes checked again by hand: no error; 14 September 2027 is a Tuesday.

## Not confirmed / left as is

- Two sources disagree on temperature 0: the Cisco blog calls it "fully deterministic", arXiv 2408.04667 measured variations. The chapter now says both; no question may depend on it.
- *Jailbreak*: OWASP 2026 calls it a subset of prompt injection. Chapter 23 stays neutral, as the profile asks.
- Structures for image and audio prompts, order and balance of examples (older models), restarting a conversation: practical advice or tendencies, worded as such.
- NIST PDFs, NVIDIA metrics page, SSML page, the Cisco page on application security, and arXiv papers other than 1706.03762, 2005.00661, 2112.10752, 2307.03172, 2408.04667 and 2502.09992: not opened again; earlier reports give the readings.
- `references` of the chapters in `course.yaml`: outside this scope, not checked.

## Priority for the human review

1. Quiz 14-03: new sentence in the stem.
2. Chapter 25, approved text chosen by number, and chapter 12, the two sentences on cost: reasoning, without a page that states them.

## Access and rules

Two WebFetch calls to www.cisco.com, each alone in its message; the tool returns extracts, not the full pages. Other sites read with `curl`, no refusal. No instruction addressed to an AI noticed in the parts read. No git command, no sub-agent. Pages kept in the private scratch folder.
