# QZ-aip-c01-31-input-output-safety — report

File: `content/aip-c01/quizzes/31-input-output-safety.yaml` (10 questions, 8 single / 2 multi; objectives 3.1.1–3.1.5 covered). `npx tsx factory/check-quiz.ts aip-c01 31-input-output-safety`: 0 problem(s), 0 warning(s).

## Facts verified (pages fetched 2026-12-05)
- Structured outputs: schema conformance; unsupported `minimum`, `maximum`, `multipleOf`, `minLength`, `maxLength`, recursive schemas, external `$ref`; `additionalProperties` must be false; unsupported features return 400 before inference; `max_tokens` gives incomplete JSON.
- Guardrails streaming: synchronous (default, buffered) vs asynchronous (no latency, chunks may contain violating content until detection, no sensitive-information masking); `streamProcessingMode`.
- Safeguard tiers: Classic (English, French, Spanish) vs Standard (more languages, code elements: comments, variable and function names, string literals; prompt leakage; uses cross-Region inference).
- Contextual grounding: source 100,000 / query 1,000 / response 5,000 characters; thresholds 0–0.99; Converse qualifiers (`grounding_source`, `query`, `guard_content`, combinations); relevance checked per chunk when streaming; Classic doesn't support conversational use.
- Comprehend: prompt safety classification no longer available to new customers; DetectToxicContent English, 10 strings of 1 KB, categories; PII redaction is batch-only; DetectDominantLanguage.
- Step Functions workflow types (Express vs Standard).

## Doubts / not verified in this session
- Q3: the streaming page documents `streamProcessingMode` for `InvokeModelWithResponseStream` only (the question uses that API). Q10 assumes the same synchronous/asynchronous modes exist for `ConverseStream` guardrails; not checked on a fetched page.
- Q8: that `ApplyGuardrail` runs the prompt attack filter on the supplied INPUT content without input tags is from the chapter; the independent-API page was not refetched.
- Q5: synchronous start of an Express workflow from API Gateway is well known but not on a fetched page.
- Q7 option e: word filter limit of 10,000 items is from the chapter.

## Chapter / mock-exam remarks
- The chapter's claim that "an `UpdateGuardrail` call without `tierConfig` resets the policy to `CLASSIC`" is not on the safeguard tiers page; it should be checked on the UpdateGuardrail API reference.
- The tiers page speaks of Standard tier "using cross-Region inference"; the term "guardrail profile" / `crossRegionConfig` used by the chapter and several mock questions is not on that page (probably on the guardrails cross-Region page; not refetched).
- Comprehend PII: redaction is available only as an asynchronous batch job (real-time is detection only); the chapter's pre-processing row ("reject or redact early" with `DetectPiiEntities`) is fine only if the code redacts using the returned offsets — worth a precision.
- Structured outputs page adds limits the chapter omits: `multipleOf` and external `$ref` unsupported, `minItems` only 0 or 1, at most 12 optional properties and 16 union-typed properties, first compile up to about 90 seconds (read timeout ≥ 120 s).
