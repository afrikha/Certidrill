# QZ-clf-c02-38-integration-business-support

Quiz: `content/clf-c02/quizzes/38-integration-business-support.yaml` (10 questions, `clfc02-qz-38-01` to `-10`). Check: `npx tsx factory/check-quiz.ts clf-c02 38-integration-business-support` → 0 problem(s), 0 warning(s).

Objectives: 3.8.1 (Q1, Q5, Q7), 3.8.3 (Q2, Q10), 3.8.8 (Q3, Q6), 3.8.2 (Q4), 3.8.9 (Q8), 3.8.10 (Q9). Multi: Q7, Q8, Q10.

Pages fetched (2026-12-05): SQS FAQs, EventBridge Scheduler user guide, AWS Support plan comparison, SES developer guide, Amazon Connect admin guide, AWS Professional Services, SNS developer guide, Step Functions developer guide, AWS Support case management.

## Chapter issues (not edited)

- **Amazon Connect renamed.** The admin guide page is now titled "What is Connect Customer? - Amazon Connect Customer" and says Amazon Connect Customer was previously called Amazon Connect; Amazon Connect is now a set of AI solutions for different business functions. The chapter (and the exam guide v1.3) still say "Amazon Connect". The quiz keeps "Amazon Connect" (exam name); the chapter could add a note.
- **Support response times.** The plan comparison page gives business/mission-critical system down: Business Support+ < 30 min, Enterprise Support < 15 min, Unified Operations < 5 min. The chapter does not give the Business Support+ figure (30 min); worth adding, since it is what separates Business Support+ from Enterprise Support.
- **SES sender authentication.** The chapter lists DKIM, SPF, DMARC and "reputation dashboards"; the SES welcome page fetched mentions only Easy DKIM and bounce/complaint notifications. Not wrong, but not verified on the fetched page; the quiz does not use it.
- **Basic Support and Trusted Advisor.** The plan page says Basic includes Trusted Advisor "core checks"; the chapter does not say so (Q10 uses it).
- **Case types.** The case management page calls quota cases "Service limit increase"; the chapter says "service quota increase case". Same thing; wording only.

## Doubts

- Q5 (Step Functions) is tagged 3.8.1 because the chapter teaches Step Functions in the 3.8.1 section, although the guide's 3.8.1 lists only EventBridge, SNS and SQS.
- Q4: the SES page states the SMTP interface; it does not say explicitly that "no code change" is needed for an SMTP application (inferred from SMTP support).
- Q9: the designated TAM column of the plan page was ambiguous in the fetched summary; Q9 does not rely on it. Q10's explanation (TAM with Enterprise Support and Unified Operations) relies on the chapter and the mock bank.
