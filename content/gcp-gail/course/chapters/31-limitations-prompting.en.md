Foundation models are powerful but imperfect: they only know what their training data contained, they can invent facts, and they can reproduce biases. A gen AI leader must recognize each limitation, pick the Google Cloud-recommended mitigation, keep the solution monitored after launch, and know how prompt engineering, the cheapest lever of all, improves results. Exam questions usually describe a symptom and ask for the most appropriate fix.

<!-- section: model-limitations | objectives: 3.1.1 -->
## Common limitations of foundation models

| Limitation | What it means | Typical symptom in a scenario |
| --- | --- | --- |
| **Data dependency** | A model is only as good as the data it learned from: gaps, errors or skew in that data show up in the output | Poor answers in a domain or language that was rare in the training data |
| **Knowledge cutoff** | The model learned from data collected up to a date; it knows nothing that happened afterwards and nothing about your private data | Outdated prices, policies or news; no knowledge of internal documents |
| **Hallucination** | The model produces fluent, confident content that is false or not supported by any source | Invented citations, product features or legal clauses |
| **Bias** | The output systematically favors or disadvantages groups, reflecting patterns in the training data | Job descriptions that use gendered wording; images that show stereotypes |
| **Fairness** | The consequence of bias: people are not treated equitably by a system that uses the model | A screening assistant that rates similar candidates differently |
| **Edge cases** | Rare, unusual or ambiguous inputs that the model handles badly because few examples resembled them | Unusual document layouts, rare dialects, contradictory requests |

A model's output is **probabilistic**: it predicts likely next tokens, it does not look facts up. That is why it can be confidently wrong, and why the same prompt can give different answers.

> **Exam trap.** A **hallucination** is a factual problem (content not grounded in reality or sources). **Bias** is a fairness problem (systematic skew against groups). Grounding reduces hallucinations; it does not by itself remove bias, which needs representative data, evaluation and human review.

<!-- section: address-limitations | objectives: 3.1.2 -->
## Google Cloud-recommended practices to address limitations

| Practice | What it does | Best for |
| --- | --- | --- |
| **Prompt engineering** | Rewrites the instructions, context and examples sent to the model | Format, tone, clarity and reasoning problems; always the first, cheapest step |
| **Grounding** | Connects the output to verifiable sources and returns links to them | Hallucinations, the need for citations and auditability |
| **Retrieval-augmented generation (RAG)** | Retrieves relevant passages from a knowledge base at query time and adds them to the prompt | Fresh or private data (knowledge cutoff, enterprise documents) without retraining |
| **Fine-tuning** | Further trains the model on a labeled dataset of examples (supervised fine-tuning on Agent Platform) | A specialized task, style, format or vocabulary that prompting cannot reach consistently |
| **Human in the loop (HITL)** | A person reviews, corrects or approves outputs before they are used, and their feedback improves the system | High-stakes or regulated decisions, edge cases, low-confidence outputs |

Choosing among them:

- **Data changes often or is confidential** → RAG or grounding, not fine-tuning. A fine-tuned model is frozen at its tuning data and must be tuned again when the data changes.
- **Answers must cite sources** → grounding (Google Search for public facts, enterprise data for internal facts).
- **The model must adopt a stable specialized behavior** (a house style, a classification scheme, domain jargon) and prompting is not enough → fine-tuning.
- **Errors have legal, financial, medical or safety consequences** → human in the loop, in addition to the technical fixes.
- Start with the lowest cost and effort: prompt engineering, then grounding or RAG, then fine-tuning.

> **Exam trap.** "The model doesn't know last week's product catalog" is solved by **RAG or grounding**, not by fine-tuning. Fine-tuning teaches *how* to answer; RAG and grounding supply *what* to answer from.

<!-- section: monitoring-evaluation | objectives: 3.1.3 -->
## Continuous monitoring and evaluation

A gen AI solution is not finished at launch: models, data and user behavior change. Google recommends treating it like any production system:

| Practice | Why it matters |
| --- | --- |
| **Versioning** | Pin the model version (and version prompts, tuning data and configurations) so you know exactly what produced an output and can roll back |
| **Model upgrades** | Gemini models have a lifecycle: each generally available version has a published retirement date (it can be extended, never moved earlier), and Google publishes recommended upgrades and migration guides. Plan upgrades, and re-evaluate the solution on the new version before switching |
| **Automatic upgrades** | Always moving to the newest model is convenient (improvements without changing code) but the behavior can change without warning; production systems that need stability pin a version and decide when they move |
| **Key performance indicators (KPIs)** | Track model quality (accuracy, groundedness, safety), system quality (latency, error rate, throughput) and business impact (adoption, time saved) against targets |
| **Performance tracking** | Measure quality continuously, for example with **Gemini Enterprise Agent Platform Evals** (formerly the Gen AI evaluation service), which scores outputs against criteria and rubrics and compares models or prompts |
| **Drift monitoring** | Detect when input data or output quality shifts away from what the system was built and tested on |
| **Security patches and updates** | Keep models, libraries, agents and infrastructure up to date to close vulnerabilities |
| **Agent Platform Feature Store** | Manages and serves the feature data (stored in BigQuery) used by ML models for training and online predictions, so training and serving use consistent values; its feature monitoring flags anomalies such as **feature drift** |

