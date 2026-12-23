# Q-aitech-1b — questions AITECH, domain `models`, objectives 1.3.2, 1.4.1, 1.4.2, 1.5.1, 1.5.2

59 files `content/aitech/questions/models/aitech-1b-*.yaml`, all `draft`, English only. Validator: `59 files, 0 problem(s). Types: single=43 multi=10 ordering=2 dragdrop=4`.

- Per objective: 1.3.2 = 10, 1.4.1 = 8, 1.4.2 = 14, 1.5.1 = 14, 1.5.2 = 13.
- Difficulty: 20 easy (34 %), 28 medium (47 %), 11 hard (19 %).
- Single answers: a 10, b 11, c 10, d 12. The right option is strictly the longest in 10 of 43 singles, strictly the shortest in 7.
- Exhibits: 27 files (46 %, more than the third asked), 15 lines at most. Most are tables of measures or traces that decide the answer.
- `shuffle: false` on three files whose options have a natural order (sel-cheapest-within-limits, sel-short-list-photos, emb-two-conditions-score).

## Sources read today

- www.cisco.com, WebFetch, one page per message with nothing beside it: `retrieval-augmented-generation-rag.html`, `ai-security-reference-architecture.html`, `ai-stack.html`, `ai-application-security.html`. WebFetch returns extracts, not the full pages.
- With `curl`, no refusal: two posts of blogs.cisco.com/ai, documentation of the model hub (model cards, licences, gated models, repositories, tasks, pickle), OWASP LLM 2026 pages 01, 04, 06, 07, 09, 10, NVIDIA pages on requests and metrics. arXiv papers: abstract pages only.
- NIST AI 100-2 E2025: glossary read in the text copy saved by C-aitech-2; the address was only checked (200).
- Text addressed to AI agents (`llms.txt` pointers) on the NVIDIA pages: ignored.

## Doubts (review)

- All companies, measures, prices and scores are invented. The calculations were redone by hand: 90 x 40 and 45 x 40 tokens; 240 and 800 a month; 1,850 and 1,050; 160, 480 and 1,200; 58 / 60; averages 88.5; similarities 0.936, 0.80, 0.54, 0.17.
- **resp-cut-json-batches, rag-single-contract, resp-two-stopped-answers**: the stem or the exhibit says that the window counts input and output together.
- **resp-more-varied-slogans, resp-steady-and-right-category**: they say steadier or more varied, never identical texts.
- **resp-cap-the-retries**: the OWASP page asks for step and cost limits on agent executions; applying this to extraction retries is a plain reading. The deciding fact (currency absent from the document) is in the stem.
- **hub-altered-behavior**: a behavior test reduces the risk and doesn't exclude it; the explanation says so.
- **rag-add-house-style**: the stem says that the prompt already has rules and examples, so that fine-tuning is the remaining option. No statement that fine-tuning can't bring facts.
- **rag-themes-of-all-comments**: the paper cited uses a graph and summaries of communities, then combines partial answers. The question keeps only the idea of partial results.
- **emb-stolen-vectors**: OWASP and the paper cited support the reconstruction of text; no legal notification rule is tested.
- **emb-order-change-of-model**: the source says to compute the whole collection again and not to mix vectors. The parallel index and the way back come from the conditions in the stem, not from a documented procedure.
- **emb-hybrid-codes-symptoms**: the weakness on codes is shown by the measures in the exhibit, since the paper deals with entity names.

## Overlap with batch 1a

Two first drafts asked the same decision as 1a (choice of a model by its output type, image input for something absent from the text) and were replaced. Two close neighbors remain:

- sel-cost-with-engineer (reasoning or small model) and aitech-1a-corrections-change-ranking (hosted or local model): total cost with human work;
- resp-streaming-wait (person who reads, streaming helps) and aitech-1a-report-takes-eleven-seconds (program that needs the complete text).

Batch 1a was compared by file name, and 15 of its questions by their text.

## Chapter to complete / correct

No sentence was found wrong, and nothing is missing for these questions.
