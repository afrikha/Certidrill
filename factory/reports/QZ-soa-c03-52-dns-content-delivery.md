# QZ-soa-c03-52-dns-content-delivery

File: `content/soa-c03/quizzes/52-dns-content-delivery.yaml` (10 questions, 5.2.1-5.2.3 covered; multi at 6, 7 and 9). Check: 0 problem(s), 0 warning(s).

## Pages fetched (all references point to them)
VPC Resolver overview; private hosted zone considerations; health check types; Global Accelerator health check options; alias vs non-alias records; choosing a routing policy; CloudFront origin failover; CloudFront alternate domain names; CloudFront certificate requirements; restrict access to an S3 origin (OAC).

## Chapter issues (52-dns-content-delivery.en.md) — out of date
- "If the matching private zone has no record for the name and type, the resolver returns NXDOMAIN; it does not fall back to the public zone": the considerations page now documents a **public DNS fallback** option on private hosted zones (when enabled, VPC Resolver retries against public DNS). The default behavior is still NXDOMAIN. Add the option to the chapter. Q5 is written to be correct either way (zone keeps default settings). GA status of the option not checked further.
- Routing policies table and the private hosted zone list miss **AZ-affinity routing** (route to the same AZ, zone group or Region as the query, with fallback), which the routing policy page and the private zone page now list. Not used in the quiz.
- Private endpoint health checks from a health check source in the VPC: confirmed on the health check types page (chapter mentions them correctly).
- CloudFront certificate in us-east-1 and origin certificate in any Region: confirmed. Wildcard certificates don't cover the apex: confirmed.

## Unverified facts
- Q1: 169.254.169.253 (explanation only; the Resolver page only says VPC+2).
- Q8: the inbound endpoint answers with the view of its own VPC (the Resolver page implies it; consistent with the chapter's hybrid DNS table).
- Q7: Evaluate target health applies only to alias records (memory).

## Mock-exam overlap
Read all 5.2.x mock questions; avoided PHZ cross-account, inbound endpoint target/UDP, outbound rule causes, system rule, Profiles, geolocation default, weighted canary, failover alias, calculated health check, OAC + KMS, VPC origin, GA dial/weights/UDP/client IP decisions. No mock-exam question found wrong in this pass (not reviewed in depth).
