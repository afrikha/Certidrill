# QZ-dcit-44-intersight-automation — end-of-chapter quiz, DCIT chapter 44 (2026-12-23)

`content/dcit/quizzes/44-intersight-automation.yaml`: 10 questions, objective 4.2.7. `npx tsx factory/check-quiz.ts dcit 44-intersight-automation`: 0 problem, 0 warning. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. The right answer is the longest option in 1 of 7 `single` questions.

## Pages read

- intersight.com/help/saas: Servers, Settings, Troubleshooting, Workflow Designer, Monitoring Workflow Requests, Rollback Workflow Executions. intersight.com/apidocs/introduction: error, security, faq, overview. These pages need JavaScript and were read with a local headless browser.
- docs.ansible.com: `intersight_server_profile`, `intersight_rest_api`.
- No www.cisco.com page was needed for this chapter.

## Doubts

- No question depends on the codes 401 and 403, as the notes ask. Question 1 shows the 404 body without its code.
- Question 6: "the user can open the workflow" is a fact of the finding. The page says that `Execute` is not displayed when a privilege is missing. The rollback page lists the state Not Supported without a definition; the question describes the case in words.
- Question 7: the table uses the three columns that the Servers page defines; the values are written for the quiz.
- Question 8: the page asks for the deletion of the key before the change of the role, and says that an active key must be disabled first. The chapter does not give the second fact, so the stem states it.
- Question 10: the default content of a deployment is not in the chapter; the exhibit gives it. How somebody changed the boot order outside Intersight is not described.

## Chapter to complete / correct

- `44-intersight-automation`, section `api-key-faults`. Sentence: "Intersight requires a clock synchronized with internet time.", with the table row "401 for every call, from one machine only … Clock of the client" and the worked case that rests on it. The pages read ask for a synchronized clock for the **device connector**, not for an API client; the security page of the API asks only for a `Date` header in the RFC 1123 format. Find a page for the API client, or change the worked case. No quiz question uses it. Source: https://intersight.com/apidocs/introduction/security/
- `44-intersight-automation`, same section. Row "The user has a new role, the key keeps the old rights", "Delete the key **before** the role change, then create a new one": add that an active key must be disabled before it can be deleted. Source: https://intersight.com/help/saas/settings
- `44-intersight-automation`, section `profile-deployment`. Sentence: "In IMM, drift isn't detected for storage, boot order, BIOS, virtual media and syslog policies, nor for pools": add the way to repair such a change: by default a deployment sends only the modified policies, so all the associated policies must be deployed. Add that the check for drift takes place every 30 minutes. Source: https://intersight.com/help/saas/configure/servers
- `44-intersight-automation`, same section, table of the statuses: "Not Deployed" is also a status of its own (server assigned, configuration never applied), not only a reason of Inconsistent. Same source.
- Mock-exam questions of this objective: nothing wrong found.

## Access

No refusal, no page instruction addressed to an AI in the text read. One guessed help address answered "Page Not Found" and is not used. No git command, no sub-agent.
