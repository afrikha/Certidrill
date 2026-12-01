# Q-gcp-gail-2a — QUESTIONS gcp-gail, domain offerings (2.1.1–2.1.5)

## Result
- 64 questions in `content/gcp-gail/questions/offerings/gcpgail-2a-*.yaml`: 2.1.1 = 13, 2.1.2 = 13, 2.1.3 = 13, 2.1.4 = 13, 2.1.5 = 12.
- Types: single 61, multi 3 ("Choose two.", 5 options, no scoring NOTE because multi is all_or_nothing). Difficulty 26 / 29 / 9 (40 / 45 / 14 %).
- `CERT=gcp-gail npx tsx factory/validate.ts --prefix gcpgail-2a-` → 64 files, 0 problem(s).
- `npm run content:validate -- --cert gcp-gail --prefix gcpgail-2a-` → 0 problem(s), 1 warning (see below).

## Overlap with parallel batches
No gcp-gail question existed when the task started; batches 1b, 1c, 2b, 2c, 2d, 3a were written at the same time. After a grep of their stems, 13 of my first drafts were replaced because they tested the same decision with the same answer: AI Hypercomputer definition, storage I/O bottleneck and cloud vs own hardware (1b), CMEK, Model Armor prompt injection, VPC Service Controls, training restriction and EU endpoint residency (2b, 1c), MCP for tools (2d), Grounding with Google Search for current events (2d), LangChain/LangGraph on Agent Runtime (2c), system instructions (3a), "swap models without rebuilding" (1c). Batches finished after my last grep were not checked; a final cross-batch duplicate pass is advisable.

## Doubts and choices
- **WebFetch hourly limit reached** before I could fetch the pages on VPC Service Controls, Access Transparency, launch stages, reservations and ADK deployment. The facts used for Access Transparency (logs of Google personnel access), Spot VMs, reservations and ADK deployment to Agent Runtime / Cloud Run / GKE are long-standing; their references are pages I did fetch (security controls page listing Access Transparency; AI Hypercomputer overview listing Spot VMs and reservations; A2A blog post listing Agent Runtime, Cloud Run and GKE). A Preview vs GA question was dropped for lack of a fetched source.
- **Warning**: `gcpgail-2a-transformer-origin` cites research.google (Google Research blog, the only fetched source for the 2017 Transformer), which is not in `lib/vendors.ts` docsHosts. Add `research.google` there or accept the warning.
- **Launch stages not shown** on the fetched pages for Gemini on Google Distributed Cloud, Grounding with Google Maps, Web Grounding for Enterprise, Agent Registry / Agent Identity / Agent Gateway, Content Credentials, Cloud Storage Rapid, Cluster Director, AlphaFold 3 in Model Garden: none of them is a correct answer.
- **Generative AI indemnification** (`gcpgail-2a-genai-indemnification`): the only source is the 2023 Google Cloud blog post, which lists services under their old names (Duet AI, Vertex AI Search…). The question stays generic (two-pronged indemnity, covered services, no intentional infringement); re-check the current service terms.
- **"Gemini Enterprise Agent Platform" vs "Agent Platform"**: both used, as the docs do. Reference titles are the fetched page titles; `Google Cloud AI | Google Cloud` (cloud.google.com/ai) has no HTML title in the fetch, so the title was taken from the page header.
- **AI Principles**: three questions map statements to the three pillars (bold innovation; responsible development and deployment; collaborative progress) plus one on the "zero risk" misconception. A planned "open models → which pillar" question was dropped because "make breakthroughs widely available" (bold innovation) and "provide tools that let others innovate" (collaborative progress) both fit.
- **2.1.5 vs 1.3.1 (infrastructure layer)**: both batches cover AI Hypercomputer; mine stays on chip choice (CPU / GPU / TPU guidance), consumption options (Spot, reservations, DWS), slices, reliability, energy efficiency and access paths.
