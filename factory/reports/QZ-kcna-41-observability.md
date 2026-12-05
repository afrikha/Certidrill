# QZ-kcna-41-observability — report

File: `content/kcna/quizzes/41-observability.yaml` (10 `single`, objectives 4.1.1–4.1.5). Check: 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-05)
glossary.cncf.io/observability; prometheus.io Metric types and Query functions; kubernetes.io Logging Architecture, Resource metrics pipeline, Resource Quotas, Horizontal Pod Autoscaling; opentelemetry.io Collector Configuration and Injecting Auto-instrumentation (Operator).

## Doubts / not verified verbatim
- Q1: the glossary defines observability as a system property; the monitoring-vs-observability contrast (known indicators vs unforeseen questions) is the chapter's wording, not a sentence of the glossary.
- Q8: the exact `kubectl top` error text was not verified; the stem paraphrases it ("Metrics API is not available").
- Q9: "Jaeger accepts OTLP directly" (wrong-option explanation) is from general knowledge, not from a fetched Jaeger page (jaegertracing.io is not in the allowed reference hosts).
- Fluent Bit / Fluentd docs hosts (docs.fluentbit.io, docs.fluentd.org) are not in the CNCF allowed hosts, so Q7 cites the Kubernetes Logging Architecture page only.

## Chapter / mock-exam issues (not edited)
- None found wrong. The chapter does not mention that VPA `updateMode: Auto` is deprecated (VPA 1.4.0) in favour of `Recreate` / `InPlaceOrRecreate` (seen on the VPA page while preparing quiz 42); bank question `kcna-4a` on VPA `Off` mode is unaffected.
