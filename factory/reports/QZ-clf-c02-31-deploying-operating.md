# QZ-clf-c02-31-deploying-operating

Quiz: `content/clf-c02/quizzes/31-deploying-operating.yaml` — 10 questions (6 single, 4 multi; positions 7, 8, 9 multi, plus position 2 as a simple recall multi). Check: 0 problem(s), 0 warning(s).

Objectives: 3.1.1 (Q3, Q7), 3.1.2 (Q1), 3.1.3 (Q2), 3.1.4 (Q4, Q9), 3.1.5 (Q6, Q10), 3.1.6 (Q5, Q8).

The 22 mock-exam questions of 3.1.x were read; the quiz tests other decisions: all tools call the same public APIs, the three deployment models vs architecture terms, deleting a stack removes all its resources, console change vs template in version control, Outposts vs connectivity / storage hybrid services, IaC for rebuilding a hand-built environment in another Region, Service Catalog + Systems Manager Automation, which scenarios are hybrid (office users and multi-Region are not), CDK for infrastructure + SDK for application code, one-time console task vs repeated self-service product.

Pages fetched (2026-12-05): Types of cloud computing (AWS overview whitepaper), Elastic Beanstalk FAQs, What is CloudFormation, What is the AWS CDK, Systems Manager Automation, What is AWS Outposts, What Is Service Catalog, What is the AWS CLI, SDKs and Tools reference guide overview.

## Chapter remarks (not edited)

- Service models table: the chapter gives AWS Elastic Beanstalk as the PaaS example. The Elastic Beanstalk FAQ does not call it PaaS; it contrasts Elastic Beanstalk with "platform-as-a-service solutions" (which reduce control) and stresses that customers keep full control of the underlying resources. The IaaS / PaaS / SaaS definitions are not on the fetched "Types of cloud computing" page either. The quiz avoids service-model questions; consider rewording the example ("PaaS-like, managed platform") or sourcing it.
- The chapter says CloudFormation deploys "with rollback on error": not on the fetched "What is CloudFormation?" page, but the CDK page states CloudFormation-based deployments are "predictable and repeatable ... with rollback on error". Q9 relies on that CDK statement.
- The CloudFormation page speaks of reuse across Regions; reuse across accounts (chapter's exam tip "several Regions or accounts") is not on that page (StackSets cover it, not fetched).
- CDK languages on the fetched page match the chapter (TypeScript, JavaScript, Python, Java, C#/.NET, Go); a separate "CDK Blocks Library" now also lists Kotlin, Dart and Swift — not needed at CLF level.
- The CLI page says console / API / CLI equivalence applies to "IaaS administration, management, and access functions"; the chapter's "None of them is more powerful" is a fair simplification.

## Unverified / doubts

- Q5: Outposts "EBS volumes" are supported on Outposts racks only (servers do not support EBS); the stem says Outposts generally, and the answer stays correct (racks).
- Q7: scheduling an Automation runbook with maintenance windows is linked from the Automation page; the golden AMI runbooks (`AWS-UpdateLinuxAmi`, `AWS-UpdateWindowsAmi`) are named there.
- Q2 uses "Sans serveur" and "Multiniveau" as French distractor labels; not in the AWS glossary.
