# C-aitech-1 — course report (2026-12-23)

Chapters written (English only): `00-getting-started`, `11-language-models-families` (1.1.1, 1.1.2), `12-hosting-options` (1.2.1, 1.2.2), `13-context-tokens-responses` (1.3.1, 1.3.2). Each is under 2,200 words.

Check: `npx tsx factory/check-cert.ts aitech 00-getting-started 11-language-models-families 12-hosting-options 13-context-tokens-responses` → 0 problem for these chapters.

## Sources read

| Subject | Source |
|---|---|
| Exam facts (00) | `factory/reports/R-cisco-34.md` and the saved exam topics; the exam pages were not opened again |
| Next token, tokens, context window, temperature, top-p, zero/few-shot | https://blogs.cisco.com/ai/the-fundamentals-of-ai-what-every-curious-person-should-know-about-how-language-models-work |
| Foundation models, latency parts, privacy, limits of RAG | https://blogs.cisco.com/ai/the-fundamentals-of-ai-making-ai-practical |
| Foundation, diffusion, multimodal models, GAN, fine-tuning | https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf (glossary and section 3) |
| Hosted API, own hosting, cloud and edge, output token price | https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-stack.html (WebFetch extracts) |
| Quantization: memory against accuracy | https://docs.nvidia.com/vgpu/toolkits/fine-tunning-llms/deployment |
| Many APIs refuse an input larger than the window | https://genai.owasp.org/llm2026/llm062026-unbounded-consumption/ |
| Answer that reaches the output limit, stop reason | https://docs.nvidia.com/nim/large-language-models/troubleshooting/requests |
| Input and requested output share the window; refusal or lowered output | https://docs.nvidia.com/nemo/gym/model-server/vllm (one serving stack) |
| Middle of a long input; variations at deterministic settings; unfaithful summaries; diffusion for text; image diffusion; transformer | arXiv abstracts 2307.03172, 2408.04667, 2005.00661, 2502.09992, 2112.10752, 1706.03762 (abstract pages only) |

Three more www.cisco.com pages were read with nothing to quote on these subjects beyond the above: `agent-tokenomics.html`, `foundation-models.html`, `retrieval-augmented-generation-rag.html`.

## Doubts (no question may depend on them without a fact in the stem)

- **Temperature at the lowest value**: the Cisco blog says that 0 is "fully deterministic"; arXiv 2408.04667 measured variations at such settings. The chapter says steadier, not always identical. Do not ask whether identical texts are guaranteed.
- **Window shared by input and output**: true for the serving stack read, and written "in most language models". A question with a calculation must say "input and output together" in the stem.
- **What happens when the window is exceeded** (refusal, oldest messages dropped, summary, shorter output) depends on the service and the application. The stem must show the behavior.
- **Reasoning tokens in the output limit**: "in some services" only (seen in search extracts of the NVIDIA documentation, page not opened). State it in the stem.
- **"Response management"** has no Cisco definition: read here as length, variation, format, display and checks.
- **"Cloud-hosted"**: your own model on rented cloud servers sits between the two ends. A stem must say who operates the model and where the data goes.
- **Knowledge cutoff**: the Cisco RAG page doesn't mention it; the blog speaks of information that isn't in the training data. The idea is safe; no date decides.
- **Provider's schedule for model versions, quotas, contract clauses (retention, region)**: general practice, written without a source link. Put the clause or the quota in the stem.
- **All prices, speeds, volumes and capacities** of chapters 00, 12 and 13 are invented and recomputed. Break-even: 6,000 / 2 = 3,000 million tokens. Latency: 2,920 against 8,205 ms, then 482.5 (printed 483) against 405 ms. Window: 14,600 input, 1,400 left, 600 too many.

## Chapter to complete / correct

None known.

## Access and rules

- Four WebFetch calls, all on www.cisco.com, each alone in its message. Other sites read with curl, no refusal (one guessed blog address answered 404).
- https://blogs.cisco.com/cisco-on-cisco/cisco-cx-on-premises-ai-scaling was read, but its path isn't accepted by `lib/vendors.ts`: not cited in the chapter.
- No git command, no sub-agent, `course.yaml` not edited.
