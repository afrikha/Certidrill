Evaluation questions give a goal ("missing a fraud costs more than a false alert", "answers must come only from the documents") and ask for the metric, the tool or the test that proves it. This chapter covers traditional metrics, generative AI evaluation, RAG metrics, experiment tracking, drift and safe comparison in production. SageMaker Clarify, Model Monitor, Debugger, Ground Truth and Augmented AI (A2I) no longer accept new customers, so the replacements documented by AWS appear here as the answers.

<!-- section: ml-metrics | objectives: 2.3.6 -->
## Metrics for traditional ML

| Metric | Formula or meaning | Use it when |
| --- | --- | --- |
| Accuracy | Correct predictions / all predictions | Classes are balanced |
| Precision | TP / (TP + FP) | False positives are costly (blocking good customers) |
| Recall | TP / (TP + FN) | False negatives are costly (fraud, disease) |
| F1 | Harmonic mean of precision and recall | Both matter, classes are imbalanced |
| ROC AUC | Ranking quality over all thresholds | Comparing classifiers without a fixed threshold |
| PR AUC | Precision and recall over all thresholds | The positive class is rare |
| RMSE | Root of the mean squared error | Large errors must weigh more |
| MAE | Mean absolute error | Robust to outliers, same unit as the target |
| R² | Share of variance explained | Overall fit of a regression |

Example: 80 frauds detected, 20 missed, 40 false alerts. Precision = 80 / 120 = 67%. Recall = 80 / 100 = 80%. Lowering the decision threshold raises recall and usually lowers precision; no retraining is needed.

Evaluation method matters as much as the metric:

- Keep a **test set** that is never used for tuning.
- Use **k-fold cross-validation** on small datasets, stratified when classes are imbalanced.
- Split time series **by date**: a random split lets the future leak into training.
- Look at metrics **per segment** (region, age group, product), because a good average can hide a weak group.

> **Exam trap.** "Reduce the number of missed cases" means recall. "Reduce the number of legitimate transactions declined" means precision. Accuracy is almost never the answer on imbalanced data.

<!-- section: experiments | objectives: 2.3.1 -->
## Reproducible experiments

**Amazon SageMaker AI with MLflow** records parameters, metrics, artifacts and traces, and compares runs. Two forms exist:

| Form | Characteristics |
| --- | --- |
| MLflow Apps | Serverless, no server to size |
| MLflow Tracking Servers | You choose a size (small, medium, large) for the team; billed while running |

Artifacts are stored in your S3 bucket. Models registered in MLflow can be synchronized with SageMaker Model Registry (an option to enable): **MLflow answers "which run gave this result?", Model Registry answers "which version is approved for deployment?"**.

To reproduce a result, record the dataset version (S3 object version or snapshot), code commit, image version, hyperparameters and random seed. In automatic model tuning, a fixed random seed makes random search and Hyperband reproduce the same hyperparameter configurations.

For generative AI, the same rule applies to other objects:

- **Amazon Bedrock Prompt Management** stores the prompt, its variables, the model and the inference parameters. The draft can change; a **version** is an immutable snapshot to deploy. Variants compare alternatives side by side.
- **Amazon Bedrock evaluations** run the same prompt dataset against each candidate and store the results in S3.
- MLflow tracing records the steps of a GenAI application or agent: prompts, retrievals, tool calls, latency.

> **Exam tip.** Change one element per run (model, prompt, chunking or temperature) against a fixed dataset. If two elements change together, the comparison doesn't tell which one caused the difference.

<!-- section: convergence | objectives: 2.3.5 -->
## Debugging model convergence

| Observation | Probable cause | Action |
| --- | --- | --- |
| Loss oscillates or becomes NaN | Learning rate too high, exploding gradients, bad data | Lower the rate, clip gradients, check inputs |
| Loss flat from the start | Learning rate too low, vanishing gradients, features not scaled | Raise the rate, change activation or initialization, normalize |
| Training loss falls, validation loss rises | Overfitting | Early stopping, regularization |
| Both losses plateau at a high value | Underfitting | More capacity, better features |
| Loss improves but GPU utilization is low | Input bottleneck | Faster input mode, more data loader workers |

Tools for new projects, in place of SageMaker Debugger:

- **MLflow**: loss curves, parameters, comparison of runs.
- **TensorBoard on SageMaker AI**: histograms of gradients, weights and activations.
- **Amazon CloudWatch**: training job logs, metrics published by the job, CPU, GPU and memory utilization, alarms.
- **Framework profilers** (PyTorch or TensorFlow) with TensorBoard: time spent in each operation.