> **Exam tip.** If a question asks how to make sure a model update doesn't degrade a production assistant, the answer combines **versioning** (pin the current version) with **evaluation** of the new version against the same test set and KPIs before switching.

<!-- section: prompt-engineering | objectives: 3.2.1 -->
## Prompt engineering and why it matters

A **prompt** is the natural language request sent to a model: a question or instruction, plus optional context, examples or partial input for the model to continue. Google distinguishes:

- **Prompt design**: writing a prompt that produces the desired output.
- **Prompt engineering**: the **iterative** process of writing a prompt, evaluating the responses and revising the prompt until the output is reliably good.

The components of a prompt:

| Component | Role |
| --- | --- |
| **Task** (required) | The question or instruction |
| **System instructions** | Instructions given to the model before user input: persona, style, rules, topics to avoid |
| **Few-shot examples** | Sample input-output pairs that show the expected format, style and tone |
| **Contextual information** | Background material the model must use: a table, a policy, a document |

Why it is significant: prompt engineering changes the output **without training, without new infrastructure and at almost no cost**, it is accessible to non-developers (for example in Agent Studio or Google AI Studio), and it is the first lever to try before grounding or tuning. Google's recommended practices include giving clear and specific instructions, using system instructions, including few-shot examples, adding context, breaking down complex tasks, asking the model to explain its reasoning and experimenting with parameter values.

> **Exam trap.** **Prompt engineering** changes the text sent to the model; the model itself is unchanged. **Prompt tuning** is a parameter-efficient tuning technique that learns a small set of extra parameters (a "soft prompt") from training data. Only prompt engineering needs no training data.

<!-- section: prompting-techniques | objectives: 3.2.2 -->
## Prompting techniques and their use cases

| Technique | How it works | Use when |
| --- | --- | --- |
| **Zero-shot** | Only the instruction, no example | Simple, common tasks the model already does well (summarize, translate, classify into obvious categories) |
| **One-shot** | One example of input and expected output | The format matters and one example is enough to show it |
| **Few-shot** | Several examples (typically 2 to 5), varied and consistent | A specific format, label set or tone must be followed reliably; the model gets zero-shot answers almost right |
| **Role prompting** | Gives the model a persona ("You are a customer support agent for a bank…") | Control tone, vocabulary, point of view and level of detail |
| **Prompt chaining** | Splits a complex task into steps; each prompt's output becomes the next prompt's input | Multi-step workflows (extract → summarize → draft email), easier debugging of each step |

> **Exam tip.** The number in the name counts the **examples**, not the prompts: one-shot = one example, few-shot = several. If the scenario says "the output format is inconsistent", add examples (few-shot); if it says "the task is too complex for one prompt", chain prompts.

<!-- section: advanced-prompting | objectives: 3.2.3 -->
## Advanced prompting: chain-of-thought and ReAct

| Technique | How it works | Use when | Limit |
| --- | --- | --- | --- |
| **Chain-of-thought (CoT)** | Asks the model to reason step by step and show intermediate steps before the final answer ("Let's think step by step", or examples that include the reasoning) | Arithmetic, logic, multi-step reasoning, decisions that must be explained | Reasons only from the model's internal knowledge, so it can still hallucinate facts |
| **ReAct** (reason + act) | Interleaves **reasoning** ("I need the current order status") with **actions** (call a search engine, an API or a tool) and **observations** (the tool's result), in a loop until the task is done | Tasks that need up-to-date or external information, or that must act in other systems; the basis of many AI agents | More calls, more latency and cost; needs tools to be available |

ReAct was introduced by Google Research: because its reasoning is anchored to observations from external sources, it reduces the hallucinations that pure chain-of-thought can produce, and its traces are easy for people to inspect.

> **Exam trap.** Chain-of-thought improves **reasoning**; it does not give the model new information. When the task needs **external, current data or actions** (look up inventory, then book), the answer is **ReAct**.

<!-- section: key-points -->
## Key points

- Limitations: data dependency, knowledge cutoff, bias and fairness, hallucinations, edge cases. Outputs are probabilistic.
- Fixes: prompt engineering first; grounding and RAG for fresh, private or citable facts; fine-tuning for a specialized behavior; human in the loop for high stakes.
- After launch: versioning, planned model upgrades, KPIs, performance tracking with evaluation, drift monitoring, security patches, Feature Store for consistent feature data.
- Prompt engineering is iterative and changes no model weights; prompt tuning trains a soft prompt.
- Zero-, one-, few-shot = number of examples. Role prompting sets a persona. Prompt chaining splits a task.
- Chain-of-thought = step-by-step reasoning. ReAct = reasoning plus tool actions and observations.
