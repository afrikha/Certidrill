# QZ-spcor-52-yang-netconf-restconf — end-of-chapter quiz (2026-12-23)

`content/spcor/quizzes/52-yang-netconf-restconf.yaml`: 10 questions, all `draft`. Objectives: 5.4.1 (1, 5), 5.9.1 (2, 4, 6, 7, 9, 10), 5.9.2 (3, 8). Types: single 6, multi 2, dragdrop 1, ordering 1. Right answers of the `single` questions: a 1, b 2, c 2, d 1; the right answer is the longest option in 1 of 6. `check-quiz.ts`: 0 problem, 0 warning.

## Sources (read 2026-12-23)

- www.cisco.com with WebFetch, which returns extracts: IOS XE 26 guide, chapters NETCONF and RESTCONF; ASR 9000 24.x guide, chapter on NETCONF; ASR 9000 26.x programmability guide, chapter on NETCONF (read, not cited). Each fetch was alone in its message. No `curl` on that site.
- RFC 6241, 6242, 7950, 8040, 8340, 8343: texts downloaded from www.rfc-editor.org to the private scratch folder.

## Doubts and choices

1. Question 6: the discard of the uncommitted changes when a lock is released is in RFC 6241, section 8.3.5.2. The stem names the RFC, not a system.
2. Question 7: `ncsshd` "Not Running" with RESTCONF alone is the output of the IOS XE page. The stem says that one element is missing on each router. The behaviour of `/restconf` without the line `restconf` isn't described by a code, only as "doesn't work".
3. Question 8: rests on RFC 8040 only. The stem says that the body of the `PUT` contains only the values shown, so without an address.
4. Question 10: the end of the open sessions when the candidate is **enabled** is stated in the chapter and in the IOS XE 17.15 page cited by the ENCOR quiz (`encor-qz-45-04`). The extract of the 26 page received here attached the sentence to the change of datastore when the feature is disabled: to be read again by a human. The capability lists are composed from the names in RFC 6241.
5. The title of the IOS XR page is the one that WebFetch returned.

## Chapter to complete / correct

Nothing wrong was found. Optional additions, tested by the quiz:

- `52-yang-netconf-restconf`, section `netconf-protocol`, after "It disappears when that session ends, even if the connection fails.": only the session that took the lock can release it with `unlock`, and the uncommitted changes of the candidate are discarded with the lock. https://www.rfc-editor.org/rfc/rfc6241.txt (sections 7.6 and 8.3.5.2)

## Access

No refusal, no instruction addressed to an AI noticed.
