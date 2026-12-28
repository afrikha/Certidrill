Security questions describe a pipeline, a notebook, an endpoint or a generative AI application with one gap, and ask for the control that closes it. This chapter goes from the pipeline to the prompt: scanning, roles, artifacts, networks, credentials for foundation models (FMs), guardrails, audit and troubleshooting.

<!-- section: secure-pipelines | objectives: 4.3.1 -->
## Scanning code and images in the pipeline

**Amazon Inspector** scans the code, the open-source packages and the container images of an ML pipeline.

| Requirement | Answer |
| --- | --- |
| Find flaws in first-party source code, dependencies and infrastructure as code in a GitHub or GitLab repository | Amazon Inspector **Code Security**, with a scan configuration that sets when and how often it runs |
| Scan images in Amazon ECR for operating system **and** programming language package vulnerabilities, and again when a new CVE is published | ECR **enhanced scanning** (Amazon Inspector) with **continuous** scanning |
| Check only operating system packages, on push or manually | ECR **basic scanning** |
| Fail the build **before** the image is deployed | The `InspectorScan` action in AWS CodePipeline with severity thresholds, or the Inspector plugins for Jenkins, TeamCity and GitHub Actions |

The `InspectorScan` action has two modes, `SourceCodeScan` and `ECRImageScan`. It fails when the number of findings goes over a threshold (`CriticalThreshold`, `HighThreshold`...). Placed before the deploy stage, it is a **gate**; ECR scanning alone only reports.

Also:

- Turn on ECR **tag immutability**, so that a scanned tag can't be overwritten.
- Keep secrets out of buildspec files: CodeBuild shows plaintext environment variables in its console. Map them with `env/secrets-manager` or `env/parameter-store`.

> **Exam trap.** The exam guide names Amazon CodeGuru. **CodeGuru Reviewer** has accepted no new repository associations since November 7, 2025. For a new project, choose Amazon Inspector Code Security.

<!-- section: roles-and-policies | objectives: 4.3.3 -->
## IAM roles for people, jobs and applications

| Identity | Needs | Typical mistake |
| --- | --- | --- |
| **Person** (data scientist, MLOps engineer) | Federated access through IAM Identity Center; permission to create jobs and to **pass** approved roles | Long-lived IAM user keys in a notebook |
| **SageMaker AI execution role** (notebook, training, processing, model) | Trust policy for `sagemaker.amazonaws.com`; read input, write output, pull the image, write logs | `AmazonSageMakerFullAccess` left in production |
| **Application** (Lambda function, container) | `sagemaker:InvokeEndpoint` on one endpoint, or `bedrock:InvokeModel` on one model | Sharing the training role |

A user who starts a job hands a role to the service, which requires `iam:PassRole`. Limit it to named roles: a user who can pass any role can use the permissions of the most powerful one. Creating a resource **with tags** also requires `sagemaker:AddTags`.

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

SageMaker AI **condition keys** enforce a standard when the resource is created:

| Condition key | Enforces |
| --- | --- |
| `sagemaker:VpcSubnets`, `sagemaker:VpcSecurityGroupIds` | Jobs run only in approved subnets and security groups (add a `Null` condition, so that omitting the VPC fails) |
| `sagemaker:NetworkIsolation` | Containers have no network access |
| `sagemaker:ModelApprovalStatus` | Who can set a model version to `Approved` in the Model Registry |
| `sagemaker:VolumeKmsKeyArn` | Storage volumes use the approved KMS key |
| `sagemaker:DirectInternetAccess`, `sagemaker:RootAccess` | Notebook instances without internet or root access |

To reach least privilege from a broad policy, use **IAM Access Analyzer policy generation**: it reads up to 90 days of CloudTrail events and drafts a policy with the actions really used. Add `iam:PassRole` by hand, because CloudTrail doesn't track it.

> **Exam trap.** Amazon SageMaker **Role Manager** is closed to new customers. The replacement: IAM roles defined in AWS CloudFormation or the AWS CDK, IAM Identity Center and IAM Access Analyzer.

<!-- section: artifact-access | objectives: 4.3.2 -->
## Least privilege on ML artifacts

Whoever can write to a model artifact controls what production runs: **write** access matters too.

| Artifact | Control |
| --- | --- |
| Training data and model files in Amazon S3 | `s3:GetObject` on the input prefix, `s3:PutObject` on the output prefix only; Block Public Access; bucket policy limited to the VPC endpoint |
| Tables in the data lake | AWS Lake Formation permissions by table, column and row |
| Container images | ECR repository policy; pull-only for execution roles |
| Model versions | Model Registry: the training role registers a version, another role **approves** it |
| Everything encrypted with a KMS key | The key policy **and** the IAM policy decide who can decrypt |

