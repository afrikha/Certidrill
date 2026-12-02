# A-gcp-cdl — ARCHITECT Google Cloud Digital Leader (2026-11-30)

## Sources and exam facts
- Certification page (cloud.google.com/learn/certification/cloud-digital-leader): standard exam 90 min, 50–60 multiple choice and multiple select, $99 plus tax, **English, Japanese, Spanish, Portuguese, French**, online or test centre, valid 3 years, no prerequisite, recommended experience "collaborating with technical professionals". No case study mentioned, no retirement announced. Renewal exam: 45 min, 20 questions, $60, EN/JA, same content.
- Exam guide (standard; it also covers the renewal exam): services.google.com/fh/files/misc/cloud_digital_leader_exam_guide_english.pdf, footer "launched on August 12, 2026" → `blueprint.version: '2026-08-12'`. Weights ~18 % × 5 and ~10 % (section 6); they sum to 1.
- French guide exists: services.google.com/fh/files/misc/cloud_digital_leader_exam_guide_french.pdf (same content incl. agentic AI and Agent Platform; no date printed). French titles and objectives come from it.
- The PDF could not be downloaded with curl (proxy 403); all reads went through WebFetch, subsection by subsection, asking for consecutive fragments. One first pass dropped words ("describe how" in 1.2.2), which the per-subsection pass restored; a residual risk of small wording slips remains — a spot check against the PDF is worth doing.

## Counts and decisions
- 6 domains (`transformation`, `data`, `ai`, `modernization`, `security`, `operations`), 14 subsections, **69 objectives**.
- 14 chapters: `00-getting-started` + 13. No subsection over 9 objectives. **4.1 (2) and 4.3 (3) merged** into `41-migration-apis` (the rule's only case; non-adjacent subsections, so the chapter covers 4.1 then 4.3 and comes before `42-infrastructure`).
- `languages: [en, fr]` (the exam is offered in French) — the first Google Cloud certification with French on Certidrill: BRIEF-GCP / BRIEF-EN-ONLY say Google exams are English only; this one is not. Course and question roles will need `.fr.md` chapters and `fr` keys; the profile is English as required.
- English text: trailing periods dropped, curly apostrophes made straight (as in gcp-ace/gcp-pca). Groups = subsection titles without "Considerations include:".
- French edits to Google's guide (listed in the `objectives.yaml` header): product names restored in English (Managed Service for Apache Spark, Cloud Run functions, AI Protection, Confidential Computing, Dynamic Workload Scheduler), « » quotes, "first-party". Kept as Google wrote: "API Vision", "API Cloud Translation", "Google Cloud AI", "Scaling avec la suite Google Cloud Operations", "stratégie de sécurité" for security posture (questionable translation; writers may prefer « posture de sécurité » in the course — to decide in a glossary).
- Level titles (EN/FR) are Certidrill's own; readiness/progression copied from gcp-ace; typeMix copied from gcp-ace (single 75–85 %, multi 15–25 %); difficulty 40/45/15.
- `npx tsx factory/check-cert.ts gcp-cdl` → `referential OK: gcp-cdl v2026-08-12, 6 domains, 69 objectives`; 97 course problems, all missing chapter files / uncovered objectives (expected).

## Unusual points and doubts
- **GKE Enterprise** (objective 4.2.5) no longer exists as an edition: docs.cloud.google.com/kubernetes-engine/docs/concepts/gke-editions says GKE is "a single offering, without different editions or tiers" (features folded in, September 2025). Writers must teach it as GKE.
- **Vertex AI → Gemini Enterprise Agent Platform** renames (release note 2026-04-22): Vertex AI Studio → Agent Studio, Vertex AI API → Agent Platform API, AutoML → Agent Platform AutoML; the guide's "Agent Studio on Agent Platform" and "AutoML on Agent Platform" match.
- **Security Command Center Enterprise tier** is deprecated (shuts down 2027-05-21); some AI Protection components are Preview.
- "compliance resource manager" in 5.2.8 most likely means **Compliance Reports Manager** (cloud.google.com/security/compliance/compliance-reports-manager) — not confirmed by the guide.
- "operations suite" (6.2.1) is the old name of Google Cloud Observability; Cloud Profiler and Error Reporting showed no deprecation on the Observability deprecations page.
- Not verified: Dynamic Workload Scheduler and Model Armor launch stages (Model Armor taken as GA from the gcp-pca profile).

## Documentation hosts beyond the allowed list
References for this exam will likely need: **gtidocs.virustotal.com** (Google Threat Intelligence documentation hub) and possibly **transparencyreport.google.com** (transparency reports, 5.2.8). Looker (docs.cloud.google.com/looker), Google Security Operations (docs.cloud.google.com/chronicle) and Compliance Reports Manager / Mandiant / security product pages (cloud.google.com/security/...) are on allowed hosts.
