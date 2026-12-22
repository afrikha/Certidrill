# QZ-cbrcor-25-devsecops

Quiz `content/cbrcor/quizzes/25-devsecops.yaml`: 10 questions, `check-quiz` 0 problem, 0 warning. Objective: 2.10.1. Types: 5 single, 2 multi, 2 dragdrop, 1 ordering. The correct answer is the longest option in none of the 5 single questions.

## Doubts and unverified facts

- Question 7 (order for introducing a gate): no page gives this order. It rests on the conditions in the stem. GitLab documents a warn mode to test a policy before it is enforced, and SP 800-204D (5.3) says that the measures can't all be introduced at once.
- Question 8 (emergency path): the three rules and the durations are in the stem. DORA supports one process that is fast enough for emergencies too, and an approval by a person other than the author.
- Question 6: OWASP supports the hash of the session value. Sending deployment records to the SIEM is a deduction from the chapter and from SP 800-61 Rev. 3, DE.AE-07 (integrate contextual information into the analysis); no page read says it for deployments.
- Question 5: the indicators and figures are invented. SP 800-218 (PO.4.1) recommends indicators, but doesn't name these.
- Question 4: the recommendations are in the sources; the consequences come from the chapter's table (judgment, not a standard).
- Question 3: the push result is shortened (the long line is wrapped, the last lines are omitted).
- The GitLab page on DAST doesn't say in words that the source code isn't needed. It says that DAST is language-neutral and examines the running application from the outside.
- SP 800-218, SP 800-204D and SP 800-61 Rev. 3 were downloaded with WebFetch and read as extracted text.

## Chapter to complete / correct

- Chapter `25-devsecops`, section "Which test finds what": "For a purchased product without source code, only DAST is possible." Too absolute: the table above it lists container scanning (if the product is an image) and penetration tests, which don't need the source either. Suggested text: "For a purchased product without source code, SAST isn't possible; DAST is." Source for DAST: https://docs.gitlab.com/user/application_security/dast/
- Same chapter, section "Secrets in code": "**push protection**, which refuses the commit before the secret reaches the server". The push is refused, not the commit, which already exists locally. To complete: the protection examines each commit of the push, so a later commit that deletes the secret isn't enough (question 3). Source: https://docs.gitlab.com/user/application_security/secret_detection/secret_push_protection/
- Same chapter, section "Protecting the pipeline", exam trap on signatures: to complete with "This holds only while the key is safe. After the compromise of a build server, revoke the key and build again from the verified source on a clean server" (question 10). Source: https://cheatsheetseries.owasp.org/cheatsheets/Software_Supply_Chain_Security_Cheat_Sheet.html (build threats modify an artifact without touching the source; isolated, temporary builds; hardened signing infrastructure).
- Same chapter, section "From the scenario to the recommendation": "without tokens or passwords in them". To complete: a session value is replaced by its hash when the events of one session must be linked (question 6). Source: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html

## Mock-exam questions

No error found in the 14 questions of 2.10.1 that were read for this quiz.