**Cross-account deployment** (train in one account, deploy in another) needs three resource policies, on the **model package group**, the **ECR repository** and the **S3 bucket**, plus a **customer managed KMS key** for the training output. The AWS managed key `aws/s3` can't be shared: its key policy can't be edited.

> **Exam tip.** "The deployment account gets AccessDenied, but the bucket policy is correct" points to the KMS key: `aws/s3` was used, or the key policy omits the other account.

<!-- section: network-isolation | objectives: 4.3.6 -->
## VPCs, subnets and security groups

By default, SageMaker AI training and inference containers **can reach the internet**. Choose the level of isolation from the requirement:

| Requirement | Configuration |
| --- | --- |
| The container reads a database or a file system in your VPC | `VpcConfig` (subnets and security group IDs) on the training job or the model |
| The container must make **no** outbound call at all, not even to Amazon S3 | `EnableNetworkIsolation` = `True` |
| Studio without internet access | Domain in **VPC only** mode, private subnets, VPC endpoints |
| Notebook instance without internet access | VPC, and direct internet access disabled |
| An application in a private subnet calls an endpoint or an FM without the internet | Interface endpoint (AWS PrivateLink) for `sagemaker.runtime` or `bedrock-runtime` |

With **network isolation**, SageMaker AI still downloads the data and uploads the model with the execution role, outside the container. The container itself gets no AWS credentials. With a VPC configuration, downloads go through your VPC. Isolation is required for AWS Marketplace algorithms and models.

**Building the private VPC**

- **Private subnets**, with at least 2 free IP addresses for each training instance (5 with an Elastic Fabric Adapter).
- **Gateway endpoint** for Amazon S3, associated with the route tables, with an endpoint policy limited to your buckets.
- **Interface endpoints** for the other services: `sagemaker.api`, `sagemaker.runtime`, `sts`, `logs`. With private DNS enabled, the code doesn't change.
- **NAT gateway** only when a job needs a resource with no VPC endpoint, such as a public package index.
- **Security groups**: distributed training needs a rule that allows inbound traffic from **the same security group**. Studio in VPC only mode needs TCP 2049 (NFS) to Amazon EFS and TCP 8192–65535 inside the group.

Amazon Bedrock has one interface endpoint per API family: `bedrock-runtime` for inference, `bedrock` for the control plane, `bedrock-agent-runtime` to query knowledge bases, `bedrock-agent` to manage them. AgentCore Runtime can also attach to your VPC, to reach private databases and APIs.

Creating an interface endpoint doesn't close the public path. To accept only private calls, add `aws:SourceVpc` or `aws:SourceVpce` conditions to the IAM policies of the callers.

> **Exam trap.** A security group is **stateful** and has allow rules only. To **deny** a range explicitly, use a network ACL, which is stateless: return traffic needs its own rule.

<!-- section: fm-credentials | objectives: 4.3.8 -->
## Choosing credentials to call foundation models

| Credential | Lifetime | Use it for |
| --- | --- | --- |
| **IAM role** (temporary credentials, SigV4) | Session, renewed by the SDK | **Default choice** for applications on AWS compute, and for federated users |
| **Short-term Amazon Bedrock API key** | 12 hours or the length of the session, whichever is shorter | Tools or HTTP clients that need a bearer token, including in production |
| **Long-term Amazon Bedrock API key** | Until the expiration that you configure | Exploration only |

A **short-term key** inherits the permissions of the IAM principal that generated it and works only in the Region where it was generated. A **long-term key** creates an IAM user with attached policies: it is a static secret. Clients send either one in the `Authorization: Bearer` header or in the `AWS_BEARER_TOKEN_BEDROCK` environment variable.

| Goal | Control |
| --- | --- |
| Forbid long-term keys, or limit their age | Deny `iam:CreateServiceSpecificCredential`, or add the condition `iam:ServiceSpecificCredentialAgeDays` |
| Forbid the **use** of keys | Deny `bedrock:CallWithBearerToken` and `bedrock-mantle:CallWithBearerToken`; the `bearerTokenType` condition key separates `SHORT_TERM` from `LONG_TERM` |
| Respond to a leaked long-term key | Deactivate, reset or delete it |
| Respond to a leaked short-term key | Invalidate the session, or deny `CallWithBearerToken` to the identity that generated it |

You can't prevent the generation of short-term keys, only their use.

**Other calls.** AgentCore Runtime authenticates its callers with IAM (SigV4) or OAuth 2.0 tokens. For calls from an agent to third-party tools, **AgentCore Identity** stores the OAuth clients and API keys, so the code holds no secret. `InvokeEndpoint` needs IAM credentials: for external users, put Amazon API Gateway with an authorizer in front.

