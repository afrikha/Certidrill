# C-mla-c02-4: COURSE MLA-C02, chapter 43-security (2026-12-28)

File: `content/mla-c02/course/chapters/43-security.en.md` (English only), 10 sections + key points, objectives 4.3.1 to 4.3.9 all covered. `npx tsx factory/check-cert.ts mla-c02 43-security`: 0 problems.

## Deviations
- **Length**: about 2,820 words without the code blocks and table bars, above the 2,200 of the brief. Nine objectives in one chapter; cut twice from a first draft of about 3,300.
- `references: []` in `course.yaml` left as is (not in the files of the task). Suggested: Guardrails, API keys, network isolation, execution roles, Inspector Code Security.

## Sources
AWS documentation pages read with `curl` (Markdown copies of docs.aws.amazon.com), all on 2026-12-28. No access refused. Some guessed addresses returned 404 and were not used.

## Closed services, as treated in the chapter
- CodeGuru Reviewer (named by 4.3.1): shown as unavailable for new repositories. Its availability page also lists Amazon Q Developer; not named in the chapter because of the end of its IDE plugins noted in A-mla-c02.
- SageMaker Role Manager, CloudTrail Lake: named only as traps. AWS gives May 31, 2026 for the closure of CloudTrail Lake.
- Prompt injection advice for Bedrock Agents Classic (pre-processing prompt) left out; Policy in AgentCore used instead.

## Not verified on a page today (general AWS or ML knowledge)
- Lake Formation column and row permissions; IAM credentials required for `InvokeEndpoint`.
- Mitigations of the risk table that are not Bedrock or SageMaker AI features (data poisoning, model extraction, malicious model files), and "a fine-tuned model can repeat its training data".
- Rows of the troubleshooting table deduced from documented behavior rather than from an error page: S3 timeout without a gateway endpoint, missing self-referencing rule, missing KMS permission.

## Points for the question writers
- AWS pages differ on Guardrails word filters ("exact match" on one, "case-insensitive whole-word" on another): do not test the matching rule.
- Organization enforcement: one page describes a union of the organization and application guardrails, and warns that policies attached at several levels resolve into one effective policy. Do not test the combination of several attachments.
- The deny on `bedrock:GuardrailIdentifier` can break `RetrieveAndGenerate`, which makes some model calls without the guardrail (AWS page). Not in the chapter.
- `sourceIdentity` propagation is documented for Studio Classic only; left out.
- Bedrock data retention depends on the model and changes often: no question on it.
