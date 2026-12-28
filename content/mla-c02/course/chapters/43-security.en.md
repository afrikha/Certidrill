Security questions on this exam rarely ask "what is IAM". They describe a pipeline, a notebook, an endpoint or a generative AI application with one gap, and ask for the control that closes it with the least privilege and the least effort. This chapter follows an ML system from the pipeline that builds it to the prompt that reaches it: scanning, roles, artifacts, networks, credentials for foundation models (FMs), guardrails, audit evidence, and the errors these controls produce.

<!-- section: secure-pipelines | objectives: 4.3.1 -->
## Scanning code and images in the pipeline

An ML pipeline ships three things that can carry a vulnerability: your code, the open-source packages it installs, and the container image that runs it. **Amazon Inspector** covers all three.

| Requirement | Answer |
| --- | --- |
| Find flaws in first-party source code, dependencies and infrastructure as code in a GitHub or GitLab repository | Amazon Inspector **Code Security**, with a scan configuration that sets when and how often it runs |
| Scan images in Amazon ECR for operating system **and** programming language package vulnerabilities, and again when a new CVE is published | ECR **enhanced scanning** (Amazon Inspector) with **continuous** scanning |
| Check only operating system packages, on push or manually | ECR **basic scanning** |
| Fail the build **before** the image is deployed | The `InspectorScan` action in AWS CodePipeline with severity thresholds, or the Inspector plugins for Jenkins, TeamCity and GitHub Actions |
| Open a ticket or a notification when a finding appears | Amazon EventBridge rule on Amazon Inspector findings |

The `InspectorScan` action has two modes, `SourceCodeScan` and `ECRImageScan`. It generates a software bill of materials (SBOM) and fails the action when the number of findings goes over `CriticalThreshold`, `HighThreshold`, `MediumThreshold` or `LowThreshold`. Placed between the build and deploy stages, it is a **gate**; ECR scanning alone only reports.

Complete the pipeline with these habits:

- Turn on ECR **tag immutability**, so that a scanned tag can't be overwritten with another image, and deploy by image digest.
- Keep secrets out of buildspec files: CodeBuild shows plaintext environment variables in its console. Map them with `env/secrets-manager` or `env/parameter-store`.
- Give the pipeline its own service role, and a separate role for each target account.

> **Exam trap.** The exam guide names Amazon CodeGuru. **CodeGuru Reviewer** has accepted no new repository associations since November 7, 2025. For a new project, AWS points to Amazon Inspector Code Security or Amazon Q Developer code reviews.

<!-- section: roles-and-policies | objectives: 4.3.3 -->
## IAM roles for people, jobs and applications

Three kinds of identity meet in an ML system. Keep them apart.

| Identity | Needs | Typical mistake |
| --- | --- | --- |
| **Person** (data scientist, MLOps engineer) | Federated access through IAM Identity Center; permission to create jobs and to **pass** approved roles | Long-lived IAM user keys in a notebook |
| **SageMaker AI execution role** (notebook, training, processing, model) | Trust policy for `sagemaker.amazonaws.com`; read input, write output, pull the image, write logs | `AmazonSageMakerFullAccess` left in production |
| **Application** (Lambda function, container) | `sagemaker:InvokeEndpoint` on one endpoint, or `bedrock:InvokeModel` on one model | Sharing the training role |

