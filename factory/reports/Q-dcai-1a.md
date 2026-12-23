# Q-dcai-1a — QUESTIONS, DCAI, `fundamentals` (2026-12-22)

42 questions in `content/dcai/questions/fundamentals/`, prefix `dcai-1a-`: 7 each for 1.1.1, 1.1.2, 1.1.3 and 1.1.4, 14 for 1.2.1. Types: 31 single, 7 multi, 3 dragdrop, 1 ordering. Difficulty: 11 / 21 / 10. 17 questions have an exhibit. The correct option is the longest in 9 of the 31 singles. Check: 0 problem.

## Sources and access

- Cisco: AI workloads page, FlexPod RAG design (read to the end, in three parts), AI POD training design guide (characters 0 to 100,000 of 235,327), Silicon One paper, "Securing AI/ML Ops".
- NVIDIA: NIM benchmarking, NeMo, Dynamo, RAG Blueprint and enterprise RAG pages on docs.nvidia.com.
- NIST AI 100-1 and AI 600-1 (PDF text extracted locally, Figure 3 read as an image), OWASP LLM08:2025, Kubernetes "Managing Workloads".
- Some older NeMo pages redirect to archive.docs.nvidia.com, which is not an accepted host. Not used; the current pages on docs.nvidia.com give the same facts.
- WebFetch answers with extracts and summaries, so the wording of the web pages was not always read in full.
- All figures were recomputed by script or by hand (decimal units).

## Doubts

1. All exhibits (timings, loss curves, monitoring data, load tests) are invented and consistent with the sources. None is a published measurement.
2. `inf-kv-cache-gpu-size`: the KV cache formula is the one of the FlexPod guide. It does not hold for models that share keys and values between heads, so the exhibit gives the formula.
3. `rag-ord-query-path` includes reranking because the stem says that the service uses it. It is optional in general.
4. `life-test-set-leak` (split by part, not by photo) is reasoning from the NIST sentence on test sets "representative of conditions of expected use". No page read describes this exact case.
5. `rag-mu-chunk-not-candidate`: the NVIDIA page says that hybrid search improves accuracy on domain-specific content. That it helps with an exact part number is general knowledge about keyword search.
6. `life-mu-loop-infrastructure`, `life-stage-from-telemetry` and `life-first-step` rest partly on the reasoning of chapter 12, not on one quoted sentence. The stem or the exhibit gives the facts that decide.

## Chapter to complete / correct

No error found. These points are tested and are missing from the chapters, or said only in part.

`11-ai-workload-types`
- Section `training`, after "Parameter-efficient fine-tuning (PEFT)…": when full fine-tuning is justified (1 to 8 billion parameters, fundamental change of behavior), LoRA first otherwise; overfitting = training loss falls while validation loss rises, so fewer epochs or more data. https://docs.nvidia.com/nemo-platform/documentation/customizer-reference/tutorials/sft-customization-job
- Section `training`, after "Checkpoints are large writes; loading data is mostly reads.": asynchronous saving (copy to host memory, then write in the background). https://docs.nvidia.com/nemo-framework/user-guide/latest/nemotoolkit/checkpoints/dist_ckpt.html
- Section `inference`, after "Add the **KV cache**, which grows with context length…": the formula 2 x batch x context x layers x model dimension x precision, and context length = input + output tokens. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flexpod_rag_nim.html
- Section `inference`, after "The exception is a model split across several servers…": why prefill and decode are separated (long prompts block decode under constant load). https://docs.nvidia.com/dynamo/knowledge-base/concepts/system-architecture/disaggregated-serving
- Section `generative-ai`, after "NIST calls it confabulation": model collapse (section 2.6 of the document). https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
- Section `rag`, after "Optionally **rerank** them and keep the best ones.": the search returns a pool of candidates, the reranker keeps a few, and only those lengthen the prompt; hybrid search. https://docs.nvidia.com/rag/2.4.0/accuracy_perf.html
- Section `rag`, "Access rights must apply at retrieval": add the source on permission-aware vector stores. https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/

`12-lifecycle-use-cases-infrastructure-types`
- Section `ai-lifecycle`, after "(**TEVV**) isn't a single step": what is tested at each stage (assumptions, model, integration, monitoring), and accuracy per data segment on representative test sets. https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf (section 3.1 and Appendix A)
- Section `drift-and-mlops`, after the symptom table: a mechanism and named persons to deactivate a system (MANAGE 2.4). Same document.
- Section `drift-and-mlops`, after "In practice: versioned data, code and models": the AI BOM and how it differs from an SBOM. https://sec.cloudapps.cisco.com/security/center/resources/SecuringAIMLOps
- Section `drift-and-mlops`: canary release against rolling update. https://kubernetes.io/docs/concepts/workloads/management/

No git command, no sub-agent, no refused site worked around.
