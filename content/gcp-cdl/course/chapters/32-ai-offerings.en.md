Google Cloud offers AI at every level of effort: ready-made APIs and agents, foundation models to adapt, tools to train models on your own data, the infrastructure to run the largest workloads, and machine learning inside BigQuery. The exam gives an organization's goal and constraints (time, skills, data, need to differentiate) and asks which offering fits.

<!-- section: choosing-ai-solution | objectives: 3.2.1 -->
## Strategic considerations when choosing an AI solution

| Option | Implementation speed | Development effort | Business differentiation | Technical expertise | Example |
| --- | --- | --- | --- | --- | --- |
| **Pre-built agents and applications** | Fastest | Minimal | Low: competitors can use the same | Little | Employees search company knowledge with a ready-made agent |
| **Pre-trained APIs** | Fast | Low: call an API | Low | Developers, no ML skills | Translate product pages, extract text from images |
| **Foundation models** (Gemini) adapted with prompts, grounding in company data or tuning | Fast to medium | Low to medium | Medium: comes from your data and prompts | Developers; low-code options | A support assistant that answers from the company's own manuals |
| **AutoML** or **BigQuery ML** on your data | Medium | Medium, no or little code | High: model learns your own data | Analysts or developers | Predict churn from customer history |
| **Custom training** | Slowest | Highest | Highest | Data scientists and ML engineers | A proprietary risk model that is a core competitive asset |

**Choice and flexibility** is the last consideration: Model Garden offers Google, third-party and open models, and Google Cloud supports open frameworks, so the organization can switch models and avoid lock-in.

> **Exam tip.** Read the constraint: "as quickly as possible" or "no ML expertise" points to pre-built solutions, APIs or foundation models; "competitive advantage from proprietary data" points to models trained or tuned on that data; "full control over the model" points to custom training.

<!-- section: agent-platform | objectives: 3.2.2 -->
## Gemini Enterprise Agent Platform

**Gemini Enterprise Agent Platform** (Agent Platform for short, formerly **Vertex AI**) is Google Cloud's unified platform to build, deploy, govern and optimize AI agents and models, with access to more than 200 foundation models.

| Pillar | Main capabilities |
| --- | --- |
| **Build** | **Model Garden** (Gemini, third-party and open models), **Agent Studio** (low-code design of agents and prompts), **Agent Development Kit** (ADK, code framework for agents), **Agent Garden** (prebuilt agents and templates, in Preview), **RAG Engine** and **Vector Search** to ground answers in enterprise data |
| **Scale** | **Agent Runtime** to deploy and run agents, Sessions and Memory Bank for context and memory |
| **Govern** | Agent Registry, Agent Identity, Agent Gateway, Model Armor to secure agent interactions |
| **Optimize** | Evaluation, observability and prompt optimization |

The platform also covers the classic ML lifecycle: datasets, AutoML, custom training, pipelines, Model Registry, endpoints for predictions, and model monitoring.

Business use cases: a customer service agent grounded in product documentation, document summarization and extraction, marketing content generation, demand forecasting, image classification for quality control, and an internal assistant that takes actions in business systems.

> **Exam trap.** Old names still appear in older material: Vertex AI is now Agent Platform, Vertex AI Studio is Agent Studio, Vertex AI Agent Engine is Agent Runtime and Vertex AI Search is Agent Search. They are the same capabilities.

<!-- section: pretrained-apis | objectives: 3.2.3 -->
## Pre-trained APIs and foundation models

Pre-trained APIs solve one well-defined task with models Google has already trained: no data and no ML skills needed.

| Business need | Offering |
| --- | --- |
| Detect objects, labels, faces, logos or text in images; flag explicit content | **Vision API** |
| Translate text or websites between languages | **Cloud Translation API** |
| Transcribe calls, meetings or voice commands into text | **Speech-to-Text API** |
| Read text aloud with a natural voice | **Text-to-Speech API** |
| Find sentiment and entities in reviews or messages | **Natural Language API** |
| Turn invoices, forms and contracts into structured fields | **Document AI** |
| Generate, summarize, reason and converse across text, images, audio, video and code | **Gemini** (foundation model) |
| Use Gemini and other models of Agent Platform from an application | **Agent Platform API** |

> **Exam trap.** A single, standard task (translate, transcribe, read text in images) points to the matching pre-trained API. An open-ended task that mixes content types or needs generation and reasoning points to Gemini. Neither requires training data.

