# QZ-clhct-62-meeting-security-compliance — end-of-chapter quiz (2026-12-23)

`content/clhct/quizzes/62-meeting-security-compliance.yaml`: 10 questions, 6.1.3 (5: positions 1, 3, 5, 7, 8) and 6.1.4 (5). Single 7, multi 1, ordering 1, dragdrop 1. Check: 0 problem, 0 warning. Correct positions of the `single` questions: d, a, c, b, a, b, c. The correct option is the longest in 2 of 7 (question 5 by two characters, question 10 with four options of equal length).

Decisions tested: who has the key, DLP before the file opens, *VOIPonly* type against telephone audio, criteria of an eDiscovery search, one different security code, order of the events of real-time file DLP, session type made mandatory for a team, measure for four requirements, content that an officer can find, message that survives after the release of a matter. Compared with the 18 questions of 6.1.3 and 6.1.4 and with the retention and legal hold questions of CLCOR (55, 56, 5.5.1, 5.6.1). A first version of question 4 (message deleted by its author) was replaced, because `clcor-5d-msg-what-officer-still-finds` already tests it.

## Pages read

On `https://help.webex.com/en-us/article/`, with `curl` (200): `5h5d8ab`, `n4f016ab`, `nsj2xpfb`, `rzam8`, `nqmr56k`, `nvxjt52`, `DOC-21569`, `nmbm0jk`; searched by keyword: `ov50hy`, `nlapmibb`, `nedfu0h`. Fetched but not used: `nhxkyce`, `np3c1rm`, `yr6g4bb`. Also https://developer.webex.com/compliance/docs/webex-real-time-file-dlp-basics (200, readable without a browser). No page of www.cisco.com.

## Doubts

- Question 8, certificate of a room device: the source is `nedfu0h`, already used by the mock exam. The two references of the question cover the three other matches, and `5h5d8ab` mentions the external certificate only briefly.
- Question 9: the 12-month values are those of the exhibit, not limits of the product.
- Question 10: the page says that the purge runs constantly, without a delay in hours. The nearest date is 12 days before the date of the question.
- No question on the browser or Linux clients in Zero-Trust meetings: `n4f016ab` excludes Linux, `5h5d8ab` accepts it.

## Chapter to complete / correct

- Section `retention`: nothing to correct. The purge "isn't recoverable" and applies to old content, as written.
- Section `deploy-zero-trust`, optional: state that a default meeting type doesn't stop the host from choosing another allowed type. Question 7 rests on this, and the chapter says it only through the exhibit. Source: https://help.webex.com/en-us/article/nsj2xpfb