A user who starts a job hands a role to the service. This requires `iam:PassRole`, which must be limited to named roles: a user who can pass any role can run code with the permissions of the most powerful one.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PassOnlyTheTrainingRole",
      "Effect": "Allow",
      "Action": "iam:PassRole",
      "Resource": "arn:aws:iam::111122223333:role/churn-training-role",
      "Condition": {
        "StringEquals": { "iam:PassedToService": "sagemaker.amazonaws.com" }
      }
    },
    {
      "Sid": "TrainOnlyWithNetworkIsolation",
      "Effect": "Allow",
      "Action": "sagemaker:CreateTrainingJob",
      "Resource": "*",
      "Condition": {
        "Bool": { "sagemaker:NetworkIsolation": "true" }
      }
    }
  ]
}
```

SageMaker AI **condition keys** turn a security standard into a rule that users can't skip:

| Condition key | Enforces |
| --- | --- |
| `sagemaker:VpcSubnets`, `sagemaker:VpcSecurityGroupIds` | Jobs run only in approved subnets and security groups (add a `Null` condition, so that omitting the VPC fails) |
| `sagemaker:NetworkIsolation` | Containers have no network access |
| `sagemaker:VolumeKmsKeyArn` | Storage volumes use the approved KMS key |
| `sagemaker:DirectInternetAccess`, `sagemaker:RootAccess` | Notebook instances without internet or root access |
| `sagemaker:InstanceTypes` | Approved instance types only |

To reach least privilege for an existing role, run the workload with a broader policy, then use **IAM Access Analyzer policy generation**: it reads up to 90 days of CloudTrail events and drafts a policy with the actions really used. Add `iam:PassRole` by hand, because CloudTrail doesn't track it.

> **Exam trap.** Amazon SageMaker **Role Manager** is closed to new customers. AWS documents the replacement: IAM roles, IAM Identity Center permission sets, IAM Access Analyzer, and role definitions in AWS CloudFormation or the AWS CDK.

<!-- section: artifact-access | objectives: 4.3.2 -->
## Least privilege on ML artifacts

Artifacts are the datasets, features, images, model files, model packages, prompts and logs. Whoever can write to a model artifact controls what production runs, so **write** access deserves as much attention as read access.

| Artifact | Control |
| --- | --- |
| Training data and model files in Amazon S3 | `s3:GetObject` on the input prefix, `s3:PutObject` on the output prefix only; Block Public Access; bucket policy limited to the VPC endpoint |
| Tables in the data lake | AWS Lake Formation permissions by table, column and row |
| Container images | ECR repository policy; pull-only for execution roles |
| Model versions | Model Registry: the training role registers a version, another role **approves** it |
| Everything encrypted with a KMS key | The key policy **and** the IAM policy decide who can decrypt |

Scope the S3 and ECR statements of an execution role to one prefix and one repository. `ecr:GetAuthorizationToken` and the `logs` and `cloudwatch` actions stay on `*`.

**Cross-account deployment** (train in one account, deploy in another) needs three resource policies, on the **model package group**, the **ECR repository** and the **S3 bucket**, plus a **customer managed KMS key** for the training output. The AWS managed key `aws/s3` can't be shared: its key policy can't be edited.

> **Exam tip.** "The deployment account gets AccessDenied, but the bucket policy is correct" points to the KMS key: `aws/s3` was used, or the key policy omits the other account.

<!-- section: network-isolation | objectives: 4.3.6 -->
## VPCs, subnets and security groups

By default, SageMaker AI training and inference containers **can reach the internet**. Choose the level of isolation from the requirement:

| Requirement | Configuration |
| --- | --- |
| The container reads a database or a file system in your VPC | `VpcConfig` (subnets and security group IDs) on the training job or the model |
| The container must make **no** outbound call at all, not even to Amazon S3 | `EnableNetworkIsolation` = `True` |
| No calls from the container, and S3 downloads through your VPC | Both together |
| Studio without internet access | Domain in **VPC only** mode, private subnets, VPC endpoints |
| Notebook instance without internet access | VPC, and direct internet access disabled |
| An application in a private subnet calls an endpoint or an FM without the internet | Interface endpoint (AWS PrivateLink) for `sagemaker.runtime` or `bedrock-runtime` |

With **network isolation**, SageMaker AI still downloads the data and uploads the model with the execution role, outside the container. The container itself gets no AWS credentials. It is required for AWS Marketplace algorithms and models.

**Building the private VPC**

- **Private subnets**, without a route to an internet gateway. Allow at least 2 private IP addresses for each training instance, or 5 with an Elastic Fabric Adapter (EFA).
- **Gateway endpoint** for Amazon S3, associated with the route tables, with an endpoint policy limited to your buckets.
- **Interface endpoints** for the other services: `sagemaker.api`, `sagemaker.runtime`, `sts`, `logs`, and `ecr.api` with `ecr.dkr` where your own compute pulls images. With private DNS enabled, the code doesn't change.
- **NAT gateway** only when a job needs a resource with no VPC endpoint, such as a public package index.
- **Security groups**: distributed training needs a rule that allows inbound traffic from **the same security group**. Studio in VPC only mode needs TCP 2049 (NFS) to Amazon EFS and TCP 8192–65535 inside the group.

Amazon Bedrock has one interface endpoint per API family:

| Endpoint suffix | Calls |
| --- | --- |
| `bedrock-runtime` | `InvokeModel`, `Converse`, `ApplyGuardrail` |
| `bedrock` | Control plane: guardrails, custom models, logging configuration |
| `bedrock-agent-runtime` | `Retrieve` and `RetrieveAndGenerate` on knowledge bases |
| `bedrock-agent` | Creation and synchronization of knowledge bases |

Amazon Bedrock AgentCore Runtime can also attach to your VPC: network interfaces in your subnets, filtered by your security groups, let an agent reach private databases and APIs.

Creating an interface endpoint doesn't close the public path. To accept only private calls, add `aws:SourceVpc` or `aws:SourceVpce` conditions to the IAM policies of the callers. The endpoint policy limits what can be done **through** the endpoint.

> **Exam trap.** A security group is **stateful** and has allow rules only. To **deny** a range explicitly, use a network ACL, which is stateless: return traffic needs its own rule.

<!-- section: fm-credentials | objectives: 4.3.8 -->
## Choosing credentials to call foundation models

| Credential | Lifetime | Use it for |
| --- | --- | --- |
| **IAM role** (temporary credentials, SigV4) | Session, renewed by the SDK | **Default choice** for applications on AWS compute, and for federated users |
| **Short-term Amazon Bedrock API key** | 12 hours or the length of the session, whichever is shorter | Tools or HTTP clients that need a bearer token, including in production |
| **Long-term Amazon Bedrock API key** | Until the expiration that you configure | Exploration only |

A **short-term key** inherits the permissions of the IAM principal that generated it and works only in the Region where it was generated. A **long-term key** creates an IAM user with attached policies: it is a static secret. Clients send either one in the `Authorization: Bearer` header or in the `AWS_BEARER_TOKEN_BEDROCK` environment variable. For long-running applications, the AWS token generator library returns a cached key or a new one before each request.

Governance of keys:

| Goal | Control |
| --- | --- |
| Forbid the creation of long-term keys | Deny `iam:CreateServiceSpecificCredential` |
| Limit their age | Condition `iam:ServiceSpecificCredentialAgeDays` |
| Forbid the **use** of keys | Deny `bedrock:CallWithBearerToken` and `bedrock-mantle:CallWithBearerToken`; the `bearerTokenType` condition key separates `SHORT_TERM` from `LONG_TERM` |
| Respond to a leaked long-term key | Deactivate, reset or delete it |
| Respond to a leaked short-term key | Invalidate the session, or deny `CallWithBearerToken` to the identity that generated it |

You can't prevent the generation of short-term keys, nor revoke one alone; you can only block their use.

**Who calls whom, for agents.** Inbound calls to AgentCore Runtime are authenticated with IAM (SigV4) or with OAuth 2.0 tokens (JWT) from your identity provider. For outbound calls to third-party tools, **AgentCore Identity** stores the OAuth clients and API keys, so the agent code holds no secret. For external users of a SageMaker AI endpoint, put Amazon API Gateway with an authorizer in front of it: callers of `InvokeEndpoint` need IAM credentials.

> **Exam tip.** An application on Lambda, Amazon ECS or Amazon EC2 that calls Amazon Bedrock never needs an API key. "Most secure" or "no long-term credentials" means the IAM role of the compute resource.

<!-- section: guardrails-policies | objectives: 4.3.9 -->
## Safeguards with Amazon Bedrock Guardrails

A guardrail evaluates the prompt **and** the response. Match each policy to the risk:

| Requirement | Guardrail policy |
| --- | --- |
| Block hate, insults, sexual content, violence, misconduct | **Content filters**, with a strength for each category |
| Block jailbreaks and prompt injection | **Prompt attack** filter |
| Refuse a subject, such as investment advice | **Denied topics** |
| Block competitor names or profanity | **Word filters** |
| Block or **mask** personal data (PII) or an internal ID format | **Sensitive information filters** (built-in types and regex) |
| Block answers that the retrieved documents don't support, or that miss the question | **Contextual grounding checks** (grounding and relevance thresholds) |
| Verify answers against formal business rules, with an explanation | **Automated Reasoning checks** |

Points that decide questions:

- **Block or mask.** Masking replaces the value with its type, such as `{EMAIL}`. It exists only for sensitive information filters. *Detect* mode takes no action and reports in the trace: use it to tune a guardrail before enforcement.
- **Cost.** A blocked prompt is charged for the guardrail evaluation, not for the model inference.
- **Any model.** The `ApplyGuardrail` API evaluates text without calling an FM. Use it for a model on a SageMaker AI endpoint, or to check a question before retrieval in a RAG application.
- **Input tags.** With `InvokeModel`, the prompt attack filter works only on user text enclosed in guardrail input tags. With `Converse`, a `guardContent` block limits the evaluation to that block.
- **Blind spots.** Sensitive information filters don't evaluate tool call arguments or tool results, and the prompt attack filter doesn't evaluate tool results. Check that text yourself, for example with `ApplyGuardrail`.
- **Versions.** Publish a numbered version for production; the working draft changes with each edit.

**Making a guardrail mandatory**

| Scope | Mechanism |
| --- | --- |
| One role or application | IAM policy that denies `bedrock:InvokeModel` and `bedrock:InvokeModelWithResponseStream` unless `bedrock:GuardrailIdentifier` has the expected value |
| All calls of one account in a Region | Account-level enforcement of a guardrail version |
| Many accounts | **Amazon Bedrock policy** in AWS Organizations that names a guardrail version of the management account |

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "DenyInferenceWithoutTheGuardrail",
      "Effect": "Deny",
      "Action": [
        "bedrock:InvokeModel",
        "bedrock:InvokeModelWithResponseStream"
      ],
      "Resource": "arn:aws:bedrock:us-east-1::foundation-model/*",
      "Condition": {
        "StringNotEquals": {
          "bedrock:GuardrailIdentifier": "arn:aws:bedrock:us-east-1:111122223333:guardrail/abc123def456:1"
        }
      }
    }
  ]
}
```

