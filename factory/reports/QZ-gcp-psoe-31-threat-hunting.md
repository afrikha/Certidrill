# QZ-gcp-psoe-31-threat-hunting — report

Quiz: `content/gcp-psoe/quizzes/31-threat-hunting.yaml` (10 questions, English only). `npx tsx factory/check-quiz.ts gcp-psoe 31-threat-hunting` → 0 problem(s), 0 warning(s).

Objectives: 3.1.1 (q2, q8), 3.1.2 (q1, q9), 3.1.3 (q6), 3.1.4 (q4), 3.1.5 (q3, q10), 3.1.6 (q5), 3.1.7 (q7). Types: 8 single, 2 multi (q8, q10).

## Chapter issues against the current docs (fetched 2026-12-01)

- **Case sensitivity of search (3.1.1).** "Understand search" says searches are case-insensitive by default; in that mode string variables of `match:` are lowercased in results (Base64 example: project the field in `outcome:` or use a Case-Sensitive search). The chapter presents `nocase` and `/i` as the way to ignore case and never mentions the default or the Case-Sensitive search option. Mock question `gcppsoe-3a-udm-encoded-powershell` marks option d (regex without `nocase`) wrong because of letter case: with the default case-insensitive setting this may be debatable; please review.
- **Entity context joins (3.1.1 table, 3.1.7).** The chapter says "`graph.` fields (one join allowed in search)". "Conduct entity context searches" lists as a limitation that entity context can't be joined with event queries. Quiz q7 relies on the page, not on the chapter.
- **ECG time picker (3.1.7).** The page says the time picker selects context active in the Entity Graph, not the ingestion time; the chapter doesn't say it (q7 tests it). ECG searches cover up to 365 days; stats 90 days.
- **Statistics page** confirms `earliest`/`latest`, `by`/`over every`, array truncation 1,000 (search) / 25 (rules, dashboards), and the ingestion-processing delay.

## Doubts and facts not verified on a fetched page

- q10: that Secret Manager secret-version access is a Data Access (off by default) operation comes from the general rule on "Cloud Audit Logs overview"; the Secret Manager audit page was not fetched.
- q6: priority 65535 of the implied rules is not stated on the fetched firewall logging page (it states that implied rules can't be logged and that logging records allowed/denied connections with a rule reference).
- q3 (incident-based hypothesis) cites "Understand search" only as the hunting tool; no fetched page covers hypothesis development itself.
