Once the approach is chosen, the exam tests how to train or customize the model correctly: which container and input mode, which tuning strategy, how to shorten a job, how to read the loss curves, and which customization technique matches the available data. Most stems give a symptom or a constraint ("training loss is low, validation loss rises", "the job must cost less and can be interrupted") and ask for one precise setting.

<!-- section: built-in-algorithms | objectives: 2.2.1 -->
## Built-in algorithms in practice

A built-in algorithm needs three things: data in Amazon S3 in a supported format, the algorithm image for your Region, and hyperparameters. No training code is written.

| Point | What to know |
| --- | --- |
| XGBoost input | CSV, libsvm, Parquet or recordIO-protobuf. For CSV training, the target is the **first column**, without a header; for inference, the column is absent |
| XGBoost modes | Built-in algorithm, or framework mode with your own script |
| Image tag | Pin a version; don't use `latest` |
| File mode (default) | The full dataset is copied to the instance before training starts |
| Fast File mode | Files are streamed from S3 on demand but look local: faster start, less disk |
| Pipe mode | Streams through a named pipe; the algorithm must support it |

XGBoost hyperparameters the exam likes:

| Hyperparameter | Default | Effect |
| --- | --- | --- |
| `num_round` | Required | Number of boosting rounds |
| `max_depth` | 6 | Deeper trees fit more and overfit more |
| `eta` | 0.3 | Smaller step: more robust, needs more rounds |
| `gamma`, `min_child_weight` | 0, 1 | Higher values make the model more conservative |
| `subsample`, `colsample_bytree` | 1, 1 | Below 1, each tree sees part of the rows or columns: less overfitting |
| `alpha`, `lambda` | 0, 1 | L1 and L2 regularization |
| `scale_pos_weight` | 1 | For imbalance: number of negatives divided by number of positives |
| `early_stopping_rounds` | None | Stops when the validation metric stops improving |

> **Exam tip.** With 9,800 legitimate and 200 fraudulent rows, a first value for `scale_pos_weight` is 9,800 / 200 = 49. Accuracy would be 98% for a model that never predicts fraud, so tune on recall, F1 or the area under the precision-recall curve.

<!-- section: script-mode | objectives: 2.2.2 -->
## Script mode with managed framework images

Script mode runs your own training script in an AWS-maintained framework image (PyTorch, TensorFlow, Hugging Face, scikit-learn, XGBoost). In the current SageMaker Python SDK (v3), the class is `ModelTrainer`; the `Estimator` classes belong to earlier versions.

```python
from sagemaker.train import ModelTrainer
from sagemaker.train.configs import Compute, InputData, SourceCode

trainer = ModelTrainer(
    training_image=image,
    source_code=SourceCode(source_dir="./src", entry_script="train.py"),
    compute=Compute(instance_type="ml.g5.2xlarge", instance_count=1),
    hyperparameters={"epochs": 10, "batch-size": 64},
    role=role,
)
trainer.train(input_data_config=[
    InputData(channel_name="train", data_source="s3://example-bucket/train/")
])
```

- Extra Python packages go in a `requirements.txt` in the source directory. A custom image isn't needed for that.
- Each input channel appears under `/opt/ml/input/data/`, followed by the channel name.
- The script saves the final model in `/opt/ml/model`; SageMaker AI packs it as `model.tar.gz` in S3. Checkpoints go to `/opt/ml/checkpoints`.
- Build a container only for system libraries, another language or an unsupported framework. Push it to Amazon ECR; the SageMaker training toolkit makes it compatible.

> **Exam trap.** "The team has a PyTorch script and wants the least effort to train it on SageMaker AI" means script mode. A built-in algorithm would replace their code; a custom container would add maintenance.

<!-- section: hyperparameters | objectives: 2.2.7 -->
## Epochs, steps, batch size and learning rate

- **Epoch**: one full pass over the training data.
- **Batch size**: number of samples processed before the weights are updated.
- **Step** (iteration): one weight update. Steps per epoch = samples / global batch size: 5,000 samples with a batch of 500 give 10 steps per epoch, and 10 epochs give 100 steps.
- **Global batch size** in distributed training = batch per GPU × number of GPUs.

| Change | Usual effect |
| --- | --- |
| More epochs | Better fit, then overfitting; cost grows in proportion |
| Larger batch | Faster epochs, smoother gradients, more GPU memory; fewer updates per epoch |
| Smaller batch | Noisy gradients, which may generalize better; slower epochs |
| Learning rate too high | Loss oscillates or diverges |
| Learning rate too low | Loss falls very slowly or stalls |
| Warmup steps | The rate rises gradually: a more stable start |

