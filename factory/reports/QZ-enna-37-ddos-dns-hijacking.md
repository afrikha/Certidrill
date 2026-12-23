# QZ-enna-37-ddos-dns-hijacking — end-of-chapter quiz

`content/enna/quizzes/37-ddos-dns-hijacking.yaml`: 10 questions (7 single, 2 multi, 1 dragdrop). Check: 0 problem, 0 warning. Objectives: 3.4.1 = 5, 3.4.2 = 5. Single answers: b d a c d b c; the right option is the longest in 1 of 7.

## Sources

Read with curl: `docs.thousandeyes.com` (DNS tests, packet loss missing in the path visualization, Internet Insights, BGP alerts, data collected by the Endpoint Agent), RFC 4033, 4732, 4987, 9319 and 9499, NIST SP 800-81r3 and SP 800-189 (long documents: the relevant sections, not the whole text). No refusal. No `www.cisco.com` page was needed. The ThousandEyes pages carry a pointer for AI tools (`llms.txt`, `.md` versions): ignored.

## Doubts

- 01 and 05: the three kinds of attack are the classification of the chapter. RFC 4732 and RFC 4987 describe the resources, without the same table.
- 03: the periodic pattern of a policing device is documented. "Most likely" is used, because the other facts of the stem only support it.
- 06: Internet Insights says that an outage can itself come from a DDoS attack. The question therefore doesn't say what caused the event inside the provider, only that it isn't an attack on the company's link.
- 08: the resolver keeps each record until its TTL expires (in the stem). "After its records expire" includes the name servers in its cache, whose TTL can differ from that of the address.
- 09: the plan of the diversion (all the traffic through AS 64506) is given in the stem. No question says that a diversion always adds latency.
- 10: automatic signing of every change is given in the stem. RFC 4033 says that DNSSEC gives origin authentication and integrity; that a change made with a stolen account is signed too follows from the stem.
- All figures are invented.

## Chapter to complete / correct

- Chapter 37, section `false-positives-dnssec`, sentence "**Valid**: the signatures form a chain up to the root." To complete: Valid doesn't exclude a zone modified on the authoritative server, if this server signs the changes (question 10). Source: https://www.rfc-editor.org/rfc/rfc4033
- Chapter 37, same section, row "Split DNS": could cite the definition of RFC 9499, section 6. Source: https://www.rfc-editor.org/rfc/rfc9499
- Chapter 37, section `ddos-mitigation`, check 1. To complete: the company must also withdraw its own announcement if all the traffic must go through the mitigation provider (question 09).
- No sentence found wrong.
