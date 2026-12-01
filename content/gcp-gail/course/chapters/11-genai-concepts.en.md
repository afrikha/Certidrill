This chapter gives the vocabulary the whole exam reuses: what AI, machine learning, generative AI and foundation models are, the three ways machines learn, the stages of the machine learning lifecycle with the Google Cloud tool for each, how to choose a foundation model, and what gen AI does for a business. Questions are short: a definition, a situation or a goal, then four terms or approaches.

<!-- section: core-concepts | objectives: 1.1.1 -->
## Core gen AI concepts

| Term | Definition |
| --- | --- |
| **Artificial intelligence (AI)** | The broad field of systems that perform tasks normally requiring human intelligence: understanding language, recognizing images, reasoning, deciding |
| **Machine learning (ML)** | A subset of AI: systems **learn patterns from data** to make predictions or decisions, instead of following rules written by people |
| **Natural language processing (NLP)** | The branch of AI that lets computers understand, interpret and generate human language: translation, sentiment analysis, summarization, chat |
| **Generative AI** | A subset of ML that **creates new content** (text, images, audio, video, code) from a prompt, instead of only classifying or predicting |
| **Foundation model** | A large model trained on vast, diverse data that can be adapted to many tasks without being trained from scratch for each one |
| **Large language model (LLM)** | A foundation model specialized in language: it predicts the next token and so can write, summarize, translate, answer and reason over text |
| **Multimodal foundation model** | A foundation model that accepts and produces several modalities (text, images, audio, video, code), such as **Gemini** |
| **Diffusion model** | A generative model that learns to produce its output by refining random noise step by step, which lets it correct errors during generation; the approach is best known for media generation, and Google DeepMind has also built an experimental text model with it (Gemini Diffusion) |
| **Prompt engineering** | Designing the input (instructions, context, examples, format) to get better output, **without changing the model** |
| **Prompt tuning** | A parameter-efficient tuning technique: a small set of learned prompt vectors (a "soft prompt" or prefix) is trained on examples and prepended to the input, while the model's own weights stay frozen |

AI contains ML, which contains generative AI. LLMs are one kind of foundation model; multimodal models go beyond text.

> **Exam trap.** Prompt engineering and prompt tuning sound alike. Prompt engineering is a person rewriting the prompt; nothing is trained. Prompt tuning trains something (the soft prompt) on a dataset, so it needs examples and a tuning job.

