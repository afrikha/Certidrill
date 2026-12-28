A model repeats the errors, gaps and prejudices of its data. This task covers how to check quality, obtain labels, measure and reduce bias, handle rare classes, validate datasets for foundation models and clean records. Several AWS features named in the exam guide or older courses (SageMaker Clarify, SageMaker Ground Truth) are closed to new customers, so learn the concepts and formulas, and choose the approach that AWS documents today when an option describes a new design.

<!-- section: quality-validation | objectives: 1.3.1 -->
## Validating data quality

| Tool | Strength | Choose it when |
| --- | --- | --- |
| AWS Glue Data Quality on a Data Catalog table | Recommends rules, runs on a schedule | Tables at rest must be monitored |
| AWS Glue Data Quality in an ETL job (Evaluate Data Quality transform) | Fails the job or identifies the failing rows | Bad records must not reach the training set |
| AWS Glue DataBrew | Profile job (statistics, duplicates, correlations) and visual rulesets | Analysts work without code |
| Data Wrangler Data Quality and Insights Report | Missing values, outliers, target leakage, imbalance, quick model | A first diagnosis of an ML dataset |

Glue Data Quality rules are written in DQDL:

```text
Rules = [
    IsComplete "customer_id",
    IsUnique "customer_id",
    ColumnValues "age" between 18 and 110,
    Completeness "income" > 0.95,
    ColumnValues "label" in ["0", "1"],
    RowCount > avg(last(7)) * 0.8
]
```

The last rule is dynamic: it compares the current load with previous runs, and it works in ETL jobs only. Results go to Amazon CloudWatch and Amazon EventBridge, so a failed check can alert the team through Amazon SNS or stop a SageMaker pipeline before training.

> **Exam trap.** A Data Catalog evaluation reports a score on data already stored; it neither blocks a load nor lists the failing records. "Quarantine invalid rows and keep loading the others" needs row-level results in the ETL job.

> **Exam trap.** A DataBrew profile job describes the data and validates rulesets. It never changes the data: cleaning is done by a recipe job.

<!-- section: labeling | objectives: 1.3.2 -->
## Labeling and annotating data

SageMaker Ground Truth and Amazon A2I are closed to new customers. The principles of a labeling workflow remain in scope:

| Principle | What it means |
| --- | --- |
| Clear guidelines | Written definitions, examples and edge cases for each label |
| Several annotators per item | Reduces individual error; more annotators cost more |
| Annotation consolidation | Combine answers by vote or by weighting reliable annotators; average the most similar bounding boxes |
| Inter-annotator agreement | Low agreement (for example a low Cohen's kappa) signals ambiguous guidelines |
| Control items | Items with known answers measure annotator quality |
| Active learning | The model labels the confident cases; humans label the uncertain ones |
| Qualified, private workforce | Required for confidential, medical or legal data |

For a new design on AWS:

- **Human labels**: run a labeling tool in your own account or use a partner, with files in S3 and access limited by IAM.
- **Pre-labeling**: let Amazon Rekognition, Amazon Comprehend or an FM on Bedrock propose labels, then have people confirm the low-confidence ones, with an AWS Step Functions workflow that waits for the review.
- **Image classes for Amazon Rekognition Custom Labels**: label directly in its interface.

Labels for images are often delivered as a manifest in JSON Lines: one object per line, with an attribute ending in `-ref` that points to the S3 file. A SageMaker AI training job can read such an augmented manifest.

```json
{"image-ref": "s3://example-ml-raw/parts/0001.jpg", "defect": 1}
{"image-ref": "s3://example-ml-raw/parts/0002.jpg", "defect": 0}
```

> **Exam tip.** "Reduce labeling cost without losing quality" is active learning or model-assisted pre-labeling with human review of uncertain items. "Annotators disagree" is solved by better guidelines and consolidation, not by more data.

<!-- section: bias-sources | objectives: 1.3.3 -->
## Finding and reducing sources of bias

| Source | Example | Mitigation |
| --- | --- | --- |
| Selection or sampling bias | Only online customers are recorded | Collect from missing groups, stratified sampling |
| Measurement bias | One factory uses another sensor | Calibrate, standardize |
| Label (historical) bias | Past loan decisions were unfair | Review the labels, reweight |
| Representation bias | 5 % of images show dark skin | Targeted collection, augmentation |
| Order bias | The file is sorted by class or date | Shuffle before batching |
| Proxy variables | The postcode stands for ethnic origin | Remove or test the feature |

**Dataset splitting**, a frequent exam decision:

| Situation | Split |
| --- | --- |
| Independent rows, balanced classes | Random split with a fixed seed |
| Rare class or important subgroup | Stratified split: same proportions in each set |
| Several rows per customer, patient or device | Split by key (group): one entity in one set only |
| Time series, forecasting | Ordered by time: train on the past, test on the future, no shuffling across the cut |
| Small dataset | K-fold cross-validation |

Data Wrangler offers randomized, ordered, stratified and by-key splits. Shuffle training data between epochs so that batches don't all contain one class.

> **Exam trap.** A random split on time-dependent data, or on several records of the same patient, gives a flattering test score that production won't confirm. Read the stem for "per customer", "daily" or "forecast" before choosing the split.

<!-- section: bias-metrics | objectives: 1.3.3, 1.3.4 -->
## Pre-training bias metrics

These metrics look at data only, before any model exists. A **facet** is the attribute to examine (age group, Region); facet *a* is the favored group and facet *d* the disfavored group.

| Metric | Question | Reading |
| --- | --- | --- |
| Class Imbalance (CI) | Does one group have far fewer records? | From -1 to 1; 0 is balanced; positive means group *a* has more records |
| Difference in Proportions of Labels (DPL) | Does one group receive the positive label more often? | 0 is parity; positive means group *a* is favored |
| Kullback-Leibler (KL), Jensen-Shannon (JS) | How far apart are the label distributions? | 0 is identical |
| Kolmogorov-Smirnov (KS) | What is the largest gap for any label? | From 0 to 1 |
| Conditional Demographic Disparity (CDD) | Does the disparity remain inside subgroups? | Detects a misleading global average |

```python
import pandas as pd

df = pd.read_parquet("s3://example-ml-curated/loans/")
a = df[df["age_group"] == "35-60"]
d = df[df["age_group"] != "35-60"]

ci = (len(a) - len(d)) / (len(a) + len(d))
dpl = a["approved"].mean() - d["approved"].mean()
print({"CI": round(ci, 2), "DPL": round(dpl, 2)})
```

With 800 records in group *a* (400 approved) and 200 in group *d* (50 approved), CI is 0.60 and DPL is 0.50 - 0.25 = 0.25: group *d* is both under-represented and less often approved. More records for group *d* reduce CI. DPL also requires looking at how the labels were decided.

**Where to compute them.** SageMaker Clarify produced these metrics and is closed to new customers. AWS now documents computing the published formulas with pandas and scikit-learn in a SageMaker Processing step, and logging the results to MLflow on SageMaker AI. Bedrock evaluations assess FMs; they don't replace bias metrics on tabular data.

> **Exam trap.** The CI metric concerns the size of **groups**, not the balance of the **target**. A dataset with 50 % positive labels can have a CI of 0.9.

<!-- section: multimodal-bias | objectives: 1.3.4 -->
## Balancing numeric, text and image data

The metrics apply to any asset once you attach a facet to it.

| Asset | Facets to extract | How to obtain them | Rebalancing |
| --- | --- | --- | --- |
| Numeric or tabular | Age band, Region, income band | Existing columns, bins | Resample or reweight records |
| Text | Language, dialect, topic, length, gender mentioned | Amazon Comprehend, an FM classifier, source metadata | Collect more, translate, paraphrase, cap frequent sources |
| Images | Lighting, angle, background, camera, skin tone, object size | File metadata, Amazon Rekognition labels, human annotation | Targeted capture, augmentation, cap near-duplicates |

Procedure:

1. Write the facets and labels of every asset into one metadata table.
2. Compute CI and DPL per facet, and KL or JS between your data and the population expected in production.
3. Compare the modalities with each other: a balanced table joined to unbalanced images is still unbalanced.
4. Rebalance the weakest facet, then measure again. Later, evaluate the model per facet, not only overall.

Embeddings help when no attribute exists: cluster them to reveal sparse regions, and remove images or texts that are almost identical.

> **Exam trap.** Mirroring or rotating existing images adds variety of position, not of people, places or equipment. If a whole group is missing, collect new data.

<!-- section: class-imbalance | objectives: 1.3.5 -->
## Resolving class imbalance

Fraud, defects and rare diseases produce datasets in which 1 % of rows carry the class that matters.

| Technique | Data | Note |
| --- | --- | --- |
| Random oversampling | Any | Duplicates minority rows; risk of overfitting |
| Random undersampling | Any, large volume | Loses majority information |
| SMOTE | Numeric tables | Interpolates new minority points between neighbors |
| Class weights | Any | No change to the data; `scale_pos_weight` in XGBoost, a weighted loss in neural networks |
| Image augmentation | Images | Flip, crop, rotate, change brightness on the minority class, if the label stays true |
| Paraphrase, back-translation, FM-generated text | Text | Review samples; keep them out of the test set |
| Threshold adjustment | Any | Moves the trade-off between precision and recall without retraining |

Data Wrangler's **Balance data** transform offers random oversampling, random undersampling and SMOTE for a binary target. Its SMOTE also accepts tables with non-numeric columns, but it calculates the distances between rows on the numeric features only.

Order matters: split first, then resample the **training set only**. The validation and test sets keep the real proportions. Measure with precision, recall, F1 or the area under the precision-recall curve.

> **Exam trap.** A model that always answers "not fraud" reaches 99 % accuracy with 1 % fraud. When classes are imbalanced, an option that relies on accuracy is wrong.

> **Exam trap.** SMOTE interpolates numbers. Applied to raw pixels or token IDs it creates meaningless samples: use augmentation for images and paraphrases for text.

<!-- section: ai-data-integrity | objectives: 1.3.6 -->
## Validating training data for foundation models

A fine-tuning job fails on a badly formed file, and a well-formed file can still teach the wrong behavior. Check both.

| Check | What to verify |
| --- | --- |
| Structure | One valid JSON object per line, required fields present, UTF-8 |
| Conversation roles | Starts with `user`, ends with `assistant`, the turns alternate |
| Completeness | No empty prompt or response, no truncated answer |
| Length | Each record fits the token limit of the model |
| Pair quality | The response really answers the prompt; an LLM judge scores the pairs, humans review a sample |
| Consistency | No contradictory answers to the same prompt, one output format |
| Duplicates and contamination | No evaluation example in the training file |
| Safety and privacy | No toxic content, secrets or personal data |

```python
import json

errors = []
with open("train.jsonl", encoding="utf-8") as f:
    for n, line in enumerate(f, 1):
        try:
            messages = json.loads(line)["messages"]
        except (json.JSONDecodeError, KeyError):
            errors.append((n, "invalid record"))
            continue
        roles = [m["role"] for m in messages]
        expected = ["user", "assistant"] * (len(roles) // 2)
        if not roles or roles != expected:
            errors.append((n, "roles must alternate and end with assistant"))
        if any(not c.get("text", "x").strip() for m in messages for c in m["content"]):
            errors.append((n, "empty text"))
print(errors)
```

| Content to screen | Service |
| --- | --- |
| Toxic English text | Amazon Comprehend `DetectToxicContent` |
| Harmful text, denied topics, PII, prompt attacks | Bedrock Guardrails through the `ApplyGuardrail` API, without calling a model |
| Unsafe images and video | Amazon Rekognition content moderation |

Protect the dataset against **poisoning**: accept trusted sources only, restrict write access to the bucket, keep S3 Versioning on, and record the version or checksum used by each training job.

> **Exam trap.** `ApplyGuardrail` works on its own, so a guardrail can screen a dataset or a user input before any model is invoked. An option that calls an FM only to trigger the guardrail adds cost for nothing.

<!-- section: data-cleaning | objectives: 1.3.7 -->
## Cleaning data

**Outliers.** Decide first whether the value is an error (an age of 420) or a rare truth (a very large order, which may be the fraud you look for).

| Method | Suitable for |
| --- | --- |
| Z-score, more than 3 standard deviations | Roughly normal data |
| Interquartile range (IQR): outside Q1 - 1.5 × IQR and Q3 + 1.5 × IQR | Skewed data |
| Random Cut Forest, Isolation Forest | Several dimensions, streams |

Then clip to a bound, remove, mark as missing, or keep and use a robust scaler or a tree-based model.

**Missing values.**

| Situation | Treatment |
| --- | --- |
| Few rows affected, missing at random | Drop the rows |
| Column almost empty and not useful | Drop the column |
| Numeric, skewed or with outliers | Median |
| Numeric, symmetric | Mean |
| Categorical | Most frequent value, or an "unknown" category |
| Time series | Forward fill or interpolation, never a future value |
| Related columns explain the value | Model-based imputation (K-nearest neighbors, regression, Glue `FillMissingValues`) |
| The absence itself means something | Add an indicator column, then impute |

A code such as `-999` is a missing value: convert it before computing any statistic.

**Duplicates.** Exact copies: `dropDuplicates` in Spark, or a DataBrew step. The same event with another ingestion time: compare only its key. The same customer written differently: Glue FindMatches. Near-identical text or images: compare hashes or embeddings. Remove duplicates **before** splitting, otherwise a copy of a training row sits in the test set.

> **Exam trap.** "The data has extreme values" excludes mean imputation and min-max scaling: choose the median and a robust scaler. "Missing income is typical of one customer group" excludes dropping the rows, which would create bias: impute and add an indicator.

<!-- section: key-points -->
## Key points

- Glue Data Quality in the ETL job blocks or isolates bad rows; on the Data Catalog it monitors; DataBrew profiles and cleans visually; Data Wrangler's report shows leakage and imbalance.
- Labeling: clear guidelines, several annotators, consolidation, active learning. Ground Truth and A2I are closed to new customers.
- Split by time, by key or stratified according to the data; deduplicate before splitting; augment and resample the training set only.
- CI measures group size, DPL the difference in positive labels; compute them in code, since SageMaker Clarify is closed to new customers.
- For text and images, extract facets as metadata, then apply the same metrics.
- Imbalance: class weights, SMOTE for numeric tables, augmentation for images, paraphrase for text; judge with recall, precision, F1 or PR AUC.
- FM datasets: valid JSON Lines, alternating roles, no contamination, screened with Comprehend, Guardrails or Rekognition.
- Median and robust scaling with outliers; an indicator column when the absence is informative.