When the global batch grows because GPUs are added, the learning rate is usually raised too, with a warmup. If a GPU runs out of memory, reduce the batch per GPU first, then use gradient accumulation or mixed precision.

In Amazon Bedrock fine-tuning, the customer sets a few hyperparameters that depend on the base model, such as `epochCount`, `learningRate`, `learningRateWarmupSteps` and sometimes `batchSize`. Training is charged by tokens processed, so doubling the epochs doubles that cost. AWS advises starting with the defaults: small datasets generally need more epochs, large ones fewer.

<!-- section: tuning | objectives: 2.2.3 -->
## Automatic model tuning

Automatic model tuning (AMT) launches training jobs with different hyperparameters and keeps the best value of an **objective metric**. Use a validation metric, not a training one.

| Strategy | How it works | Choose it when |
| --- | --- | --- |
| Grid | Every combination, categorical values only | Few combinations, exhaustive and reproducible search |
| Random | Independent random combinations | Many jobs in parallel are needed |
| Bayesian | Each choice learns from earlier jobs | Few, expensive jobs; run a limited number in parallel |
| Hyperband | Stops weak jobs and moves resources to promising ones | Long iterative training that publishes a metric at each epoch |

- **Scaling**: use logarithmic scaling for a range that spans several orders of magnitude, such as a learning rate from 0.0001 to 0.1. Reverse logarithmic is for ranges close to 1.
- **Early stopping** `Auto` stops a job whose objective is worse than the median of the previous jobs at the same epoch. Hyperband has its own mechanism, so leave it `Off`.
- **Warm start** reuses up to five earlier tuning jobs. `IDENTICAL_DATA_AND_ALGORITHM` keeps the same data and algorithm while ranges can change; `TRANSFER_LEARNING` accepts new data or a new algorithm version.
- Tune the few hyperparameters that matter, on ranges that are not too wide. AMT accepts up to 30 at once, but the search gets harder with each one.

> **Exam trap.** Bayesian optimization is sequential by nature: running all its jobs in parallel removes what it learns. For maximum parallelism, choose random search. For large deep learning jobs in the least time, choose Hyperband.

<!-- section: training-time | objectives: 2.2.4 -->
## Reducing training time and cost

| Situation | Solution |
| --- | --- |
| Validation loss has stopped improving | Early stopping |
| The model fits on one GPU, the dataset is large | **Data parallelism**: a copy of the model per GPU, each with part of the data |
| The model doesn't fit in one GPU's memory | **Model parallelism** or sharded data parallelism (FSDP) |
| GPUs wait for data | Fast File mode, Amazon FSx for Lustre, more data loader workers, fewer and larger files |
| Interruptible job, lowest cost | Managed Spot Training with checkpoints |
| Many short jobs in a row, slow startup | Warm pools (`KeepAlivePeriodInSeconds`, up to 3,600; billed while kept) |
| Weeks of training on many nodes, automatic recovery from hardware faults | SageMaker HyperPod |

The SageMaker AI distributed data parallelism library optimizes the `AllReduce` and `AllGather` exchanges between GPUs of supported instance types. When synchronization dominates, use fewer, larger instances with Elastic Fabric Adapter (EFA). Before adding instances, check GPU utilization: when it is low, the bottleneck is the input pipeline.

For Managed Spot Training, set `EnableManagedSpotTraining` and make `MaxWaitTimeInSeconds` larger than `MaxRuntimeInSeconds`. The saving can reach 90%. Without checkpoints in S3, an interrupted job starts again from zero.

> **Exam trap.** Data parallelism doesn't solve "the model is too large for GPU memory": each GPU still holds a full copy. Spot doesn't switch to On-Demand when capacity is missing: the job waits until the maximum wait time.

<!-- section: fitting | objectives: 2.2.5, 2.2.6 -->
## Overfitting, underfitting, forgetting and ensembles

| Symptom | Diagnosis | Remedies |
| --- | --- | --- |
| Low training error, high validation error | Overfitting (high variance) | More or augmented data, L1/L2, dropout, early stopping, simpler model, fewer features |
| High training error and high validation error | Underfitting (high bias) | More complex model, better features, longer training, less regularization |
| Excellent offline, poor in production from day one | Data leakage or training-serving skew | Check features and splits, use the same transformations |
| After fine-tuning, the new task improves but general abilities drop | **Catastrophic forgetting** | LoRA, lower learning rate, fewer epochs, mix in general examples, test the old capabilities |

L1 regularization can push weights to zero, which selects features; L2 shrinks them without removing them. LoRA reduces forgetting because the base weights stay frozen, but it doesn't remove the risk: keep a regression test of the abilities that must survive.