> **Exam trap.** A model that **predicts** a value or a class (fraud or not, next month's demand) is ML. A model that **produces new content** (a draft email, an image) is generative AI.

<!-- section: ml-approaches | objectives: 1.1.2 -->
## Machine learning approaches

| Approach | Data | What it learns | Business examples |
| --- | --- | --- | --- |
| **Supervised learning** | **Labeled** examples: inputs with the known correct output | To map an input to the right label (classification) or number (regression) | Spam or not spam, loan default risk, house price, demand forecast from history |
| **Unsupervised learning** | **Unlabeled** data | Hidden structure: groups, associations, anomalies | Customer segmentation, unusual transactions, products often bought together |
| **Reinforcement learning** | No dataset of answers; an environment that returns **rewards or penalties** | A policy that maximizes reward through trial and error | Robots learning to grasp, game playing, dynamic pricing, tuning a model's answers from human feedback |

Generative AI builds on all three: foundation models are pre-trained on huge amounts of unlabeled data (self-supervised), then refined with labeled examples and with feedback (reinforcement learning from human feedback).

> **Exam tip.** Look at the data in the stem. "Historical records with the outcome" means supervised. "No labels, find groups" means unsupervised. "Learns from rewards by interacting" means reinforcement.

<!-- section: ml-lifecycle | objectives: 1.1.3 -->
## The machine learning lifecycle and its Google Cloud tools

| Stage | What happens | Google Cloud tools |
| --- | --- | --- |
| **Data ingestion** | Collect data from applications, devices, files and databases, in batches or as streams | **Pub/Sub** (streaming events), **Cloud Storage** (files, images, video), **BigQuery** (analytics data), **Dataflow** (batch and streaming pipelines) |
| **Data preparation** | Clean, transform, label and split the data; create features | **BigQuery** (SQL transformations), **Dataflow**, Agent Platform **managed datasets** |
| **Model training** | Train a model on the prepared data, or tune a foundation model | **Agent Platform**: **AutoML** (no code), **custom training** (your code, managed infrastructure), tuning of foundation models; **BigQuery ML** (models with SQL) |
| **Model deployment** | Make the model available to applications | Agent Platform **endpoints** for online inference, **batch inference** for large jobs |
| **Model management** | Version, monitor, govern and retrain the model over time | Agent Platform **Model Registry** (versions), **Model Monitoring** (skew and drift alerts; v1 is GA, v2 is in Preview), **Pipelines** (automate and repeat the workflow), **Feature Store** (the BigQuery-based Feature Store, not the deprecated Feature Store (Legacy)) |

The lifecycle is a loop, not a line: monitoring reveals drift (live data no longer looks like training data), which triggers new data, retraining and a new version. Automating the loop is called **MLOps**.

> **Exam trap.** Deployment is not the end. When a model's accuracy drops months after launch, the answer is a management activity (monitor, retrain, redeploy a new version), not a new data ingestion tool.

<!-- section: choose-foundation-model | objectives: 1.1.4 -->
## Choosing a foundation model for a business use case

| Factor | Question to ask | Example of a decision |
| --- | --- | --- |
| **Modality** | Which inputs and outputs does the use case need? | Text and images in, text out: a multimodal model such as Gemini; images out: a Gemini image model; video out: Veo |
| **Context window** | How much information must the model read at once? | Summarizing long contracts or hours of transcripts needs a large context window |
| **Security** | Where may the data go, and who controls it? | Regulated data: a model served on Google Cloud with enterprise data controls, or an open model run in the company's own environment |
| **Availability and reliability** | Is the model generally available, supported and offered in the needed regions? | A production service uses a GA model, never a Preview one |
| **Cost** | What does each request cost at the expected volume? | A high-volume, simple task fits a smaller, cheaper model (a Flash or Flash-Lite variant rather than the most capable tier) |
| **Performance** | Is it accurate and fast enough? | A real-time chat needs low latency; a complex analysis needs stronger reasoning |
| **Fine-tuning and customization** | Can it be adapted to the company's tasks, style and data? | A model that supports tuning, or an open model such as Gemma that can be customized freely |

Model Garden on Agent Platform offers Google, third-party and open models, so a team can compare several against these factors and switch later.

> **Exam tip.** The most capable model is not automatically the right answer. If the stem stresses cost, volume or latency for a simple task, choose a smaller, faster model; if it stresses complex reasoning or long documents, choose capability and context window.

<!-- section: business-use-cases | objectives: 1.1.5 -->
## What gen AI does for a business

Gen AI creates value in four ways:

| Action | What it does | Examples |
| --- | --- | --- |
| **Create** | Produces new content | Marketing copy, product images, code, training videos |
| **Summarize** | Condenses large amounts of information | Meeting notes, call transcripts, long reports, customer reviews |
| **Discover** | Finds and explains information | Searching company knowledge in natural language, answering questions over documents, analyzing data |
| **Automate** | Performs tasks and workflows | Agents that process claims, route tickets, fill forms, update systems |

| Use case | Typical business value |
| --- | --- |
| **Text generation** | Drafts emails, product descriptions, reports and replies in seconds |
| **Image generation** | Creates and edits visuals for campaigns and catalogs without a photo shoot |
| **Code generation** | Writes, explains, tests and documents code; speeds up developers |
| **Video generation** | Produces short clips for ads, training and social media |
| **Data analysis** | Answers questions about data in natural language, finds trends, writes queries |
| **Personalized user experience** | Tailors recommendations, messages and conversations to each customer |

> **Exam trap.** Not every problem needs generative AI. Predicting a number or a class from historical data is classic ML; a fixed, simple rule needs no AI at all.

<!-- section: key-points -->
## Key points

- AI contains ML, which contains gen AI. Foundation models are large, adaptable models; LLMs handle language; multimodal models such as Gemini handle several modalities; diffusion models generate by refining noise step by step.
- Prompt engineering changes the input; prompt tuning trains a soft prompt while the model stays frozen.
- Supervised: labeled data. Unsupervised: unlabeled data, find structure. Reinforcement: rewards from trial and error.
- Lifecycle: ingestion (Pub/Sub, Cloud Storage, BigQuery, Dataflow), preparation (BigQuery, Dataflow), training (AutoML, custom training, BigQuery ML), deployment (endpoints, batch inference), management (Model Registry, Model Monitoring, Pipelines, Feature Store).
- Choose a model by modality, context window, security, availability and reliability, cost, performance and customization.
- Gen AI creates, summarizes, discovers and automates.
