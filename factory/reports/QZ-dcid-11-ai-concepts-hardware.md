# QZ-dcid-11-ai-concepts-hardware: end-of-chapter quiz, DCID, chapter 11

File: `content/dcid/quizzes/11-ai-concepts-hardware.yaml`, 10 questions. `npx tsx factory/check-quiz.ts dcid 11-ai-concepts-hardware`: 0 problem, 0 warning.

- Objectives: 1.1.1 (3, 10), 1.1.2 (1, 4, 6), 1.1.3 (2, 5, 7, 8, 9). Types: 7 single, 1 dragdrop, 1 multi, 1 ordering.
- Right answers of the `single` questions: a 2, b 2, c 2, d 1. The right answer is the longest option in 1 of 7 (by one character), without the numbered plans of question 6, which all have the same length.
- Calculations redone: 44 h (3); 103.05, 82.2, 79.8 and 86.6 h (6); 2, 3, 4, 5 and 6 servers (9); 4 copies per server and 55 h (10).

## Sources read on 2026-12-23

- www.cisco.com (WebFetch, extracts): What are AI workloads; AI/ML overview of industry trends (read, not cited); AI/ML network challenges; AI POD training design guide (characters 0 to 100,000 of 235,327).
- curl: NVIDIA BlueField modes of operation.

## Doubts

- Invented values, all in the stems or exhibits: memory, loads, durations, power limit, prices described in words.
- Question 8: the places and their limits are given in the stem, because no page compares them. No question asks for the difference between a SmartNIC and a DPU.
- Question 6: the repeated interval after a failure is general practice; the stem gives the rule.
- Question 10: sharing servers between day and night is a design choice of the chapter (12, table of sustainability), not a Cisco recommendation.
- Question 3 is close in subject to `dcid-1a-use-batch-window-restart` (batch job that starts again), but the decision is different: refuse a redundancy that nobody requires.
- Question 5: the comparison of a GPU interconnect with PCI Express rests on the NVLink figure of the AI POD guide; no figure is in the question.

## Chapter to complete / correct

- `11-ai-concepts-hardware`, section `dpus-smartnics`, sentence "A stricter variant also restricts what the server can do to the card.": name it (Zero Trust mode, also called restricted mode) and say that the server can then neither own the port nor write the firmware. Source: https://networking-docs.nvidia.com/doca/archive/3-6-1/bluefield-modes-of-operation (same remark as Q-dcid-1a).
- Same chapter, section `learning-concepts`, sentence "**Fine-tuning** is a shorter training that starts from an existing model.": add the order of magnitude given by Cisco, 32 to 64 GPUs for a typical fine-tuning of a large model. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html
- No sentence found wrong.

## Access

- Each www.cisco.com page was fetched alone in its message. No refusal, no instruction addressed to an AI, no git command, no sub-agent. Pages are only in the private scratch folder.
