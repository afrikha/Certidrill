# QZ-aip-c01-53-troubleshooting — report

File: `content/aip-c01/quizzes/53-troubleshooting.yaml` (10 questions; 6–10: 1 single, 4 multi). Check: 0 problem(s), 0 warning(s).

Objectives: 5.2.1 (q1, q7), 5.2.2 (q2, q4, q8), 5.2.3 (q6), 5.2.4 (q5, q9), 5.2.5 (q3, q10). Mock-exam decisions avoided: CountTokens, Strands summarizing manager, chunk budget, map-reduce, max_tokens, silent truncation, 503 capacity, keep-alive, Converse portability, API Gateway timeout, profile IAM Regions, metric undercount, step-by-step reasoning, Advanced Prompt Optimization, golden-set refinement alone, instructions vs data, prompt ARN override alone, OptimizePrompt, chunking change, hybrid part numbers, Aurora indexes, KB logs, dimension mismatch, parser, requestMetadata by version, KB template citations, schema keywords, placeholders, structured outputs, OpenTelemetry tracing.

Pages fetched (2026-12-05): Converse API reference, troubleshooting-api-error-codes, structured-output, inference-profiles-use, kb-data-source-sync-ingest, guardrails-contextual-grounding-check, prompt-management-deploy.

## Doubts and unverified facts

- q9 option e: "the chunking configuration of an existing data source can't be changed" comes from the chapter and the mock bank (UpdateDataSource reference); not re-fetched in this task.
- q7: the effect of tool definitions and repeated instructions on input tokens is general Converse behavior (toolConfig and messages are part of each request); no page states it as a sentence.
- Converse reference does not define `model_context_window_exceeded`; no question uses it.

## Chapter issues

- Chapter table (5.2.2): "some models are offered in a Region only through cross-Region inference, so the call must use the inference profile ID or ARN": not stated on the fetched page "Use an inference profile in model invocation" (it only says to put the profile ARN, or ID for system-defined profiles, in modelId). Keep, but source it on the model support pages.
- The error-codes troubleshooting page names the 503/400/404/500 errors `ServiceUnavailable`, `ValidationError`, `ResourceNotFound`, `InternalFailure`, while the Converse API reference uses `ServiceUnavailableException`, `ValidationException`, `ResourceNotFoundException`, `InternalServerException`; the chapter uses the API names (correct for the API). The troubleshooting page now also recommends Reserved Tier or Provisioned Throughput for 503 (chapter says it only for 429).
- Structured outputs (chapter 5.2.5): further limits now documented: at most 12 optional properties and 16 union-typed properties per schema; `minItems` only 0 or 1; compiled grammars cached 24 hours; incompatible with citations for Anthropic models (400 error). Not in the chapter.
- Contextual grounding: limits of 100,000 characters for the grounding source, 1,000 for the query, 5,000 for the response; omitting `tierConfig` on UpdateGuardrail resets the tier to Classic. Not in the chapter.
- Model invocation logging does not capture calls through `bedrock-mantle` (OpenAI-compatible APIs); relevant to "diagnose with invocation logs" answers.
- No mock-exam question found wrong.
