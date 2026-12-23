# QZ-sdsi-21-application-flow-data — end-of-chapter quiz (2026-12-23)

`content/sdsi/quizzes/21-application-flow-data.yaml`: 10 questions (6 single, 3 multi, 1 dragdrop), all on 2.1.1. Check: 0 problem, 0 warning. Single answers: c b d a b c; the right option is the longest in 1 of 6.

## Sources

Read with curl and searched by keyword: NIST SP 800-41 Rev. 1, SP 800-94, SP 800-207A (PDF and CSRC pages), RFC 7011, RFC 5103. No `www.cisco.com` page was needed. No refusal, no instruction addressed to an AI.

## Doubts

- 04, 09: that traffic inside a host or a subnet doesn't reach the network firewall is given in the stem or in the exhibit.
- 06: the position of the gateway and the sealed mail servers are in the stem. SP 800-41 describes host firewalls that filter hosts of the same subnet.
- 08: the unencrypted PostgreSQL traffic is stated, because recognition of the application depends on it.
- All tables and companies are invented.

## Chapter to complete / correct

- Chapter 21, no sentence found wrong.
- To complete, chapter 21, "Blind spots": the points already listed in `Q-sdsi-2a.md` (data sent through the internal DNS resolver, https://attack.mitre.org/mitigations/M1037/ ; saturated internet link, https://attack.mitre.org/techniques/T1498/).
- To complete, chapter 21, "Where was it collected?": AWS flow logs don't capture the traffic between two pods that share a network interface. Source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-limitations.html
