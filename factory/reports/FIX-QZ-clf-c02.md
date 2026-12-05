# FIX-QZ-clf-c02 — report

Checks: `npm run -s content:validate -- --cert clf-c02` → 0 problem(s), 0 warning(s) (bank, course, quizzes); `npx tsx factory/check-cert.ts clf-c02` → 0 problems; `npx tsx factory/check-quiz.ts clf-c02` → 0 problem(s), 0 warning(s).

## Changed files

- `content/clf-c02/course/chapters/12-design-principles.en.md` / `.fr.md` — operational excellence: the eight current principles (adds "Organize teams around business outcomes" and "Use managed services"); sustainability: the six current principles (adds "Align computational approach to problem complexity" and "Minimize the footprint of data and its processing"; removes "Use managed services" and "Reduce the downstream impact"). https://docs.aws.amazon.com/wellarchitected/latest/framework/oe-design-principles.html ; https://docs.aws.amazon.com/wellarchitected/latest/framework/sus-design-principles.html
- `content/clf-c02/course/chapters/23-access-management.en.md` / `.fr.md` — root user: "IAM policies can't limit it", with the exception that an SCP can restrict the root user of a member account. https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html (fetched by the QZ-23 task)
- `content/clf-c02/course/chapters/24-security-resources.en.md` / `.fr.md` — Security Hub CSPM is the former Security Hub; AWS recommends the unified Security Hub, which includes CSPM. The old text said "AWS recommends enabling both". https://aws.amazon.com/security-hub/faqs/
- `content/clf-c02/course/chapters/31-deploying-operating.en.md` / `.fr.md` — PaaS row: Elastic Beanstalk is now "closest AWS example", because you keep full control of the underlying resources. The FAQ does not call it PaaS, and no question depends on this. https://aws.amazon.com/elasticbeanstalk/faqs/
- `content/clf-c02/course/chapters/33-compute-services.en.md` / `.fr.md` — Lambda duration: on-demand Event Functions run up to 30 minutes (since November 2026); Web Functions keep 15 minutes; on Lambda Managed Instances, synchronous is 30 minutes and asynchronous is 90 minutes. Fargate: no GPUs (quiz 33 Q10 relies on this). https://aws.amazon.com/blogs/compute/announcing-30-minute-timeout-for-on-demand-aws-lambda-event-functions/ ; https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html ; https://aws.amazon.com/fargate/faqs/ (fetched by the QZ-33 task)
- `content/clf-c02/course/chapters/34-database-services.en.md` / `.fr.md` — ElastiCache exam trap: a cache is not the system of record, except a node-based ElastiCache for Valkey 9.0+ cluster with durability enabled. https://docs.aws.amazon.com/decision-guides/latest/databases-on-aws-how-to-choose/databases-on-aws-how-to-choose.html
- `content/clf-c02/course/chapters/36-storage-services.en.md` / `.fr.md` — Volume Gateway: point-in-time snapshots are backed up to Amazon S3 and can be recovered on premises or to EC2 (the old text said "EBS snapshots"). Intelligent-Tiering: moves to Infrequent Access after 30 consecutive days without access, plus a monthly per-object monitoring charge (quiz 36 Q6 relies on this). https://docs.aws.amazon.com/storagegateway/latest/vgw/WhatIsStorageGateway.html ; https://docs.aws.amazon.com/AmazonS3/latest/userguide/intelligent-tiering-overview.html
- `content/clf-c02/course/chapters/37-ai-ml-analytics.en.md` / `.fr.md` — Kinesis Data Streams can deliver directly to S3 or Apache Iceberg tables without a consumer (quiz 37 Q10 relies on this). https://docs.aws.amazon.com/streams/latest/dev/introduction.html
- `content/clf-c02/course/chapters/38-integration-business-support.en.md` / `.fr.md` — Amazon Connect is now documented as Amazon Connect Customer (the exam guide keeps "Amazon Connect"). Trusted Advisor core checks with Basic, full set with paid plans (quiz 38 Q10). Business Support+ 30-minute business-critical response. https://docs.aws.amazon.com/connect/latest/adminguide/what-is-amazon-connect.html ; https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html
- `content/clf-c02/course/chapters/39-developer-enduser-frontend-iot.en.md` / `.fr.md` — Amplify section rewritten:
  - Amplify Hosting: GitHub/GitLab/Bitbucket, AWS CDN, feature branches, pull request previews, custom domains, SSR.
  - New AWS Amplify (Gen 3), recommended for new web apps: GitHub/GitLab, `preview`/`production` environments, managed PostgreSQL, sign-in and a Data API.
  - Amplify Gen 2 backends.
  - Removed the unconfirmed Cognito/AppSync/DynamoDB/CloudFront and framework list. Key point updated.

  https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html ; https://docs.aws.amazon.com/amplify/hosting/userguide/welcome.html
