# A-gcp-pcde — Professional Cloud DevOps Engineer architect report (2026-11-30)

## Sources read
- Certification page https://cloud.google.com/learn/certification/cloud-devops-engineer: 2 hours, "50-60 multiple choice questions", $200, English and Japanese, online or Pearson VUE test centre, valid 2 years (renewal via Google Skills courses/skill badges, 1 year), no prerequisite, 3+ years of industry experience including 1+ years designing and managing production systems on Google Cloud. No case study, no multiple select mentioned.
- Banner on the page: the **new English exam is live on November 23** (no year printed; read as 2026-11-23, i.e. already live today) and adds AI-assisted practices, agent operations and current CI/CD tooling. Two guides are linked: the old standard one (`professional_cloud_devops_engineer_exam_guide_english.pdf`) and the new one (`112326_professional_cloud_devops_engineer_exam_guide_english.pdf`). **The new guide is used** (candidates on/after Nov 23). The page does not say whether the Japanese exam was updated too.
- New exam guide (WebFetch, read twice to join wrapped bullets): 5 sections ~18 / ~30 / ~18 / ~22 / ~12 %, 18 subsections, 79 bullets; no version/date printed apart from "will be live on November 23"; no case studies.
- Stage checks (docs.cloud.google.com): GKE Agent Sandbox page (no stage printed; gVisor/microVM runtimes; Pod snapshots may be Preview), Secret Manager release notes (Parameter Manager GA 2025-03-27, parameter templates Preview 2026-07-12), MCP release notes (remote MCP servers GA 2026-05-01, per-product stage varies), Gemini Cloud Assist overview (Preview) and its deprecations page (investigations shut down 2026-04-10), Observability deprecations (legacy agents, MQL, trace sinks), GKE Enterprise release notes (single GKE offering since 2025-09), synthetic monitors page (no stage printed), Antigravity enterprise blog 2026-08-20 (no GA/Preview label).

## Decisions
- Domain codes: foundations / cicd / sre / observability / optimization; weights 0.18 / 0.30 / 0.18 / 0.22 / 0.12 (sum 1).
- typeMix single 0.75–0.85 / multi 0.15–0.25 as gcp-pca: the page says only "multiple choice", but BRIEF-GCP states the professional exams use multiple select; no other format stated. Doubt: if Google's PCDE truly has no multiple select, set multi to 0.
- No case studies (count 0, placement end, like gcp-ace).
- passScore 70 / maxScore 100, readiness and progression copied from gcp-ace; 10 new level titles (Pager rookie … DevOps engineer).
- Chapters (17): 00 + one per subsection; merged 2.2 + 2.4 (22-deployment-strategies-security) and 3.1 + 3.3 (31-slos-incident-mitigation); 5.1 kept alone (2 objectives, no small partner in section 5). No split (largest subsection 5.2 = 8 objectives). First real chapter 11-resource-hierarchy is free.
- Profile is 399 words (limit 400).

## Doubts / unusual points
- Year of "November 23" not printed; assumed 2026 since the page links the new guide as current. If the old guide were still in force, objectives would differ substantially (the new one adds agents, MCP, Provisioned Throughput, token consumption, Agent Sandbox, Antigravity).
- Several objectives name products whose launch stage is Preview or unprinted (Gemini Cloud Assist, Antigravity, GKE Agent Sandbox, synthetic monitors): writers must check before making them a correct answer.
- Objective 1.2.4 / 5.2.7 (Provisioned Throughput) belong to Gemini Enterprise Agent Platform docs (docs.cloud.google.com/gemini-enterprise-agent-platform/...).

## Reference hosts beyond cloud.google.com / docs.cloud.google.com / support.google.com / developers.google.com / ai.google.dev
Likely needed for some objectives (none is required if writers stick to Google Cloud docs):
- antigravity.google (Antigravity developer docs; objectives 1.5.3, 4.1.6)
- google.github.io/adk-docs (Agent Development Kit; 4.1.6)
- sre.google (SRE book/workbook: SLOs, error budgets, "nines"; 3.1.x)
- opentelemetry.io (4.1.1, 4.2.4), slsa.dev (2.4.2), skaffold.dev and kustomize.io (1.3.2), argo-cd.readthedocs.io, fluxcd.io, kpt.dev (1.3.4), modelcontextprotocol.io (1.5.4)

## Check
`npx tsx factory/check-cert.ts gcp-pcde`: `referential OK: gcp-pcde v2026-11-30, 5 domains, 79 objectives`; 96 course problems = 17 missing chapter files + 79 uncovered objectives (expected).