The same permissions govern `Converse` and `ConverseStream`. Callers also need `bedrock:ApplyGuardrail` on the guardrail.

> **Exam trap.** A sentence in the system prompt ("never reveal personal data") is not an enforced control: the model can ignore it. When a policy must hold for every response, choose a guardrail.

<!-- section: sensitive-data | objectives: 4.3.9, 4.3.7 -->
## Protecting sensitive data at rest and in transit

| Requirement | Answer |
| --- | --- |
| Find personal data in S3 buckets before training or indexing | **Amazon Macie** |
| Redact PII in text documents before training | **Amazon Comprehend** PII detection: an asynchronous job for redaction |
| Mask PII in prompts and responses at run time | Guardrails sensitive information filters |
| Encrypt model artifacts and job output with your own key | `OutputDataConfig.KmsKeyId` |
| Encrypt the training volume with your own key | `ResourceConfig.VolumeKmsKeyId` |
| Encrypt traffic **between training nodes** | `EnableInterContainerTrafficEncryption` |
| Keep requests in one geography | A **geographic** cross-Region inference profile, not a global one |

SageMaker AI encrypts artifacts and output by default; a customer managed key adds control of the key policy, sharing across accounts and an audit trail. Encryption between nodes needs UDP 500 and protocol ESP (50) inside the security group. It can lengthen distributed training and has no effect on a single instance.