> **Exam trap.** To see *why* a deep network doesn't converge (vanishing gradients in a layer), use TensorBoard. To compare the results of twenty runs, use MLflow. To see that a GPU sits idle, use CloudWatch.

<!-- section: explainability | objectives: 2.3.4 -->
## Explaining model output

**SHAP** values attribute a prediction to each feature, from the Shapley value of game theory:

- **Local** explanation: why this customer was refused.
- **Global** explanation: the mean absolute SHAP value of each feature over the dataset.

SageMaker Clarify used SHAP internally. For new projects, AWS points to the open-source SHAP library, run in a SageMaker Pipelines processing step with the results logged to MLflow. Other methods: coefficients of a linear model, feature importance of trees, partial dependence plots.

**Bias metrics** can be computed with pandas and scikit-learn from published formulas:

| Moment | Metric | Question |
| --- | --- | --- |
| Before training | Class imbalance (CI) | Is one group under-represented? |
| Before training | Difference in proportions of labels (DPL) | Does one group receive more positive labels? |
| After training | Disparate impact (DI) | Ratio of the positive prediction rates between groups |

For a foundation model, explanation takes other forms: **citations** from a knowledge base, agent **traces**, and the explanations that a judge model writes for its scores. The reasoning text of an LLM isn't proof of how it reached its answer.

> **Exam trap.** SHAP explains what influenced the model, not what causes the outcome in the real world. Amazon Bedrock evaluations assess foundation models; they don't compute SHAP values or DPL on a tabular model.

<!-- section: nlp-metrics | objectives: 2.3.8 -->
## Metrics for generated text

| Metric | Measures | Typical use | Weakness |
| --- | --- | --- | --- |
| BLEU | N-gram overlap, oriented to precision | Machine translation | Penalizes a correct paraphrase |
| ROUGE | N-gram or sequence overlap, oriented to recall | Summarization | Ignores meaning |
| BERTScore | Similarity of contextual token embeddings | Paraphrase, summarization | Doesn't verify facts |
| Semantic similarity | Cosine similarity of sentence embeddings | Question answering, duplicate detection | Two contradictory sentences can score high |
| Exact match, F1 on words | Same words as the reference | Short factual answers, extraction | Strict on wording |
| Perplexity | How well a model predicts a text; lower is better | Language model training | Doesn't measure usefulness |

BLEU, ROUGE and BERTScore need a **reference text**. ROUGE-1 counts single words, ROUGE-2 word pairs, ROUGE-L the longest common subsequence.

> **Exam trap.** "The generated summaries use other words than the reference but have the same meaning" means BERTScore. ROUGE would score them low. None of these metrics detects a hallucination by itself: use faithfulness for that.

<!-- section: genai-evaluation | objectives: 2.3.9, 2.3.7, 2.3.6 -->
## Evaluating generative AI

| Method in Amazon Bedrock evaluations | Best for | Limits |
| --- | --- | --- |
| Automatic (programmatic) | Fast, repeatable scores for accuracy, robustness and toxicity | Task types are fixed; accuracy needs reference answers |
| LLM-as-a-judge | Quality at scale: correctness, completeness, helpfulness, coherence, faithfulness, harmfulness, refusal; custom metrics | The judge can be biased; check it against human scores |
| Human workers | Tone, brand voice, expert judgment, sensitive topics | Slow and costly |

Details to remember:

- In automatic jobs, **robustness** measures how much the answer changes when the prompt is slightly altered: lower is better. A low **toxicity** score is also better.
- An LLM-as-a-judge job has a **generator** model and an **evaluator** model. The evaluator returns a score and an explanation. You can supply responses produced outside Bedrock.
- A **custom metric** holds your own judging instructions and rating scale, for example compliance with a style guide.
- Human jobs compare up to **two models**. Rating methods include thumbs up or down, a Likert scale, choice buttons and ranking.

Known biases of a judge model are the preference for longer answers, for the first answer shown, and for its own model family. Reduce them with precise criteria, a different model as the judge, a changed answer order, and a sample reviewed by humans.

For **bias in generated content**, use stereotyping and harmfulness metrics, and send the same prompt with only the demographic attribute changed. Amazon Bedrock Guardrails filter content at run time; they don't replace an evaluation.

**Human evaluation** needs written instructions, several workers per item, a measure of their agreement and randomized, blind answers. Use it to calibrate the automated judge, then review only samples, low-confidence cases or high-risk cases.

> **Exam tip.** Thousands of open answers to assess quickly, without reference texts: LLM-as-a-judge. Brand tone that only the marketing team can judge: human evaluation. Known labels: programmatic metrics.

<!-- section: rag-evaluation | objectives: 2.3.10 -->
## Measuring RAG quality

