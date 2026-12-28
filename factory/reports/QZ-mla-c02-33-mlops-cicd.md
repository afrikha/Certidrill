# QZ-mla-c02-33-mlops-cicd — report (2026-12-28)

`content/mla-c02/quizzes/33-mlops-cicd.yaml`: 10 questions, `draft`. Seven `single`, three `multi` (questions 7, 9, 10). Difficulty 1, 1, 2, 2, 2, then 3. Check: 0 problem, 0 warning.

## Objective coverage

- The chapter has 11 objectives and the quiz has 10 questions with one `objective` each. **3.3.4 has no question of its own**: automated tests in the pipeline are covered inside question 10 (coded 3.3.9).
- Order: 3.3.7, 3.3.6, 3.3.2, 3.3.1, 3.3.3, 3.3.11, 3.3.8, 3.3.5, 3.3.10, 3.3.9.
- The task file contains no addendum.

## Doubts and deductions

- **Question 8**: AWS lists the attributes that the cache compares (for example `InputDataConfig`). It doesn't say in one sentence that a changed object at the same S3 location is ignored; this is deduced from the list.
- **Question 9**: the `prov-throughput` page says that a customized model needs Provisioned Throughput, while other AWS pages describe on-demand inference for some custom models. The stem states that Provisioned Throughput is used, so the answer doesn't depend on this. The comparison with the model in production is good practice, not a quoted AWS rule.
- **Question 10**: the `category` field and the scores by category are documented. The mean of several runs, the stricter threshold for refusals and the incident prompts are general evaluation practice; no AWS page read gives them as rules.
- **Question 7**: AWS documents that a running session keeps its old code and that a new session ID is the solution. How a client carries the conversation history to the new session isn't covered.
- **Question 5**: the on-premises scenario is ours; the token, the pause and the 10-minute limit of the Lambda step are documented.

## Chapter to check

- `33-mlops-cicd`, table of CodeBuild errors, `INSUFFICIENT_SUBNET` explained as "no free IP address in the VPC subnets": the AWS troubleshooting page attributes this error to a CIDR block that uses a reserved IP address. Not tested. https://docs.aws.amazon.com/codebuild/latest/userguide/troubleshooting.html
- No mock-exam question of 3.3 was found wrong.

## Access

- No site refused access.
