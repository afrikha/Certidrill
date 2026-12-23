# C-aitech-2 — report (2026-12-23)

Chapters 14, 15, 16 and 21 of AITECH, English only. `check-cert` on the four chapters: 0 problem. All under 2,200 words.

| Chapter | Objectives | Main points |
|---|---|---|
| 14-model-hubs-selection | 1.4.1, 1.4.2 | hub, model card, licence, safe download, selection method, multimodal, reasoning, own test set |
| 15-retrieval-augmented-generation | 1.5.1 | two phases, RAG / fine-tuning / other options, failed step, stale index, limits |
| 16-embeddings-vector-databases | 1.5.2 | embeddings, similarity, vector database, chunks, exact terms and hybrid search, index upkeep |
| 21-prompt-structure | 2.1.1, 2.2.2 | parts, fault to missing part, principles, system prompt, structures for text, image, audio |

## Sources read today

- 14: https://huggingface.co/docs/hub/model-cards, `/models`, `/models-the-hub`, `/models-gated`, `/repositories`, `/repositories-licenses`, `/security-pickle`; https://genai.owasp.org/llm2026/llm042026-supply-chain/ (a model card doesn't prove the origin; a signature proves origin and integrity, not safety; scanners can be bypassed; pin the version); https://arxiv.org/abs/1810.03993 (model cards); https://arxiv.org/abs/2412.21187 (too much computation on simple questions); cisco.com `ai-application-security.html`, `agent-tokenomics.html`.
- 15: NIST AI 100-2 E2025, glossary (RAG, fine-tuning); cisco.com `retrieval-augmented-generation-rag.html`, `ai-security-reference-architecture.html` (parse, chunk, embed, metadata; "using only the CONTEXT"); https://blogs.cisco.com/ai/the-fundamentals-of-ai-making-ai-practical (three steps, retrieval is usually the bottleneck, limits); arXiv 2005.11401, 2305.14283 (question rewriting), 2309.15217 (measure retrieval and generation separately), 2307.03172.
- 16: https://genai.owasp.org/llm2026/llm092026-vector-and-embedding-weaknesses/ (vectors can be turned back into text, tenant filter inside the query, delete vectors with their source, re-embed everything when the model changes); arXiv 1908.10084 (cosine), 1603.09320 (approximate neighbors), 2109.08535 (rare names), 2210.11934 (hybrid), 2104.08663 (re-ranking: better on average, more computation), 2505.21700 (chunk size).
- 21: arXiv 2406.06608 (parts of a prompt, template, image modifiers, negative prompt; PDF read too), 2307.03172, 2408.02442 (strict formats and reasoning), 2301.11325 (music from a description), 2402.01912 (voice described in words); https://www.w3.org/TR/speech-synthesis11/ (voice, pace, volume, emphasis, break, pronunciation, "2/1/2000"); https://genai.owasp.org/llm2026/llm082026-hidden-context-exposure/; NIST AI 100-2 (system prompt).

The arXiv papers were read as abstracts, except 2406.06608. The cisco.com pages were read as extracts given by WebFetch.

## Doubts

- **2.2.2, image and audio.** No official page gives a standard structure. The tables of chapter 21 are a practical reading (subject, setting, style, composition, format, exclusions; script, voice, language, pace, pauses, pronunciation). Never ask for "the official parts" or their order: show the fault and ask what to add. The music list (genre, mood, instruments, tempo, duration) is the least supported.
- **Negative prompt.** The survey defines it as a negative weight on some terms; tools use a separate field. Don't test how it works, and don't present it as available everywhere.
- **"Context".** The survey prefers "additional information", since the word has several meanings. In a question, describe the content of the sentence.
- **Strict format and quality.** Studies disagree (2408.02442 against a reply cited by 2406.06608). No question may depend on a fall or a rise in quality.
- **Order of the filter and the search.** Chapter 16 says the rights filter is part of the search and enforced by the server (OWASP). Don't ask for "before" or "after" in general.
- **Ranking step.** The three steps of the Cisco blog are search, rank, generate; some systems have no separate ranking. In an ordering question, don't include rewriting or re-ranking unless the stem states them.
- **Reasoning model.** Slower and costlier per request is usual, not a rule: give the measured figures. A stronger model can cost less per solved case.
- **Chunk size.** No figure decides; describe the symptom.
- **Codes such as E-4071.** The source deals with entity names. The stem must show the neighboring code returned.
- **RAG and vector database.** RAG doesn't require one. Don't ask for "the mandatory component".
- **Fine-tuning.** The chapter gives it for behavior. It can also teach facts, with difficulty (arXiv 2312.05934): don't write that it can't.

## Figures recomputed

- 14: 188/200 = 94 %, 190/200 = 95 %, 192/200 = 96 %; 60 thousand tickets x 0.40 / 4.00 / 11.00 = 24 / 240 / 660.
- 16: cosine similarities 0.96, 0.36 and 0.00, with vectors of length 1.

## For the course orchestrator

- `references` of the four chapters are empty in `course.yaml` (not edited): the accepted pages above can fill them. For the papers, use the `/abs/` address.

## Chapter to complete / correct

None.

## Access and rules

- www.cisco.com: four WebFetch calls, each alone in its message; never `curl` on that site.
- Other sites read with `curl` and its own User-Agent. No refusal; four guessed addresses of the hub documentation answered 404 and were dropped.
- I noticed no instruction addressed to an AI in the pages read. No git command, no sub-agent, no edit of `course.yaml`. Pages kept in the private scratch folder only.
