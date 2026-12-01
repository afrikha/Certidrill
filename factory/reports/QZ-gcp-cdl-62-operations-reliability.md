# QZ-gcp-cdl-62-operations-reliability — notes

`content/gcp-cdl/quizzes/62-operations-reliability.yaml`: 10 questions, en + fr, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 6.2.1 (q3, q7), 6.2.2 (q2, q6), 6.2.3 (q4, q8), 6.2.4 (q5, q9), 6.2.5 (q1, q10). Positions 6–10: single ×3, multi ×2 (q8, q10). No scoring NOTE.

## Chapter vs current docs

- The chapter matches the pages I fetched: the reliability pillar (definitions of reliability and resilience, and nine principles), the DR planning guide (RTO and RPO), Managed Service for Prometheus, service monitoring concepts, Spanner configurations and bucket locations.
- The old URL `monitoring/slo-monitoring` now redirects to "Concepts in service monitoring" (`stackdriver/docs/solutions/slo-monitoring`). The product page calls the feature "SLO monitoring".
- Spanner: the page gives 99.999 % for dual-region and "higher availability and SLAs than regional" for multi-region. It gives no figure for multi-region in the part I read. q8 quotes no figure.
- The sre.google monitoring chapter's HTML title is "Google SRE: SRE Responsibilities and Management Frameworks" (used as the reference title, as elsewhere in the repo). The on-page heading is "Monitoring Distributed Systems".

## Not verified on a fetched page

- q10, option d: the SRE book uses a smartphone and the cellular network as its example. The option generalizes this to "phones and mobile networks".
- q6 (available but not reliable) uses the reliability pillar's definition of reliability. The definition of availability as a share of time comes from the chapter.

## Design notes

- New decisions compared with the bank: the error-budget term, the resilience term, Managed Service for Prometheus, the RTO term, latency as the plain signal, available vs reliable, SLO monitoring with burn-rate alerts, surviving a regional outage (Spanner multi-region plus a dual- or multi-region bucket), separate latency for failed requests, and the case against a 100 % SLO.
