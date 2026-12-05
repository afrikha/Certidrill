# QZ-clf-c02-11-cloud-benefits — report

File: `content/clf-c02/quizzes/11-cloud-benefits.yaml` (10 questions; 1.1.1 ×3, 1.1.2 ×3, 1.1.3 ×4; positions 6, 8, 9 are `multi`).
Check: `npx tsx factory/check-quiz.ts clf-c02 11-cloud-benefits` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)

- Six advantages of cloud computing (whitepapers/aws-overview)
- Global infrastructure (whitepapers/aws-overview)
- Definitions (Well-Architected Framework): availability, durability, scalability, horizontal/vertical scaling, elasticity
- Regions (AWS Fault Isolation Boundaries): Regions isolated, failures limited to one Region, data stays in its Region unless copied or replicated, at least three AZs per public Region
- AWS Regions (Regions and Availability Zones user guide): choose a Region close to users, check service availability by Region, 34 Regions (17 opt-in)

## Doubts and unverified points

- Q3 (speed of deployment): the "speed of deployment" wording comes from the exam guide and the chapter; the fetched AWS pages describe it as "go global in minutes" and resources "a click away". The question avoids "global reach" as an option to stay unambiguous.
- Q5 explanation mentions changing the instance type after stopping the instance: standard EC2 behavior, not re-fetched.
- Q9: Auto Scaling and load balancer behavior are cited from the Definitions (elasticity) and Global infrastructure (AZ) pages; the EC2 Auto Scaling page was not re-fetched.

## Chapter / mock-exam remarks

- Chapter section "High availability, elasticity and agility": the S3 durability claim ("11 nines, at least three Availability Zones") was not re-checked in this task (not used by the quiz).
- The fetched "Global infrastructure" whitepaper page gives no Region/AZ counts or data-residency statement; the chapter's data-residency line is supported by the Fault Isolation Boundaries "Regions" page instead (the mock question clfc02-1a-gi-data-stays-in-region should cite that page if it does not already).
- Nothing found wrong or out of date in the chapter for 1.1.x.
