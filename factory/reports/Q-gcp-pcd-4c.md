# Q-gcp-pcd-4c — report

36 questions in `content/gcp-pcd/questions/integration/` (prefix `gcppcd-4c-`): 4.3.3 ×12, 4.3.4 ×12, 4.3.5 ×12. Types: single 29, multi 7. Difficulty: 7 easy / 18 medium / 11 hard. Correct single options spread a 7 / b 7 / c 8 / d 7. Validators: `factory/validate.ts` 0 problem(s); `content:validate` 0 problem(s), 0 warning(s).

## Overlap check
No existing gcp-pcd stem covers Error Reporting, trace context propagation or Gemini Cloud Assist (grep on the question bank). 4.3.4 stays on correlation (propagation, header formats, async hops, log/trace linking, sampling flag). It doesn't cover general instrumentation, which belongs to 4.3.1 (batch 4b, written in parallel). One possible overlap with 4b: `tr-show-logs-special-keys` uses the `logging.googleapis.com/trace` / `spanId` structured-logging keys.

## Facts checked (docs.cloud.google.com, fetched 2026-12-01)
- error-reporting: grouping-errors, formatting-error-messages, notifications, managing-errors, setup/python
- trace: trace-context, trace-log-integration
- logging: structured-logging, view/summarize-log-entries-gemini
- cloud-assist: overview, investigations, set-up-gemini

## Doubts
- **4.3.5 is built on a Preview product.** Gemini Cloud Assist (overview, setup and investigations pages) is still Preview under the Pre-GA terms. The objective names AI-assisted observability, so the profile's exception applies and its features are correct answers. If Google changes or withdraws it, all 12 questions of 4.3.5 will need review. `ai-deterministic-paging` and the option (e) of `ai-cloud-assist-statements` rely on its Preview status.
- **Investigations access.** `ai-investigations-access` relies on the restriction dated 2026-04-10: a Premium Support contract or account-team access is needed to create, run or edit investigations. That date and rule may change.
- **Reference title of grouping-errors.** The fetch of `error-reporting/docs/grouping-errors` returned the title "Error Reporting overview | Google Cloud Documentation". It may have been redirected; the title was used as returned.
- **Roles.** `er-gke-writer-role` uses Error Reporting Viewer and Admin as distractors and avoids Error Reporting User, whose exact permissions weren't checked. `er-notification-roles` follows the notifications page, which names Monitoring Editor for creating channels. Narrower Monitoring roles exist but aren't offered.
- **`er-service-context-version`.** That Error Reporting shows the affected versions from `serviceContext.version` comes from the course chapter and the general docs. The formatting page only defines the field.
- **`tr-cloud-tasks-header`.** The trace-context page lists Cloud Tasks among the participating services but doesn't say whether it forwards context by itself. The stem asks what the producer should do, and adding `traceparent` to the task headers is valid either way.
- **`tr-pubsub-attributes`.** Recent Pub/Sub client libraries have built-in OpenTelemetry options, so the stem states manual instrumentation.