Amazon Bedrock doesn't share prompts or responses with model providers. Retention by AWS for abuse detection depends on the model; the data retention mode `none` blocks the models that require retention.

> **Exam trap.** A fine-tuned model can repeat its training data. Redact **before** training: masking responses afterward reduces the exposure, but the data stays in the model.

<!-- section: threats | objectives: 4.3.7 -->
## Risks specific to ML and AI, and their mitigations

| Risk | What happens | Mitigation |
| --- | --- | --- |
| **Data poisoning** | Altered training data or documents change the behavior of the model | Restricted write access, S3 Versioning, data validation, lineage |
| **Direct prompt injection, jailbreak** | A user overrides the instructions | Prompt attack filter, input validation, separate system prompt |
| **Indirect prompt injection** | A retrieved page or tool result carries instructions | Treat retrieved text as untrusted, evaluate it, limit the tools of the agent |
| **Excessive agency** | An agent performs an action that it shouldn't | Least privilege role, **Policy in AgentCore** on the gateway, human approval for sensitive actions |
| **Sensitive information disclosure** | The answer reveals another user's data | Filter retrieval by user permissions, PII masking, session isolation |
| **Insecure output handling** | Generated SQL or HTML is run as is | Validate and escape the output, read-only database role |
| **Model theft or extraction** | Artifacts are copied, or the endpoint is queried at scale | IAM, KMS, private endpoints, API throttling, CloudTrail |
| **Malicious model or package** | A serialized file or a library runs code when loaded | Trusted sources, private registry, scanning, network isolation |
| **Cost abuse** | Unlimited calls consume tokens | Quotas and throttling per client, limit on output tokens, budgets and alarms |

