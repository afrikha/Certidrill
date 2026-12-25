The Generative AI Leader exam checks that you understand what generative AI is, which Google Cloud offering answers which business need, how to improve a model's output and how to adopt gen AI securely and responsibly. It is written for business and technical leaders alike: no command, no code, no console step, no quota and no price. Every question comes down to recognizing a concept or choosing the right offering or approach for a stated goal. This chapter explains the format, a reading method, the product names in use in November 2026, the pairs the exam sets against each other and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Duration | 90 minutes |
| Questions | 50 to 60 multiple choice questions |
| Case studies | None |
| Result | Pass or fail; Google publishes no score and no passing score |
| Price and delivery | 99 USD plus tax; online proctored or at a test center |
| Languages | English, Japanese, Spanish and Portuguese (Certidrill: English) |
| Validity | 3 years |
| Prerequisites | None, and no recommended experience: the exam is for any job role, with or without hands-on technical experience |

The four sections of the exam guide don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1. Fundamentals of gen AI | about 30 % | 11 to 14 |
| 2. Google Cloud's gen AI offerings | about 35 % | 21 to 23 |
| 3. Techniques to improve gen AI model output | about 20 % | 31 and 32 |
| 4. Business strategies for a successful gen AI solution | about 15 % | 41 to 43 |

Almost every question has four options and one correct answer. A few may end with "Choose two." and offer more options than answers; Certidrill scores those all or nothing. There are no labs, drag-and-drop or Yes/No series.

To keep the certification, complete the designated renewal courses or skill badges during the last year of validity; a lapsed certification requires the standard exam again.

> **Exam tip.** 90 minutes for up to 60 short questions gives you about 1.5 minutes each. Answer every question on the first pass and flag the ones you doubt: an unanswered question can't earn credit.

<!-- section: reading-questions -->
## Reading a question

A stem describes an organization's goal or problem in one to four sentences, then asks "Which Google Cloud offering should it use?", "What should the team do first?" or "Which term describes…?". The decisive need is always stated: find it and turn it into a keyword.

| Words in the question | Think of |
| --- | --- |
| "answers must use our latest internal documents", "reduce made-up answers" | Grounding, retrieval-augmented generation (RAG) |
| "adapt the model's style or a specialized task with our examples" | Fine-tuning (tuning) |
| "better answers without changing the model" | Prompt engineering |
| "more creative" or "more predictable, consistent" output | Temperature (higher or lower) |
| "historical examples with the known outcome" | Supervised learning, labeled data |
| "find natural groups, no labels" | Unsupervised learning |
| "learns by trial and error from rewards" | Reinforcement learning |
| "run the model on our own infrastructure", "open weights" | Gemma |
| "generate images" or "generate video clips" | Gemini image models (Imagen in the guide) or Veo |
| "employees search and act across company data and apps" | Gemini Enterprise |
| "help customers in a contact center" | Gemini for CX (Customer Engagement Suite in the guide) |
| "build, deploy and govern models and agents" | Gemini Enterprise Agent Platform |
| "train a model on our labeled data without code" | AutoML on Agent Platform |
| "single standard task: translate, transcribe, read documents" | Pre-built AI APIs |
| "prototype prompts quickly with the Gemini API" | Google AI Studio |
| "framework for securing AI systems" | Secure AI Framework (SAIF) |

> **Exam trap.** Several options are often true statements about gen AI or Google Cloud. Only one answers the need stated in the stem: an option that is a real capability but solves another problem (freshness instead of style, employees instead of customers) is wrong.

<!-- section: renamed-products -->
## Product names in November 2026

Google renamed many products in 2025 and 2026. The exam guide already uses some new names and keeps a few old ones; older study material uses the old ones everywhere. Certidrill uses the current names:

| Name in older material or in the guide | Current name |
| --- | --- |
| Vertex AI | Gemini Enterprise Agent Platform ("Agent Platform") |
| Vertex AI Studio | Agent Studio |
| Vertex AI Agent Engine | Agent Runtime |
| Vertex AI Search | Agent Search |
| Customer Engagement Suite | Gemini Enterprise for Customer Experience ("Gemini for CX"), with Customer Experience Agent Studio, Customer Experience Insights and Agent Assist |
| Gemini for Google Workspace | Google Workspace with Gemini, included in Workspace plans |
| Gemini Advanced | Google AI Pro and Google AI Ultra plans of the Gemini app |
| NotebookLM Enterprise | Gemini Notebook for business |
| Gems in the Gemini app | Skills (Gems are being replaced) |
| Gen AI evaluation service | Gemini Enterprise Agent Platform Evals |
| Imagen (retired on Google Cloud on June 30, 2026) | Gemini image models (Nano Banana) |
| Cloud Functions | Cloud Run functions |

A feature in **Preview** or a product that is deprecated, retired or shut down is never the correct answer in Certidrill questions, for example the Video Intelligence API (deprecated), Feature Store (Legacy) and Explainable AI (deprecated), healthcare search in Agent Search (deprecated), AutoML for text and video (shut down), Gemini 2.5 Pro, Flash and Flash-Lite (retired), or Agent Garden and Gemini 3.1 Pro (Preview). The one exception is Imagen: it is retired, but the exam guide still names it, so some questions test what it did.

<!-- section: confusing-pairs -->
## Options the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Fine-tuning | Grounding and RAG | Tuning changes the model's behavior with training examples; grounding gives the model fresh or private facts at answer time, without retraining |
| Prompt engineering | Prompt tuning | Writing better instructions and examples by hand; versus a parameter-efficient tuning method that learns a "soft prompt" from data |
| Temperature | Top-p and output length | Randomness of the next-token choice; versus the share of probable tokens considered; versus the maximum size of the answer |
| Gemini | Gemma | Google's most capable multimodal models, used as a managed service; versus lightweight open-weight models you can run and adapt yourself |
| Image generation (Imagen, now Gemini image models) | Veo | Image generation and editing; versus video generation |
| Agent Studio | Google AI Studio | Low-code environment of Agent Platform with enterprise security and governance; versus a free, fast web tool to prototype with the Gemini API |
| Gemini Enterprise | Gemini for CX | For employees, across company data and apps; versus for a company's customers, in its contact center and digital channels |
| Hallucination | Bias | A confident but false or unsupported answer; versus outputs that systematically favor or disadvantage groups |
| Structured data | Unstructured data | Rows and columns with a fixed schema; versus text, images, audio and video |
| Labeled data | Unlabeled data | Each example carries the correct answer; versus raw examples without it |
| Anonymization | Pseudonymization | Irreversibly removes identity; versus replaces identifiers with tokens that can be re-linked with a key |

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order: module 1 gives the vocabulary that every other module reuses.
2. For each offering, write one sentence: "an organization uses it when…". The exam tests that sentence, not configuration.
3. For each technique (prompting, grounding, tuning, sampling parameters), write the problem it fixes and the one it doesn't fix.
4. Try the free official sample questions on the certification page.
5. After each module, take a mock exam and reread the sections linked to your mistakes. For every question, say which stated need each wrong option fails.
6. Book the exam when three mock exams in a row reach 80 % or more on questions you haven't seen before.
