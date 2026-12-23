# QZ-sdsi-18-public-cloud-tunnels: end-of-chapter quiz

Quiz `content/sdsi/quizzes/18-public-cloud-tunnels.yaml`: 10 questions (1.3.3 = 10); 8 single, 1 multi, 1 dragdrop. `npx tsx factory/check-quiz.ts sdsi 18-public-cloud-tunnels`: 0 problems, 0 warnings. The right answer is the longest option in 1 of the 8 single questions.

## Sources (read 2026-12-23, with `curl` and its own User-Agent, searched for the points used)

- AWS: encryption in Direct Connect, Site-to-Site VPN quotas, redundant connections, private IP VPN, Site-to-Site VPN in the connectivity options white paper, IAM best practices.
- Microsoft Learn: active-active gateways, tutorial for a VPN between Azure and AWS.
- No page of www.cisco.com was needed for this quiz. No access refused, no instruction addressed to an AI seen.

## Doubts

- Question 3: the rights of the shared role and the record of the actions are facts of the stem. The IAM page gives the least-privilege principle, not the case of a VPN route.
- Question 4: "each connection always stays in one tunnel" is given in the stem. Microsoft documents that Azure attempts to use the same tunnel for one flow.
- Questions 4, 7 and 8: the capacity of a tunnel and the equal sharing are given in the stem or the exhibit.
- Question 9: the limit of 100 prefixes, not adjustable, is in the AWS quotas for a virtual private gateway. The closing of the session beyond the limit isn't on that page: the stem gives it.
- Question 10: the preference for the circuit relies on BGP, as the stem says. The routing detail (more specific prefixes) is left out.
- The exhibits are written for the questions.

## Not repeated from the mock exam

The stems of the `sdsi-1c-` questions on 1.3.3 and of the `sdsi-1b-` questions on 1.2.4 were read first. A draft on asymmetric tunnels and a draft on a hub with a single route table were dropped: `sdsi-1b-second-zone-breaks-sessions` and `sdsi-1b-hub-with-one-route-table` test them. Close subjects with another decision: question 4 and `sdsi-1c-four-tunnels-one-used` (one connection here, hundreds there); question 8 and `sdsi-1c-aws-single-points`; question 3 and `sdsi-1d-cloud-api-stolen-key`.

## Chapter to complete / correct

No error found. Points tested that the chapter could add:

- Chapter 18, "BGP also learns whatever the other side announces: filter the prefixes on both ends, and watch the limit on accepted routes.": add that announcing one larger prefix instead of many small ones keeps the total under the limit (question 9). https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html
- Chapter 18, "One flow normally stays in one tunnel. Eight tunnels don't speed up a single large copy.": add the answer, several parallel connections (question 4). https://learn.microsoft.com/en-us/azure/vpn-gateway/about-active-active-gateways
