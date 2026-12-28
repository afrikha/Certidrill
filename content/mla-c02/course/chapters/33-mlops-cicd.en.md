An ML pipeline versions more than code: data, model, prompt, agent and index all change, and each needs its own test, approval and way back. Exam stems ask which service detects the change, which gate blocks a bad version, and how to return to the previous one with the least effort. Keep two pipelines apart in your mind: the one that **builds** a model (SageMaker Pipelines) and the one that **delivers** it (AWS CodePipeline).

<!-- section: deployment-strategies | objectives: 3.3.1 -->
## Deployment strategies and automatic rollback

SageMaker AI deployment guardrails apply to real-time and asynchronous endpoints, through `DeploymentConfig` in `UpdateEndpoint`.

| Strategy | Behavior | Choose it when |
| --- | --- | --- |
| Blue/green, all at once | All traffic moves to a new fleet, then a baking period | Simple update, extra capacity is acceptable |
| Blue/green, canary | A small share first (at most 50% of the new fleet), then the rest | Limit the impact of a bad version |
| Blue/green, linear | Equal steps, with a baking period after each | Most gradual validation |
| Rolling | Replaces batches of 5% to 50% of the fleet | Large GPU fleets, where a second full fleet is unavailable or too expensive |

Automatic rollback requires **CloudWatch alarms** in `AutoRollbackConfiguration`, for example on `Invocation5XXErrors` and `ModelLatency`. If one goes off during a baking period, all traffic returns to the old fleet. Without an alarm there is no automatic rollback, whatever the strategy.

```json
{
  "BlueGreenUpdatePolicy": {
    "TrafficRoutingConfiguration": {
      "Type": "CANARY",
      "CanarySize": { "Type": "CAPACITY_PERCENT", "Value": 10 },
      "WaitIntervalInSeconds": 600
    },
    "TerminationWaitInSeconds": 600
  },
  "AutoRollbackConfiguration": { "Alarms": [{ "AlarmName": "endpoint-5xx" }] }
}
```

> **Exam trap.** AWS CodeDeploy does canary and linear deployments for **Lambda and Amazon ECS**, and also deploys to EC2 and on-premises servers. It doesn't deploy SageMaker AI endpoints: guardrails do.

A canary answers "is the new version healthy?". A shadow test answers "how would it behave?" without returning its responses to users. An A/B test answers "which one gives the better business result?".

<!-- section: code-services | objectives: 3.3.2 -->
## Code services: configure and troubleshoot

| Service | Role | Point to remember |
| --- | --- | --- |
| CodeConnections | Link to GitHub, GitLab or Bitbucket | Formerly CodeStar Connections |
| CodeCommit | Git repository in AWS | Accepts new customers again |
| CodeBuild | Runs `buildspec.yml`: tests, image builds | Billed per build, no server |
| CodeDeploy | Deploys to EC2, Lambda, ECS | Hooks and alarms for rollback |
| CodePipeline | Chains source, build, approval and deploy | Stage conditions and rollback on V2 pipelines |

| Symptom | Cause and fix |
| --- | --- |
| A connection created by CLI or CloudFormation never works | It stays `PENDING` until someone completes the authorization in the console |
| CodeBuild: "Cannot connect to the Docker daemon" | Enable **privileged mode** to build images |
| CodeBuild can't pull its image | Permissions on the ECR repository for the service role |
| Build queued with `INSUFFICIENT_SUBNET` | The VPC CIDR block uses a reserved IP address: the first four and the last address of each subnet aren't available |
| A variable is lost between commands | `version: 0.2` in the buildspec |
| Access denied on a parameter | `ssm:GetParameters` on the CodeBuild service role |
| The build needs Git history | Full clone output (`CODEBUILD_CLONE_REF`), with connection permission on the CodeBuild role |
| Pipeline fails to read or write artifacts | CodePipeline service role on the artifact bucket and its KMS key |
| A push to S3 or ECR doesn't start the pipeline | Missing EventBridge rule |

CodePipeline V2 can roll a stage back to an earlier successful execution, manually or automatically on failure. The source stage can't be rolled back. A CloudWatch alarm rule attached to a stage's success condition can roll it back after deployment. Use a **manual approval** action when a person must decide.

<!-- section: training-inference-jobs | objectives: 3.3.3 -->
## Training and inference jobs in a pipeline

