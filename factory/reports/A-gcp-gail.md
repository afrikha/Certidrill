# A-gcp-gail — ARCHITECT Google Cloud Generative AI Leader (2026-11-30)

## Sources and exam facts
- Certification page https://cloud.google.com/learn/certification/generative-ai-leader: 90 minutes, 50–60 **multiple choice** questions (multiple select not mentioned, unlike gcp-ace / gcp-pca pages), $99 plus tax, English / Japanese / Spanish / Portuguese, online or test centre, valid 3 years, no prerequisite, no recommended experience ("for anyone in any job role, with or without hands-on technical experience"). No case study. Not retired, no new version announced. Renewal = designated courses and/or skill badges in the last year of validity (renewal valid 1 year); no separate renewal guide.
- Exam guide (standard) https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf: no version or date printed, 5 pages. Sections ~30 / ~35 / ~20 / ~15 %. No question count, type or case study in the guide.
- curl to services.google.com is blocked by the proxy (403): the PDF was read through WebFetch only (four passes, wording checked bullet by bullet).

## Counts
- 4 domains (`fundamentals`, `offerings`, `techniques`, `strategy`), 16 subsections, **57 objectives**.
- **13 chapters**: `00-getting-started` + 12. Merges (subsections of 2–3 objectives in the same section): 2.2 + 2.3 → `22-prebuilt-offerings`, 2.4 + 2.5 → `23-build-agents`, 3.1 + 3.2 → `31-limitations-prompting`. 1.2 (3 objectives) and 4.2 (3) have no small sibling in their section, so they stay alone. No split needed (max 7 objectives per subsection). First real chapter `11-genai-concepts` free.
- `npx tsx factory/check-cert.ts gcp-gail`: `referential OK: gcp-gail v2026-11-30, 4 domains, 57 objectives`; 70 course problems, all expected (13 missing chapter files + 57 objectives not yet covered).

## Unusual points and doubts
- **Guide layout error**: subsection 1.1 repeats, after its five bullets, the 1.2 title as a bullet and the three 1.2 bullets word for word. Listed once, under 1.2 (said in the `objectives.yaml` header). If the guide is corrected, nothing changes.
- **One-word objectives**: 1.3 (Infrastructure, Models, Platforms, Agents, Applications) and 1.4 (Gemini, Gemma, Imagen, Veo) are verbatim; their meaning comes from the group title.
- **3.3.3** is the bullet "Google Cloud grounding offerings:" with lettered items a–c, written as one objective listing them.
- **2.3.2**: two WebFetch passes read "Google's Customer Engagement Suite", one read "Google Cloud's". Kept "Google's" (2 of 3).
- **typeMix**: the page says only "multiple choice" → single 90–100 %, multi 0–10 % (factory's estimate, in the blueprint header). If you prefer to follow the page strictly, set single 1/1 as for KCNA. Note that the GCP quiz task template (`factory/gcp_tasks.py`) asks for "at least two `multi`" per quiz: adjust it for this exam.
- **Plan level `foundational`** as the task says; `factory/make_tasks.py` only knows `fundamentals` (8 chapters per COURSE task, otherwise 4). With `foundational` it will chunk by 4 unless the script is updated.
- **Outdated names in the guide**, kept verbatim in objectives, current names in the profile: Gemini Advanced (branding gone since May 2025, Google AI Pro / Ultra plans), Gemini for Google Workspace (now "Google Workspace with Gemini", included in Workspace plans), Customer Engagement Suite (cloud.google.com/solutions/contact-center now shows "Gemini Enterprise for Customer Experience" / "Gemini for CX", with Customer Experience Agent Studio, Customer Experience Insights, Agent Assist; Contact Center as a Service not shown there — check), Conversational Agents / Conversational Insights, Cloud Functions (Cloud Run functions). The guide never writes "Vertex AI".
- **Not verified**: that Agent Studio is the former Vertex AI Studio (the Agent Platform overview lists Agent Studio but the "Name changes from Vertex AI" page could not be read); the exact Gemini Enterprise "Gemini Notebook API" feature. Course and question writers must fetch these.
- **Deprecated products named by the guide**: Cloud Video Intelligence API (2.5.2; deprecated 2026-09-14, shutdown 2027-09-14), Agent Platform Feature Store (3.1.3; the Legacy Feature Store and Optimized online serving are deprecated 2026-02-17, shutdown 2027-02-17 — the current Feature Store is not). Vertex Explainable AI deprecated 2026-03-16 (relevant to 4.3.4). AutoML Text and Video shut down in 2025 (relevant to 2.4.1 "Agent Platform AutoML").

## Documentation hosts beyond the usual five
References for this exam will also need:
- `knowledge.workspace.google.com` (Google Workspace with Gemini; `support.google.com/a/...` now redirects there),
- `saif.google` (Secure AI Framework, 4.2.2),
- `ai.google` (Google AI principles / responsible AI, 4.3) — optional,
- `deepmind.google` (Imagen, Veo, Gemma model pages, 1.4) — optional, docs.cloud.google.com and ai.google.dev cover most of it,
- `gemini.google` (Gemini app, Gems, 2.2.1) — `support.google.com/gemini` may suffice,
- `workspace.google.com` (plans including Gemini) — optional.
