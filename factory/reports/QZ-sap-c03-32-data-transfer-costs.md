# QZ-sap-c03-32-data-transfer-costs — quiz report (2026-12-05)

## Output
- `content/sap-c03/quizzes/32-data-transfer-costs.yaml`: 10 questions (`sapc03-qz-32-01` to `-10`), English only.
- Objectives: 3.2.1 (q1, q6), 3.2.2 (q2, q7), 3.2.3 (q4, q9), 3.2.4 (q3, q8), 3.2.5 (q5, q10). Positions 6-10: 2 `multi` (q7, q9), 3 `single`.
- `npx tsx factory/check-quiz.ts sap-c03 32-data-transfer-costs` → 0 problem(s), 0 warning(s).
- Mock-exam questions of 3.2.1-3.2.5 read first; decisions chosen to differ (for example origin failover for writes, not for S3 GET downloads; CRR + Batch Replication for training data in another Region, where the mock moves compute next to the data).

## Pages fetched (WebFetch)
CloudFront origin failover; VPC gateway endpoints; Transit Gateway pricing; Bedrock cross-Region inference; DynamoDB pricing (on-demand page, global tables and reserved capacity); egress-only internet gateway; S3 replication overview; S3 RTC; S3 pricing (RTC data transfer charge); NAT gateway pricing.

## Not verified on a fetched page (general knowledge, kept in explanations only)
- q6: Route 53 failover records as a CloudFront origin domain; Global Accelerator fixed hourly fee and per-GB premium.
- q7: hourly charge for public IPv4 addresses.
- q8: VPC peering does not support edge-to-edge routing through a peer's NAT gateway.
- q4: reserved capacity applies in the Region where it is bought.
- q10: Transfer Acceleration and DataSync per-GB charges.

## Chapter / mock-exam remarks
- Chapter 32, DynamoDB global tables: "Reserved capacity can cover RCUs and WCUs of a global table but not replicated WCUs". The pricing page says global table writes are metered as rWRU/rWCU, so the "WCUs of a global table" part may mislead; suggest "reads, not replicated writes".
- S3 replication page is inconsistent: text says S3 RTC replicates 99.99 % of new objects within 15 minutes, the table says 99.9 %. Mock `sapc03-3b-rtc-ledger-prefix` uses 99.9 %; no change needed but worth knowing.
- CloudFront origin failover requires OPTIONS to be a cached method for OPTIONS requests to fail over; the chapter lists GET, HEAD and OPTIONS without this condition (minor).
