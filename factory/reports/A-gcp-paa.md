# A-gcp-paa — Professional Agentic Architect: referential

Result: `npx tsx factory/check-cert.ts gcp-paa` prints `referential OK: gcp-paa v2026-11-30, 5 domains, 31 objectives` (course problems = missing chapter files, expected).

## Exam facts (certification page + FAQ, read 2026-11-30)
- Page: https://cloud.google.com/learn/certification/agentic-architect/ — 2 h, "50-60 multiple choice questions", $200, English and Japanese, online or onsite proctored (Pearson), valid 1 year, no prerequisite, 3+ years cloud + 1+ year agentic solutions on Google Cloud recommended. No case study mentioned.
- Two-part certification: Part 1 = proctored MCQ exam; Part 2 = hands-on labs in Google Skills (CM Connect sends access after passing Part 1). FAQ (support.google.com/cloud-certification/answer/18080541): both parts must be passed, two labs, estimated under 5 h, two months to complete at GA; beta 2026-09-08 to 2026-09-30 (English only), GA mid-November 2026. Certidrill models Part 1 only (noted in the blueprint header and profile).
- Exam guide (standard, no renewal guide linked): https://services.google.com/fh/files/misc/professional_agentic_architect_exam_guide_english.pdf — no version or date printed; 5 sections ~13/17/33/22/15 % (sum 100), 11 subsections, 31 bullets, all subsections have bullets.

## Decisions and doubts
- **Question types**: the page says only "multiple choice" (the ACE/PCA pages say "multiple choice and multiple select"; the FAQ does not specify). Blueprint keeps single 0.85–0.95 / multi 0.05–0.15 as a hedge; set multi to 0 if Google confirms single-answer only.
- **Validity 1 year** (unusual; other Google Cloud certs are 2–3 years). FAQ mentions a "continuous education path" to stay active.
- **Objectives verbatim**: WebFetch refuses long quotes; bullets were reconstructed from fragments and each long bullet was confirmed "exact" by a second fetch. Wording kept as printed, including "extensions hooks" (no comma) in 2.2.1 and "MCP server that connects" in 3.2.3. Curly apostrophe in 4.1.2 written straight.
- **Chapters**: merge rule applied to 1.1+1.2 (2+2), 2.1+2.2 (3+2), 3.2+3.3 (3+2). 4.2 (3) and 5.2 (2) stay alone because their sibling subsections have 4 objectives. 8 real chapters + 00-getting-started = 9. Section 1 and 2 modules have one chapter each.
- **Level titles** rewritten for agentic work; readiness/progression copied from gcp-ace.
- **Launch stages**: many exam products are new and the docs pages show no stage banner (Agent Identity, Agent Registry, Workflow Builder, CX Agent Studio). Confirmed: Agent Gateway available for Agent Platform and GKE agents, Limited Preview for Cloud Run and clusters outside Google Cloud, token management policies "coming soon"; Agent Registry cross-cloud Limited Preview (release notes, Nov 2026). Question writers must check the stage of each feature they make a correct answer.
- **Renames** (docs.cloud.google.com/gemini-enterprise-agent-platform/vertex-ai-name-changes, updated 2026-11-20): Vertex AI Search → Agent Search; Vector Search 2.0 → Agent Retrieval; Agent Engine → Agent Runtime; Agent Engine Memory Bank/Sessions/Code Execution → Agent Platform Memory Bank/Sessions/Code Execution; Gen AI evaluation service → Gemini Enterprise Agent Platform Evals (the guide still writes "Agent Platform Gen AI evaluation service"); Vertex AI Studio → Agent Studio. CX Agent Studio is presented as the evolution of Dialogflow CX. Not verified whether Workflow Builder was formerly Agent Designer (old agent-designer URLs redirect to the Workflow Builder page, which suggests it).
- Objective 2.1.1 names "Claude Code on Google Cloud" (a third-party coding agent); its setup docs are on code.claude.com.

## Documentation hosts needed beyond the default list
- antigravity.google (Antigravity docs: skills, plugins, hooks, rules, subagents — objectives 2.1.x, 2.2.x)
- google.github.io (Agents CLI docs, google.github.io/agents-cli — 2.2.2, 3.1.4)
- adk.dev (Agent Development Kit docs, incl. evaluation/evalsets — 3.1.2, 3.3.2, 4.1.x)
- code.claude.com (Claude Code on Google Cloud — 2.1.1)
- modelcontextprotocol.io and a2a-protocol.org (protocol specs — 3.3.1), optional
- codelabs.developers.google.com (ADK/Agents CLI codelabs), optional
