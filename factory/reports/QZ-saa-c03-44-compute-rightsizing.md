# QZ-saa-c03-44-compute-rightsizing

File: `content/saa-c03/quizzes/44-compute-rightsizing.yaml` (10 questions). `check-quiz` reports 0 problem(s) and 0 warning(s).

## Coverage
- 4.2.7 (q1), 4.2.14 (q2), 4.2.10 (q3, q10), 4.2.15 (q4, q9), 4.2.9 (q5, q8), 4.2.8 (q6), 4.2.11 (q7).
- Positions 6–10 have two `multi` questions (q6, q7).
- Decisions kept apart from the mock exam: naming option letters (q1), the C family (q2; the mock covers R and I), NLB for UDP (q3), raising Lambda memory for a CPU-bound function (q4), a Stopped warm pool (q5), an SQS queue plus backlog-per-instance scaling on Spot (q6), moving session state out of the instance before scaling out (q7), hibernation not possible above 150 GiB (q8), right-sizing from M to a smaller R type (q9), and NLB→ALB needing a TCP listener (q10).

## Facts checked on fetched pages
- Instance naming: series, generation, options and size, and the meaning of the letters (`g` Graviton, `n` network and EBS optimized, `d` instance store, `e` extra).
- NLB: layer 4, supports UDP, one static IP per AZ and an optional Elastic IP. ALB as an NLB target: only TCP listeners and TCP target groups; TLS terminated by the ALB's HTTPS listener.
- Lambda memory: 128–10,240 MB, CPU proportional to memory, 1,769 MB = 1 vCPU, Power Tuning.
- Warm pools: Stopped is the cheapest state (you pay for EBS and Elastic IPs); Running is "highly discouraged".
- Hibernation: enabled at launch only; Linux RAM must be under 150 GiB; Windows 16 GiB or less; encrypted EBS root volume; persistent Spot requests.
- SQS scaling: backlog per instance as the target-tracking metric; unprocessed messages return to the queue.
- ALB stickiness: a session moves to another target when its target is deregistered or unhealthy, so state held only in memory is lost.

## Unverified or doubtful
- q9: the stem doesn't give prices; the answer relies on r6i.2xlarge costing less than m6i.4xlarge (true in us-east-1 public pricing as far as I know, about 0.50 vs 0.77 USD/h, not fetched). The chapter's rule ("memory 90 %, CPU 10 % on M → smaller R") supports it.
- q8: EventBridge Scheduler stopping and starting EC2 through its universal targets was not fetched; it is standard. The 150 GiB rule that decides the question was verified.
- q2: the C family use cases come from the chapter and the naming page ("compute optimized"). The instance family page with "batch processing, scientific modeling" was not fetched.

## Chapter remarks
- Hibernation prerequisites match the current page, which now lists newer families (M7i, C7g, C8i, R7i, I7i…). The chapter's example list (M5, C5, R5, T3) is still correct but dated.
- Chapter key fact "RAM under 150 GiB for Linux (16 GiB or less for Windows)" is confirmed.
- No mock-exam question was found to be wrong.
