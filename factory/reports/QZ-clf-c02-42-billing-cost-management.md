# QZ-clf-c02-42-billing-cost-management

File: `content/clf-c02/quizzes/42-billing-cost-management.yaml` — 10 questions (7 single, 3 multi at positions 7, 8, 10). Check: 0 problem(s), 0 warning(s).

Objectives: 4.2.1 (q2), 4.2.2 (q7), 4.2.3 (q1), 4.2.4 (q4), 4.2.5 (q5, q9), 4.2.6 (q6), 4.2.7 (q8), 4.2.8 (q3, q10).

## Pages fetched (2026-12-05)
cost-alloc-tags, consolidated-billing, budgets-managing-costs, budgets-controls, ce-what-is, ce-default-reports, savingsplans sp-monitoring, pricing-calculator what-is-pricing-calculator, cur what-is-cur, manage-ad (Cost Anomaly Detection), Organizations tag policies, Organizations concepts, price-changes (Price List).

## Doubts / unverified
- q9 uses the **RI** coverage report: the fetched "default Cost Explorer reports" page lists RI utilization and coverage reports but not Savings Plans reports (they exist in the Savings Plans guide, not verified here). The chapter's table says Cost Explorer has "Reserved Instance and Savings Plans recommendations, utilization and coverage reports" — not contradicted, but only the RI part was verified.
- q10: the fetched cost allocation tags page says user-defined tags use the `user` prefix and AWS-generated tags `aws:`; it does not mention AWS Budgets.
- Pricing Calculator: the fetched page does not say "no AWS account needed" nor mention the Free Tier; q6 does not rely on either.

## Chapter remarks (not edited)
- Chapter section "Cost allocation tags" says activated tags appear in "AWS Cost Explorer and AWS Budgets"; the fetched cost-alloc-tags page names Cost Explorer, the cost allocation report and the CUR, not Budgets (Budgets tag filters likely exist but were not verified).
- The cost-alloc-tags page now also mentions **billing transfer** (the bill source account manages cost allocation tags) — not in the chapter; out of exam scope probably.
- AWS Budgets now has an **AI cost** budget type (Bedrock, Kiro, AWS Quick) — not in the chapter; fine for CLF-C02.
- Consolidated billing page: "one bill per Seller of Record" when accounts span several SORs — chapter says "one bill"; acceptable simplification.
