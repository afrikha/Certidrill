# Q-gcp-gail-3a — QUESTIONS gcp-gail, domain techniques (2026-12-01)

52 standalone questions in `content/gcp-gail/questions/techniques/`, prefix `gcpgail-3a-`, English only:
3.1.1 = 13 (`lim-*`), 3.1.2 = 13 (`fix-*`), 3.1.3 = 13 (`mon-*`), 3.2.1 = 13 (`pe-*`).
Types: single 49, multi 3 ("Choose two.", 5 options, no scoring NOTE because multi is all_or_nothing).
Difficulty: 22 easy / 22 medium / 8 hard. `CERT=gcp-gail npx tsx factory/validate.ts --prefix gcpgail-3a-`: 0 problem(s).
`npm run content:validate -- --cert gcp-gail --prefix gcpgail-3a-`: 0 problem(s), 1 warning (see below).
No other gcp-gail question existed on objectives 3.1.x / 3.2.x when the batch was written (no overlap to check).

## Facts verified (WebFetch, 2026-11-30/12-01)
- Responsible AI page (Agent Platform): limitations (edge cases, hallucinations/grounding/factuality, data quality and tuning, bias amplification, language quality, fairness benchmarks, limited domain expertise, input/output length); recommended practices (security risk assessment, safety testing, safety filters, user feedback and monitoring), human oversight for specialized/high-stakes uses.
- Grounding overview: definition, benefits (fewer hallucinations, anchoring, auditability through source links), Google Search / Agent Search / RAG Engine and other sources.
- Introduction to prompting: prompt definition, prompt design vs prompt engineering (iterative), components (task required; system instructions, few-shot examples, contextual information optional); Gemini often fine without prompt engineering for straightforward tasks.
- Overview of prompting strategies: best practices list; "test-driven and iterative process".
- Introduction to tuning: start with prompting, then fine-tune; SFT for classification, extraction, strict formatting, domain style; labeled data, ~100+ examples; PEFT vs full fine-tuning; tuning teaches behavior (no statement that it adds fresh facts).
- RAG Engine overview: RAG definition, six steps, fewer hallucinations with private data.
- Model versions and lifecycle: GA models have retirement dates and recommended upgrades, migration guide, test mission-critical features.
- Gen AI evaluation service overview: model migration comparisons, model selection, prompt improvement, tuning evaluation; datasets from production logs; rubric (autorater), computation-based metrics.
- Feature Store overview: BigQuery offline store, online serving, feature monitoring with feature drift anomalies.
- Google Cloud Blog "KPIs for gen AI": model quality, system quality, business operational, adoption, business value categories and examples.
- SAIF (safety.google): six core elements.

## Doubts
- **Launch stage of RAG Engine**: GA only in some regions (Preview elsewhere). No question uses "RAG Engine" as a correct option; questions say "RAG" generically or use Agent Search (GA per course report) for enterprise grounding.
- **"Automatic model upgrades" (mon-auto-upgrade-tradeoff, mon-pin-version)**: the model versions page no longer documents auto-updated aliases; questions describe automatic upgrades generically ("always uses the latest model automatically") without naming an alias mechanism.
- **Prompt tuning (pe-vs-prompt-tuning, pe-cheapest-consistent-tone)**: definition as a parameter-efficient technique that learns a soft prompt comes from the course chapter; current Agent Platform tuning docs list SFT/PEFT (adapter, LoRA) rather than "prompt tuning" by name. Not re-verified on a Google page.
- **Security patches (mon-security-updates)**: no Google Cloud doc page fetched that states "keep models/libraries patched"; reference is the SAIF page on safety.google (strong security foundations), which content:validate flags as a non-listed host (warning). saif.google could not be fetched (fetch quota exhausted).
- **Drift monitoring for gen AI (mon-drift-new-product-line)**: documented feature drift is in Feature Store; drift of gen AI inputs/outputs is a generic practice from the objective wording, references are the evaluation service and Feature Store pages.
- **Human-in-the-loop feedback (fix-hitl-feedback-value)**: the idea that reviewer corrections feed prompts, evaluation and tuning data is a synthesis (course chapter + evaluation/tuning pages), not one Google sentence.
- Reference URLs under `vertex-ai/generative-ai/...` were fetched and serve pages titled "… | Gemini Enterprise Agent Platform"; their canonical `gemini-enterprise-agent-platform/...` paths were not confirmed for those four pages.
