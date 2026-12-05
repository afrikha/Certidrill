# QZ-dva-c03-43-optimization

Quiz: `content/dva-c03/quizzes/43-optimization.yaml` (10 questions; 4.3.1 x2, 4.3.2 x2, 4.3.3 x2, 4.3.4 x2, 4.3.5 x1, 4.3.6 x1; multi at positions 8 and 10). Check: 0 problem(s), 0 warning(s).

## Facts verified (pages fetched 2026-12-05)
- Lambda concurrency (1,000 default, 100 always unreserved, 900 max reservable, formula, 1,000 environments / 10 s); API Gateway cache (GET only by default, TTL 300 s, max 3,600, 0 disables); SNS raw message delivery; Lambda ephemeral storage 512-10,240 MB; Lambda memory (128-10,240 MB, 1,769 MB = 1 vCPU, Compute Optimizer x86_64 only); SDK for JavaScript v3 maxSockets default 50, queueing; DAX consistency (writes do not affect the query cache; strongly consistent reads not cached); SQS event source mapping scaling (5 then +300/min, max 1,250; maximum concurrency 2-1,000; provisioned mode 3x faster, incompatible with maximum concurrency); CloudWatch Database Insights (filter DB load by waits, SQL, hosts, users); CodeGuru Profiler FAQ.

## Doubts / not verified
- Q9: "enhanced infrastructure metrics extend the lookback of supported resources" comes from the chapter, not from a fetched page (distractor explanation only).
- Q10: the CodeGuru Profiler FAQ shows no closure notice but still says Python support is "in preview"; the quiz only uses Java. Closures of CodeGuru Reviewer and DevOps Guru (chapter) were not verified and are not used.
- Q5: Enhanced Monitoring and Contributor Insights behaviour in the distractor explanations is from general knowledge, not from a fetched page.

## Chapter issues
- SQS message size: the chapter says the SQS maximum is 1 MiB, but the fetched SQS page "Managing large Amazon SQS messages using Java and Amazon S3" still says 256 KB is the standard maximum and that the Extended Client Library handles 256 KB to 2 GB, Java only on that page. Check the current SQS quotas page and align (the chapter also says "Extended Client Library" without naming the languages). No quiz question uses the size limit.
- AI tools table: "AWS DevOps Agent" is now titled "AWS Ops Agent (formerly DevOps Agent)" in the AWS user guide.
- CodeGuru Profiler: chapter says "Java/JVM and Python"; the FAQ still marks Python as preview.
- No mock-exam question found wrong.