Evaluate retrieval and generation separately, or the cause of a bad answer stays unknown.

| Bedrock RAG evaluation | Metrics |
| --- | --- |
| **Retrieve only** | Context relevance; context coverage (needs reference answers) |
| **Retrieve and generate** | Correctness, completeness, helpfulness, logical coherence, faithfulness, citation precision, citation coverage, harmfulness, stereotyping, refusal |

Diagnosis from the scores:

| Scores | Problem | Fix |
| --- | --- | --- |
| Low context relevance | Noise in the retrieved chunks | Metadata filters, reranking, fewer results |
| Low context coverage | Needed information isn't retrieved | Chunking, hybrid search, more candidates, missing documents |
| Good retrieval, low faithfulness | The model invents beyond the context | Stricter prompt, lower temperature, contextual grounding check in Guardrails |
| Good faithfulness, low correctness | The sources are wrong or obsolete | Clean and synchronize the data source |

You can also evaluate a RAG system hosted outside Bedrock by supplying its responses. For retrieval alone, with labeled relevant passages, classic metrics apply: recall@k (was the passage found in the first k?), precision@k and mean reciprocal rank (how high was the first good one?).

In production, monitor the retrieval scores, the rate of "no answer" responses, user feedback, latency and the freshness of the index. Run the same evaluation dataset again after any change of model, prompt, chunking or data.

> **Exam trap.** Faithfulness compares the answer with the **retrieved text**; correctness compares it with the **truth**. An answer can be faithful to an outdated document and still be wrong.

<!-- section: baselines-drift | objectives: 2.3.2 -->
## Baselines and drift detection

A baseline is the reference: statistics of the training data, and the model's performance at deployment time. A simple rule or the previous model is also a baseline for quality.

| Drift | What changes | Detection | Labels needed |
| --- | --- | --- | --- |
| Data drift | Distribution of the inputs | Compare current features with the baseline (PSI, Kolmogorov-Smirnov test) | No |
| Concept drift | Relationship between inputs and target | Model quality falls while inputs may look the same | Yes |
| Prediction drift | Distribution of the outputs | Compare prediction distributions | No |
| Bias drift | Fairness between groups | Bias metrics over time | Usually |

For new customers, AWS documents an open-source approach in place of Model Monitor: endpoint **Data Capture** to S3, **Evidently AI** reports logged in MLflow, schedules with Amazon EventBridge, alerts through CloudWatch and Amazon SNS. A drift alert starts an investigation, then retraining on recent data if quality is affected.

> **Exam trap.** Fraudsters change their methods: the same inputs now mean something else, so it's concept drift. A new country brings customers of a different age: it's data drift. Without ground truth labels, concept drift can't be confirmed.

<!-- section: shadow-ab | objectives: 2.3.3 -->
## Shadow variant or production variants

| Point | Shadow test | A/B test with production variants |
| --- | --- | --- |
| Traffic | The new model receives a **copy** of requests | Each request goes to **one** variant, by weight |
| User sees the new model's answer | No | Yes, for its share of traffic |
| Measures | Latency, errors, predictions compared offline | Business effect (clicks, conversions) too |
| Risk | None for users | Limited to the share of traffic |
| Cost | Extra instances that serve no user | Each variant has its own instances, and all of them serve users |

With production variants, `TargetVariant` in `InvokeEndpoint` forces one variant for a request, and `UpdateEndpointWeightsAndCapacities` changes the weights without interrupting the endpoint. Two variants with weights 9 and 1 receive 90% and 10% of requests.

Shadow tests don't support serverless or asynchronous inference, nor multi-model and multi-container endpoints. A **canary** deployment is different again: a small share of traffic goes to the new fleet, then all of it if the CloudWatch alarms stay quiet. It validates a release; it doesn't compare business results.

> **Exam trap.** "Test with real production traffic **without affecting users**" means a shadow variant. "Find out which model brings more sales" means an A/B test, because users must see the answers.

<!-- section: key-points -->
## Key points

- Precision limits false positives, recall limits false negatives; avoid accuracy on imbalanced data.
- MLflow tracks runs, Model Registry tracks approved versions, Prompt Management versions prompts.
- TensorBoard shows gradients; CloudWatch shows resource use.
- SHAP explains tabular predictions; Bedrock evaluations assess foundation models.
- BLEU for translation, ROUGE for summaries, BERTScore for meaning, LLM-as-a-judge for open answers at scale.
- Context relevance and coverage judge retrieval; faithfulness judges hallucination.
- Data drift is seen without labels; concept drift needs them.
- Shadow has no effect on users; A/B measures it.