SageMaker Pipelines describes a directed acyclic graph of steps: processing, training, tuning, model registration, transform, condition, Lambda, callback and others.

| Need | Feature |
| --- | --- |
| Don't rerun unchanged steps | Step caching (off by default; set a timeout) |
| Rerun only the failed or changed part | Selective execution, on top of a reference execution |
| Survive capacity errors and throttling | Retry policy on the step |
| Register only if the metric passes | `ConditionStep` on an evaluation report |
| Wait for an external system | Callback step (Amazon SQS message and token) |
| Test the pipeline without paying for jobs | Local mode |
| Cheaper training that can be interrupted | Managed Spot, with `MaxWaitTimeInSeconds` larger than `MaxRuntimeInSeconds`, and checkpoints in S3 |
| Less waiting between similar training jobs | Warm pools (`KeepAlivePeriodInSeconds`), billed while warm |

Batch transform assigns whole objects to instances: with one large file, only one instance works. Split the input into several files to use more. The data processing options can join each input record to its prediction.

Choose SageMaker Pipelines for ML steps with lineage, **Step Functions** for workflows across many AWS services, and Amazon MWAA when the team already runs Apache Airflow.

<!-- section: testing | objectives: 3.3.4 -->
## Automated tests in the pipeline

| Level | Traditional ML | Generative AI |
| --- | --- | --- |
| Unit, on each commit | Feature code, data transformations | Tools, output parsers, prompt template rendering |
| Data | Schema, missing values, ranges (AWS Glue Data Quality) | Chunk count, metadata present, no failed document |
| Model | Metric on a holdout set, against a threshold **and** the current version | Evaluation job on a golden dataset |
| Integration | Call to a staging endpoint | End-to-end question, tool call, citation |
| Safety | Bias and explainability checks | Guardrail tests, prompt injection cases |
| Load | Latency and errors at the expected peak | Time to first token, throttling |

A test that only produces a report isn't a gate: CodeBuild must return a non-zero exit code, or a `ConditionStep` must stop the pipeline. Run cheap checks first and expensive evaluations last.

<!-- section: retraining | objectives: 3.3.5 -->
## Retraining

| Trigger | Implementation |
| --- | --- |
| Fixed calendar | EventBridge schedule that starts the SageMaker pipeline |
| New labeled data arrives | S3 "Object Created" event, EventBridge rule, pipeline as the target |
| Drift or falling accuracy | CloudWatch alarm on a drift metric, EventBridge, pipeline |
| A person decides | Manual start with parameters |

EventBridge can target a SageMaker pipeline directly, with no Lambda function in between. S3 sends events to EventBridge only after you enable it on the bucket. The retrained model must beat the current one on the same recent test set before registration: retraining on bad data also produces a new version.

> **Exam trap.** Drift is a reason to **start** the pipeline, not to deploy. An answer that sends the retrained model straight to production skips evaluation and approval.

<!-- section: model-versions | objectives: 3.3.6 -->
## Model versions for repeatability and audits

| Question asked by an auditor | Tool |
| --- | --- |
| Which version is approved, by whom, and where is it deployed? | SageMaker Model Registry |
| Which parameters and metrics did each run have? | MLflow on SageMaker AI |
| Which data and job produced this model? | SageMaker ML Lineage |
| Intended use, risk, limits? | Model card |

A **model group** holds numbered model package versions. The `ModelApprovalStatus` goes from `PendingManualApproval` to `Approved` or `Rejected`. The change emits an EventBridge event, which starts the delivery pipeline: this is the standard link between the two pipelines. Rejecting the version in production lets the pipeline redeploy the latest approved one.

MLflow tracks experiments and traces. Its models reach the Model Registry automatically only if you turn that option on. For repeatability, record the code commit, the image digest, the dataset version, the hyperparameters and the random seed with each version.

<!-- section: prompt-management | objectives: 3.3.7 -->
## Manage prompts as versioned assets

Amazon Bedrock Prompt Management stores the prompt text, its `{{variables}}`, the model and its inference parameters.

- The **draft** is editable; `CreatePromptVersion` creates an **immutable** numbered version.
- Compare variants side by side before you create the version.
- At inference, pass the ARN of the prompt version as `modelId`: the application changes prompt without a new build.
- Roll back by pointing to the earlier version number. Keep that number in configuration (for example AWS AppConfig or Parameter Store), not in code.

