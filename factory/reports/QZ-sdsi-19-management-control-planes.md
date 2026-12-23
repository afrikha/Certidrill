# QZ-sdsi-19-management-control-planes: end-of-chapter quiz

Quiz `content/sdsi/quizzes/19-management-control-planes.yaml`: 10 questions (1.4.1 = 10); 7 single, 2 multi, 1 dragdrop. `npx tsx factory/check-quiz.ts sdsi 19-management-control-planes`: 0 problems, 0 warnings. The right answer is the longest option in 1 of the 7 single questions.

## Sources (read 2026-12-23)

- With `curl`, searched for the points used: RFC 2865, 3580, 3871, 6192, 6811, 7454, 8907, 9110; SP 800-53 Rev. 5 (AC-2, AC-3, AC-5, AU-9).
- With WebFetch, alone in its message, extracts chosen by a tool: Protecting Your Core: Infrastructure Protection Access Control Lists.
- No access refused, no instruction addressed to an AI seen.

## Doubts

- Question 4: the behavior of the routers without their manager is given in the stem. RFC 3871 requires a console that works independently of the network. The tested procedure is design advice from the chapter.
- Question 6: that an out-of-band access must not depend on the production network for its names and its jump host is the chapter's design rule. RFC 3871 gives the definition and the reason for a separate channel, not these two cases.
- Question 7: jump host and local emergency account are established practice, written in the chapter without a source. The requirements of the targets decide.
- Question 8: the measurements are invented. RFC 6192 says that the rates depend on the network and must be analyzed periodically. It doesn't describe a mass restart.
- Question 9: the meaning of the three states is in the exhibit. The policy of the routers is given in the stem.
- Question 10: SP 800-53 describes separation of duties, two-person approval, temporary and emergency accounts, and protection of audit records. The combination is design advice, and each requirement of the exhibit decides.
- No question depends on the protection of the TACACS+ body.

## Not repeated from the mock exam

The 22 stems of the `sdsi-1d-` questions on 1.4.1 were read first. Close subjects with another decision: question 9 and `sdsi-1d-valid-origin-wrong-path` (here, five announcements to classify); question 6 and `sdsi-1d-oob-shares-core` or `sdsi-1d-aaa-during-outage` (here, names and jump host); question 8 and `sdsi-1d-policing-new-platform` (a limit, not a source). Question 10 is close to `sdsi-1b-manual-change-at-night` on the emergency right that expires; it adds the two-person approval and the place of the records.

## Chapter to complete / correct

No error found. Points tested that the chapter could add:

- Chapter 19, row "Unknown systems reach the infrastructure addresses | Infrastructure filter at the edge of the network": add that the filter lets transit traffic pass and explicitly permits the external BGP neighbors (question 3). https://www.cisco.com/c/en/us/support/docs/ip/access-lists/43920-iacl.html
- Chapter 19, row "A network announces a prefix that isn't its own | **Origin validation** (RPKI)": add the three states and the fact that a prefix without authorization is NotFound, usually accepted (question 9). https://www.rfc-editor.org/rfc/rfc6811.html
- Chapter 19, row "HTTPS, with a certificate that is verified": add that scripts must verify it too (question 5). https://www.rfc-editor.org/rfc/rfc9110.html
- Chapter 19, "**Separate duties.** The person who writes a policy isn't the one who approves its deployment.": add the emergency role with an end and an alert (question 10). https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf
