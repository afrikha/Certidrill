A successful gen AI initiative starts from a business problem, not from a model. This chapter follows the path Google Cloud recommends: recognize the kind of solution a need calls for, weigh the business and technical factors, choose between ready-made and custom offerings, integrate the solution into the organization step by step and prove its impact with measurable indicators.

<!-- section: solution-types | objectives: 4.1.1 -->
## Types of gen AI solutions

| Solution type | What it produces | Business examples | Typical Google offering |
| --- | --- | --- | --- |
| **Text generation** | Drafts, summaries, translations, answers, classifications | Summarize support tickets, draft product descriptions, answer employee questions | Gemini models; Gemini Enterprise or Google Workspace with Gemini for employees |
| **Image generation** | New or edited images from text or images | Marketing visuals, product mock-ups, image variations for campaigns | Gemini image models (Imagen in the exam guide, now retired) |
| **Video generation** | Short video clips from text or images | Social media ads, training clips | Veo |
| **Code generation** | Code, tests, explanations, code reviews | Speed up developers, modernize legacy code | Gemini models through Agent Platform or Google AI Studio |
| **Personalized user experiences** | Content and interactions tailored to each user | Product recommendations in natural language, personalized emails, conversational shopping assistants | Gemini models grounded in customer data; Agent Search for commerce |
| **Data analysis and discovery** | Insights, answers and summaries from data and documents | Ask questions of reports in natural language, find information across repositories | Agent Search, Gemini in BigQuery and Looker |

Gen AI is especially strong where the work is to **create, summarize, discover or automate**. When the task is a stable prediction on structured data (forecast demand, detect fraud), traditional ML may fit better than gen AI.

<!-- section: key-factors | objectives: 4.1.2 -->
## Key factors that influence gen AI needs

| Business requirements | Technical constraints |
| --- | --- |
| The problem to solve and the measurable goal (cost, revenue, speed, quality) | **Data**: availability, quality, format, access rights, freshness |
| Users: employees or customers, their number and skills | **Integration** with existing systems and workflows |
| Acceptable risk and the need for human review | **Latency** and scale (real-time chat vs overnight batch) |
| Budget and expected return | **Security, privacy and compliance**: data residency, regulated data, access control |
| Time to value | **Skills** available in the team (no-code users vs developers) |
| Accuracy required and tolerance for errors | **Model choice**: modality, context window, cost, performance, customization |

> **Exam tip.** When a question asks what to do **first**, the answer is usually to define the business problem and its success criteria, or to check that the needed data exists and is accessible, before choosing a model or a product.

<!-- section: choose-solution | objectives: 4.1.3 -->
## Choosing the right gen AI solution

Google Cloud's offerings form a spectrum from ready to use to fully custom. Move to the right only when the need requires it:

| Approach | Offerings | Effort and skills | Choose when |
| --- | --- | --- | --- |
| **Use an AI application as is** | Gemini app, Gemini Enterprise, Google Workspace with Gemini | No code, fast | The need is general productivity for employees (write, summarize, search, analyze) |
| **Use a pre-built solution for a domain** | Agent Search, Gemini Enterprise for Customer Experience, pre-built AI APIs (Vision, Speech-to-Text, Translation, Document AI…) | Low code, configuration | The need matches a common pattern: enterprise search, contact center, document processing |
| **Build on a platform** | Gemini Enterprise Agent Platform: Model Garden, Agent Studio, RAG Engine, Agent Development Kit, Agent Runtime | Developers, more time | A custom application or agent, your own data and workflows, control over models and integration |
| **Customize the model** | Fine-tuning on Agent Platform | Labeled data, ML skills, ongoing maintenance | Prompting and grounding cannot reach the required behavior |

Decision rules:

- **Employees** need help with their daily work → Gemini Enterprise or Google Workspace with Gemini. **Customers** need service → Gemini Enterprise for Customer Experience.
- Answers must come from **company data** → grounding or RAG (Agent Search for least effort).
- **No technical team** → ready applications or no-code tools; avoid options that need developers.
- **Fast prototype** of prompts → Google AI Studio or Agent Studio; **production** on Google Cloud with enterprise security and governance → Agent Platform.
- Strict **privacy or regulation** → enterprise offerings whose data is not used to train models, plus Google Cloud security controls.

