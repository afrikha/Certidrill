A model is only as good as the data it learns from and the data it can reach. This chapter covers what makes data fit for AI (quality and accessibility), the difference between structured and unstructured data, and the difference between labeled and unlabeled data, with the business consequences of each. Questions describe a dataset or a data problem and ask which characteristic is at stake or which kind of data it is.

<!-- section: data-quality | objectives: 1.2.1 -->
## Data quality and data accessibility

Poor data gives poor output ("garbage in, garbage out"): wrong predictions, biased results, made-up answers and lost trust. Two families of characteristics decide whether data can feed an AI project.

**Data quality**: is the data good?

| Characteristic | Question it answers | Example of a problem |
| --- | --- | --- |
| **Completeness** | Is all the required data present? | Half the customer records have no region; a model trained on them ignores whole markets |
| **Consistency** | Do values agree across records and systems, in the same units and formats? | A product is "active" in one system and "discontinued" in another; prices mixed in euros and dollars |
| **Relevance** | Does the data relate to the problem the model must solve? | Training a support assistant on marketing brochures instead of support tickets and manuals |

**Data accessibility**: can the project actually use the data?

| Characteristic | Question it answers | Example of a problem |
| --- | --- | --- |
| **Availability** | Can the data be reached when needed, by the people and systems that need it? | Records locked in a department's spreadsheets or in a legacy system without an export |
| **Cost** | What does it cost to collect, store, clean, label and move the data? | Labeling a million images by hand exceeds the project's budget |
| **Format** | Is the data in a form the tools can read and combine? | Scanned paper forms that must first be turned into text and fields |

Business implications: high-quality, accessible data shortens projects, improves accuracy and reduces risk; poor data delays projects, increases cost and can lead to unfair or wrong decisions. Fixing data usually comes before choosing a model.

> **Exam trap.** A complete dataset can still be irrelevant, and relevant data can still be inaccessible. Read which question the stem asks: missing values (completeness), conflicting values (consistency), wrong subject (relevance), can't reach it (availability), too expensive to prepare (cost), unreadable form (format).

> **Exam tip.** When a gen AI project gives poor results and the stem describes messy, outdated or conflicting source data, the first step is to improve the data, not to switch to a bigger model.

<!-- section: structured-unstructured | objectives: 1.2.2 -->
## Structured and unstructured data

| | Structured data | Unstructured data |
| --- | --- | --- |
| **Shape** | Organized in rows and columns with a predefined schema | No predefined data model |
| **Examples** | Sales transactions, customer tables, inventory, spreadsheets, financial records | Emails, documents and PDFs, chat logs, social media posts, images, audio recordings, videos, raw text logs, raw IoT sensor telemetry |
| **Typical storage on Google Cloud** | Relational databases (Cloud SQL, AlloyDB, Spanner), the BigQuery data warehouse | Cloud Storage buckets, data lakes |
| **How it is analyzed** | SQL queries, dashboards, classic ML | NLP, computer vision, speech recognition, multimodal gen AI models |
| **Share of enterprise data** | The smaller part | The large majority (Google cites estimates of about 70 to 90 %) |

**Semi-structured data** sits between the two: it has tags or keys but no rigid relational schema, for example JSON or XML. CSV files are usually treated as structured or semi-structured. Raw machine data such as free-form event logs and IoT telemetry streams is counted as unstructured until it is parsed into tables.

Business implication: most of a company's knowledge sits in unstructured content (contracts, manuals, call recordings). Multimodal foundation models such as Gemini can read, search and summarize that content directly, which unlocks value that SQL alone could never reach.

> **Exam trap.** A photo or a scanned invoice is unstructured even if it contains a table. A spreadsheet of call durations is structured even though it describes calls; the call recordings themselves are unstructured.

<!-- section: labeled-unlabeled | objectives: 1.2.3 -->
## Labeled and unlabeled data

| | Labeled data | Unlabeled data |
| --- | --- | --- |
| **Definition** | Each example carries the correct answer (a tag, a class or a value) | Raw examples without the answer |
| **Examples** | Emails marked spam or not spam; X-ray images annotated by doctors; transactions flagged as fraud; reviews rated positive or negative | A folder of product photos; a log of website clicks; millions of untagged documents |
| **Used by** | Supervised learning; tuning a foundation model on example prompts and answers; AutoML | Unsupervised learning (clustering, anomaly detection); pre-training foundation models |
| **Cost** | Expensive and slow: labels often need human experts | Cheap and abundant |

Business implications: labels make a model learn exactly what the business cares about, but they cost time and expertise and must be accurate and consistent, since wrong labels teach wrong answers. Foundation models reduce the need for labels: they are pre-trained on unlabeled data, and a few examples in a prompt or a small labeled set for tuning is often enough.

> **Exam trap.** "Labeled" is about whether the correct answer is attached, not about structure. A table of customers without a churn column is structured but unlabeled for a churn model; a set of photos each tagged "defect" or "no defect" is unstructured but labeled.

<!-- section: key-points -->
## Key points

- Data quality: completeness, consistency, relevance. Data accessibility: availability, cost, format.
- Better data usually beats a bigger model; fix the data first.
- Structured: rows, columns, schema (transactions, tables). Unstructured: text, images, audio, video, the majority of enterprise data. Semi-structured: JSON, XML.
- Labeled data carries the answer and feeds supervised learning and tuning; unlabeled data is cheap and feeds unsupervised learning and pre-training.
- Structure and labels are independent questions.
