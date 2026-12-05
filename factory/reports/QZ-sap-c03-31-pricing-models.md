# QZ-sap-c03-31-pricing-models — report

File: `content/sap-c03/quizzes/31-pricing-models.yaml` (10 questions, `single` x8, `multi` x2 at positions 7 and 9). Check: `npx tsx factory/check-quiz.ts sap-c03 31-pricing-models` → 0 problem(s), 0 warning(s).

Objectives: 3.1.1 (q1, q3, q9, q10), 3.1.2 (q2, q6), 3.1.3 (q4, q7), 3.1.4 (q5, q8).

## Pages fetched (2026-12-05)
- Savings Plans: Understanding how Savings Plans apply to your usage (RIs first, then EC2 Instance SP, then Compute SP; owner account first; open, group and level sharing with prioritized/restricted modes; commitment not carried over).
- Compute Optimizer: Rightsizing recommendation preferences (14/32 days free, 93 days paid with enhanced infrastructure metrics; P99.5 and 20 % defaults).
- Bedrock: Service tiers for optimizing performance and cost (Reserved 1/3 months, minimums, overflow to Standard, reserved consumption counts InputTokenCount + CacheWriteInputTokens; Priority without reservation).
- Step Functions: Choosing workflow type (durations, billing, semantics, Express without `.sync`/callback); Discover service integration patterns.
- EC2 Auto Scaling: Predictive scaling (cyclical traffic, long initialization).

## Doubts / unverified facts
- q7: combining predictive scaling with target tracking is standard AWS guidance but not on the fetched overview page.
- q10: turning discount sharing off for an account (option b's explanation) is documented in the Billing user guide, not on the fetched page.
- q6: Glue `startJobRun.sync` support is well established; not re-fetched.

## Chapter issues
- The chapter's Savings Plans section describes sharing only as on/off per account; the current Savings Plans page documents open, group and level sharing with prioritized or restricted modes (level sharing overrides group sharing per plan). Worth adding.
- The chapter's Reserved tier row doesn't mention that reserved input consumption includes `CacheWriteInputTokens` (sizing trap when prompt caching is used).
- The service tiers page gives no percentages (Flex discount, Priority premium); the chapter's "50 %" and "75 %" figures come from elsewhere and were not verified here.