> **Exam tip.** For an application on Lambda, Amazon ECS or Amazon EC2, "no long-term credentials" means the IAM role of the compute resource, not an API key.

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
- **Any model.** The `ApplyGuardrail` API evaluates text without calling an FM. Use it for a model on a SageMaker AI endpoint, or to check a question before retrieval in a RAG application.
- **Input tags.** With `InvokeModel`, the prompt attack filter works only on user text enclosed in guardrail input tags. With `Converse`, a `guardContent` block limits the evaluation to that block.
- **Blind spots.** Sensitive information filters don't evaluate tool call arguments or tool results, and the prompt attack filter doesn't evaluate tool results. Check that text yourself, for example with `ApplyGuardrail`.

**Making a guardrail mandatory**

| Scope | Mechanism |
| --- | --- |
| One role or application | IAM policy that denies `bedrock:InvokeModel` and `bedrock:InvokeModelWithResponseStream` unless `bedrock:GuardrailIdentifier` has the expected value |
| All calls of one account in a Region | Account-level enforcement of a guardrail version |
| Many accounts | **Amazon Bedrock policy** in AWS Organizations that names a guardrail version of the management account (without Automated Reasoning checks) |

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

> **Exam trap.** A sentence in the system prompt ("never reveal personal data") is not an enforced control: the model can ignore it. Choose a guardrail.

<!-- section: sensitive-data | objectives: 4.3.9, 4.3.7 -->
## Protecting sensitive data at rest and in transit

| Requirement | Answer |
| --- | --- |
| Find personal data in S3 buckets before training or indexing | **Amazon Macie** |
| Redact PII in text documents before training | **Amazon Comprehend** PII detection: an asynchronous job for redaction |
| Encrypt model artifacts and job output with your own key | `OutputDataConfig.KmsKeyId` |
| Encrypt the training volume with your own key | `ResourceConfig.VolumeKmsKeyId` |
| Encrypt traffic **between training nodes** | `EnableInterContainerTrafficEncryption` |
| Keep requests in one geography | A **geographic** cross-Region inference profile, not a global one |

SageMaker AI encrypts artifacts and output by default; a customer managed key adds control of the key policy and sharing across accounts. Encryption between nodes needs UDP 500 and protocol ESP (50) inside the security group. It can lengthen distributed training. Amazon Bedrock doesn't share prompts or responses with model providers.

> **Exam trap.** A fine-tuned model can repeat its training data. Redact **before** training: masking responses afterward reduces the exposure, but the data stays in the model.

<!-- section: threats | objectives: 4.3.7 -->
## Risks specific to ML and AI, and their mitigations

| Risk | What happens | Mitigation |
| --- | --- | --- |
| **Data poisoning** | Altered training data or documents change the behavior of the model | Restricted write access, S3 Versioning, data validation, lineage |
| **Direct prompt injection, jailbreak** | A user overrides the instructions | Prompt attack filter, input validation, separate system prompt |
| **Indirect prompt injection** | A retrieved page or tool result carries instructions | Treat retrieved text as untrusted, evaluate it, limit the tools of the agent |
| **Excessive agency** | An agent performs an action that it shouldn't | Least privilege role, **Policy in AgentCore** on the gateway, human approval for sensitive actions |
| **Model theft or extraction** | Artifacts are copied, or the endpoint is queried at scale | IAM, KMS, private endpoints, API throttling, CloudTrail |
| **Malicious model or package** | A serialized file or a library runs code when loaded | Trusted sources, private registry, scanning, network isolation |

**Policy in AgentCore** intercepts the calls that pass through AgentCore Gateway and evaluates them against Cedar policies, outside the agent's code. The decision is deterministic and can use the user's identity and the input parameters, for example "refund only under 500". Test policies in `LOG_ONLY` mode, which logs decisions without blocking, then switch to `ENFORCE`.

> **Exam tip.** Under the shared responsibility model, AWS secures the infrastructure of Amazon Bedrock. Preventing prompt injection is the job of the **customer**, like SQL injection with Amazon RDS.

<!-- section: audit-compliance | objectives: 4.3.4 -->
## Monitoring, auditing and compliance evidence

| Question from the auditor | Source |
| --- | --- |
| **Who** called which API, when, from where | **AWS CloudTrail** |
| **What** was the configuration, and is it compliant | **AWS Config** |
| What did users ask, and what did the model answer | Amazon Bedrock **model invocation logging** |
| Which network flows were accepted or rejected | **VPC Flow Logs** |

**CloudTrail.** Event history keeps 90 days of management events; for longer retention, create a trail to Amazon S3, with log file validation to prove that nothing changed. The split between event types matters:

