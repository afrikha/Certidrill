# QZ-saa-c03-32-elastic-compute

Quiz: `content/saa-c03/quizzes/32-elastic-compute.yaml` (10 questions, one per objective 3.2.1 to 3.2.10). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
- Architect for AWS Fargate for Amazon ECS, SQS message quotas, EC2 placement strategies, EC2 instance type changes, Lambda quotas, Auto Scaling default instance warmup, Lambda SQS event source scaling (maximum concurrency), target tracking scaling policies, burstable unlimited mode concepts, compute optimized instances, EKS Horizontal Pod Autoscaler, EKS autoscaling (Karpenter / Cluster Autoscaler), ECS GPU task definitions.

## Chapter checks
- Lambda timeout: the current Lambda quotas page confirms 1,800 seconds (30 minutes), and 5,400 seconds for some Lambda Managed Instances invocations, as the chapter says.
- Target tracking: the page now also lists `ASGAverageCPUUtilizationHighResolution` as a predefined metric; not in the chapter. The page phrases the rule as "the metric must increase or decrease proportionally to the number of instances"; the chapter's "inverse proportion" example says the same thing in other words.
- ECS GPUs: the ECS GPU page links to "Use GPUs with Amazon ECS Managed Instances"; the chapter's container section doesn't mention ECS Managed Instances (a lower-overhead option for GPU tasks). I avoided a GPU question for that reason.
- Fargate task size "32 vCPU / 244 GB for Linux" in the chapter was not verified (the Fargate task-size page didn't render); not used in the quiz.

## Doubts
- Q5: Lambda durable functions (multi-step workflows inside Lambda) may also fit long workflows; not offered as an option, Step Functions stays the answer the chapter teaches.
- Q9: "about 1.5 times an equivalent M5 at 100 % CPU" is from the unlimited mode page; the C-vs-M price-per-vCPU argument is general knowledge (no pricing page fetched).
- Q10: Karpenter or EKS Auto Mode would also scale nodes; neither is offered, so Cluster Autoscaler (which works with the managed node groups' Auto Scaling groups) is the only node option.
