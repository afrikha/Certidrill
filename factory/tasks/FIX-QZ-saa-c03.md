# Task FIX-QZ-saa-c03 — correct the discrepancies found while writing the end-of-chapter quizzes

Read `factory/BRIEF.md`, `factory/BRIEF-AWS.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md` and `factory/profiles/saa-c03.md`. Bilingual: every fix is made in English AND French (chapters `*.en.md` and `*.fr.md`, `{ en, fr }` fields), French terminology per factory/BRIEF-AWS.md rule 6.

Input: every `factory/reports/QZ-saa-c03-*.md` (sections on chapter errors/gaps, mock-exam questions, unverified facts) and the lines about `saa` in `factory/qz-pipeline.md`.

Settled fact (verified 2026-12-05, use it, do not re-check): since 2026-11-19 an on-demand AWS Lambda **Event Function** can run up to **30 minutes** (1,800 s) for synchronous, asynchronous and event source mapping invocations; **Web Functions** keep 15 minutes; on **Lambda Managed Instances** synchronous = 30 min, asynchronous and ESM = 90 min. Sources: https://aws.amazon.com/blogs/compute/announcing-30-minute-timeout-for-on-demand-aws-lambda-event-functions/ and https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html. Where a chapter, question or quiz says 15 minutes for Lambda in general, correct it (SQS visibility timeout guidance stays "at least six times the function timeout").

For each reported point:
1. Verify on docs.aws.amazon.com, the AWS FAQ pages and aws.amazon.com/about-aws/whats-new with WebFetch (fetch sparingly: shared hourly budget). Fix only what the docs confirm; if a deciding fact cannot be confirmed, rewrite so that no answer depends on it.
2. Chapter errors and outdated facts → fix `content/saa-c03/course/chapters/*`. Gaps → add a sentence only when a quiz or mock question relies on it or it is a classic exam point.
3. Mock-exam questions flagged (wrong answer, preview or closed-to-new-customers feature as correct answer, contradicted by docs or chapter, bad reference URL/title) → fix `content/saa-c03/questions/**`.
4. Quiz questions whose answer was unconfirmed or relied on something the chapter does not teach → fix `content/saa-c03/quizzes/*` (or add the missing sentence to the chapter).
5. Points that stay ambiguous in the docs: leave as is and list them.

Keep ids, objectives, types, difficulty, section markers and `status: draft`. Do not create or delete files.

Checks: `npm run -s content:validate -- --cert saa-c03` → 0 problem(s), 0 warning(s); `npx tsx factory/check-cert.ts saa-c03` → 0 problems; `npx tsx factory/check-quiz.ts saa-c03` → 0 problems.
Report: `factory/reports/FIX-QZ-saa-c03.md` — one line per changed file with the source URL, then "Not confirmed / left as is". No git, no sub-agents, no model identifier in any file. Final answer: ONE line.
