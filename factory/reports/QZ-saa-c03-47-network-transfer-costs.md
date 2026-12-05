# QZ-saa-c03-47-network-transfer-costs — report

Quiz: `content/saa-c03/quizzes/47-network-transfer-costs.yaml` (10 questions, 8 single + 2 multi; positions 6–10: 2 multi). Check: 0 problem(s), 0 warning(s).

Objectives: 4.4.7 (Q1), 4.4.10 (Q2, Q8), 4.4.4 (Q3), 4.4.13 (Q4, Q10), 4.4.3 (Q5, Q6), 4.4.8 (Q7), 4.4.11 (Q9). The mock-exam questions of these objectives were read; the quiz avoids their decisions (ALB redirect/fixed response, ALB consolidation, NAT instance → NAT gateway, NAT instance for dev, alias at apex, Resolver endpoints, single NAT for test, regional NAT for least overhead, S3/DynamoDB gateway endpoints, Kinesis interface endpoint, cache key + Origin Shield, CloudFront in front of S3, SQS buffering, usage plan tiers).

## Pages fetched (2026-12-05)
Choosing a routing policy (Route 53); Understanding data transfer charges (AWS Data Exports); egress-only internet gateway; API Gateway request throttling; Network Load Balancers; Edit target group attributes for your NLB; How Elastic Load Balancing works; Pricing for NAT gateways; Regional NAT gateways; S3 replication; Global Accelerator FAQs; What is AWS Global Accelerator?; WAF rate-based rule statements; Lambda reserved concurrency; CloudFront pricing page; EC2 On-Demand pricing page (data transfer section not rendered, not used).

## Doubts / unverified
- Q8: "EC2 to S3 in the same Region has no transfer charge" and the CRR transfer being paid once per object come from the chapter; the S3 replication page fetched gives no pricing. The same page states CRR timing "within 24-48 hours (not SLA backed)" in the fetched summary, which looks unusual (15 minutes with S3 RTC); the stem uses a weekly refresh so timing does not decide the answer.
- Q7: the regional NAT gateway page says it keeps "zonal affinity" and processes traffic across zones only while it expands into a new zone (up to 60 minutes); the option is treated as avoiding cross-zone NAT traffic in steady state.
- Q5: the Classic Load Balancer not supporting UDP and ALB addresses changing over time are general knowledge, not on a fetched page.
- Q9: Global Accelerator pricing (fixed fee, DT-Premium) is not on the fetched pages; the explanation only says "adds its own fees".

## Chapter issues (47-network-transfer-costs)
- **CloudFront section**: `docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PriceClass.html` now redirects to the CloudFront pricing page, and that page (as fetched) no longer describes price classes; it presents flat-rate plans whose **Free plan** allowance is 1M requests and 100 GB of data transfer. The chapter's "always-free tier 1 TB and 10,000,000 requests" and the price-class region lists could not be verified; please recheck against the pay-as-you-go part of the pricing page. "Origin fetches from AWS origins are free" is confirmed on the page only for flat-rate plans ("automatically waived").
- **Interface endpoints, Global Accelerator and NAT rates** (hourly and per-GB figures) were not verified (pricing pages not fetched or not rendered).
- **NLB cross-zone**: confirmed (off by default; EC2 data transfer charges apply when on). ALB: cross-zone always on at the load balancer level, can be turned off per target group — matches.
- **Regional NAT gateway**: chapter facts (no public subnet, up to 60 minutes to expand, public NAT only) confirmed; per-AZ hourly billing not on the fetched page.
- **API Gateway**: the throttling page no longer states the 10,000 rps / 5,000 burst defaults (it points to the quotas page); not contradicted.
- Mock questions read: nothing found wrong against the fetched pages.
