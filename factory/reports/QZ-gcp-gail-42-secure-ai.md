# QZ-gcp-gail-42-secure-ai — report

File: `content/gcp-gail/quizzes/42-secure-ai.yaml` (10 questions, `gcpgail-qz-42-01`..`10`). Check: `npx tsx factory/check-quiz.ts gcp-gail 42-secure-ai` → 0 problem(s), 0 warning(s).

Coverage: 4.2.1 (q2, q4, q6, q9), 4.2.2 (q1, q7, q10), 4.2.3 (q3, q5, q8). Multi: q7, q9. Avoids the mock-exam decisions (new: Automate defenses element, model source tampering, CMEK, denial of ML service, Cloud Logging, poisoning remediation vs Model Armor, SAIF creator/consumer + CoSAI, VPC SC vs IAM for authorized insiders, data-stage controls, consumer-owned risk).

Facts verified (fetched 2026-12-01): saif.google/secure-ai-framework/risks (15 risks, creator/consumer split; Denial of ML Service and Insecure Model Output = model consumer; Data Poisoning, Unauthorized Training Data, Model Source Tampering = model creator), saif.google/secure-ai-framework (risk map, CoSAI sharing), safety.google SAIF page (six elements), VPC Service Controls overview (insider exfiltration, independent of IAM), CMEK page, Cloud Logging overview, Model Armor overview.

Chapter notes (not edited):
- saif.google lists the SAIF Map component areas as Data, Infrastructure, Model, Application (plus a separate "Focus on Agents" section); the chapter lists "agent" as a component. Minor.
- Model Armor overview: it can be bought standalone or as part of Security Command Center; the chapter could say so.
- q10 relies on the risk map's creator/consumer assignment, which the chapter mentions but does not detail per risk; the answer is reachable by reasoning (the company does not train or tune).
