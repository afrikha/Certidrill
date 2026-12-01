# QZ-gcp-gail-41-implementation-strategy — report

Quiz: `content/gcp-gail/quizzes/41-implementation-strategy.yaml` (10 questions, English only; multi at positions 6 and 8, no scoring NOTE because gcp-gail scores multi all or nothing). Check: 0 problem(s), 0 warning(s).

## Chapter issues against current sources (2026-11-30)
- **Adoption KPIs.** The chapter lists "abandonment rate" among adoption KPIs; the Google Cloud blog "KPIs for gen AI" (the source of the categories) lists adoption rate, frequency of use, session length / queries per session, query length and thumbs up/down feedback, not abandonment rate. Suggest replacing it with "session length, query length".
- **Adoption trend.** The same blog explains that consistently low adoption points to a lack of awareness, while high adoption that drops points to a lack of performance. The chapter doesn't state this; worth an Exam tip (quiz Q10 and the bank question gcpgail-4a-measure-adoption-drop-pattern rely on it).
- **Agentic AI metrics.** The blog now carries an editor's note that standard metrics (e.g., thumbs up/down) are insufficient to evaluate agents (tool choice, reasoning); not in the chapter, not tested.
- AI Adoption Framework: the blog names the three maturity phases but does not define them; the chapter doesn't either, consistent.

## Doubts / unverified
- Q5: Google AI Studio's page says it is "the fastest way to start building with Gemini" with a chat to try models; "prototype prompts" is the chapter's wording. Agent Studio was kept out of the options because its exact current name/stage is uncertain (profile: "probably ex-Vertex AI Studio").
- Q7 (batch workload: cost and throughput over latency) is reasoning from the chapter's factors table; no Google page states it in those words (reference: system quality KPIs, latency vs throughput).
- Q3 reference (Generative AI use-cases page) only loosely supports "team skills" as a factor; no better official page was found.
