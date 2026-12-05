# QZ-clf-c02-33-compute-services

File: `content/clf-c02/quizzes/33-compute-services.yaml` (10 questions; check-quiz: 0 problem(s), 0 warning(s)).

Pages fetched (2026-12-05): Fargate for ECS ("Architect for AWS Fargate for Amazon ECS"); Lambda "Configure Lambda Event Function memory"; "What is Elastic Load Balancing?"; "Set scaling limits for your Auto Scaling group"; "Amazon EC2 instance types"; "What is a Gateway Load Balancer?"; AWS Lambda FAQs; AWS Fargate FAQs; "What is AWS Elastic Beanstalk?"; "What is Amazon Elastic Container Registry?".

## Unverified facts
- q9: use cases of memory optimized and storage optimized categories come from the chapter; the instance-types page fetched only lists the families (it verifies T/burstable only).
- q2: Classic Load Balancer described as the previous generation (not fetched).
- q5: Lightsail instances billed at a fixed monthly price (chapter, not fetched).
- q8: Route 53 latency routing (fetched in task 32).

## Chapter remarks (to review)
- Lambda now has several function types in the FAQ: Event Functions (priced per request and execution duration, invocation up to 15 minutes by default), Web Functions (billed per request plus active CPU time and memory for the execution environment's lifetime) and MicroVMs (up to 8 hours lifespan), plus durable functions. The chapter's serverless table describes only the classic model and says "Up to 30 minutes on the current Lambda quotas page (older pages and the FAQ still say 15 minutes; 90 minutes for some Lambda Managed Instances invocations)": the FAQ fetched on 2026-12-05 says 15 minutes by default for Event Functions. The quota figure should be rechecked on the quotas page (not fetched here) and the new function types considered. The quiz avoids any duration figure and words the billing as "Lambda event functions".
- Fargate FAQ: Fargate does not support GPUs (use EC2). Worth an `Exam trap.` in the chapter; quiz q10 uses it.
- Fargate billing in the FAQ: from image pull until the task or pod terminates, per second, 1-minute minimum; the chapter's "while they run" is a fair simplification.
- Elastic Beanstalk now provisions "EC2 instances or EKS clusters" (Welcome page); the chapter says only EC2.
- No mock-exam question found wrong. Note: mock question on Lambda benefits uses the name "AWS Lambda Event Functions", consistent with the FAQ.
