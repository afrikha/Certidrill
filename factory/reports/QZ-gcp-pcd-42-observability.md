# QZ-gcp-pcd-42-observability — report

File: `content/gcp-pcd/quizzes/42-observability.yaml` (10 questions, English only). Check: `npx tsx factory/check-quiz.ts gcp-pcd 42-observability` → 0 problem(s), 0 warning(s).

Pages fetched (2026-12-01): Cloud Logging "Structured logging", "Route log entries", "Quotas and limits"; Error Reporting "Control access with IAM", "Format a log entry to report error events", "Error Reporting overview" (grouping); "Trace context", "Trace sampling"; "Troubleshoot issues with Gemini Cloud Assist investigations"; GKE "Troubleshoot image pulls"; Cloud Profiler "Profiling concepts".

Gemini Cloud Assist is Preview (confirmed on the investigations page); Q5 and Q10 state the stage in the stem, since objective 4.3.5 names AI-assisted observability. The Error Reporting predefined roles are labelled Beta (role stage) on the IAM page; Q3's answer is Error Reporting Viewer (the bank already uses User and Writer as answers).

## Doubts / unverified
- Q9: Google's sampling page describes parent-influenced decisions and the sampled flag but doesn't name the OpenTelemetry ParentBased sampler; the quiz avoids the class name.
- The planned ImagePullBackOff question was dropped: it duplicated mock question `gcppcd-3b-artifact-registry-cross-project`.

## Chapter issues (42-observability.en.md)
- "Profiles": "Cloud Profiler continuously samples CPU and heap (Go, Java, Node.js, Python)" is inaccurate per "Profiling concepts": heap is not available for Python, and Node.js has no CPU time profile (wall time and heap only). The "commonly under 0.5 %" overhead and "keeps profiles 30 days" figures are not on that page (not re-verified elsewhere).
- "Plain text lines are stored as `textPayload` with no severity: a line printed to `stderr` is not automatically `ERROR`": the Structured logging page doesn't state the severity of plain lines; not verified, so the quiz doesn't test it.
- Error Reporting trap "log entries below `ERROR` from App Engine standard are ignored": not found on the fetched formatting page; not verified.
- The Error Reporting grouping rule "only the first three literal tokens of the message are used" for errors without a stack trace (overview page) is missing from the chapter.