**Policy in AgentCore** intercepts the calls that pass through AgentCore Gateway and evaluates them against policies written in Cedar, outside the code of the agent. The decision is deterministic and can use the identity of the user and the input parameters, for example "refund only under 500". AgentCore Runtime gives each session its own microVM, but your backend must keep the link between a user and a session ID.

> **Exam tip.** Under the shared responsibility model, AWS secures the infrastructure of Amazon Bedrock. Preventing prompt injection is the job of the **customer**, like SQL injection with Amazon RDS.

<!-- section: audit-compliance | objectives: 4.3.4 -->
## Monitoring, auditing and compliance evidence

| Question from the auditor | Source |
| --- | --- |
| **Who** called which API, when, from where | **AWS CloudTrail** |
| **What** was the configuration, and is it compliant | **AWS Config** |
| What did users ask, and what did the model answer | Amazon Bedrock **model invocation logging** |
| What did the container print; latency and errors | Amazon CloudWatch Logs and metrics |
| Which network flows were accepted or rejected | **VPC Flow Logs** |

**CloudTrail.** Event history keeps 90 days of management events; for longer retention, create a trail to Amazon S3, with log file validation to prove that nothing changed. The split between event types matters:

| Logged by default (management events) | Data events, to enable at extra cost |
| --- | --- |
| `CreateTrainingJob`, `CreateModel`, `CreateEndpoint` | `InvokeEndpoint`, `InvokeEndpointAsync` (`AWS::SageMaker::Endpoint`) |
| Bedrock `InvokeModel`, `Converse` and their streaming versions | `Retrieve`, `RetrieveAndGenerate` (`AWS::Bedrock::KnowledgeBase`) |
| | `ApplyGuardrail` (`AWS::Bedrock::Guardrail`) |

**Model invocation logging** is **disabled by default**. You enable it in each Region, toward CloudWatch Logs or an S3 bucket in the same account and Region. It covers the `bedrock-runtime` endpoint and stores full prompts and responses. Content blocked by a guardrail appears there in **plain text**, so encrypt the logs and restrict access to them.

**AWS Config** managed rules check ML resources continuously:

- `sagemaker-notebook-no-direct-internet-access`, `sagemaker-notebook-instance-root-access-check`
- `sagemaker-domain-in-vpc`, `sagemaker-model-in-vpc`, `sagemaker-model-isolation-enabled`
- `sagemaker-endpoint-configuration-kms-key-configured`
- `ecr-private-image-scanning-enabled`, `ecr-private-tag-immutability-enabled`

