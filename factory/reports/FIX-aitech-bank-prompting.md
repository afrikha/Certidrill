# FIX-aitech-bank-prompting — correction pass, bank, domain `prompting` (2026-12-23)

87 questions read in full (`aitech-2a-` 43, `aitech-2b-` 44). 9 files changed: 4 rewritten, 5 reference titles. No wrong answer found. Ids, objectives, types, difficulty and draft status kept.
Checks: `CERT=aitech npx tsx factory/validate.ts --prefix aitech-2` → 87 files, 0 problem. `content:validate -- --cert aitech` → 0 problem, 0 warning.
The correct option is the only longest one in 10 of the 63 `single` questions.

## Changed files

- `aitech-2a-valid-dates-wrong`: rewritten. Same decision as `aitech-2b-err-reference-check` and the former `aitech-2b-def-address-change` (form accepted, content to compare with a source), and close to `aitech-1b-resp-valid-record-wrong-date`. It now asks which sentence defines the field when an e-mail contains two dates. OWASP names ambiguous prompts among the causes of wrong output. https://genai.owasp.org/llm2026/llm072026-misinformation/
- `aitech-2b-def-address-change`: rewritten. Same decision as `aitech-6c-hitl-approved-true` (value written by the model, to be read in the reference system), and near `aitech-3b-mis-parcel-trace`. It now asks which of four manipulated outputs a format check stops. OWASP: strict output schema checked in code, "catches format violations, not semantic manipulation". https://genai.owasp.org/llm2026/llm012026-prompt-injection/
- `aitech-2b-err-missing-exception`: rewritten. Same decision and nearly the same facts as `aitech-3b-mis-renewal-clause-absent` (required field against an omission; also quizzes 25-04 and 44-05). The field now exists and says "none stated": the question asks which check finds the omission. https://genai.owasp.org/llm2026/llm072026-misinformation/
- `aitech-2b-err-temperature-leave`: rewritten. Same correct answer as `aitech-2a-role-without-policy` (put the policy in the prompt). It now asks for the conclusion of a test of two measures, alone and together. https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/retrieval-augmented-generation-rag.html , https://arxiv.org/abs/2211.08411
- `aitech-2a-permanent-rules-place`, `aitech-2a-real-data-in-examples`, `aitech-2a-rule-never-broken`, `aitech-2a-script-checkable`: reference title completed ("LLM08:2026 Hidden Context Exposure - OWASP Gen AI Security Project"). https://genai.owasp.org/llm2026/llm082026-hidden-context-exposure/
- `aitech-2a-three-tasks-one-call`: reference title completed ("LLM07:2026 Misinformation - OWASP Gen AI Security Project"). https://genai.owasp.org/llm2026/llm072026-misinformation/

Figures of the new test table (invented): 250 answers = 50 x 5; errors 189, 190, 14 and 10; with five identical answers everywhere, the right answers are a multiple of 5 (60, 240). Figures of the unchanged questions recomputed: no error.

## Doubts of the Q- reports

- `restart-conversation`: the abstract confirms the drop over several turns and the reliance on early attempts. The question asks only what keeps the drafts out of the text. Right as written. https://arxiv.org/abs/2505.06120
- `rule-in-the-middle`: the paper is about finding information, not obeying a rule. The measures in the exhibit decide. https://arxiv.org/abs/2307.03172
- `inj-pasted-thread`: OWASP counts a legitimate user who pastes conflicting instructions as an unintentional injection. https://genai.owasp.org/llm2026/llm012026-prompt-injection/
- `inj-spread-partners`: "self-propagating injections" is in NIST AI 100-2 E2025. https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf
- `err-update-status`: the backup reported as completed is scenario 7 of the page. https://genai.owasp.org/llm2026/llm072026-misinformation/
- `def-approval-screen`, `def-multi-test-plan`, `def-stock-connector`: exact action shown to the reviewer, testers who know the defense, read-only rights: confirmed on LLM01 and LLM03.

## Pairs compared and kept

- `2a-rule-never-broken` / 2.4.1 questions and `2b-err-empty-search`: kept, as the orchestrator's note on 2b decides (a program holds a letter; the application replies without the model).
- `2b-inj-tuned-classifier` / `3b-thr-false-label-batch`, `3b-thr-ratings-overnight`, `3b-thr-match-attack-facts`: cause to find here; version to use, protection, and names of threats there. Consistent.
- `2b-inj-tuned-classifier` / `2b-inj-topic-dependent`: opposite causes, and each stem gives the test that decides (old version of the model; search turned off).
- `2b-err-late-return-fee` / `1b-rag-document-absent`: opposite repairs; the stems say whether the document is indexed.
- `2b-def-stock-connector` / `6a-des-rota-board-rights`: both use a read-only account; the second also requires another tool. Kept on both sides.
- `2a-notes-mixed-with-request` / `2b-def-multi-letter-prompt`: honest confusion against an order written by an outsider, with a second measure.
- `2a-rule-in-the-middle` / `1a-clause-in-the-middle`: similar table; cause here, repair there.
- `2b-err-multi-five-penalties` / `1a-pump-warranty-invented`: number imposed by the prompt here, missing facts there.

## Not confirmed / left as is

- Image and audio prompts: no official structure. The questions show a fault and ask what to add.
- `poster-exact-text`, `three-tasks-one-call`, `err-expense-total`, `err-dd-checks`: no page states the rule in these words; the stem or the exhibit gives the deciding fact.
- The two www.cisco.com pages were read as WebFetch extracts. arXiv papers: abstracts only. The SSML page was opened for its title only.

## Priority for the human review

- The four rewritten questions are new text, not yet read by anyone else. No answer depends on a contradiction between two official pages.

## Chapter to complete / correct

None.

## Access and rules

Two WebFetch calls to www.cisco.com, each alone in its message. Other sites read with `curl`, no refusal. No instruction addressed to an AI was followed; none was noticed outside the attack examples quoted by OWASP. No git command, no sub-agent. Pages kept in the private scratch folder.
