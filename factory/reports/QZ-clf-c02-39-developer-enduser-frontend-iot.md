# QZ-clf-c02-39-developer-enduser-frontend-iot

Quiz: `content/clf-c02/quizzes/39-developer-enduser-frontend-iot.yaml` (10 questions, `clfc02-qz-39-01` to `-10`). Check: `npx tsx factory/check-quiz.ts clf-c02 39-developer-enduser-frontend-iot` → 0 problem(s), 0 warning(s).

Objectives: 3.8.4 (Q1), 3.8.14 (Q2), 3.8.5 (Q3, Q8), 3.8.6 (Q4), 3.8.11 (Q5, Q6), 3.8.12 (Q7), 3.8.13 (Q9), 3.8.7 (Q10). Multi: Q6, Q8, Q9, Q10.

The mock bank already covers almost every decision of these objectives (CLI, CodeBuild, CodePipeline, X-Ray, WorkSpaces Personal/Pools, AppStream, Secure Browser, Amplify Hosting, Cognito, API Gateway, IoT Core broker/protocols/rules/shadow/jobs/thing groups, Device Management). The quiz tests the remaining decisions: SDK, registry, CloudWatch alarm vs X-Ray, CodeBuild + X-Ray added to an existing pipeline, persistent desktop with user-installed tools, end-user computing billing, Amplify statements, X.509 certificates + IoT Core policies.

Pages fetched (2026-12-05): AWS SDK for Java guide, SDKs and Tools reference, AWS CLI guide, How AWS IoT works, IoT thing registry, IoT client authentication, IoT Core policies, WorkSpaces admin guide, WorkSpaces Secure Browser FAQs, Amplify user guide, X-Ray, CodeBuild, CloudWatch alarms.

## Chapter issues (not edited) — important

- **AWS Amplify changed (Amplify Gen 3).** The Amplify user guide (docs.aws.amazon.com/amplify/latest/userguide/welcome.html, now "Getting started - AWS Amplify") describes "AWS Amplify (Amplify Gen 3)": it builds, hosts and scales web apps (Next.js, Nuxt, Astro), connects to GitHub or GitLab only ("You can't connect other Git hosts, such as Bitbucket"), with `preview` and `production` environments, SSR support, and a backend of managed PostgreSQL, a PostgREST-compatible data API and authentication "running on managed Better Auth". The page does not mention Amazon Cognito, AWS AppSync, DynamoDB, CloudFront, branch/pull-request previews or mobile platforms. The chapter's Amplify section (Cognito, AppSync/DynamoDB, S3, Lambda; React, Angular, Vue, iOS, Android, Flutter, React Native; CloudFront; branch previews) is therefore at least partly out of date and should be re-checked against the current Amplify documentation (and whether Gen 2 remains documented). The quiz avoids these details and tests only Git-based build and deploy, SSR hosting and "authentication and a managed database".
- **Mock questions possibly affected by the same change:** `clfc02-3e-amplify-hosting-features` (pull-request previews), `clfc02-3e-amplify-branch-environments` (one site per branch), `clfc02-3e-amplify-fullstack-dev` ("web and mobile applications"). To be re-verified, not edited.
- **IoT registry attributes.** "How AWS IoT works" says you can associate up to three custom attributes with each registered device; the chapter says only "records each device and its attributes". Fine at this level.
- **WorkSpaces Linux.** WorkSpaces desktops can run Windows, Ubuntu Linux, Rocky Linux or Red Hat Enterprise Linux (WorkSpaces page); the chapter says "Windows or Linux". OK.

## Doubts

- Q7: the WorkSpaces page does not say in so many words that data stays in AWS; the "no data on the home computer" part relies on the chapter (display streaming) and the general WorkSpaces model.
- Q8 option d (EC2 Reserved Instances do not apply to WorkSpaces) is not stated on a fetched page; it follows from WorkSpaces having its own monthly/hourly billing.
- Q10 uses "rubriques MQTT" in French (glossary "rubrique" is confirmed for SNS topics; for MQTT topics AWS fr_fr usage not checked).
