# QZ-dcai-12-lifecycle-use-cases-infrastructure-types — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/12-lifecycle-use-cases-infrastructure-types.yaml`: 7 single, 2 multi, 1 dragdrop. Objectives: 1.2.1 (2), 1.3.1 (2), 1.4.1 (1), 1.4.2 (2), 1.4.3 (1), 1.4.4 (2). The correct option is the longest in 1 of the 7 singles, where all four options are one digit. `check-quiz`: 0 problem, 0 warning.

## Sources and access

- Cisco: "What are AI workloads?", "What is AI infrastructure?", "Securing AI/ML Ops", Unified Edge for Red Hat design guide (characters 0–100,000 of 164,600), FlexPod RAG design.
- NIST SP 800-145 and AI 100-1: WebFetch saved the PDFs, and the text was extracted locally (service and deployment models read in full; drift searched by keyword).
- WebFetch answers with extracts for the web pages. No site refused access.

- Process deviation: some www.cisco.com pages were fetched in a message that also held other calls (other hosts, local commands). Never two www.cisco.com pages in one message, never curl.

## Doubts

1. All scenarios and figures are invented and given in the stem or the exhibit. Recomputed by script: 17.8 h, 4.4 h, 6.7 min and 16 s (question 7); 3,472 payments per second, 1.7, 2.9 and 1.02 GPUs (question 10); 0.07 Mb/s (question 9).
2. Question 8: the 45 % threshold is given in the stem. It is not a general value.
3. Question 5: no page read says "inference needs only the weights and the configuration" in these words. It follows from the definitions of training and inference. The NeMo checkpoint page confirms that checkpoints also hold optimizer states.
4. Question 4: choosing the images that the model judged badly is general practice. The Cisco guide states the split (inference at the edge, training in data centers), not the selection method.
5. Question 6 follows the symptom table of the chapter, which is partly reasoning (C-dcai-1). Each incident gives the evidence that decides.
6. Question 2: the units are reasoning from the chapter ("capacity is planned in tokens per second").

## Chapter to complete / correct

No error found in `12-lifecycle-use-cases-infrastructure-types`. Optional additions:

- Section `drift-and-mlops`, after "This is **drift**.": the word is in NIST AI 100-1, Appendix B ("more frequent corrective maintenance due to data, model, or concept drift"), so the chapter can cite it. C-dcai-1 had found it on no Cisco page. https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
- Section `cloud`, after "**GPU instances** give you servers, and you install and run the software.": say that this is IaaS and that the operating system stays the customer's task. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf
- Section `hybrid`, after "A hybrid design adds its own conditions…": for a burst, the dataset must be in the cloud before the peak, because its transfer can last longer than the peak allows. Calculation only; bursting itself: https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/what-is-ai-infrastructure.html

No mock-exam question found wrong. No git command, no sub-agent.
