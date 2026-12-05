# QZ-dop-c02-46-auto-scaling-health-checks — report

File: `content/dop-c02/quizzes/46-auto-scaling-health-checks.yaml` (10 questions; multi at positions 7 and 9 (choose two); objectives 4.3.2 (Q1, Q5), 4.3.4 (Q2, Q8), 4.3.5 (Q3, Q6, Q9, Q10), 4.3.11 (Q4, Q7)). Check: `npx tsx factory/check-quiz.ts dop-c02 46-auto-scaling-health-checks` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)

Aurora "Amazon Aurora storage"; EKS "Scale cluster compute with Karpenter and Cluster Autoscaler"; Route 53 "Types of Amazon Route 53 health checks", "How health checks work in complex Amazon Route 53 configurations", "Values specific for simple alias records"; EC2 Auto Scaling "Set the health check grace period", "Scaling policy based on Amazon SQS", "Create a target tracking scaling policy using metric math", warm pools page; ECS "Control the instances Amazon ECS terminates" and "Automatically scale your Amazon ECS service"; ELB "Health checks for Application Load Balancer target groups".

## Doubts and unverified facts

- Q2: the alias page says Evaluate target health lets Route 53 route away from unhealthy ELB resources, but doesn't define when an ALB counts as unhealthy (no healthy targets); not needed by the question.
- Q3: the ECS page confirms Application Auto Scaling and target tracking but doesn't name `ecs:service:DesiredCount` or the register-then-policy sequence; the quiz avoids the dimension name.
- Q4: Route 53 now also documents private endpoint health checks run from a health check source in the VPC; this option was deliberately left out of Q4 so that the CloudWatch alarm health check is the only correct answer. Availability status of private endpoint checks not verified.
- Q9: the ECS page states only the scale-in protection prerequisite; that managed termination protection also needs managed scaling is not on that page (the stem says managed scaling is on).
- Q10: warm pool "Running" state: AWS "highly discourages" it for cost; the option is wrong on the lowest-cost qualifier.

## Chapter remarks (not edited)

- Section "Configuring ALB, Auto Scaling and Route 53 health checks": Route 53 private endpoint health checks are mentioned in one clause; the Exam trap says "Use a CloudWatch alarm-based health check (or a private endpoint check from your VPC)", consistent. A mock-exam question offering both as options would be ambiguous.
- Section "Health check capabilities": add that for alias records to API Gateway, S3, VPC interface endpoints, Global Accelerator, OpenSearch Service and VPC Lattice, Evaluate target health brings no benefit and Route 53 health checks are needed for failover (alias page; tested in Q8).
- Section "Configuring EC2 Auto Scaling groups": warm pools: worth adding that instances are stopped without waiting for user data (use a launch lifecycle hook), that Spot in mixed instances groups and weighted groups aren't supported, and that the root volume must be EBS.
- The SQS scaling page uses `ApproximateNumberOfMessages` in prose and `ApproximateNumberOfMessagesVisible` in the metric math example; the chapter uses the latter (correct CloudWatch metric name).
- Mock-exam questions of 4.3.2/4.3.4/4.3.5/4.3.11 read: none found wrong or out of date.
