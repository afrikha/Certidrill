# QZ-gcp-gail-12-data-types — report

File: `content/gcp-gail/quizzes/12-data-types.yaml` (10 questions, English only, 8 single + 2 multi). `npx tsx factory/check-quiz.ts gcp-gail 12-data-types`: 0 problem(s), 0 warning(s).

Coverage: 1.2.1 (q3, q6, q9), 1.2.2 (q1, q4, q7), 1.2.3 (q2, q5, q8, q10).

## Doubts
- The six characteristics (completeness, consistency, relevance / availability, cost, format) come from the exam guide; no official Google page groups them into "quality" vs "accessibility" as the chapter does. Q3, Q6 and Q9 rely on that grouping plus the Cloud blog "Preparing and curating your data for machine learning" (2018, still online) for consistency (units, representations), missing values and relevance.
- Q9 (first name as an irrelevant feature that can skew results) follows the blog's cardholder-name example; the fairness clause is the chapter's reasoning, not quoted from Google.

## Chapter issues (12-data-types.en.md) against current Google docs
- Google's "What is Unstructured Data?" page lists **IoT sensor streams** and **unstructured event logs** as unstructured, and **CSV** as structured or semi-structured. The chapter lists "sensor readings with timestamps" as structured and "log files" as semi-structured. Not contradictory in every case, but worth a nuance; the quiz avoids sensors and logs.
- The same page gives unstructured data as 70–90 % (85–90 % in its table) of enterprise data; the chapter says "the large majority", which is consistent.
- "Typical storage on Google Cloud: ... the BigQuery data warehouse" for structured data is consistent with the BigQuery overview; the unstructured page also mentions BigQuery object tables over unstructured files (not covered by the chapter, fine at this level).
