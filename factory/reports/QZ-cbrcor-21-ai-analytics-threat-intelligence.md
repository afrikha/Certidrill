# QZ-cbrcor-21-ai-analytics-threat-intelligence

Quiz `content/cbrcor/quizzes/21-ai-analytics-threat-intelligence.yaml`: 10 questions, `check-quiz` 0 problem, 0 warning. Objectives: 2.1.1 (2, 5, 6), 2.11.1 (1, 4, 7, 9), 2.12.1 (3, 8, 10). Types: 5 single, 2 multi, 2 dragdrop, 1 ordering. The correct answer is the longest option in none of the 5 single questions.

## Doubts and unverified facts

- SP 800-150 and the Splunk workflow page give no strict order "merge, enrich, score, safelist, send". Question 7 therefore rests on the dependencies written in its stem.
- No page read gives a treatment per kind of indicator (question 9). SP 800-150 supports trust in the source, relevance, tolerance for disruption and log searches; the company's rules are in the stem.
- "New is not malicious" (question 3) and "an approved change explains only what it describes" (question 8) are reasoning on the scenario. The Talos page supports validation by analysts with the context of the environment, not these exact sentences.
- `developers.google.com` (Machine Learning Crash Course) has the clearest text on accuracy with rare positives, but the host is not accepted for Cisco: question 6 cites the Splunk scoring page. Its figures are calculated from the exhibit.
- The CISA mapping guide (PDF) could not be read with WebFetch: not cited.

## Chapter to complete / correct

- Chapter `21-ai-analytics-threat-intelligence`, section "Judge the result before you trust it", table row on drift: "Retrain on a schedule and after major changes". The AWS Machine Learning Lens lists "Retraining models on fixed schedules without considering actual data drift patterns" as an anti-pattern. Suggested text: "Monitor precision and recall, and retrain on recent labeled data when they fall or after major changes". Source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlperf06-bp03.html (also mlperf06-bp04.html). No quiz question depends on the schedule.
- Same chapter, section "What a Threat Intelligence Platform does", row "Normalize and deduplicate": "five sources reporting the same domain become one record with five sources". To complete: feeds that repeat the same original report count as one source (tested in question 9). SP 800-150 recommends recording provenance and rating the confidence of each source, but does not state this sentence: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- Same chapter, section "Apply AI-driven threat intelligence", row "Read reports": to complete with "the extraction score says that the value was read correctly, not that it is malicious" (tested in question 10). Reasoning, no source page to cite.

## Mock-exam questions

No error found in the questions of 2.1.1, 2.11.1 and 2.12.1 that were read for this quiz.
