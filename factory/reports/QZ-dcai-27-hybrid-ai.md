# QZ-dcai-27-hybrid-ai — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/27-hybrid-ai.yaml`, all on 2.5.1: 6 single, 1 ordering, 1 dragdrop, 2 multi. The correct option is the longest in 1 of the 6 singles. `check-quiz`: 0 problem, 0 warning.

## Sources and access

- Cisco, one WebFetch per message: Cloud OnRamp for Multicloud (AWS), AI Defense on AI PODs (read, not cited), FlexPod hybrid cloud guide (first 100,000 characters of 266,585).
- AWS: S3 replication, Mountpoint for S3, Direct Connect MACsec and encryption pages. Kubernetes: ConfigMaps, GPU scheduling, probes, Pod termination. NVIDIA: enterprise RAG, NeMo distributed checkpoint (both read, not cited). OWASP LLM08, NIST SP 800-145 (PDF text extracted locally), RFC 7323, RFC 4459 (read, not cited).
- WebFetch answers with extracts, so the exact wording of long pages was not always seen. No site refused access.

## Doubts

1. All exhibits are invented. Every figure was recomputed by script: 25 Gbps for question 7 (worst age 41.4 minutes, against 54.0 at 10 Gbps), the window limits of question 8, the end times of question 10.
2. Question 6: the order is reasoning on documented mechanisms (readiness probe, graceful termination). The stem gives the four rules that decide it.
3. Question 7: the arithmetic of the interval, the writing and the copy is ours. The FlexPod guide only says that the schedule is driven by the RPO. The stem says how the age is counted.
4. Question 8: that one TCP connection stays on one tunnel is stated in the stem, because no accepted page read confirms it.
5. Question 9: the fallback of `should_encrypt` is written in the exhibit, because the chapter does not teach the MACsec modes. The IPsec limit of 4 Gbps is an example value.
6. Question 1: the reference (Mountpoint for S3) documents a cache next to the compute for data that is read several times. No Cisco page on a remote cache between two sites was found.

## Chapter to complete / correct

No error found beyond the points of Q-dcai-2d. Additions for `27-hybrid-ai`:

- Section `secure-connectivity`, after "MACsec works at Layer 2 on one link and needs a port type that supports it.": what happens when MACsec fails. On AWS Direct Connect, `should_encrypt` (the default for new connections) falls back to clear text, and `must_encrypt` stops the traffic. https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html
- Section `workload-mobility`, table line "Data access | Same protocol and paths (S3 or NFS), name supplied by configuration": name the ConfigMap, which keeps the settings of a site outside the image. https://kubernetes.io/docs/concepts/configuration/configmap/
- Section `workload-mobility`, after "Inference moves more easily: start replicas on the other side, then shift the user traffic.": wait for the readiness probe before the traffic is shifted. https://kubernetes.io/docs/concepts/workloads/pods/probes/

No mock-exam question found wrong. No git command, no sub-agent.
