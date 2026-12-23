# R-cisco-34 — Official facts and exam topics for 810-110 AITECH (Cisco AI Technical Practitioner)

Research date: 2026-12-23. Pages were read on that date. Text in quotation marks is verbatim, except on `[WF]` and `[WS]` rows (see below).
Method: Learning Network (LN), Cisco U. and MITRE ATLAS pages need JavaScript: read with headless Chromium (Playwright). `www.cisco.com` pages were read with WebFetch, one per message with nothing beside it, never `curl`. Other sites were read with `curl`. Rule 7 of `factory/BRIEF-CISCO.md` applies: LN pages are not usable as course references.

**Reading marks**
- **[WF]** = read with WebFetch, which returns extracts chosen by a tool. Check the wording on the page before copying a quote, and do not treat "not mentioned" as proof of absence.
- **[WS]** = seen only in a web search result, page not opened. Open it before citing it.
- **(R-cisco-NN)** = fact taken from that report, not reread.
- No mark = page or PDF read directly. Three `www.cisco.com` PDFs (course overview, Responsible AI framework and principles) were fetched with WebFetch and read from the file it saved.

**Access notes**
- Refused, not worked around: `www.iso.org` (403, pages of ISO/IEC 42001 and 23894).
- `eur-lex.europa.eu` answered 202 with an empty page to `curl` (AI Act, `eli/reg/2024/1689/oj/eng`). Not retried with another client. The AI Act facts below come from two European Commission sites.
- `learn-cloudsecurity.cisco.com/ai-security-framework` (full Cisco AI security taxonomy) answered 503 "This service is temporarily unavailable" twice.
- `atlas.mitre.org/techniques/...` shows its content in a browser but with HTTP status 404: an automatic link checker will report it as broken.
- Text addressed to AI agents, ignored: `modelcontextprotocol.io` and `opentelemetry.io` pages carry a line pointing agents to an `llms.txt` index.

Exam-topics text (`pdftotext -layout`, unchanged):

