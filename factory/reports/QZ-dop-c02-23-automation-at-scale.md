# QZ-dop-c02-23-automation-at-scale — report

File: `content/dop-c02/quizzes/23-automation-at-scale.yaml` (10 questions; multi at positions 7 and 8, both choose two; objectives 2.3.1–2.3.6 all covered). Check: `npx tsx factory/check-quiz.ts dop-c02 23-automation-at-scale` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)

Step Functions "Choosing workflow type"; EventBridge scheduled rules (legacy) page; EventBridge Scheduler schedule types; EC2 API idempotency; AWS-RunPatchBaseline; Patch Manager prerequisites; Predefined and custom patch baselines; Amazon Inspector overview; Systems Manager Distributor; Systems Manager Run Command; Lambda asynchronous invocation and its error-handling page; Lambda timeout configuration.

## Chapter out of date (not edited)

- **Lambda maximum timeout is now 30 minutes, not 15.** The Lambda timeout page ("Configure Lambda Event Function timeout") gives a maximum of 1,800 seconds (30 minutes); functions on Lambda Managed Instances reach 5,400 seconds (90 minutes) for asynchronous and event source mapping invocations. Lambda's documentation now calls standard functions "Event Functions". Affected: chapter 23, decision table row "Short custom logic (up to 15 minutes)", section "Lambda and Step Functions" ("15-minute maximum timeout"), the exam tip ("times out after 15 minutes") and the key points ("Lambda ends at 15 minutes"). Q1 and Q7 avoid the number.
- Mock-exam questions that state a 15-minute Lambda maximum (other objectives, not edited): `config/dopc02-2c-sfn-callback-approval.yaml` (explanation), `sdlc/dopc02-1b-invoke-lambda-continuation.yaml` (explanation), `config/dopc02-2a-custom-resource-timeout.yaml` and `incident/dopc02-5b-codedeploy-ecs-hook-callback.yaml` (an option sets the timeout "to 15 minutes", presented as the maximum). Their answers probably still hold, but the wording should be checked. (`sdlc/dopc02-1c-codebuild-lambda-compute-fit.yaml` is about CodeBuild Lambda compute, a separate limit not verified here.)
- The chapter's Distributor row names `AWS-ConfigureAWSPackage`; the Distributor overview page fetched doesn't name the document (it says packages are installed once with Run Command or on a schedule with State Manager). Q6 doesn't name the document.

## Doubts and unverified facts

- Q3: the idempotency page doesn't say whether the AWS CLI generates a client token automatically for its own internal retries; the question only relies on a script-level rerun of the command, which sends a new request.
- Q8: that EventBridge rules can target Systems Manager Automation and that Scheduler can start a runbook (universal target) wasn't re-verified on a fetched page in this run; both are standard and stated in the chapter. The scheduled-rule page shows UTC examples and recommends Scheduler; the Scheduler page confirms time zones and automatic DST adjustment.
- Q9: the prerequisites page says Linux nodes download patches from the repositories configured on the node and must be able to reach them; that SSM interface endpoints don't carry package downloads is a reasoned consequence, not a quoted sentence.
- Q10: relies on two verified facts (Scan reports only missing *approved* updates; auto-approval delay semantics). That a baseline can hold several approval rules with different delays isn't quoted from a fetched page (the pages fetched for the approved patches list returned only page shells).
- Q7: the error-handling page also offers dead-letter queues for discarded events; no DLQ option is offered, to keep a single defensible pair.

## Mock-exam questions read (2.3.x)

42 questions; none repeated. No other error found besides the Lambda timeout wording above.
