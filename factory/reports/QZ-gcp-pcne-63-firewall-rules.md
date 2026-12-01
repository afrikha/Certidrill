# QZ-gcp-pcne-63-firewall-rules — report

File: `content/gcp-pcne/quizzes/63-firewall-rules.yaml` (10 questions, 2 multi in positions 6–10). Check: `npx tsx factory/check-quiz.ts gcp-pcne 63-firewall-rules` → 0 problem(s), 0 warning(s).

Objectives: 6.2.4 (Q4, Q6), 6.2.6 (Q8), 6.2.7 (Q1, Q5), 6.2.8 (Q2, Q9), 6.2.9 (Q3, Q7, Q10).

## Pages fetched (2026-12-01)
- docs.cloud.google.com/firewall/docs/firewalls (VPC firewall rules)
- docs.cloud.google.com/firewall/docs/tags-firewalls-overview (Secure tags for firewalls)
- docs.cloud.google.com/firewall/docs/firewall-rules-logging (Firewall policy rules logging overview)
- docs.cloud.google.com/firewall/docs/migrate-vpc-firewall-rules-overview (VPC firewall rules migration overview)
- docs.cloud.google.com/firewall/docs/migrate-firewall-rules-with-dependencies (Migrate VPC firewall rules that use network tags and service accounts)
- docs.cloud.google.com/firewall/docs/firewall-policies-rule-eval-order (Evaluation order for firewall policies and rules)

## Chapter issues
- **Migration and priorities.** The migration overview says rules that share a priority get unique priorities (deny before allow) and that numeric priorities aren't fully preserved; the chapter says the tool preserves "relative order", which is right, but readers may infer numeric priorities are kept. Worth one sentence.
- **Migration post-steps.** The overview recommends associating the policy, then disabling the VPC rules after validation; the `BEFORE_CLASSIC_FIREWALL` step of the chapter isn't on the fetched migration pages (sound practice, not contradicted).
- **Logging.** The logging page lists implied rules as not loggable but doesn't mention `goto_next` rules; the chapter's "Not loggable: ... `goto_next` rules" is unverified. Logging metadata (`exclude-all`/`include-all`) is not described on the fetched page.
- **Secure tags limits** worth adding to the chapter: one value per tag key per VM; at most 10 applying tag values per interface; purpose and purpose data can't be changed after key creation (used by Q3 and Q7).
- **Source tags and external IPs.** The firewall page states that source tags match only internal addresses (not external IPv4); the chapter doesn't say it (Q10 is built on the page; the trap callout on NAT/proxy sources is close).
- The migration tool is still `gcloud beta compute firewall-rules migrate` (chapter correct).

## Unverified facts
- Q10 option b explanation: that source service accounts also match only internal addresses is inferred from the same page section on implied sources (stated there for source tags; the page groups tags and service accounts).
