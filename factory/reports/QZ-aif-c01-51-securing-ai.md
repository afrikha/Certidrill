# QZ-aif-c01-51-securing-ai — report

File: `content/aif-c01/quizzes/51-securing-ai.yaml` (10 questions, 5.1.1–5.1.5 each tested twice).
Check: `npx tsx factory/check-quiz.ts aif-c01 51-securing-ai` → 0 problem(s), 0 warning(s).
Formats 6–10: single, multi, dragdrop, single, single.

## Pages fetched (2026-12-05) and used as references
Glue catalog-and-crawler; Bedrock data-protection; Bedrock monitoring-runtime-metrics; DataBrew what-is; Bedrock inference-parameters; Bedrock kb-data-source-sync-ingest; AgentCore policy; Bedrock guardrails-contextual-grounding-check; Bedrock guardrails-automated-reasoning-checks; Lake Formation data-filtering; Service Authorization Reference list_amazonbedrock (Retrieve → knowledge-base* resource); Bedrock security_iam_id-based-policy-examples.

## Doubts / unverified
- Q10: the service authorization page confirms `bedrock:Retrieve` takes the `knowledge-base*` resource; the stem deliberately uses Retrieve (not RetrieveAndGenerate, whose resource row was not visible in the fetched part). Metadata filtering per tenant is another valid design; it is not among the options.
- Q7: the Policy page confirms conditions on tool input parameters; a recipient-domain condition (Cedar string pattern) is assumed to be expressible, not shown verbatim. GA status of Policy in AgentCore is not stated on the page (the profile lists it as in scope).
- Q5: "lower temperature reduces hallucination" is taught by the chapter as a lever; the doc only says lower temperature = more deterministic, higher-probability outputs (the explanation sticks to that).
- Q3: the metrics page lists Invocations in AWS/Bedrock but does not mention alarms (standard CloudWatch capability).

## Chapter vs current documentation
- "Data in Amazon Bedrock is always encrypted in transit and at rest": the Data encryption page says Bedrock uses encryption for data at rest and in transit but does not state the default key; not contradicted, not fully verified.
- "Prompts and completions are not used to improve base models and not shared with model providers": the Data protection page only says model providers have no access to the model deployment accounts, logs, prompts and completions. The "not used for training" part was not found on the pages fetched (probably on the Bedrock FAQ).
- TLS 1.2 required / 1.3 recommended: confirmed.
- Automated Reasoning checks: the chapter says they "can suggest corrections". The page says they run in detect mode, return findings and feedback used to rewrite the response; also English (US) only, no streaming, no prompt-injection protection, limited Regions. Consider wording "return findings and feedback to correct the response".
- Contextual grounding check: actions are BLOCK or NONE (detect only); conversational content supported only on the Standard tier. Chapter wording "blocked or flagged" is fine.
- Policy in AgentCore: the page now also mentions the Dogwood policy language besides Cedar (chapter mentions Cedar only; not wrong).