| Logged by default (management events) | Data events, to enable at extra cost |
| --- | --- |
| `CreateTrainingJob`, `CreateModel`, `CreateEndpoint` | `InvokeEndpoint`, `InvokeEndpointAsync` (`AWS::SageMaker::Endpoint`) |
| Bedrock `InvokeModel`, `Converse` and their streaming versions | `Retrieve`, `RetrieveAndGenerate` (`AWS::Bedrock::KnowledgeBase`) |
| | `ApplyGuardrail` (`AWS::Bedrock::Guardrail`) |

**Model invocation logging** is **disabled by default**. You enable it in each Region, toward CloudWatch Logs or Amazon S3 in the same account and Region. It stores full prompts and responses, and content blocked by a guardrail appears in **plain text**: encrypt the logs and restrict access to them.

**AWS Config** managed rules check ML resources:

- `sagemaker-notebook-no-direct-internet-access`, `sagemaker-notebook-instance-root-access-check`
- `sagemaker-domain-in-vpc`, `sagemaker-model-in-vpc`, `sagemaker-model-isolation-enabled`
- `sagemaker-endpoint-configuration-kms-key-configured`
- `ecr-private-image-scanning-enabled`, `ecr-private-tag-immutability-enabled`

A noncompliant resource can trigger **remediation** through Systems Manager Automation. **Conformance packs** group rules: AWS provides sample templates for SageMaker AI and for Amazon Bedrock.

When several Studio users share an execution role, CloudTrail shows only the role: give each user profile its own.

> **Exam trap.** AWS Config **detects** after creation. To **prevent** a noncompliant job, use IAM condition keys or a service control policy (SCP). CloudTrail Lake is closed to new customers: query a trail in Amazon S3 with Amazon Athena.

<!-- section: troubleshoot-security | objectives: 4.3.5 -->
## Troubleshooting security issues

Read the error message (principal, action), then the event in CloudTrail. An explicit deny always wins, wherever it is.

| Symptom | Probable cause | Fix |
| --- | --- | --- |
| `not authorized to perform: iam:PassRole` when a user creates a job | The **user** can't pass the execution role | Allow `iam:PassRole` on that role |
| The job starts, then fails to read Amazon S3 with AccessDenied | The **execution role** lacks S3 or KMS permissions, or a bucket or endpoint policy denies | Add `s3:GetObject`, `s3:ListBucket`, `kms:Decrypt`; review the resource policies |
| The job in a VPC **times out** on Amazon S3 | No gateway endpoint, or its route table isn't associated with the subnet | Add the endpoint and the association |
| Code in the container can't call any API | Network isolation is on | Use the input channels, or turn it off with a VPC configuration |
| Distributed training nodes can't reach each other | The security group doesn't allow traffic from itself | Add the self-referencing rule |
| Bedrock AccessDenied with an inference profile only | The policy names the profile but not the FM in each destination Region | Allow both ARNs |
| First call to a third-party model is denied | Missing `aws-marketplace` subscription permissions, or subscription in progress | Grant `aws-marketplace:Subscribe` and `aws-marketplace:ViewSubscriptions`, retry after some minutes |
| Calls fail after a VPC endpoint is added | The policy tests `aws:SourceIp`, which is absent from requests through a VPC endpoint | Test `aws:SourceVpc` or `aws:SourceVpce` |
| Bedrock calls fail after a guardrail is enforced | The caller lacks `bedrock:ApplyGuardrail`, or omits the guardrail in the request | Grant the action, or pass the guardrail ID and version |

**AccessDenied** is a question of permissions; a **timeout** is a question of network (route, security group, DNS). Always ask **which identity** made the failing call: the user, the execution role or the application.

> **Exam tip.** To check whether security groups or network ACLs drop the traffic, read the `REJECT` records of VPC Flow Logs. CloudTrail doesn't show packets.

<!-- section: key-points -->
## Key points

- Amazon Inspector scans code, dependencies and images; the `InspectorScan` action blocks a pipeline.
- The execution role does the work, the user needs `iam:PassRole`, and condition keys enforce VPC, isolation and encryption.
- `VpcConfig` gives access to your VPC; network isolation removes all access. Amazon S3 uses a gateway endpoint, SageMaker AI and Bedrock use interface endpoints.
- IAM role first, short-term Bedrock API key when a bearer token is needed, long-term key for exploration only.
- Guardrails: one policy per risk, masking for PII only, `ApplyGuardrail` for any model, IAM or AWS Organizations to make it mandatory.
- CloudTrail says who, AWS Config says whether it is compliant, model invocation logging says what was asked; `InvokeEndpoint` is a data event.
