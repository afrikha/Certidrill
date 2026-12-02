# QZ-gcp-pcde-42-logs-traces — end-of-chapter quiz

## Output
`content/gcp-pcde/quizzes/42-logs-traces.yaml`: 10 questions `gcppcde-qz-42-01` to `-10`, English only, `status: draft`.
- Objectives: Q1 4.2.1, Q2 4.2.2, Q3 4.2.4, Q4 4.2.1, Q5 4.2.2, Q6 4.2.4, Q7 4.2.1, Q8 4.2.3, Q9 4.2.2, Q10 4.2.4.
- Types: 8 single, 2 multi (Q7, Q9; "Choose two.", 5 options, no scoring NOTE).
- Difficulty: 1, 1, 2, 2, 2, then 3 x5.
- Check: `npx tsx factory/check-quiz.ts gcp-pcde 42-logs-traces` -> 0 problem(s), 0 warning(s).

## Overlap with the mock exam
Avoided bank decisions (intercepting and include-children sinks, Pub/Sub Publisher, field-level access, Ops Agent redaction, context propagation, log format, tail sampling, heatmap outliers, Investigate log). New decisions: `=~` with anchors, lowercase `and` parsed as a search term, 3,650-day retention, BigQuery Data Editor for the writer identity, grouped table for average latency, MCP `tools/call` spans, linked dataset on an upgraded bucket, unconditioned Logs View Accessor, regionalizing `_Default`, trace scopes across projects. 4.2.3 is tested once (Q8) because the bank already covers redaction and field restriction heavily.

## Facts verified (WebFetch, docs.cloud.google.com, 2026-12-01)
- Logging query language: `=~` RE2, unanchored and case-sensitive; `:` substring; `SEARCH` token-based, case-insensitive; lowercase `and`/`or`/`not` parsed as search terms.
- Log buckets: retention 1-3,650 days; `_Required` retention fixed; region fixed at creation; upgrade irreversible, needs a project-level unlocked bucket (except `_Required`); one linked dataset per bucket, read-only, joinable; locking irreversible.
- Routing: writer identity; BigQuery Data Editor / Storage Object Creator / Pub/Sub Publisher / Logs Bucket Writer per destination; BigQuery sink destination must be write-enabled, not linked; no backfill.
- Log views: `_AllLogs` (deletable), 30 views per bucket, Logs View Accessor on a project without a condition gives every view of every bucket; condition on `resource.name` of the view.
- Regionalize logs: `_Default`/`_Required` created in `global`; org default settings set the location of new `_Default`/`_Required` buckets; existing buckets can't move; redirect the `_Default` sink to a regional bucket; `_Required` sink can't change.
- Trace Explorer: heatmap percentile/span rate, span filters, Spans table, grouped table with average latency, Find in Trace limited to the open trace, Logs & Events by trace and span IDs, GenAI spans, MCP calls via `mcp.method.name` = `tools/call`, 30-day retention.
- Cross-project traces: default search of the selected project only; trace scope listing `_Trace/Spans/_AllSpans` views set as default; Cloud Trace User on each storing project, Observability Scopes Editor to create; data must be in the same location.

## Doubts / not verified
- Q7: the fetched page doesn't say whether entries stored before the upgrade become queryable; the question avoids depending on it.
- Q10 option d: "trace sinks are deprecated" comes from the exam profile, not a page fetched this session.
- Q8 option b: the exact scope of Logs Viewer on user-defined buckets' views wasn't on the fetched page; the explanation stays generic.

## Chapter issues (content/gcp-pcde/course/chapters/42-logs-traces.en.md)
- Trace section: no mention of trace scopes for traces whose spans are stored in several projects (default search is the selected project only; trace scope + Cloud Trace User on each project; same location required).
- Logs Explorer section: worth adding that lowercase `and`/`or`/`not` are parsed as search terms (it says only that they must be uppercase) and that regex queries are unanchored and case-sensitive.
- Log views: no mention that Logs View Accessor granted on a project without a condition opens every view of every bucket, nor of the 30-view limit.
- Retention/residency: correct; could add that `_Default`/`_Required` buckets are created in `global` unless the organization's default storage location is set before the project exists.
- Trace Explorer: MCP tool calls (`mcp.method.name` = `tools/call`) and the Inputs/Outputs tab aren't mentioned.