- `content/clf-c02/course/chapters/41-pricing-models.en.md` / `.fr.md` — EBS bills provisioned GB "for most volume types"; gp3a and io2a bill the data stored (pricing row, exam trap with a gp3 example, key point). https://aws.amazon.com/ebs/pricing/
- `content/clf-c02/course/chapters/42-billing-cost-management.en.md` / `.fr.md` — activated cost allocation tags: removed "AWS Budgets" (not on the docs fetched) and named the cost allocation report instead. https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html (QZ-42 fetch); Budgets page checked: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html
- `content/clf-c02/course/chapters/43-support-technical-resources.en.md` / `.fr.md` — Developer, Business and Enterprise On-Ramp are discontinued on January 1, 2027. Removed "idle load balancers" from the Trusted Advisor cost check examples (the check covers Classic Load Balancers only). https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html
- `content/clf-c02/course/chapters/44-partners-marketplace.en.md` / `.fr.md` — Professional Services exam trap: removed "not a managed service"; now "not a Support plan; helps design, build, migrate and manage workloads through engagements". https://aws.amazon.com/professional-services/ (QZ-44 fetch)
- `content/clf-c02/questions/technology/clfc02-3d-firehose-delivery.yaml` — explanation of option a no longer says Data Streams needs consumers to reach S3 (it can deliver to S3 directly). It now fails on Redshift loading without consumers. https://docs.aws.amazon.com/streams/latest/dev/introduction.html
- Five Amplify Hosting questions — the reference "Welcome to AWS Amplify Hosting" pointed to the URL that now hosts the Gen 3 "Getting started" page. Changed to "Welcome to AWS Amplify Hosting - AWS Amplify Hosting", https://docs.aws.amazon.com/amplify/hosting/userguide/welcome.html. Their answers (PR previews, custom domains, branches, SSR, Git-based CI/CD via CDN) are confirmed on that page. Files, all under `content/clf-c02/questions/technology/`:
  - `clfc02-3e-amplify-ssr-hosting.yaml`
  - `clfc02-3e-amplify-fullstack-dev.yaml`
  - `clfc02-3e-amplify-hosting-purpose.yaml`
  - `clfc02-3e-amplify-branch-environments.yaml`
  - `clfc02-3e-amplify-hosting-features.yaml`

## Not confirmed / left as is

- Direct Connect "not encrypted by default": confirmed (https://docs.aws.amazon.com/directconnect/latest/UserGuide/encryption-in-transit.html). No change.
- Glacier Deep Archive "within 12 hours": confirmed (https://docs.aws.amazon.com/AmazonS3/latest/userguide/restoring-objects-retrieval-options.html). No change.
- No Lambda "15 minutes" statement was found in questions or quizzes. Bank questions that say "minutes, not hours" stay correct. Not covered, not verified: Lambda MicroVMs (8-hour lifespan, per the QZ-33 report) and durable functions.
- Elastic Beanstalk on EKS clusters; Route 53 has 8 routing policies (chapter lists 5); Firewall Manager's extra scopes; Shield Response Team needs a Business-level Support plan; Capacity Reservations not discounted by zonal RIs. These are partial or optional and were left out.
- Chapter 41: "zonal RI capacity stays with the purchasing account" and "discount sharing on by default" are unverified. Left as is.
- Chapter 13: the business vs technical grouping of CAF capabilities is unverified. MAP lists "process" among its assessment dimensions; no bank question names them.
- Chapter 43: "strategic business reviews" is kept (the docs plan page still lists it; the comparison page says "personalized strategic support plan"). Security Incident Response for a fee with Business Support+ is not added.
- Chapter 38: SES DKIM/SPF/DMARC and reputation dashboards are not verified on the SES welcome page. Left as is.
- `clfc02-4b-marketplace-cost-tags`: the explanation mentions AWS Budgets, sourced from the Marketplace cost-management page. The answer does not depend on it. Left as is.
- Textract Insights (PII detection): no bank or quiz item uses Textract as a PII distractor. No change.
- `clfc02-3b-relational-aurora-serverless` already references the Serverless v2 page. No change.
