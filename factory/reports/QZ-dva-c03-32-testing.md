# QZ-dva-c03-32-testing — report

File: `content/dva-c03/quizzes/32-testing.yaml` (10 questions, 8 single, 2 multi; positions 6–10 have 2 multi). Check: `npx tsx factory/check-quiz.ts dva-c03 32-testing` → 0 problem(s), 0 warning(s).

Objectives: 3.2.1 (Q5, Q8), 3.2.2 (Q3), 3.2.3 (Q1, Q4, Q7), 3.2.4 (Q2, Q6), 3.2.5 (Q9, Q10). The 40 mock-exam questions of 3.2.x were read first; the quiz tests other decisions (proxy body string, editing a published version, CORS on a mock API, EventBridge envelope, resource_count_is, digest/immutable-tag promotion vs versionConsistency, shareable test event permissions, `--env-vars`, test report retention, deterministic AI-assisted test step).

## Facts verified (pages fetched on 2026-12-05)

- API Gateway Lambda proxy input: `body` is a string; `isBase64Encoded`; output body string, 502 on malformed output.
- API Gateway CORS for REST APIs: preflight = OPTIONS method with a mock integration; enabling CORS in the console creates an OPTIONS method and adds Access-Control-Allow-Origin to existing integration responses; proxy integrations must return the headers themselves.
- EventBridge event structure: `version`, `id`, `detail-type`, `source`, `account`, `time`, `region`, `resources`, `detail` (payload).
- CDK testing guide: `resource_count_is`, partial match of `has_resource_properties`, `Match.absent`, fine-grained vs snapshot tests (snapshots break on CDK upgrades).
- Lambda console testing: private events (creator only, no extra permission, 10 per function); shareable events stored as schemas in `lambda-testevent-schemas`; schemas permissions listed; schemas not deleted with the function.
- Lambda versions: published version settings immutable; `$LATEST` editable; reserved concurrency doesn't create a version.
- SAM: `sam local invoke --env-vars` (JSON keyed by function logical ID), `--parameter-overrides`, `--event`.
- ECS task definition: image by `registry/repository@digest`; `versionConsistency` resolves the tag to a digest (enabled by default). ECR tag immutability.
- CodeBuild test reports: expire after 30 days; raw files exported to S3 don't expire (configured in the report group, service role uploads); formats; buildspec `reports` file formats.

## Doubts and unverified points

- Q6 (option d): that `versionConsistency` resolves the tag when the deployment starts (so it would pin whatever `latest` points to at production deploy time) is not spelled out on the fetched page, which only says ECS resolves the tag to a digest. Behaviour well known, but check the "Container image resolution" section if needed.
- Q2 (option c): "Lambda never reuses version numbers" is from memory, not quoted from the fetched page.
- Q3: the console's "Enable CORS" is described by AWS as not always working for every case; the explanation keeps to what the page says. The need to redeploy comes from the general REST API rule (chapter 31), not from the CORS page.
- Q10: Amazon Bedrock synthetic data generation is a chapter recommendation; no Bedrock page was fetched (the question's references are the CodeBuild pages). Kiro was deliberately not used here (the mock bank already covers hooks, steering, headless mode and specs heavily).
- Lambda page titles fetched today use "Event Function" ("Manage Lambda Event Function versions - AWS Lambda", "Testing Lambda Event Functions in the console - AWS Lambda"); references copy those titles.

## Chapter `32-testing.en.md` — remarks (not edited)

- Test events table lists sources and shapes correctly; the EventBridge row matches the fetched page.
- "Lambda console private test event … up to 10 per function" confirmed; "shareable … needs EventBridge schemas permissions" confirmed.
- CDK section: fine; the chapter could add `resource_count_is` to the prose (it is only in the code sample).
- `sam local invoke` section: `--env-vars` is not mentioned in the chapter; Q8 relies on it. Suggest one line ("`--env-vars env.json` overrides environment variables per function logical ID").
- CORS: the chapter mentions that the console's CORS preflight OPTIONS method is a mock integration; good.
- No error found in the 3.2.x mock questions read (stems and answers only).
