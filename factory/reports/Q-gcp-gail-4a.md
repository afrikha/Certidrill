# Q-gcp-gail-4a — strategy (4.1.1–4.1.5, 4.2.1), prefix gcpgail-4a-

48 questions (8 per objective), single 46 / multi 2 (4.1.2, 4.1.5), difficulty 19 easy / 22 medium / 7 hard. Correct positions for single questions: a 10, b 11, c 13, d 12. English only. Both validators: 0 problem(s).

There were no existing questions in `strategy/` before this batch. The decisions do not overlap the 1a/2x/3a stems I checked (fine-tuning vs RAG for fresh data, Flash-Lite for cost, and open model on-premises are avoided).

Sources fetched on 2026-12-01 (every reference in the batch): KPIs for gen AI blog, Generative AI use-case page, What is Gemini Enterprise, Agent Platform overview, Agent Search page, Gemini Enterprise for CX, Google models, Gemini Enterprise Agent Platform and zero data retention, Workspace AI page, Document AI overview, Imagen generate-images page, Veo 3.1, Multimodal AI, What is ML, data-prep blog, What are AI agents, AI Adoption Framework blog, SAIF page, SAIF risks page, Model Armor overview, Sensitive Data Protection overview, VPC Service Controls with Agent Platform.

Doubts and deviations:
- **AI Adoption Framework maturity phases**: the official pages I fetched name the phases (tactical, strategic, transformational) but do not define them. I dropped a planned question about which phase fits a company. Course chapter 41 does not define the phases either, so nothing there needs changing. The pillars and themes questions use the AI Adoption Framework blog (2 questions). Note that `cloud.google.com/adoption-framework` describes the general *cloud* adoption framework, which has four themes and no pillars. Do not use that page as the reference for the AI framework.
- **Agent Search**: generative answers are confirmed for website search (they need a verified domain). Generative answers on the product catalog or commerce search were not confirmed, so the question is limited to website content.
- **Gemini Enterprise**: the fetched page confirms search across sources, connectors, the Agent Gallery and the RAG agent. It does not confirm no-code agent creation, so the explanation does not claim it.
- **Document AI**: the overview page mentions invoice parsing as a workflow and the Form Parser. It does not name the invoice processor itself, so the explanation stays general.
- **Lyria** (music) is used as a distractor in the Veo question. It is confirmed on the Google models page. Chirp could not be confirmed there and was not used.
- **Unverified points**: the A/B test or control-group technique (gcpgail-4a-measure-control-group) and the baseline technique are general measurement practice and course content. The KPI blog does not state them. It only says to supplement metrics with qualitative input and to account for full costs in ROI.
- The rule "Google does not use customer data to train models without permission" is taken from the zero data retention page.
- I could not confirm the "Responsible AI" page body because only its navigation came through. I removed it as a reference.