> **Exam trap.** Building a custom model is rarely the best first answer. If a pre-built offering meets the stated need with less cost and effort, it wins; custom development is right only when the scenario says the need is specific and the off-the-shelf options do not fit.

<!-- section: integration-steps | objectives: 4.1.4 -->
## Steps to integrate gen AI into an organization

A typical sequence that follows Google Cloud's guidance:

1. **Identify business goals and use cases**: find the problems where gen AI creates, summarizes, discovers or automates, and estimate their value.
2. **Prioritize**: rank use cases by business value and feasibility; focus on a small portfolio of high-impact cases aligned with core goals rather than many scattered experiments.
3. **Secure sponsorship and a cross-functional team**: executive support, business owners, data, IT, security, legal.
4. **Assess and prepare the data**: availability, quality, access rights, governance. There is no AI strategy without a data strategy.
5. **Choose the solution**: buy, configure or build (see the previous section).
6. **Run a pilot**: a limited proof of value with real users, measured against a **baseline** and the KPIs set beforehand.
7. **Put guardrails in place**: responsible AI principles, security, privacy, human review where needed.
8. **Scale to production**: integrate into workflows and systems, monitor and evaluate continuously.
9. **Manage the change**: train and upskill people, communicate, collect feedback and iterate.

Google Cloud's **AI Adoption Framework** describes the capabilities needed to make this sustainable: four pillars (**people, process, technology, data**) and six themes (**learn, lead, access, scale, automate, secure**), each assessed at one of three maturity phases (**tactical, strategic, transformational**).

> **Exam tip.** Adoption fails more often for human reasons than for technical ones. Upskilling, leadership support and change management are legitimate answers to "why do employees not use the tool?".

<!-- section: measure-impact | objectives: 4.1.5 -->
## Measuring the impact of gen AI initiatives

Define KPIs **before** the pilot, measure a **baseline**, then measure again after launch. Google Cloud groups gen AI KPIs into categories:

| Category | Example metrics |
| --- | --- |
| **Model quality** | Accuracy, groundedness, coherence, fluency, safety, instruction following; scores from automatic raters or human review |
| **System quality** | Latency, uptime, error rate, throughput, retrieval latency, accelerator utilization |
| **Business operational** | Customer service: containment rate, average handle time, customer satisfaction. Discovery: click-through rate, revenue per visit. Documents: processing time, capacity |
| **Adoption** | Adoption rate (share of active users), frequency of use, session length or queries per session, query length, thumbs up or down feedback |
| **Business value** | Productivity (hours saved), cost savings, revenue growth and innovation, customer experience, resilience and security |

Techniques to measure:

- **Before-and-after comparison** against the baseline (handle time before the assistant vs after).
- **A/B tests or control groups** (users with and without the tool) to isolate the effect of gen AI.
- **User feedback and surveys** (satisfaction, Net Promoter Score).
- **Return on investment (ROI)**: value delivered (time saved, cost avoided, revenue gained) compared with total cost (licenses, usage, implementation, change management).

> **Exam tip.** Read the adoption trend: adoption that stays low from the start points to a lack of **awareness** (communicate, train); adoption that starts high and then drops points to a lack of **performance** (improve the answers).

> **Exam trap.** Model quality metrics alone do not prove business impact. A highly accurate assistant that nobody uses has no value: to show impact to executives, pick **business value and adoption** KPIs tied to the original goal.

<!-- section: key-points -->
## Key points

- Solution types: text, image, video, code, personalized experiences, data analysis.
- Needs depend on business requirements (goal, users, risk, budget) and technical constraints (data, integration, latency, security, skills).
- Prefer the least custom option that meets the need: ready applications, then pre-built solutions, then Agent Platform, then fine-tuning.
- Integration: goals and use cases, prioritize, sponsor, data, choose, pilot with a baseline, guardrails, scale, change management.
- AI Adoption Framework: people, process, technology, data; learn, lead, access, scale, automate, secure; tactical, strategic, transformational.
- Measure model quality, system quality, operations, adoption and business value; compare with a baseline; compute ROI.
