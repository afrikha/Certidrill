# QZ-clf-c02-13-cloud-migration — report

File: `content/clf-c02/quizzes/13-cloud-migration.yaml` (10 questions; 1.3.1 ×2, 1.3.2 ×2, 1.3.3 ×2, 1.3.4 ×4; positions 7, 8, 10 are `multi`, position 10 is "Choose three.").
Check: `npx tsx factory/check-quiz.ts clf-c02 13-cloud-migration` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)

- About the migration strategies (AWS Prescriptive Guidance, large migration guide): 7 Rs, nicknames, examples; rehost tools now named "AWS Transform MGN"
- An Overview of the AWS Cloud Adoption Framework (whitepaper welcome page: no outcomes/perspectives/phases on that page)
- AWS Cloud Adoption Framework (aws.amazon.com/cloud-adoption-framework/): outcomes, perspectives, use cases (domains), phases
- AWS Migration Acceleration Program (MAP): assess / mobilize / migrate & modernize
- What is AWS Database Migration Service?; AWS Database Migration Service FAQs (source fully operational, full load + CDC, one endpoint in RDS or on EC2, no on-premises-to-on-premises)
- What is AWS Transform? (discovery, wave planning, landing zone, rehost with guided replication/testing/cutover, no additional charge)
- Migration Evaluator (Prescriptive Guidance migration tools): business case, inventory and utilization, BYOL vs license included, no charge

## Doubts and unverified points

- **Business vs technical capabilities.** The chapter says business, people and governance are "business capabilities" and platform, security and operations "technical capabilities". The fetched CAF pages do not state this grouping (probably in the whitepaper PDF). Not used by the quiz.
- **MAP assess dimensions.** The MAP page lists the six assessment dimensions as "business, process, people, platform, operations, and security" (process, not governance). Q9 says only "the dimensions of the AWS CAF" to avoid the inconsistency; the chapter's MAP paragraph does not list them, so nothing to fix, but a mock or course text naming the six CAF perspectives as MAP dimensions should be checked.
- **AWS Migration Hub and AWS Application Discovery Service closures** (chapter exam trap) were not re-verified in this task: no fetched page mentions them. The quiz does not use them, even as distractors.
- **Transform vs Transform MGN.** The "What is AWS Transform?" page describes server rehost (replication, testing, cutover) inside AWS Transform itself and does not name AWS Transform MGN. Q4 therefore keeps AWS Transform out of its options, so AWS Transform MGN is the only rehost tool offered.
- Distractor explanations of Q8 (Compute Optimizer needs resources already on AWS; Pricing Calculator relies on manual input) and Q4 (DataSync copies files and objects) come from the chapter and the exam profile, not from pages fetched in this task.
- Q1: the correct option (the list of four outcomes) is longer than the distractor lists by nature; accepted for a position-1 recall question.

## Chapter / mock-exam remarks

- The chapter calls the four domains "transformation domains"; the current CAF page calls them use cases (Technology, Process, Organization, Product). Not wrong (the whitepaper uses "transformation domains"), just noted.
- The CAF page writes the outcomes as verbs ("Reduce business risk", "Grow revenue"); the exam guide and the chapter use "Reduced business risk", "Increased revenue". The quiz follows the exam guide wording.
- Nothing found wrong in the 7 Rs table or in the DMS paragraph.