<!-- section: custom-models | objectives: 3.2.4 -->
## Building custom models with your own data

An organization's own data is what makes a model different from its competitors'. Agent Platform offers several ways to use it:

| Option | How it uses your data | Expertise |
| --- | --- | --- |
| **Agent Studio on Agent Platform** | Test prompts on foundation models, ground them in company data and tune them, then design agents, in a low-code interface | Low |
| **AutoML on Agent Platform** | Trains a high-quality model on your labeled data **without code**: image classification and object detection, tabular classification, regression and forecasting | Low: no data science or programming required |
| **Custom training** | Your own training code in any framework (PyTorch, TensorFlow, scikit-learn, XGBoost) on managed infrastructure | High: data scientists and ML engineers |

AutoML is a fast way to prototype models and explore a dataset before investing in custom development. Custom training gives full control, at the cost of more effort and expertise.

> **Exam trap.** A pre-trained API recognizes generic things ("a car"). To recognize the company's own things ("our 40 product defect types") with no ML team, train an **AutoML** model on labeled examples.

<!-- section: ai-hypercomputer | objectives: 3.2.5 -->
## AI Hypercomputer

**AI Hypercomputer** is Google Cloud's integrated supercomputing system for AI and ML: one portfolio in which hardware, software and consumption models are designed to work together.

| Layer | Components | Benefit |
| --- | --- | --- |
| **Performance-optimized hardware** | **TPUs** (Tensor Processing Units, accelerators designed by Google for ML), NVIDIA **GPUs**, high-speed networking, AI-optimized storage | High performance for training and serving large models |
| **Open software** | Optimized frameworks (PyTorch, JAX, TensorFlow), orchestration with GKE and Cluster Director | Teams keep familiar open tools; workloads stay portable |
| **Flexible consumption** | On-demand, **Spot VMs**, reservations, flex-start VMs and **Dynamic Workload Scheduler** to obtain accelerator capacity for a job | Pay for what is needed; lower cost for interruptible or flexible jobs; guaranteed capacity when required |

The benefit is better performance and efficiency per dollar: the layers are tuned together, so less time and money is spent on each training run or prediction.

> **Exam trap.** AI Hypercomputer is not one machine or one product: it is the combination of hardware, open software and consumption models. TPUs are Google's own accelerators; GPUs come from NVIDIA.

<!-- section: bigquery-ml | objectives: 3.2.6 -->
## BigQuery ML

**BigQuery ML** lets users create, train and run ML models **inside BigQuery with SQL**. The data stays in the warehouse, and analysts use the SQL skills they already have instead of Python or Java.

```text
CREATE OR REPLACE MODEL `mydataset.churn_model`
OPTIONS (model_type = 'logistic_reg', input_label_cols = ['churned']) AS
SELECT * FROM `mydataset.customers`;

SELECT * FROM ML.PREDICT(MODEL `mydataset.churn_model`, TABLE `mydataset.new_customers`);
```

- **Built-in model types**: linear and logistic regression, k-means clustering, matrix factorization for recommendations, time-series forecasting (ARIMA_PLUS) and more.
- **Remote models**: call models deployed on Agent Platform, including Gemini, from SQL for tasks such as text generation.
- **Flexibility to experiment**: changing one option trains another model type on the same data, and evaluation functions compare the results, with no data export and no infrastructure to manage.

Business value: faster time to production, no data movement, and ML within reach of the data analysts who know the data best.

> **Exam tip.** "Data already in BigQuery" plus "analysts who know SQL" points to BigQuery ML. Labeled images or no SQL skills point to AutoML.

<!-- section: key-points -->
## Key points

- Choose by speed, effort, differentiation, expertise and flexibility: pre-built agents, then APIs, foundation models, AutoML or BigQuery ML, then custom training.
- Gemini Enterprise Agent Platform (formerly Vertex AI): build, scale, govern and optimize agents and models; Model Garden, Agent Studio, ADK, Agent Runtime.
- Vision, Cloud Translation, Speech-to-Text, Natural Language APIs and Document AI for single tasks; Gemini for multimodal generation and reasoning.
- AutoML: codeless model on your labeled data. Custom training: full control, highest expertise.
- AI Hypercomputer: TPUs and GPUs, open software, flexible consumption (Spot VMs, Dynamic Workload Scheduler).
- BigQuery ML: ML models with SQL where the data lives.
