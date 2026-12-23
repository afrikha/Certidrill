# QZ-spcor-18-management-plane-ddos — end-of-chapter quiz (2026-12-23)

`content/spcor/quizzes/18-management-plane-ddos.yaml`: 10 questions (single 8, multi 1, ordering 1). Objectives: 1.6.1 ×3, 1.6.2 ×3, 1.6.3 ×2, 1.6.4 ×2. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 1 of 8 singles.

## Sources (read 2026-12-23)

- www.cisco.com with WebFetch, alone in its message: ASR 9000 26.x "Configuring AAA Services", whole page in three parts (extracts).
- sec.cloudapps.cisco.com with WebFetch: "Service Provider Security" and the DDoS guide. The second one was sent in the same message as a local command; the rule names www.cisco.com only.
- RFC text files, searched, not read in full: 8907, 2865, 6750, 9110.
- No refusal, no instruction addressed to an AI.

## Figures recomputed

Question 10: legitimate 1.0 + 1.5 + 0.5 = 3 Gbps; flood 8 + 5 + 1 = 14; without PE1's flood 6 + 3 = 9; without PE2's and PE3's 8 + 3 = 11; total 17.

## Doubts

1. Question 6: that a RADIUS packet shows the user name follows from RFC 2865, which hides the password only. "Only with TACACS+" for the commands is the sentence of the IOS XR guide, "Command accounting is not supported on RADIUS, but supported on TACACS."
2. Question 7: the page names ACLs as a way to track flows and describes the classification ACL as permitting everything. That this suits the situation of the stem is a comparison of the methods, as in the chapter.
3. Question 8: the stem says that the sinkhole already announces its block, because the page doesn't fix the place of this step.
4. Question 9: one account per application with the smallest role is a general principle (section `rest-api-security` of the chapter). The two RFCs cover the credentials and the codes, not this principle.
5. Question 3 says that the controller follows the HTTP standard: RESTCONF uses `401` differently.
6. The full browser title of the AAA page was put together from the book and chapter names.

## Chapter to complete / correct

- Chapter `18-management-plane-ddos`, section `traceback`, table row "Classification ACL | Entries that permit and count; `log-input` also records the input interface": confirmed in part. The service provider page names `log-input` for ACLs of the traceback phase, not for the classification ACL. Nothing to change. Source: https://sec.cloudapps.cisco.com/security/center/resources/service_provider_infrastructure_security.html
- No error found.
