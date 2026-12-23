# QZ-enna-38-bgp-hijacking-route-leaks — end-of-chapter quiz

`content/enna/quizzes/38-bgp-hijacking-route-leaks.yaml`: 10 questions on 3.4.3 (7 single, 2 multi, 1 dragdrop). Check: 0 problem, 0 warning. Single answers: b d a c c a d; the right option is never strictly the longest (questions 01 and 03 have options of equal length).

## Sources

Read with curl: RFC 4271, 6811, 7454 and 7908 (relevant sections); `docs.thousandeyes.com` (BGP monitoring, RPKI status, route visualization). No refusal. No `www.cisco.com` page was needed, because no question depends on the default behavior of IOS XE. The ThousandEyes pages carry a pointer for AI tools (`llms.txt`, `.md` versions): ignored.

## Doubts

- 05, 06, 09 and 10: what each network does with an Invalid route, or how it chooses between two routes, is always given in the stem.
- 09: RFC 7908 says that the second provider prefers the announcement of a customer to that of a peer. The complete order of preference is in the stem.
- 10: the diversion behind a network that validates follows from the two tables of the exhibit and from the longest match. No source describes this exact case.
- 07: in BGP data, an exact-prefix hijack and a leak with re-origination look alike. The targets therefore say where the packets end.
- 06: NotFound follows RFC 6811 (no ROA covers the prefix).
- All routes are invented, with documentation addresses and AS numbers. The /25 prefixes are accepted by the networks named in the stem or exhibit.

## Chapter to complete / correct

- Chapter 38, section `rpki-status`, sentence "It doesn't protect your prefix in networks that don't validate." To complete: a network that validates can still see its own traffic diverted, if its provider accepts the more-specific Invalid route (question 10). Source for the validation: https://www.rfc-editor.org/rfc/rfc6811
- Chapter 38, section `leak-forms`, sentence "The second provider accepts them, because it prefers the routes of a customer." Correct, confirmed in section 3.1 of https://www.rfc-editor.org/rfc/rfc7908
- No sentence found wrong.
