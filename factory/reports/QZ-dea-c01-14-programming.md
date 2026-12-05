# QZ-dea-c01-14-programming — notes

`content/dea-c01/quizzes/14-programming.yaml`: 10 questions, `draft`, English only. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 1.4.7 (q1), 1.4.11 (q2), 1.4.1 (q3), 1.4.4 (q4), 1.4.8 (q5), 1.4.3 (q6), 1.4.2 (q7), 1.4.10 (q8), 1.4.6 (q9), 1.4.9 (q10). Positions 6–10: single x3, multi x2 (q8 choose two, q10 choose three).

**1.4.5 is not tested**: the chapter has 11 objectives and the checker requires 10 different objectives over 10 questions. 1.4.5 and 1.4.8 overlap (IaC); q5 (CloudFormation dynamic reference) could be tagged 1.4.5 instead if 1.4.8 is preferred elsewhere.

## Decisions tested (kept apart from the mock exam)

The mock exam already covers push_down_predicate, partition indexes + groupFiles, broadcast joins, Python UDFs, PutRecords batching, Python shell jobs, CTAS 100-partition limit, reserved concurrency, ParallelizationFactor, /tmp size, EFS prerequisites, S3 Files, CDK bootstrap, change sets, drift, StackSets, SAM table types and policy templates, Glue local tests and Git integration. The quiz tests: EFS for shared, changing reference data; zone maps (per-block min/max); COPY instead of row-by-row Data API INSERTs; Lambda JSON log format with a WARN log level (no code change); Secrets Manager dynamic references; Athena prepared statements vs execution parameters vs named queries; scheduled provisioned concurrency on an alias (not $LATEST); EMR Spot only on task nodes; SAM EventBridgeRule event for an existing bucket; build once, deploy the same artifact with TemplateConfiguration per environment and a manual approval.

## Verified on fetched pages (docs.aws.amazon.com, 2026-12-05)

- Lambda quotas: timeout up to 1,800 s, /tmp 512–10,240 MB, 5 layers.
- Lambda file systems: EFS or S3 Files, one of the two.
- Provisioned concurrency: not on $LATEST, version or alias only, scheduled scaling recommended for predictable traffic, extra charge; reserved concurrency free.
- Python logging: level filtering needs the JSON log format; with JSON, the standard logging library is filtered without code changes.
- Redshift sort keys: per-block min/max metadata lets range predicates skip blocks. COPY loads in parallel and is more efficient than INSERT.
- CloudFormation secretsmanager dynamic reference syntax; resolved values not persisted by CloudFormation.
- Athena parameterized queries: prepared statements are workgroup-specific; execution parameters are not tied to a workgroup.
- EMR: On-Demand for primary and core, Spot for task nodes (no HDFS data).
- SAM S3 event: the bucket must be declared in the same template.
- CodePipeline CloudFormation action: TemplatePath, TemplateConfiguration per environment.

## Not verified on a fetched page

- q1: layer limit of 250 MB unzipped and container image limit of 10 GB (from the chapter; the quota page fetch only returned the layer count).
- q4: Lambda Insights distractor; subscription filters not reducing ingestion (general CloudWatch Logs knowledge).
- q5: a NoEcho parameter's default value stays readable in the template file (general knowledge).
- q6: "Parameterized queries help prevent SQL injection" is stated on the page; the named-query distractor relies on named queries being saved SQL text without parameters.
- q9: the SAM `EventBridgeRule` event type and S3 "Object Created" events on EventBridge were not fetched in this task.

## Chapter remarks (not edited)

- The Lambda timeout "maximum 1,800 s on the current quota page" is confirmed. The quota page also gives 5,400 s for Lambda Managed Instances (asynchronous and event source mapping invocations): not in the chapter, probably out of exam scope.
- The page titles now say "Event Function" (for example "Configuring provisioned concurrency for an Event Function"); the chapter text does not use these titles, so nothing to change.
- The logging row could mention that log-level filtering requires the JSON log format (the chapter says "Lambda JSON logs" without the reason).
