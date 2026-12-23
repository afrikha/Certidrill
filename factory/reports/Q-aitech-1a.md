# Q-aitech-1a — question report (2026-12-23)

57 standalone questions in `content/aitech/questions/models/`, prefix `aitech-1a-`, English only, all `draft`.

| | |
|---|---|
| Objectives | 1.1.1: 12, 1.1.2: 10, 1.2.1: 12, 1.2.2: 12, 1.3.1: 11 |
| Types | single 41, multi 10, dragdrop 4, ordering 2 |
| Difficulty | easy 18, medium 28, hard 11 |
| Exhibits | 23 (prompts, traces, logs, tables, policy extracts, a five-line function to read) |
| Right answer in `single` | a 9, b 12, c 10, d 10; longest option in 8 of 41 |

Check: `CERT=aitech npx tsx factory/validate.ts --prefix aitech-1a-` → `57 files, 0 problem(s)`.

## Sources read

- www.cisco.com (WebFetch extracts): `ai-stack.html`, `agent-tokenomics.html`, `foundation-models.html` (nothing used from the last one).
- blogs.cisco.com: the two "Fundamentals of AI" articles.
- NIST AI 100-2e2025 (glossary) and AI 600-1 (confabulation); OWASP LLM02, LLM06, LLM07 and LLM10, 2026 edition (LLM10 not cited).
- arXiv abstracts only: 2307.03172, 2005.00661, 2112.10752, 2107.03374, 2212.04356 cited; 1706.03762, 2005.14165, 2006.11239, 2408.04667, 2502.09992 downloaded, not cited.
- docs.nvidia.com, latency metrics (time to first token, generation time).

## Choices

- All prices, speeds, volumes and token counts are invented, differ from those of the course, and are recomputed in the explanations.
- Each window calculation says "input and output together". What happens when the window overflows, who operates the model, the contract clauses and the quotas are in the stem or the exhibit.
- No question on: identical texts at temperature 0, what a diffusion model could never produce, a conversion between words and tokens, the date of a real cutoff.
- 1.3.2 (answers cut by the output limit, temperature, streaming) is left to `aitech-1b-`. Streaming appears only as a wrong option, where the program needs the complete text.
- Compared with the `aitech-1b-` files present: two questions (photo of a gauge, tick lost by text extraction) and half of a third (salary documents shown by the assistant) repeated a decision of that batch and were replaced.

## Doubts

- No source page states these points; the scenario or its exhibit gives the deciding fact: servers rented by the hour are billed when idle (`rented-servers-idle`), a contract can cover country, reuse and retention (`match-privacy-requirement`, `stored-in-the-country`), the number of requests a server handles at the same time (`servers-for-peak`, `wait-at-ten-oclock`).
- `sharpened-license-plate`: the abstract of 2112.10752 names super-resolution; that the missing details are generated is given in the stem as the documentation of the tool.
- `match-long-content` and `exact-values-in-summary` use the techniques of chapter 13. No official list of these techniques exists; the wording of each situation decides.

## Chapter to complete / correct

None found in chapters 11, 12 and 13.

## Access and rules

- Three WebFetch calls, all on www.cisco.com, each alone in its message. Other sites read with curl and its own User-Agent, no refusal.
- The NVIDIA page carries a line that points AI agents to an `llms.txt` index: ignored.
- No git command, no sub-agent, pages kept in the private scratch folder.
