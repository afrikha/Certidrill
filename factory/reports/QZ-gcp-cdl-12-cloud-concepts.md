# QZ-gcp-cdl-12-cloud-concepts — report

File: `content/gcp-cdl/quizzes/12-cloud-concepts.yaml` (10 questions, en + fr; `check-quiz` 0 problems, 0 warnings).

Objectives: 1.2.1 (q2, q6), 1.2.2 (q1, q3, q7), 1.2.3 (q5, q9), 1.2.4 (q4, q8, q10). Multi: q7, q9.

## Facts verified (WebFetch, 2026-12-01)
- Hybrid vs multicloud: "multicloud setups include hybrid cloud setups but a hybrid cloud is not automatically considered multicloud"; a hybrid cloud with private resources plus at least two public providers is also multicloud (what-is-hybrid-cloud, what-is-multicloud). This is the basis of q6.
- Internal IPs are not publicly routable; external IPs are reachable from the internet; IPv6 can be internal or external (vpc/docs/ip-addresses). Regional external IPv6 is in Preview, but it is not used as an answer.
- Cloud Interconnect avoids the public internet; Cloud VPN traffic "traverses the public internet" (interconnect overview). Cloud CDN serves cache hits from the edge (cdn overview).
- Regions have 3+ zones; a zone is a single failure domain; regional resources are redundant across zones; multi-regional services survive the loss of a region (geography-and-regions). The EU multi-region = data centers within EU member states, with automated failover (storage/docs/locations).
- Service models: IaaS disadvantage "responsible for your own data security and recovery"; SaaS disadvantage "integration issues with your existing tools"; Cloud Run and App Engine given as PaaS; the models are "not mutually exclusive" (paas-vs-iaas-vs-saas).

## Doubts / notes
- The IPv4 exhaustion fact (q1) is in the chapter and is well known, but it is not stated on the fetched IP addresses page.
- The chapter's 1.2.2 trap ("latency → CDN or another region; bandwidth → bigger connection") is consistent with the docs. It could name Cloud Interconnect explicitly as the bandwidth answer.
- No out-of-date chapter content found for 1.2.x.