| Exam | File | Source PDF |
|---|---|---|
| 810-110 AITECH v1.0 | `factory/sources/cisco/810-110-v1.0.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/810-110-AITECH-v1.0.pdf |

PDF created 2025-09-30, 2 pages, footer "2025 Cisco Systems, Inc. This document is Cisco Public." It is the PDF linked on the LN topics page, which lists the same topics.

## Certidrill code: `aitech`

- Code, title and version confirmed. PDF title: "Cisco AI Technical Practitioner v1.0"; exam "AITECH 810-110".
- **The exam has 27 numbered topics, not 28** (5 + 4 + 4 + 4 + 5 + 5), and no lettered sub-topic.
- `aitech` is **missing from the cisco `catalogOrder`** of `lib/vendors.ts` (read, not edited). The list ends with `"clhct", "spcor", "spri"`.

## 0. Versions (step 1)

**Only one version: v1.0, first test date 2025-12-18. No new version, renaming or retirement is announced.** A candidate sits v1.0 on 2026-12-23, and still v1.0 in early 2027.

| Source | Quote |
|---|---|
| LN roadmaps, "AI Tech Practitioner" tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps | "810-110 AITECH v1.0 / Introduced December 18, 2025 / Exam Topics". No release notes, no later entry. |
| LN topics page: https://learningnetwork.cisco.com/s/aitech-exam-topics | "810-110 AITECH v1.0 Exam Topics / Now available" |
| LN programme page: https://learningnetwork.cisco.com/s/cisco-aibiz-aitech | "First date to test for 810-110 AITECH is December 18, 2025." |
| Certification exam page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/ai/technical-practitioner/exam.html | "Cisco AI Technical Practitioner (810-110 AITECH) v1.0". No notice [WF] |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/aitech.html | "810-110 AITECH". No version, date or notice [WF] |
| Certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/ai/technical-practitioner/index.html | No notice of change [WF] |
| Exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | "810-110 AITECH", "Cisco AI Technical Practitioner", "English". No notice [WF] |
| Retired exams: https://www.cisco.com/site/us/en/learn/training-certifications/exams/retired.html | AITECH is absent [WF] |
| Course overview (created 2026-04-27): https://www.cisco.com/c/dam/en_us/training-events/training/courses/aitech.pdf | "This training prepares you for the 810-110 AITECH v1.0 exam." |
| Cisco U. path (updated 2026-05-20): https://u.cisco.com/paths/cisco-ai-technical-practitioner-20806 | "while you prepare to take the 810-110 AITECH v1.0 exam"; path version 1.0 |
| Learning blog: https://blogs.cisco.com/learning | No post on a new AITECH version on the index, in the feed or in a search |
| Cisco Press updates: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | AITECH is not mentioned |

- **When Cisco reviews it: not published.** The roadmap at-a-glance (https://learningcontent.cisco.com/documents/marketing/exam-topics/26CS6389-6-Certification-Roadmap-vert-070826.pdf) gives a cycle for eight certifications; the AI certification is not one of them. The roadmaps FAQ says every technology is reviewed yearly and "will be updated only if necessary".
- **Notice rule** (roadmaps FAQ): "For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice."
- **Inference, not a Cisco statement:** with nothing published today, a minor change could not go live before about 2027-03-23, a major one before about 2027-06-23. The exam is one year old and the subject moves fast: **reread the roadmap tab just before publishing the course.**

## 1. Facts (v1.0)

| Fact | Value | Source |
|---|---|---|
| Name | Cisco AI Technical Practitioner v1.0 (810-110 AITECH) | PDF |
| Description | "This exam tests a candidate's knowledge and skills related to generative AI models, prompt engineering, AI ethics and security, data research and analysis, AI for Code and Workflow Optimization, and Agentic AI. The course, Cisco AI Technical Practitioner (AITECH), helps candidates prepare for this exam." | PDF (line breaks removed) |
| Duration | **60 minutes** | PDF, exam pages [WF], course overview, Cisco U. One blog of 2026-04-13 says "the 2-hour 810-110 AITECH exam" (https://blogs.cisco.com/learning/evolve-and-optimize-your-skills-for-the-ai-networking-era): an error, ignore it |
| Price | US$150 or Cisco Learning Credits | exam pages "$US150, or use Cisco Learning Credits" [WF]; voucher page "2 Cisco Learning Credits (CLCs) … or $150 USD": https://u.cisco.com/exam-voucher/cisco-ai-technical-practitioner-exam-voucher-112 |
| Languages | **English only. Not offered in French.** | exam pages and exam list [WF] |
| Question formats | **Not listed.** The LN page has Cisco's general paragraph on performance-based items; the voucher page says "Written exam". Do not promise labs. | LN "Cisco’s performance-based testing gives you an experience that best replicates a true lab environment. As a result, the number of questions on your exam may vary." |
| Style | Situations at work | blog 2026-03-17: "Each section is built around a business scenario" (https://blogs.cisco.com/learning/orchestrate-ai-driven-solutions-with-cisco-ai-technical-practitioner-aitech-certification) |
| Number of questions, passing score | **not published** | PDF, LN page, exam pages [WF] |
| Results | pass/fail, within 48 hours | certification exam page [WF] |
| First / last test date | 2025-12-18 / not announced | §0 |
| What it earns | Cisco AI Technical Practitioner certification (one exam). LN also writes "Cisco Certified AI Technical Practitioner" and, by mistake, "AI Technical Specialist certification" | exam page [WF], LN pages. Use the PDF name |
| Prerequisites | None for the training; none stated for the exam | course overview "There are no prerequisites for this training." |
| Level | "Practitioner" in Cisco's recertification rules; listed as "Associate" on the voucher page and in the May 2026 Cisco U. post | https://www.cisco.com/site/us/en/learn/training-certifications/certifications/recertification/index.html [WF] |
| Validity | 3 years | certification page [WF], LN page |
| Recertification | Credits or exams. Practitioner level: 15 credits [WF]. The course gives 8 credits (course overview, Cisco U.). The LN page says 15 credits "for completing the training and for passing" the exam: the pages disagree, do not test it | as quoted |
| Delivery | Pearson VUE, "online and in-person testing options" | LN menu link to https://home.pearsonvue.com/cisco; https://u.cisco.com/certifications/cisco-ai-technical-practitioner |

| Domain | Weight | Topics |
|---|---|---|
| 1.0 Generative AI Models | 20% | 1.1–1.5 (5) |
| 2.0 Prompt Engineering | 15% | 2.1–2.4 (4) |
| 3.0 Ethics and Security | 15% | 3.1–3.4 (4) |
| 4.0 Data Research and Analysis | 10% | 4.1–4.4 (4) |
| 5.0 Development and Workflow Automation | 20% | 5.1–5.5 (5) |
| 6.0 Agentic AI | 20% | 6.1–6.5 (5) |
| **Total** | **100%** | **27, no lettered sub-topic** |

Notes on the text:
- Verbs: *Describe* 11, *Explain* 12, *Understand* 2 (1.4, 2.1), *Compare* 1.2, *Differentiate* 6.1. Nothing asks the candidate to configure or write code: questions are situations with a choice to justify, not syntax.
- The topics name no product, no Cisco solution and no commercial model. The only protocol named is MCP (6.3).
- Cisco's text has unusual characters (`use‑cases`, `few‑shot`, `context‑window` with a non-breaking hyphen).
- The exam description says "AI for Code and Workflow Optimization"; the domain title is "Development and Workflow Automation". Use the domain title.
- The course has modules the topics do not name: APIs and their security, fine-tuning, building the business case. Use them as context only; RAG against fine-tuning is a fair distractor pair for 1.5.

## 2. Differences and shared topics (step 4)

No new version, so no differences to list.

**Cisco AI Business Practitioner (AIBIZ)** is a free Cisco U. path that ends with a **badge, with no exam and no certification** ("no exam or certification", blog of 2026-03-17):

| | AIBIZ | AITECH |
|---|---|---|
| Audience | business professionals and managers, "no tech experience required" [WF] | engineers, analysts, architects, technical leads |
| Level, length | Beginner, 16h 19m | Intermediate, 15h 28m |
| Result | badge, 8 credits | certification after 810-110 |
| Only there | AI leadership, adoption from proposal to pilot | hosting choice, software lifecycle, RAG, workflows, agents, MCP |

Shared subjects: model types, prompting, ethics and security, checking outputs, data analysis, research. Sources: https://u.cisco.com/paths/cisco-ai-business-practitioner-20706 and https://www.cisco.com/site/us/en/learn/training-certifications/certifications/ai/business-practitioner/index.html [WF].

**Exams already in the catalogue** (my comparison of `content/*/objectives.yaml`; overlap by subject, not by wording):

| AITECH | Cisco | AWS `aif-c01` | Google `gcp-gail` | Microsoft `ai-901` |
|---|---|---|---|---|
| 1.1 model families, use cases | dcai 1.1.4; ccst-it 6.2.1 | 1.1.2, 2.1.1, 2.1.2 | 1.1.1, 1.1.5, 4.1.1 | 1.2.1, 1.3.1 |
| 1.2 hosting | dcai 1.4, 2.5.1 (infrastructure side) | — | — | — |
| 1.3 context, tokens | — | 2.1.1, 2.1.4 | 3.3.4 | — |
| 1.4 model selection | — | 1.2.6, 3.1.1, 4.1.3 | 1.1.4 | 1.2.2 |
| 1.5 RAG, embeddings | dcai 1.1.1; scor 1.3.1 (weaknesses) | 3.1.3, 3.1.4 | 3.3.1, 3.3.2 | — |
| 2.1 principles | **ccna 5.2.1** (data classification, output format, persona, instructions) | 3.2.1, 3.2.3 | 3.2.1 | 2.1.1 |
| 2.2 techniques | — | 3.2.2 | 3.2.2, 3.2.3 | 2.3.1, 2.3.2 (images) |
| 2.3 injection | scor 1.3.1 | 3.2.4 | — | — |
| 2.4 errors | **autocor 4.5.1** | 2.2.2, 5.1.5 | 3.1.1, 3.1.2 | — |
| 3.1 responsible AI | — | 4.1.1–4.1.4 | 4.3.1, 4.3.4 | 1.1.1–1.1.6 |
| 3.2 corporate data | scor 4.4.1; ssca 3.4.1 | 5.1.1, 5.1.4 | 2.1.6 | 1.1.3 |
| 3.3 threats | scor 1.3.1; ccna-cyber 2.7.1; sdsi 2.3.1; ssca 3.3.1 | 5.1.4 | 4.2.2 | — |
| 3.4 governance | — | 5.2.3 | — | — |
| 4.1–4.4 data and research | cbrcor 2.1.1 (security analytics) | 3.3.3 (data for tuning) | 1.2.1 (data quality) | — |
| 5.1, 5.2, 5.5 code | **autocor 4.1.1; enauto 5.2.1; dcnauto 5.1.1** | — | — | — |
| 5.3 workflow | — | 3.4.4 | 3.1.3 | — |
| 5.4 token cost | — | 2.1.4 | — | — |
| 6.1, 6.2 agents | **ccna 5.1.1**; dcnauto 5.3.1; autocor 4.4.1 | 1.1.2, 2.1.6, 3.1.6 | 1.3.4, 2.5.1 | 2.1.4 |
| 6.3 MCP | **autocor 4.3.1; enauto 5.4.1** (build a server) | 2.1.6 | — | — |
| 6.4 human in the loop | — | 3.4.1 (evaluation) | 3.1.2 | — |
| 6.5 data mapping | — | — | — | — |

- Closest exams: `aif-c01` and `gcp-gail`. Difference: they name the vendor's services; AITECH names none.
- `ai-103`, `ai-300`, `aip-c01` and `gcp-paa` also treat RAG and agents, but at the level of building them. Their questions are too deep to serve as a model.
- Only in AITECH: 1.2 as a stated topic, 4.1, 4.2, 4.4, 5.4 and 6.5 at this level.
- For the Cisco wording, reread the course chapters behind ccna 5.1–5.2, autocor 4.1–4.5 and dcnauto 5.1–5.3.
- **Side finding for other courses:** the catalogue has 200 mentions of the OWASP **2025** numbers (autocor 78, scor 36, enauto 34, dcnauto 32, sdsi 17, dcai 3). OWASP published a 2026 list in September (§3.2). Those mentions are still right when they carry the year; not edited, outside this task.

## 3. Names, versions and sources checked (step 5)

### 3.1 Cisco sources

`CT/` = https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ — Cisco's public explanations, on an accepted host. **They are the first choice for this exam.**

| Page | Use | Mark |
|---|---|---|
| `CT/what-is-agentic-ai.html` | 6.1, 6.2, 6.4: definition, plan-act-learn loop, human-on-the-loop | [WF] |
| `CT/what-is-an-ai-agent.html` | 6.1, 6.2: agent against chatbot and generative AI, agent types, manager and worker agents, MCP | [WF] |
| `CT/ai-application-security.html` | 2.3, 3.2, 3.3: direct and indirect injection, supply chain, securing RAG and agents | [WF] |
| `CT/ai-security-reference-architecture.html` | 1.5, 3.3, 5.3, 6.2: chatbot, RAG and agent designs with their threats | [WF] |
| `CT/retrieval-augmented-generation-rag.html` | 1.5: RAG, compared with fine-tuning | [WF] |
| `CT/foundation-models.html` | 1.1, 3.3 (short) | [WF] |
| `CT/ai-stack.html` | 1.2, 5.3: five layers, cloud and edge inference, observability, cost per completed task | [WF] |
| `CT/agent-tokenomics.html` | 1.3, 5.4: context growth, prompt caching, model choice | [WF] |
| Responsible AI principles (Nov. 2026): https://www.cisco.com/c/dam/en_us/about/doing_business/trust-center/docs/cisco-responsible-artificial-intelligence-principles.pdf | 3.1, 3.2 | read |
| Responsible AI framework (Nov. 2026): https://www.cisco.com/c/dam/en_us/about/doing_business/trust-center/docs/cisco-responsible-artificial-intelligence-framework.pdf | 3.4 | read |
| Cisco AI Defense: https://www.cisco.com/site/us/en/products/security/ai-defense/index.html | product name confirmed, no renaming; not in the topics | [WF] |
| Cisco definition of an AI vulnerability: https://sec.cloudapps.cisco.com/security/center/resources/defining_ai_vulnerabilities | 3.3 | read |

Cisco blogs that explain the topics best, on hosts **not accepted today** (§4):
- `blogs.cisco.com/ai/`: `the-fundamentals-of-ai-what-every-curious-person-should-know-about-how-language-models-work` (tokens, embeddings, context window, temperature, few-shot), `the-fundamentals-of-ai-making-ai-practical` (RAG, fine-tuning, latency, privacy), `prompt-injection-is-the-new-sql-injection-and-guardrails-arent-enough`, `security-framework`.
- `blogs.cisco.com/learning/beyond-the-chatbot-how-agentic-frameworks-change-network-engineering` (approval gates).
- `blogs.cisco.com/cisco-devnet/`: `ai-first-sdlc-rebuilding-pubhub-part-2`, `design-to-code-ai-handoff-workflow` (AI in the software lifecycle).
- `outshift.cisco.com/blog/ai-ml/`: `advanced-ai-prompt-engineering-techniques`, `retrieval-augmented-generation-versus-fine-tuning`.

### 3.2 Neutral sources: current version and date

| Source | Version on 2026-12-23 | Page |
|---|---|---|
| **NIST AI RMF** | **1.0 (January 2023) is the final version.** A draft of 2.0 was published on 2026-12-09, comments until 2027-02-08 | https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf |
| NIST draft 2.0 | "Super Intelligence Risk Management Framework (SI RMF 2.0)", NIST SP 2400-101 initial public draft. Same four functions, 72 subcategories | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.2400-101.ipd.pdf |
| NIST Generative AI Profile | AI 600-1, July 2024 | https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf |
| NIST adversarial machine learning | AI 100-2 E2025, March 2025 (errata note 2025-06-03). **Its glossary defines** agent, diffusion models, foundation model, fine-tuning, multimodal models, RAG, system prompt, prompt injection, jailbreak, model extraction | https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf |
| NIST secure software development | SP 800-218 v1.1 (February 2022); AI profile SP 800-218A (July 2024) | https://csrc.nist.gov/pubs/sp/800/218/a/final |
| NIST personal data, de-identification | SP 800-122 (April 2010); SP 800-188 (September 2023) | https://csrc.nist.gov/pubs/sp/800/188/final |
| NIST statistics handbook, EDA | undated page | https://www.itl.nist.gov/div898/handbook/eda/section1/eda11.htm |
| **OWASP Top 10 for LLM Applications** | **2026 edition, announced in September 2026.** It replaces the 2025 edition and changes the order | https://genai.owasp.org/top-10-for-llm-applications-2026/ |
| OWASP Top 10 for Agentic Applications | 2026 edition, ASI01–ASI10 | https://genai.owasp.org/top-10-for-agentic-applications-2026/ |
| MITRE ATLAS | v2026.11. Prompt injection AML.T0051 (direct, indirect, triggered); jailbreak AML.T0054 | https://atlas.mitre.org/ |
| **Model Context Protocol** | **revision 2026-07-28** | https://modelcontextprotocol.io/specification/2026-07-28 |
| ISO/IEC 42001 | 2023 edition, AI management system (as cited in the NIST draft; ISO page refused) | — |
| ISO/IEC 23894 | AI risk management guidance; page refused, edition **not verified** | — |
| **EU AI Act** | Regulation (EU) 2024/1689, **amended by the "AI Omnibus", in force since 2026-07-27** | https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai and https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14 |
| OECD AI Principles | 2019, updated May 2024 | https://oecd.ai/en/ai-principles |
| pandas / scikit-learn | 3.1.2 / 1.10.0 | https://pandas.pydata.org/docs/user_guide/missing_data.html ; https://scikit-learn.org/stable/modules/preprocessing.html |

**OWASP, 2025 and 2026 numbers.** Never let a number decide a question:

| Risk | 2025 | 2026 |
|---|---|---|
| Prompt Injection | 01 | 01 |
| Sensitive Information Disclosure | 02 | 02 |
| Excessive Agency | 06 | 03 |
| Supply Chain | 03 | 04 |
| Data and Model Poisoning | 04 | 05 |
| Unbounded Consumption | 10 | 06 |
| Misinformation | 09 | 07 |
| Hidden Context Exposure (2025: "System Prompt Leakage", my mapping) | 07 | 08 |
| Vector and Embedding Weaknesses | 08 | 09 |
| Improper Output Handling | 05 | 10 |

Address form for the 2026 pages: `https://genai.owasp.org/llm2026/llm012026-prompt-injection/`.

**MCP, revision 2026-07-28 (6.3).** The exam topics were written in September 2025, before the last two revisions. What changed matters for the word "primitives":
- **Safe:** three server primitives. Prompts are user-controlled, resources application-controlled, tools model-controlled (page `server/index`). This table is the best basis for questions.
- **Safe:** host, client and server roles; JSON-RPC 2.0 messages; transports stdio and Streamable HTTP; one client per server; a human able to refuse a tool call.
- **Safe:** elicitation (the server asks the user for information through the client) is the one active client feature.
- **Do not test:** *roots* and *sampling* (client) and *logging* (server) are **deprecated** since 2026-07-28, removable from 2027-07-28. Older material presents roots and sampling as current client primitives.
- **Do not test:** sessions and the `initialize` handshake. They were removed: the protocol is now stateless. The HTTP+SSE transport is deprecated.

**EU AI Act.** Safe: four levels of risk (unacceptable, high, transparency, minimal or no risk), prohibited practices, human oversight for high-risk systems (Article 14). Dates moved in 2026 (high-risk rules now 2027-12-02 and 2028-08-02): no question on a date.

### 3.3 Sources for each topic

"Accepted" = usable today with the hosts of `lib/vendors.ts`. arXiv papers are given as `arXiv:NNNN.NNNNN` (page `https://arxiv.org/abs/NNNN.NNNNN`, title checked, abstract page only). NIST names: "RMF" = AI 100-1, "GenAI Profile" = AI 600-1, "AML" = AI 100-2 E2025.

| Topic | Accepted source(s) | Better or extra source, host to add |
|---|---|---|
| 1.1 model families | AML glossary (foundation model, diffusion models, multimodal); `CT/foundation-models.html` | arXiv:1706.03762 (transformer), 2006.11239 and 2112.10752 (diffusion) |
| 1.2 hosting | `CT/ai-stack.html` (hosted API, own hosting, cloud and edge) | Cisco blog "Making AI practical"; Cisco CX on-premises blog https://blogs.cisco.com/cisco-on-cisco/cisco-cx-on-premises-ai-scaling |
| 1.3 context, tokens | `CT/agent-tokenomics.html` | Cisco blog "Fundamentals"; arXiv:2307.03172 (information in the middle of a long context is used less well) |
| 1.4 model hubs | `CT/ai-application-security.html` (check the source, scan files) | https://huggingface.co/docs/hub/model-cards (what a model card says). **No accepted page explains hubs** |
| 1.5 RAG | AML glossary (RAG); `CT/retrieval-augmented-generation-rag.html`; `CT/ai-security-reference-architecture.html` | arXiv:2005.11401 (RAG), 1908.10084 (sentence embeddings); https://faiss.ai/ (vector search) |
| 2.1 principles | `CT/ai-security-reference-architecture.html` (system prompt design); AML glossary (system prompt) | arXiv:2406.06608 (survey with vocabulary); outshift prompt article |
| 2.2 techniques | https://www.w3.org/TR/speech-synthesis11/ (speech markup, audio only) | arXiv:2005.14165 (few-shot), 2110.01691 (chaining), 2201.11903 (chain-of-thought), 2303.17651 (iterative refinement); outshift. **No accepted page for the core of this topic** |
| 2.3 injection types | OWASP LLM01:2026; AML §3.3 and §3.4; `CT/ai-application-security.html`; ATLAS AML.T0051 | arXiv:2302.12173 (indirect injection) |
| 2.4 defensive prompting, errors | OWASP LLM01:2026 and LLM07:2026; https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html; GenAI Profile (confabulation) | arXiv:2203.11171 (self-consistency) |
| 3.1 responsible AI | Cisco principles; RMF (trustworthy characteristics) | OECD principles |
| 3.2 corporate data | Cisco principles (privacy, security); OWASP LLM02:2026; `CT/ai-application-security.html`; SP 800-122 | EDPB Opinion 28/2024 https://www.edpb.europa.eu/documents/opinion-of-the-board-art-64/opinion-282024-on-certain-data-protection-aspects-related-to_en |
| 3.3 threats, misinformation | OWASP 2026 list; AML; GenAI Profile (Information Integrity); ATLAS | https://blogs.cisco.com/ai/security-framework |
| 3.4 governance | Cisco framework; RMF (GOVERN, MAP, MEASURE, MANAGE); Commission AI Act page | ISO pages refused: name ISO/IEC 42001 as a management system standard at most |
| 4.1 EDA | none | NIST handbook, EDA page (definition: insight, structure, outliers, assumptions). **Host to add** |
| 4.2 data preparation | none for the tasks; `CT/ai-security-reference-architecture.html` for parsing and chunking | pandas (missing data, duplicates); scikit-learn (preprocessing, imputation, data leakage). **Hosts to add** |
| 4.3 privacy in analysis | SP 800-188 (de-identification); SP 800-122; https://csrc.nist.gov/pubs/sp/800/226/final (differential privacy, March 2025); Cisco principles | EDPB Opinion 28/2024 |
| 4.4 research, drafting | GenAI Profile (confabulation, over-reliance); OWASP LLM07:2026 (check claims, cite sources) | No page treats ideation itself: ask about checking and iterating, not about creativity |
| 5.1 software lifecycle | SP 800-218A; https://dora.dev/ai/ and https://dora.dev/capabilities/ | Cisco DevNet blog on its AI-first lifecycle |
| 5.2 code generation | https://dora.dev/capabilities/ (small batches, version control); OWASP LLM10:2026 (check generated code) | Cisco DevNet blogs |
| 5.3 workflow, monitoring | `CT/ai-stack.html` (evaluation and observability, traces); RMF (MEASURE, MANAGE) | https://opentelemetry.io/docs/specs/semconv/gen-ai/ says its content has moved: avoid it |
| 5.4 token cost | `CT/agent-tokenomics.html`; `CT/ai-stack.html`; OWASP LLM06:2026 | arXiv:2307.03172 (quality) |
| 5.5 code quality | SP 800-218A; OWASP LLM07:2026 (wrong code, invented packages) and LLM10:2026 | Cisco DevNet blogs |
| 6.1 agentic / generative | `CT/what-is-agentic-ai.html`; `CT/what-is-an-ai-agent.html` | arXiv:2210.03629 (reason and act) |
| 6.2 design, orchestration | same two pages; `CT/ai-security-reference-architecture.html` (planning, memory, tools); OWASP LLM03:2026 (least privilege) | OWASP agentic list, same accepted host |
| 6.3 MCP | specification pages `server/index`, `server/tools`, `client/elicitation`; https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture | — |
| 6.4 human in the loop | `CT/what-is-agentic-ai.html`; OWASP LLM01:2026 (confirmation before irreversible actions); MCP `server/tools` | AI Act Article 14 on `ai-act-service-desk.ec.europa.eu` |
| 6.5 transformation, mapping | MCP `server/tools` (input and output schemas); RFC 8259 https://datatracker.ietf.org/doc/html/rfc8259; https://docs.python.org/3/library/json.html | https://json-schema.org/specification |

### 3.4 Facts that change quickly: never let them decide a question

- Context window sizes, prices per token, cache discounts, model names and rankings, tool names.
- Counts: ATLAS (16 tactics, 235 techniques today), Cisco taxonomy (19 objectives), OWASP numbers.
- MCP revision dates, headers and error codes.
- AI Act dates; the status of the NIST 2.0 draft.
- A conversion rule between tokens and words: it depends on the tokenizer and the language. Put any figure needed in the stem.

### 3.5 Terms on which sources disagree, and safe wording

| Term | Disagreement | Safe wording |
|---|---|---|
| Jailbreak / prompt injection | OWASP 2026: jailbreaking is "the subset of prompt injection" aimed at the safety protocols. NIST: a jailbreak is a direct prompting attack "intended to circumvent restrictions placed on model outputs". ATLAS: separate techniques, and a jailbreak can also modify the model | Do not ask whether one is a kind of the other. Describe the aim: "make the model ignore its safety rules" against "instructions hidden in a document the model reads" |
| Direct / indirect injection | They agree: direct = typed by the user, indirect = carried by external content | Say where the instruction comes from. Good question material |
| Direct injection, intent | OWASP allows unintentional injection; NIST speaks of an attacker | State the intent in the stem |
| Hallucination / confabulation | NIST prefers "confabulation" and calls "hallucination" colloquial | "Hallucination" (exam word), explained as confident but false content |
| Misinformation | OWASP: false output that is believed. NIST "Information Integrity": also large-scale campaigns. 3.3 does not say which | Describe the case. Do not oppose "misinformation" and "disinformation" without giving the intent |
| Iterative / sequential / chained | Cisco writes "iterative/sequential, chained". The chaining paper defines: "the output of one step becomes the input for the next". No official page defines "sequential" | Iterative = the person refines the same request after seeing the answer. Chained = the output of one prompt feeds the next. **Never offer "sequential" and "chained" as competing options** |
| Chain-of-thought / chaining | Similar names. Chain-of-thought = reasoning steps inside one answer. It is not named in the topics | Usable as a distractor if the stem describes several separate prompts |
| Agent / agentic AI | Cisco: the agent is the worker; agentic AI is the wider architecture and orchestration. NIST: an agent is a program acting toward an external goal. Marketing uses both freely | Oppose generative AI (answers a prompt) and agentic AI (plans and acts toward a goal, with tools). Do not test agent against agentic AI |
| Human in / on the loop | Cisco: *in* = people take part in the decisions; *on* = they supervise and step in | State what the person does: approves before the action, or watches and can stop it |
| Guardrail | No official definition found. Used for filters, policies and validation | Name the control: input filter, output check, permission limit, approval |
| Responsible AI principles | Lists differ. Exam: fairness, transparency, accountability, bias mitigation, safety. Cisco: transparency, fairness, accountability, privacy, security, reliability | Use the exam list. When asking about Cisco's six, say "Cisco's Responsible AI principles" |
| Transparency / explainability | Separate in NIST, joined in OECD | Transparency = telling people AI is used and how. Avoid both in the same option list |
| Data leakage | Security: exposure of data. Data science: training data containing information not available at prediction time | Say "exposure of confidential data" in 3.2 and 4.3 |
| AI / "super intelligence" (SI) | Since Executive Order 14434 (2026-09-29), NIST writes "super intelligence" or "SI" where it wrote "artificial intelligence". The NIST page is now titled "SI Risk Management Framework" | Use "AI" and "NIST AI Risk Management Framework (AI RMF 1.0)". Do not test the new name |

### 3.6 Other traps for the writer

- **Prompt injection cannot be fully prevented.** OWASP 2026: "no reliable prevention mechanism exists today". An answer that says a filter or a better system prompt *eliminates* it is wrong. The strong controls limit what the model can do: least privilege, approval, checks in code.
- **The system prompt is not a secret or a security boundary** (OWASP LLM08:2026).
- **RAG reduces hallucinations, it does not remove them,** and it does not retrain the model (NIST: knowledge is changed "without the need for retraining"). It also opens the way to indirect injection.
- **A valid schema is not a safe content** (OWASP LLM01:2026): useful for 6.5.
- **A longer context is not always better:** more cost, more latency, and content in the middle is used less well.
- **Local hosting is not automatically cheaper or safer:** the stem must give the volume, the data constraint or the hardware.
- Cutting tokens can lower the quality of the reasoning (`CT/agent-tokenomics.html` [WF]).

## 4. Documentation hosts (step 6)

"Accepted" = result of `isDocsUrl` for the cisco entry of `lib/vendors.ts` on the URL shown; the file was read, not edited.

**Accepted**

| Host | Example URL |
|---|---|
| `www.cisco.com` | `CT/what-is-agentic-ai.html` |
| `sec.cloudapps.cisco.com` | https://sec.cloudapps.cisco.com/security/center/resources/defining_ai_vulnerabilities |
| `developer.cisco.com` | https://developer.cisco.com/ax/ (hub, few facts) |
| `learningcontent.cisco.com` | the exam-topics PDF |
| `nvlpubs.nist.gov`, `csrc.nist.gov` | https://csrc.nist.gov/pubs/ai/100/2/e2025/final |
| `www.nist.gov` (AI RMF path only) | https://www.nist.gov/itl/ai-risk-management-framework |
| `genai.owasp.org`, `cheatsheetseries.owasp.org`, `community.owasp.org` | https://genai.owasp.org/llm2026/llm012026-prompt-injection/ |
| `atlas.mitre.org` | https://atlas.mitre.org/techniques/AML.T0051 (content in a browser, HTTP status 404) |
| `modelcontextprotocol.io` | https://modelcontextprotocol.io/specification/2026-07-28/server/index |
| `digital-strategy.ec.europa.eu` | https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai |
| `dora.dev` | https://dora.dev/capabilities/ |
| `datatracker.ietf.org`, `www.w3.org` (`/TR/`) | https://datatracker.ietf.org/doc/html/rfc8259 |
| `eur-lex.europa.eu` | accepted, but the page came back empty to `curl` |

**Refused today**

| Host | Original publisher? | Can the writers do without it? |
|---|---|---|
| `arxiv.org` | Yes, the authors' papers | **No** for 2.2 (few-shot, chaining). **Add, limited to `/abs/`** |
| `www.itl.nist.gov` | Yes, NIST | **No** for 4.1. **Add, limited to `/div898/handbook/`** |
| `pandas.pydata.org` | Yes, the project | **No** for 4.2. **Add, limited to `/docs/`** |
| `scikit-learn.org` | Yes, the project | **No** for 4.2 (scaling, encoding, data leakage). **Add, limited to `/stable/`** |
| `blogs.cisco.com` | Yes, Cisco | Hard for 1.2, 1.3, 5.1, 5.2 and 5.5, where Cisco's explanations are there only. **Add, limited to `/ai/`, `/learning/`, `/cisco-devnet/`.** Blogs are dated and name commercial models: never cite them for a figure |
| `huggingface.co` | Yes, for its hub | Hard for 1.4. **Add, limited to `/docs/hub/`**; use it for the idea of a model card, not the brand |
| `ai-act-service-desk.ec.europa.eu` | Yes, European Commission; text as amended on 2026-07-27 | Yes, with the Commission page already accepted. Useful for Article 14 (6.4) |
| `outshift.cisco.com` | Yes, Cisco | Yes, if `arxiv.org` is added |
| `json-schema.org` | Yes, the project | Yes, with the MCP pages and RFC 8259 |
| `www.edpb.europa.eu` | Yes, the EU data protection board | Yes, with NIST SP 800-122 and 800-188 |
| `oecd.ai` | Yes, OECD | Yes, with Cisco and NIST |
| `faiss.ai` | Yes, the project | Yes: no vector search tool is in the topics |
| `docs.jupyter.org` | Yes, the project | Yes: notebooks are not in the topics |
| `www.iso.org` | Yes, but the site refused access | Yes |
| `u.cisco.com`, `airc.nist.gov` | Yes | Yes: not needed as references |

**Before writing:** add `arxiv.org`, `www.itl.nist.gov`, `pandas.pydata.org`, `scikit-learn.org`, `blogs.cisco.com` and `huggingface.co` with the paths above, and `aitech` in `catalogOrder`.

## Chapter to complete / correct

None: no AITECH course exists yet.

## Remaining doubts

- The number of questions, the passing score and the question formats are not published.
- Cisco publishes no review cycle for this certification. The 2027 dates in §0 are an inference.
- 6.3 "framework primitives": the exam was written before the 2025-11-25 and 2026-07-28 revisions, and may still count roots and sampling. Cisco has published nothing on this. Stay on tools, resources and prompts.
- 2.2 "iterative/sequential, chained": no official page separates "sequential" from "chained".
- 6.5 "data transformation and mapping within AI Agents": no page found that defines it. Read here as turning one tool's output into the input the next tool expects (field names, types, formats, checks).
- 2.2 "structures for text, image and audio generation": no official page found on the structure of an image prompt. Keep to subject, style, format and constraints, given in the stem.
- 3.3 "misinformation": as a wrong output or as a campaign, the topic does not say.
- Weakly covered on accepted hosts: 1.2, 1.4, 2.2, 4.1, 4.2, 4.4, 5.2, 5.5, 6.5.
- ISO/IEC 42001 and 23894: pages refused, content not verified. No question on their clauses.
- The full Cisco AI security taxonomy was unavailable (503). Only the blog that presents it was read.
- The `CT/` pages were read as extracts [WF]: open each one before quoting it.
- The arXiv papers were checked on their abstract page only.
