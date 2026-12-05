# QZ-clf-c02-43-support-technical-resources

File: `content/clf-c02/quizzes/43-support-technical-resources.yaml` — 10 questions (7 single, 3 multi at positions 6, 8, 9). Check: 0 problem(s), 0 warning(s).

Objectives: 4.3.1 (q1), 4.3.2 (q7), 4.3.4 (q3, q10), 4.3.5 (q6), 4.3.6 (q2), 4.3.7 (q8), 4.3.8 (q4, q9), 4.3.9 (q5).

## Pages fetched (2026-12-05)
awssupport aws-support-plans, aws.amazon.com/premiumsupport/plans (comparison), case-management, trusted-advisor, cost-optimization-checks, health-api, repost.aws/knowledge-center/report-aws-abuse, repost.aws/faq, aws.amazon.com/architecture, aws.amazon.com/whitepapers, aws.amazon.com/blogs.

## Doubts / unverified
- q7/q8/q10 rely on the plan comparison page: Production system down < 1 hour in all three paid plans; Business-critical < 30 min (Business Support+), < 15 min (Enterprise), < 5 min from an Incident Management Engineer (Unified Operations); designated TAM only Enterprise and Unified Operations; full Trusted Advisor checks and Health API from Business Support+.
- q9: the Idle Load Balancers check covers only Classic Load Balancers, so the question uses "Unassociated Elastic IP Addresses" and "Idle NAT gateways" instead. The page title of repost.aws/faq was not returned by the fetch; the title "AWS re:Post FAQs" is the one already used by the mock bank.
- AWS Health events through Amazon EventBridge (all plans?) not verified; q9 asks for APIs only, so EventBridge is not among the options.

## Chapter remarks (not edited)
- Chapter says Developer, Business and Enterprise On-Ramp "are being discontinued": the docs give the date **January 1, 2027** (Enterprise On-Ramp customers auto-upgraded to Enterprise Support during 2026). Adding the date would help.
- Chapter's table says Security Incident Response is an Enterprise Support feature: correct, but the comparison page shows it "available for additional fee" with Business Support+.
- Chapter lists "strategic business reviews" for Enterprise; the comparison page now says "Personalized strategic support plan" (Enterprise and Unified Operations).
- Chapter, Unified Operations: "infrastructure event management" — the comparison page has no row by that name (AWS Incident Detection and Response, AWS Countdown Premium); the docs plan page still lists "infrastructure event management" for Unified Operations.
- Chapter's Trusted Advisor cost check example "idle load balancers": the check covers Classic Load Balancers only.
- The comparison page names the support engineers "Cloud Support Engineers" and mentions "Ops Agent credits" per plan — not in the chapter.