**Combining models** improves results when their errors differ:

| Technique | Principle | Main effect |
| --- | --- | --- |
| Bagging (random forest) | Models trained in parallel on resampled data, then averaged | Lower variance |
| Boosting (XGBoost) | Models trained in sequence, each correcting the previous ones | Lower bias |
| Stacking | A meta-model learns from the predictions of different models | Best use of diverse models |
| Voting or averaging | Simple combination of outputs | Easy, robust |

SageMaker Autopilot's ensembling mode stacks several AutoGluon base models. An ensemble costs more to serve and is harder to explain, so it loses when the stem requires very low latency or interpretability.

<!-- section: customization | objectives: 2.2.8 -->
## Customizing a foundation model

Go from the cheapest technique to the most expensive one, and stop when the evaluation passes.

1. **Prompt engineering**: clear instructions, role, output format, delimiters, few-shot examples, step-by-step reasoning for complex problems. Amazon Bedrock Prompt Management stores versions, and Bedrock prompt optimization rewrites a prompt for a given model.
2. **RAG** if knowledge is missing.
3. **Fine-tuning or distillation** if behavior or cost is still wrong.

| Data available | Technique |
| --- | --- |
| Prompts with ideal answers | Supervised fine-tuning (SFT) |
| Prompts with a chosen and a rejected answer | DPO, no separate reward model |
| Prompts plus code that verifies the answer (math, code, facts) | RFT with verifiable rewards (RLVR) |
| Prompts plus a subjective quality judged by an LLM | RFT with AI feedback (RLAIF) |
| Prompts only, and a strong teacher model | Distillation |
| Raw domain text | Domain adaptation on SageMaker AI |

**LoRA or full fine-tuning.** LoRA trains small adapters: lower cost, quality often close to full fine-tuning, and several adapters can share one base model. Full fine-tuning changes all weights: it suits a large domain shift with a large, clean dataset. Main LoRA settings are rank, alpha and dropout; a higher rank gives more capacity, memory use and overfitting risk.

**Where to run it.** Amazon Bedrock and SageMaker AI serverless customization need no instance choice. SageMaker training jobs let you choose instances and scripts. HyperPod suits long runs on persistent clusters.

Bedrock training data is JSON Lines in S3. A few hundred clean, consistent examples beat thousands of noisy ones. For reinforcement fine-tuning, AWS suggests starting with 100 to 200 examples; if rewards stay at 0%, run SFT first.

> **Exam trap.** If the base model already gives good answers with three examples in the prompt, few-shot prompting is the least-effort solution. Fine-tuning is justified when the long prompt costs too much at high volume or the behavior remains inconsistent.

<!-- section: retrieval-optimization | objectives: 2.2.9 -->
## Optimizing retrieval components and embeddings

| Symptom | Component to change |
| --- | --- |
| Right document, but the passage lacks context | Hierarchical chunking (child matched, parent returned) or more overlap |
| Chunks mix several topics | Semantic chunking or smaller chunks |
| Exact codes and names are missed | Hybrid search |
| Right passage retrieved, but ranked low | Reranker model on a larger candidate set |
| Results from the wrong year, product or customer | Metadata filters |
| Multi-part question partly answered | Query decomposition |
| Tables and charts ignored | A foundation model as the parser, instead of the default text-only parser |
| Specialized vocabulary or another language poorly matched | Another embedding model, multilingual or fine-tuned on the domain |

**Embedding model choice**: language, modality (text or multimodal), maximum input length, dimensions. Titan Text Embeddings V2 returns 1,024 dimensions by default, or 512 or 256. Fewer dimensions, or binary vectors, reduce storage and latency for some loss of accuracy.

Queries and documents must use the **same embedding model and dimensions**. Changing the model means embedding the whole corpus again and building a new index. Change one component at a time, and compare each version on the same question set.

> **Exam trap.** Increasing the number of retrieved chunks raises recall, but also cost, latency and noise. Retrieving more candidates and then **reranking** them keeps only the best few for the prompt.

<!-- section: key-points -->
## Key points

- Script mode reuses your code in a managed image; `requirements.txt` adds packages; a custom container is the last resort.
- Steps per epoch = samples / global batch size.
- Bayesian for few expensive jobs, random for parallelism, Hyperband for long iterative training, grid for small categorical spaces.
- Data parallelism for large data, model parallelism for large models.
- Spot training needs checkpoints; warm pools are billed.
- Overfitting: regularize or add data. Underfitting: add capacity. Forgetting: LoRA, lower learning rate, regression tests.
- SFT needs ideal answers, DPO preferences, RFT a reward, distillation a teacher.
- A new embedding model requires a full re-index.