A noncompliant resource can trigger **remediation** through an AWS Systems Manager Automation document. **Conformance packs** group rules: AWS provides sample templates for SageMaker AI and for Amazon Bedrock.

When several Studio users share an execution role, CloudTrail shows only the role. Give each user profile its own role, or, in Studio Classic, turn on `sourceIdentity` propagation.

> **Exam trap.** AWS Config **detects** after creation. To **prevent** a noncompliant job, use IAM condition keys or a service control policy (SCP). CloudTrail Lake is closed to new customers: query a trail in Amazon S3 with Amazon Athena.

<!-- section: troubleshoot-security | objectives: 4.3.5 -->
## Troubleshooting security issues

Start from the error message: it names the **principal**, the **action** and often the **policy type**. Then look for the event in CloudTrail (`errorCode`, `sourceIPAddress`, `userIdentity`). An explicit deny always wins, wherever it is.

| Symptom | Probable cause | Fix |
| --- | --- | --- |
| `not authorized to perform: iam:PassRole` when a user creates a job | The **user** can't pass the execution role | Allow `iam:PassRole` on that role |
| The job starts, then fails to read Amazon S3 with AccessDenied | The **execution role** lacks S3 or KMS permissions, or a bucket or endpoint policy denies | Add `s3:GetObject`, `s3:ListBucket`, `kms:Decrypt`; review the resource policies |
| The job in a VPC **times out** on Amazon S3 | No gateway endpoint, or its route table isn't associated with the subnet | Add the endpoint and the association |
| Code in the container can't call any API | Network isolation is on | Use the input channels, or turn it off with a VPC configuration |
| Distributed training hangs at startup | The security group doesn't allow traffic from itself | Add the self-referencing rule |
| `pip install` fails in a private subnet | No route to the package index | AWS CodeArtifact, packages in the image, or a NAT gateway |
| Bedrock AccessDenied with an inference profile only | The policy names the profile but not the FM in each destination Region | Allow both ARNs |
| First call to a third-party model is denied | Missing `aws-marketplace` subscription permissions, or subscription in progress | Grant `aws-marketplace:Subscribe` and `aws-marketplace:ViewSubscriptions`, retry after some minutes |
| Calls fail after a VPC endpoint is added | The policy tests `aws:SourceIp`, which is absent from requests through a VPC endpoint | Test `aws:SourceVpc` or `aws:SourceVpce` |
| Bedrock calls fail after a guardrail is enforced | The caller lacks `bedrock:ApplyGuardrail`, or omits the guardrail in the request | Grant the action, or pass the guardrail ID and version |

Two reflexes save time. **AccessDenied** is a question of permissions; a **timeout** is a question of network (route, security group, DNS). And always ask **which identity** made the failing call: the user, the execution role or the application.

> **Exam tip.** To find out whether a security group or a network ACL drops the traffic, read the `REJECT` records of VPC Flow Logs. CloudTrail doesn't show packets.

<!-- section: key-points -->
## Key points

- Amazon Inspector scans code, dependencies and images; the `InspectorScan` action blocks a pipeline. CodeGuru Reviewer is not an option for new repositories.
- The execution role does the work, the user needs `iam:PassRole`, and condition keys enforce VPC, isolation and encryption.
- Cross-account deployment: model package group, ECR and S3 policies, and a customer managed KMS key.
- `VpcConfig` gives access to your VPC; network isolation removes all access. Amazon S3 uses a gateway endpoint, SageMaker AI and Bedrock use interface endpoints.
- IAM role first, short-term Bedrock API key when a bearer token is needed, long-term key for exploration only.
- Guardrails: one policy per risk, masking for PII only, `ApplyGuardrail` for any model, IAM or AWS Organizations to make it mandatory.
- CloudTrail says who, AWS Config says whether it is compliant, model invocation logging says what was asked; `InvokeEndpoint` is a data event.
- AccessDenied means permissions, a timeout means network.
