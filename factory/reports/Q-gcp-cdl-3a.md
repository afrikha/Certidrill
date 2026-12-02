# Q-gcp-cdl-3a — questions GCP-CDL, domain `ai`, objectives 3.1.1–3.1.4 (EN + FR)

Files: `content/gcp-cdl/questions/ai/gcpcdl-3a-*.yaml` — 40 questions (3.1.1: 10, 3.1.2: 10, 3.1.3: 10, 3.1.4: 10).
Types: single 32, multi 8 (5 options, choose 2, "Choose two." / « Choisissez deux réponses. », no scoring NOTE because `blueprint.scoring.multi` is `all_or_nothing`).
Difficulty: 16 easy / 18 medium / 6 hard. Correct positions of singles: a 8, b 8, c 8, d 8; multi pairs varied (b+e, a+c, b+d, b+d, c+e, a+e, b+d, a+d).
Check: `CERT=gcp-cdl npx tsx factory/validate.ts --prefix gcpcdl-3a-` → `40 files, 0 problem(s)`; `npm run content:validate -- --cert gcp-cdl --prefix gcpcdl-3a-` → 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-01)

- cloud.google.com/learn/what-is-artificial-intelligence, /learn/artificial-intelligence-vs-machine-learning, /learn/what-is-machine-learning, /learn/what-is-business-intelligence.
- cloud.google.com/discover/what-are-ai-agents (agent vs assistant vs bot), /discover/what-is-agentic-ai (agentic vs generative; customer service, supply chain, healthcare, finance, software development).
- docs.cloud.google.com: Generative AI beginner's guide ("a field of machine learning focused on … models that create new content"), Agent Platform overview (build / scale / govern / optimize; Agent Studio, ADK, Model Garden), Model Garden overview, Google models (Gemini, Veo, Lyria, Gemma, Gemini Embedding), Agent Garden (Preview), What is Gemini Enterprise? (intranet search, assistant, agentic platform; SharePoint/Jira/Confluence connectors; Agent Gallery), AI Hypercomputer overview, Introduction to Cloud TPU, BigQuery vector search intro, BigQuery anomaly detection overview.
- developers.google.com/machine-learning/problem-framing/problem ("Understand the problem": non-ML solution first, data requirements, spam example).
- Course chapter `31-ai-ml-concepts.{en,fr}.md` (terms and area names follow it).

## Doubts

1. **Agent Garden is Preview** (Pre-GA terms on its page). The course chapter (31, 3.1.3 table) cites it as the example of "pre-built AI agents and applications"; the questions use Gemini Enterprise and its out-of-the-box agents instead and never make Agent Garden an answer. The chapter may need a fix.
2. **Data analytics** has no current Google Cloud definition page (`/learn/what-is-data-analytics` returns 404). `def-analytics-returns-cause` follows the chapter's definition and cites the BI page.
3. **ML and unstructured data**: the page "AI vs. Machine Learning" states that ML uses structured and semi-structured data only, which contradicts the exam guide (3.1.4: "large datasets [structured and unstructured]"). Questions follow the exam guide; that page is not cited by the unstructured-data questions.
4. **Imagen** is no longer listed on the Google models page (image models now appear as Nano Banana under Gemini); the chapter's "Imagen (images)" may be outdated. No question uses Imagen.
5. **Overlap with the `transformation` batch** (`gcpcdl-1b-*`): AI Hypercomputer, TPU, AI-ready data platform and Gemini are already tested there. This batch tests other decisions (statements on TPU/GPU choice and consumption, AI on data in place with BigQuery vector search, picking Gemini over Veo/Lyria/AutoML for a multimodal task), but `benefit-infrastructure-multi` and `benefit-ai-ready-data-in-place` remain close to `1b-hypercomputer-layers` and `1b-ai-ready-data-platform`.
6. **Gemini Enterprise vs Gemini Enterprise Agent Platform** (`benefit-gemini-enterprise-staff`, `benefit-agent-platform-multi`): Gemini Enterprise can also host custom agents; the stems state that no development or deployment is wanted, which makes Gemini Enterprise the only fit.
7. French: "insights", "machine learning", "prompt", "first-party", "low-code" kept as in the chapter; « informatique décisionnelle (BI) », « productivité des équipes », « expériences de vente », « innovation produit » follow the French exam guide wording used in `objectives.yaml`.
