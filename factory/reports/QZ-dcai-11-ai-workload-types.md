# QZ-dcai-11-ai-workload-types — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/11-ai-workload-types.yaml`: 6 single, 2 multi, 1 dragdrop, 1 ordering. Objectives: 1.1.1 (2), 1.1.2 (2), 1.1.3 (4), 1.1.4 (2). The correct option is the longest in 0 of the 6 singles. `check-quiz`: 0 problem, 0 warning.

## Sources and access

- Cisco: AI workloads page, FlexPod RAG design (characters 0–100,000 and 185,000–285,000), AI POD training design guide (characters 0–100,000).
- NVIDIA: NIM metrics, NeMo PEFT, Dynamo "Model Deployment" and "Disaggregated Serving", enterprise RAG on Enterprise RA, RAG Blueprint best practices (read, not cited).
- WebFetch answers with extracts, so the wording of long pages was not read in full. No site refused access.
- NIST AI 600-1: text extracted locally from the PDF; read, not cited.

- Process deviation: some www.cisco.com pages were fetched in a message that also held other calls (other hosts, local commands). Never two www.cisco.com pages in one message, never curl.

## Doubts

1. All exhibits (step profile, service measurements, agent call chain) are invented and consistent with the formulas; none is a published measurement. Recomputed by script: 0.91 s per step and its four variants, 9.9 / 5.5 / 8.65 s for the agent chain, system throughput of the five periods (40 active requests, 120 in period D).
2. Question 7: "phases without overlap" is stated because real data loaders prefetch in parallel with the computation.
3. Question 9: "an independent replica needs no backend network" is a deduction, as noted in C-dcai-1 (doubt 5). The stem therefore gives the criterion: only a direct exchange between GPUs of different servers counts.
4. Question 6: naming the source comes from the retrieved passages; the pages read say that RAG grounds the answer in retrieved documents, not that a citation is automatic.

## Chapter to complete / correct

No error found in `11-ai-workload-types`. Optional additions:

- Section `training`, after "Checkpoints are large writes; loading data is mostly reads.": the cost of a checkpoint is spread over the steps between two checkpoints, and waiting for training data can cost more. Source for the data side: https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-workloads.html ("Bottlenecks in these pipelines significantly stall training").
- Section `inference`, after "The exception is a model split across several servers, or a service that places prefill and decode on different servers.": say that the KV cache then goes from the GPU memory of one server to that of another. https://docs.nvidia.com/dynamo/knowledge-base/concepts/system-architecture/disaggregated-serving

No mock-exam question found wrong. No git command, no sub-agent.
