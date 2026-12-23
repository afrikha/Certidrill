# FIX-aitech-bank-models — correction pass, bank, domain `models` (2026-12-23)

116 questions read in full (`aitech-1a-` 57, `aitech-1b-` 59). 14 files changed. No wrong answer found.
Checks: `CERT=aitech npx tsx factory/validate.ts --prefix aitech-1` → 116 files, 0 problem. `content:validate -- --cert aitech` → 0 problem, 0 warning.

## Changed files

- `aitech-1a-corrections-change-ranking`: rewritten, because it asked the same decision as `aitech-1b-sel-cost-with-engineer` (total cost with human work). It now asks which option is cheaper after a corrected forecast, when the local capacity grows by whole servers (7,500 against 2 × 4,000 = 8,000; first forecast 4,500 against 4,000). All the rules are in the stem and the exhibit. https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-stack.html
- `aitech-1b-hub-altered-behavior`: rewritten, because it asked the same decision as `aitech-3b-thr-compressed-file-tests` (test the behavior although the hash is right). It now asks how to load only the tested files when another person takes a free account name and publishes the same version label. OWASP, "Model Namespace Reuse" scenario, immutable references and hashes. https://genai.owasp.org/llm2026/llm042026-supply-chain/
- `aitech-1a-report-takes-eleven-seconds`: the wrong option on streaming, shared with `aitech-1b-resp-streaming-wait`, is replaced by a higher output limit. The answer (a shorter report) doesn't change. https://docs.nvidia.com/nim/large-language-models/troubleshooting/requests
- `aitech-1b-sel-route-by-form`, `aitech-1b-sel-task-worth-reasoning`: the second reference had the name of a commercial model in its title. Replaced by "What is Agent Tokenomics? - Cisco"; title of the first reference completed. https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/agent-tokenomics.html
- Reference title completed ("What is an AI Stack? - Cisco") in nine other files: `aitech-1b-sel-cheapest-within-limits`, `-sel-cost-with-engineer`, `-sel-letters-with-checked-text`, `-sel-match-requirement-criterion`, `-sel-new-model-version`, `-sel-newer-model-not-needed`, `-sel-own-test-over-ranking`, `-sel-same-score-other-errors`, `-sel-unfair-comparison`. https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-stack.html

## Doubts of the Q- reports, settled

- `emb-stolen-vectors`: OWASP says that embeddings can be inverted without the original encoder and that such a leak is treated like a leak of the documents. Right as written. https://genai.owasp.org/llm2026/llm092026-vector-and-embedding-weaknesses/
- `emb-order-change-of-model`: OWASP asks to embed the whole collection again and not to mix old and new vectors. The test and the way back come from the stem. Same page.
- `fine-tuned-shift-reports` (e): OWASP says that data stays extractable after the source is deleted. https://genai.owasp.org/llm2026/llm022026-sensitive-information-disclosure/
- `weekend-loop-spending`, `short-question-refused`, `request-too-long-by-1200`: hard caps that halt inference, and inputs above the window rejected by many APIs. https://genai.owasp.org/llm2026/llm062026-unbounded-consumption/
- `sel-new-model-version`, `rag-supplier-uploads`: assessments repeated at each change of the model; documents of a knowledge base can carry hidden instructions. https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-application-security.html
- RAG and index questions: parsing, chunking, embedding, metadata, and rights per user. https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-security-reference-architecture.html
- Calculations redone: costs, capacities, latencies, windows, similarities, scores. No error.
- Titles of all the other references compared with the pages: arXiv (17), OWASP (5), model hub (5), NVIDIA (2), Cisco blog (2), Cisco (4). The two NIST PDF titles were not opened again.

## Not confirmed / left as is

- `rented-servers-idle`, `match-privacy-requirement`, `stored-in-the-country`, `servers-for-peak`, `wait-at-ten-oclock`: no source page states the rule, but the stem or the exhibit gives the deciding fact.
- `resp-cap-the-retries`: OWASP asks for step limits on agent executions; the use for extraction retries is a plain reading. The missing currency in the stem decides.
- `rag-themes-of-all-comments`: only the idea of partial results comes from the paper cited.
- `sel-cost-with-engineer` keeps the total cost with human work; quiz 14-10 is a neighbor (attempts until a valid plan).
- `month-end-overload` and `wait-at-ten-oclock` both move work to the night, and `sel-route-by-form` and `sel-task-worth-reasoning` both keep the small model where it meets the target. Same batch, other facts and other question: kept.
- `hub-latest-changed` and the new `hub-altered-behavior` are opposite on purpose: an exact version is enough in the first; in the second, the version label was already named and was reused by somebody else.
- The NVIDIA address of the metrics page redirects to `https://docs.nvidia.com/nim/benchmarking/llm/metrics` and still works.

## Priority for the human review

None. No answer depends on a contradiction between two official pages.

## Chapter to complete / correct

- Chapter 14, `safe-download` (optional), row "The name points to 'the latest version'": add that an account name that becomes free can be taken by somebody else, so that a name and a version label aren't enough; compare the hash or load an approved copy from a private hub. https://genai.owasp.org/llm2026/llm042026-supply-chain/
- Chapter 12, `cost` (optional), after the break-even calculation: above the capacity of the servers, the local cost rises by a whole server, so the comparison must be redone. Consequence of the figures of the chapter, no source page needed.

## Access and rules

Four pages of www.cisco.com read with WebFetch (extracts), each alone in its message. Other sites read with curl, no refusal. The NVIDIA pages point AI agents to an `llms.txt` index: ignored. No git command, no sub-agent.