In Bedrock Flows, `InvokeFlow` calls an **alias** that points to an immutable flow version: move the alias to release or to roll back.

<!-- section: ai-testing | objectives: 3.3.9 -->
## Test prompts and models

| Expected output | Test |
| --- | --- |
| Valid JSON, required field, forbidden term | Deterministic assertion: cheap, exact, runs on each commit |
| One known answer | Programmatic evaluation (accuracy, robustness, toxicity) |
| Open answer, tone, helpfulness | Bedrock evaluation with a **judge model** |
| Subjective or high-risk quality | Human workers on a sample |
| RAG answer | RAG evaluation: retrieve-only, or retrieve-and-generate |

Keep a golden dataset under version control: typical questions, edge cases, past incidents, and questions that must be refused. Run it at every change of prompt, model, parameter or index. Model output varies, so set thresholds on aggregate scores rather than comparing texts exactly.

> **Exam tip.** Retrieve-only scores tell you whether to fix the index; low faithfulness with good retrieval tells you to fix the prompt or the model.

<!-- section: agent-deployment | objectives: 3.3.8 -->
## Agent pipelines and versions

Every update of an AgentCore Runtime creates an **immutable version**. Endpoints decide who sees it:

- `DEFAULT` always follows the latest version, so production shouldn't use it.
- A named endpoint, such as `prod`, stays on its version until you call `UpdateAgentRuntimeEndpoint`. Rolling back means pointing it to the previous version.

A pipeline therefore runs: build the image, push it to Amazon ECR, update the runtime (new version), evaluate it through a test endpoint, then move `prod`. Sessions already running keep the old code until they end.

For changes without new code, AgentCore configuration bundles store immutable sets of prompt, model and tool descriptions. AgentCore Gateway can split traffic between two variants for an A/B test, with each session staying on one variant.

<!-- section: fm-versioning | objectives: 3.3.10 -->
## Fine-tuned foundation models

1. New training data lands in S3; EventBridge starts a Step Functions workflow.
2. `CreateModelCustomizationJob` runs, with the `.sync` integration.
3. The result is evaluated against the base model and the current custom model.
4. The version is recorded with its dataset, base model and hyperparameters.
5. It's deployed (Provisioned Throughput, or on-demand deployment where the base model supports it).
6. The model ARN in configuration changes; the previous deployment stays until the new one is validated.

Each job creates a **new** custom model; nothing is overwritten. Tie the version to its base model: when a base model reaches its legacy stage, plan a new fine-tuning on a current one. Delete old Provisioned Throughput after the switch, since it's billed even when unused.

<!-- section: rag-refresh | objectives: 3.3.11 -->
## Refresh cycles of knowledge bases

| Need | Orchestration |
| --- | --- |
| Documents change a few times a day | S3 event, EventBridge, Lambda or Step Functions, `StartIngestionJob` |
| Nightly refresh | EventBridge Scheduler, `StartIngestionJob` |
| One urgent document | Direct ingestion with `IngestKnowledgeBaseDocuments` |
| New embedding model or new chunking | Build a second index or data source, evaluate, switch, then delete the old one |

`StartIngestionJob` is asynchronous. The workflow must poll `GetIngestionJob`, read the statistics (failed documents included), run a RAG evaluation and raise an alert on failure. If many files arrive together, group the events in a queue instead of starting one job per file.

> **Exam trap.** A knowledge base doesn't refresh itself because a file landed in S3. "Answers still use the old policy" usually means that no ingestion job ran after the upload.

<!-- section: key-points -->
## Key points

- Guardrails deploy endpoints; without a CloudWatch alarm, there's no automatic rollback.
- Rolling updates save capacity; canary limits impact; shadow never answers users.
- `PENDING` connection: finish it in the console. Docker in CodeBuild: privileged mode.
- Approval in the Model Registry emits the event that starts delivery.
- Retraining is followed by evaluation and approval, never by direct deployment.
- Prompts, flows and agents all follow one pattern: immutable versions and a movable pointer.
- The AgentCore `DEFAULT` endpoint follows the latest version; use a named endpoint for production.
- New embedding model: new index, full re-embedding, then switch.
