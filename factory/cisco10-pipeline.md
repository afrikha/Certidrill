# Cisco wave 10 — 300-635 DCNAUTO (CCNP Data Center and CCNP Automation) and 300-640 DCAI (CCNP Data Center)

Set up on 2026-12-22, while the CBRCOR bank of wave 9 was being written, on the owner's instruction "continue avec la vague suivante, ne t'arrête plus, ne fais plus attention aux crédits". Choice: the first two exams of the order in `factory/reports/R-cisco-19.md`, section 4.

## Decisions
- Same choices as the previous waves (owner, 2026-12-07): realistic mock exams (bank ≈ questionCount max × 10 × 1.05), pass threshold 80 % (Cisco publishes pass/fail only), all or nothing, types single/multi/dragdrop/ordering, English only.
- Version: the one confirmed by R-cisco-20 (DCNAUTO v2.0) and R-cisco-21 (DCAI v1.0). If one of the exams is being retired, replace it before the architect step.
- AI topics are vendor-neutral where the topics are; no commercial model name in the content.
- At most 10 agents at once, wave 9 included. A pull request is opened only when the owner asks for it.

## Runs
| Run | Result |
|---|---|
| Orchestrator | wave 10 set up ; R-cisco-20 et R-cisco-21 lancés |
| R-cisco-20 | OK : DCNAUTO v2.0 (03/02/2026) en vigueur, rien d’annoncé ; anglais et japonais ; 5 domaines 15/25/25/25/10 %, 26 sujets ; anciennes API NDFC et Insights dépréciées ; hôtes gRPC, protobuf, OpenGitOps, noyau Linux et dépôts pyang, gNMI, gNOI ajoutés |
| Orchestrator | tâche A-dcnauto écrite, en file |

## Review / FIX notes
