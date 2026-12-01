The Cloud Digital Leader exam checks that you understand what the cloud is, how data, AI, modern infrastructure and security create business value, and which Google Cloud product answers which business need. It doesn't ask you to configure anything: no command, no console step, no price. Every question comes down to recognizing a concept, a benefit or the right product for a goal. This chapter explains the format, a reading method, the product names in use in November 2026, the pairs the exam sets against each other and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Duration | 90 minutes |
| Questions | 50 to 60, multiple choice and multiple select |
| Case studies | None |
| Result | Pass or fail; Google publishes no score and no passing score |
| Price and delivery | 99 USD plus tax; online proctored or at a Pearson VUE test center |
| Languages | English, Japanese, Spanish, Portuguese and French (Certidrill: English and French) |
| Validity | 3 years |
| Prerequisites | None; experience collaborating with technical professionals is recommended |

The six sections of the exam guide (launched on August 12, 2026) don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1. Digital Transformation with Google Cloud | about 18 % | 11 and 12 |
| 2. Exploring Data Transformation with Google Cloud | about 18 % | 21 to 23 |
| 3. Innovating with Google Cloud Artificial Intelligence | about 18 % | 31 and 32 |
| 4. Modernize Infrastructure and Applications with Google Cloud | about 18 % | 41 and 42 |
| 5. Trust and Security with Google Cloud | about 18 % | 51 and 52 |
| 6. Scaling with Google Cloud Operations | about 10 % | 61 and 62 |

Two question types exist. **Multiple choice** has four options and one correct answer. **Multiple select** ends with "Choose two." or "Choose three." and offers more options than answers. Google doesn't publish partial credit, so Certidrill scores multiple select questions all or nothing. There are no labs, drag-and-drop or Yes/No series.

To keep the certification, you can take the **renewal exam** during the renewal eligibility period (45 minutes, 20 questions, 60 USD, English and Japanese, same content), or complete the renewal learning path on Google Skills. A lapsed certification requires the standard exam again.

> **Exam tip.** 90 minutes for up to 60 questions gives you about 1.5 minutes each, which is plenty for short stems. Answer every question on the first pass and flag the ones you doubt: an unanswered question can't earn credit.

<!-- section: reading-questions -->
## Reading a question

A stem describes an organization's goal in one to three sentences, then asks "Which Google Cloud product should it use?", "What is a benefit of…?" or "Which term describes…?". Turn the goal into a keyword:

| Words in the question | Think of |
| --- | --- |
| "no upfront investment", "pay only for what is used" | Operating expenditure (OpEx), consumption-based pricing |
| "handle seasonal peaks without buying servers" | Scalability, elasticity |
| "keep some data in its own data center and use the cloud" | Hybrid cloud |
| "use services from several cloud providers" | Multicloud |
| "analyze petabytes with SQL", "data warehouse" | BigQuery |
| "global relational database, strong consistency" | Spanner |
| "store images, videos, backups" | Cloud Storage, with a storage class chosen by access frequency |
| "ingest events in real time" | Pub/Sub; "transform the stream": Dataflow |
| "dashboards for business users", "self-service BI" | Looker |
| "add vision, translation or speech without ML experts" | Pre-trained APIs |
| "train a model on their own data without writing code" | AutoML on Agent Platform |
| "data analysts who know SQL build a model" | BigQuery ML |
| "run containers without managing servers" | Cloud Run |
| "move a VM as is, without changes" | Rehost (lift and shift) to Compute Engine |
| "publish, secure and monetize APIs" | Apigee |

> **Exam trap.** Several options are often true statements about Google Cloud. Only one answers the goal stated in the stem: an option that is a real benefit but of another product, or of another need, is wrong.

<!-- section: renamed-products -->
## Product names in November 2026

Google renamed many products in 2025 and 2026, and older study material uses the old names. The exam guide and Certidrill use the current ones:

| Old name | Current name |
| --- | --- |
| Vertex AI | Gemini Enterprise Agent Platform ("Agent Platform") |
| Vertex AI Studio | Agent Studio |
| AutoML (Vertex AI) | AutoML on Agent Platform |
| Dataproc | Managed Service for Apache Spark |
| Cloud Functions | Cloud Run functions |
| Operations suite (Stackdriver) | Google Cloud Observability |
| GKE Enterprise edition | GKE, a single offering since September 2025 |
| Dataplex Universal Catalog | Knowledge Catalog |
| BigLake | Lakehouse |
| Analytics Hub | BigQuery sharing |
| Cloud DLP | Sensitive Data Protection |

A feature in **Preview** or a product that is shut down is never the correct answer in Certidrill questions, for example Gemini Cloud Assist (Preview), Cloud Debugger (shut down) or the Security Command Center Enterprise tier (shutting down in 2027).

<!-- section: confusing-pairs -->
## Options the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| IaaS | PaaS and SaaS | IaaS: you manage the operating system and the application (Compute Engine). PaaS: you manage only code and data. SaaS: you only use the application (Google Workspace) |
| CapEx | OpEx | Buying hardware up front and depreciating it; versus paying for what you consume, as you consume it |
| Hybrid cloud | Multicloud | On-premises combined with a public cloud; versus several public cloud providers |
| Latency | Bandwidth | How long data takes to travel; versus how much data can travel per second |
| Database | Data warehouse and data lake | Day-to-day transactions; versus structured analytics; versus raw data of every type in its native format |
| Cloud SQL | Spanner | Managed MySQL, PostgreSQL or SQL Server for regional workloads; versus a relational database that scales horizontally and globally |
| Bigtable | BigQuery | Wide-column NoSQL, low-latency reads and writes at high volume; versus SQL analytics on large datasets |
| Pub/Sub | Dataflow | Ingests and delivers messages; versus processes and transforms batch and streaming data |
| Pre-trained API | AutoML and custom models | Ready-made model, no training; versus a model trained on your own data, with little code (AutoML) or full control (custom training) |
| Cloud Run | GKE and Compute Engine | Serverless containers; versus Kubernetes you control; versus virtual machines you manage |
| Security Command Center | Google Security Operations | Finds and prioritizes risks and misconfigurations in your Google Cloud environment; versus ingests telemetry from everywhere to detect and respond to threats |
| Cloud Armor | Firewall rules and IAP | Protects web applications from DDoS and web attacks at the edge; versus filters network traffic to resources; versus checks the identity and context of each user before access to an application |
| SLI | SLO and SLA | The measured indicator; versus the internal target; versus the contractual commitment with consequences |

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order; each one is short and the first module gives the vocabulary that the others reuse.
2. For each product in a chapter, write one sentence: "an organization uses it when…". The exam tests that sentence, not configuration.
3. Try the free official sample questions on the certification page, then open the Google Cloud console once with the free trial: seeing a project, BigQuery and the billing pages makes the vocabulary concrete.
4. After each module, take a mock exam and reread the sections linked to your mistakes. For every question, say why each wrong option doesn't fit the goal.
5. Book the exam when three mock exams in a row reach 80 % or more on questions you haven't seen before.
