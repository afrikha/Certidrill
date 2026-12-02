This chapter gives the vocabulary and the business reasoning behind AI: what AI, machine learning, generative AI and agents are, which problems they solve, why data quality decides their success, and why responsible and explainable AI matter to a business. Questions are short: a goal or a situation, then four terms, benefits or use cases.

<!-- section: ai-definitions | objectives: 3.1.1 -->
## AI, ML, generative AI, data analytics and BI

| Term | Definition | Example |
| --- | --- | --- |
| **Artificial intelligence (AI)** | The broad field of computer systems that perform tasks normally requiring human intelligence: understanding language, recognizing images, reasoning, deciding | A system that reads support emails and routes them |
| **Machine learning (ML)** | A subset of AI: systems **learn patterns from data** to make predictions or decisions, instead of following rules written by people | A model trained on past transactions that scores each new payment for fraud |
| **Generative AI** | A subset of ML that **creates new content** (text, images, audio, video, code) from a prompt, using large models trained on huge datasets (foundation models such as Gemini) | Drafting a product description, summarizing a contract |
| **Data analytics** | Examining data to find patterns, answer questions and support decisions, often with statistics and queries | Analyzing which marketing channel brings the most loyal customers |
| **Business intelligence (BI)** | Tools and practices that turn data into reports and dashboards describing **what happened and what is happening** in the business | A weekly dashboard of sales by region in Looker |

AI contains ML, which contains generative AI. BI and analytics mostly explain the past and present, and they overlap: Google describes BI as showing what happened and why. On the exam, recurring reports and dashboards point to BI, an analyst investigating a question points to data analytics; ML predicts and automates.

> **Exam trap.** A dashboard that shows last quarter's sales is BI, not AI. A model that **predicts** next quarter's demand is ML. A system that **writes** the quarterly summary is generative AI.

<!-- section: agentic-ai | objectives: 3.1.2 -->
## How agentic AI reshapes industries and work

An **AI agent** pursues a goal with some autonomy: it uses a model to reason and plan, calls **tools** (APIs, databases, applications) to act, observes the results and adjusts. Generative AI answers a prompt; an agent completes a task. Google describes agentic AI as a subset of generative AI that executes actions, with human oversight still in place.

| Area | What agents change |
| --- | --- |
| **Workforce productivity** | Agents search company knowledge, draft documents, prepare meetings and automate repetitive multi-step tasks |
| **Customer support** | Agents resolve requests end to end (check an order, issue a refund, update the account), around the clock, and hand complex cases to people |
| **Sales experiences** | Personalized recommendations, conversational shopping assistants, account research and proposal drafts for sellers |
| **Product innovation** | Faster design and prototyping, code generation, analysis of customer feedback to shape new features |
| **Operations** | Monitoring supply chains, forecasting demand, handling incidents, processing documents such as invoices and claims |
| **Research** | Reading and summarizing large bodies of literature, generating hypotheses, analyzing experimental data |

People shift from doing each step to supervising agents, setting goals and handling exceptions.

<!-- section: google-ai-benefits | objectives: 3.1.3 -->
## Key benefits of Google Cloud's AI offerings

| Benefit | What it means |
| --- | --- |
| **Best infrastructure for AI** | AI Hypercomputer: Google-designed TPUs, NVIDIA GPUs, networking and storage, integrated and optimized for training and serving |
| **AI-ready data cloud** | Data in BigQuery, AlloyDB, Spanner and Cloud Storage can feed models directly, with built-in vector search and governance |
| **Sophisticated first-party (1P) models** | Google's own models, such as **Gemini** (multimodal: text, images, audio, video, code, including image generation), Veo (video) and Lyria (music) |
| **All-in-one AI developer platform** | **Gemini Enterprise Agent Platform** to build, deploy, govern and optimize models and agents in one place, with Model Garden offering Google, third-party and open models |
| **Pre-built AI agents and applications** | Ready-made agents and applications, such as Gemini Enterprise, which gives employees prebuilt agents and connectors to their business apps, that deliver value without building from scratch |

> **Exam tip.** "1P" means **first-party**: models built by Google itself. Choice is a benefit too: Model Garden also offers third-party and open models.

<!-- section: ml-business-value | objectives: 3.1.4 -->
## Business problems that ML solves

| Business value | Example |
| --- | --- |
| **Replace or simplify rule-based systems** | Thousands of hand-written fraud or spam rules become one model that learns from examples and adapts to new patterns |
| **Derive insights from large datasets**, structured and unstructured | Find churn drivers in millions of customer records; classify images, read documents, analyze reviews |
| **Scale business decisions** | Personalize recommendations, prices or offers for millions of customers at once, consistently |

Common ML use cases: forecasting (demand, inventory), classification (fraud or not, spam or not), recommendation, anomaly detection (equipment failure), and document or image understanding.

ML is a good fit when there is **enough relevant data**, the patterns are too complex for rules, and the decision repeats at scale. A few stable, simple rules don't need ML.

> **Exam trap.** ML doesn't replace data: a model is only as good as the examples it learns from. When a scenario says rules are "too many to maintain" or "can't keep up with new patterns", the answer is ML.

<!-- section: data-quality | objectives: 3.1.5 -->
## Data quality for successful AI

A model learns whatever its data contains, including errors and biases: poor data gives poor predictions ("garbage in, garbage out") and erodes trust.

| Dimension | Question it answers | Example of a problem |
| --- | --- | --- |
| **Completeness** | Is all required data present? | Customer records with missing ages or regions |
| **Uniqueness** | Is each entity recorded only once? | The same customer appears three times |
| **Timeliness** | Is the data current enough for the use? (Knowledge Catalog calls this dimension freshness) | Prices from last year used to predict today's demand |
| **Validity** | Does the data follow the expected format, type and range? | A date in the wrong format, a negative quantity |
| **Accuracy** | Does the data reflect reality? | A correctly formatted but wrong address |
| **Consistency** | Do values agree across systems and records? | A customer is "active" in the CRM and "closed" in billing |

> **Exam trap.** Validity and accuracy differ: a value can be **valid** (right format) and still **inaccurate** (wrong in the real world). Data that is complete but outdated fails **timeliness**.

<!-- section: responsible-ai | objectives: 3.1.6 -->
## Responsible and explainable AI

**Responsible AI** means designing and using AI that is fair, safe, private, secure and accountable, with human oversight. Google publishes **AI Principles** that guide how it builds and deploys AI. **Explainable AI** means being able to understand why a model produced a result, for example which input features influenced a prediction most.

| Business implication | Why it matters |
| --- | --- |
| **Trust and adoption** | Customers and employees use AI they understand and trust |
| **Regulatory compliance** | Decisions on credit, hiring or insurance may have to be justified to regulators and to the people affected |
| **Fairness** | Biased training data can lead to discriminatory outcomes; detecting bias protects people and the brand |
| **Risk and reputation** | Harmful, unsafe or wrong outputs create legal, financial and reputational damage |
| **Better models** | Explanations reveal errors, data leaks and spurious patterns, so teams can fix them |

> **Exam trap.** Explainability is not accuracy. A highly accurate model can still be unacceptable if no one can explain or justify its decisions in a regulated process.

<!-- section: key-points -->
## Key points

- AI contains ML, which contains generative AI. BI and analytics describe what happened; ML predicts; generative AI creates content.
- Agents reason, plan and use tools to complete tasks: productivity, support, sales, innovation, operations, research.
- Google Cloud AI benefits: AI Hypercomputer, AI-ready data cloud, first-party models such as Gemini, Gemini Enterprise Agent Platform, pre-built agents.
- ML replaces rule sprawl, finds insights in large structured and unstructured data, and scales decisions.
- Data quality: completeness, uniqueness, timeliness, validity, accuracy, consistency.
- Responsible and explainable AI build trust, support compliance, reduce bias and reputational risk.
