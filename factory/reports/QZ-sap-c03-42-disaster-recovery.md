# QZ-sap-c03-42-disaster-recovery — report

File: `content/sap-c03/quizzes/42-disaster-recovery.yaml` (10 questions, EN only). `npx tsx factory/check-quiz.ts sap-c03 42-disaster-recovery`: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
- Resilience Hub "Add resource collections", "Managing resiliency policies" (and "What is" — too general, not referenced); DR whitepaper "Disaster recovery options in the cloud"; Elastic Disaster Recovery FAQs (not referenced); Route 53 "Values that you specify when you create or update health checks"; Global Accelerator "How AWS Global Accelerator works"; EKS "Update existing cluster to new Kubernetes version"; Well-Architected REL13-BP03.

## Doubts / unverified
- Q5: references the DR whitepaper; the fact "an EKS cluster cannot span Regions" comes from the chapter, no EKS page fetched for it.
- Q8 option e: "a resiliency policy is attached to an application, not to an AppComponent" — consistent with the policies page (policies shared by applications) but not stated word for word.
- Q9: failback testing comes from the chapter; REL13-BP03 covers failover testing and measuring time/state, not failback explicitly.
- Q10 option c: node kubelet cannot be newer than the control plane (Kubernetes version skew policy, not re-fetched).

## Chapter remarks (not edited)
- NEW FACT not in the chapter: EKS now allows rolling a cluster back to the previous minor version within 7 days of an upgrade (after that, new cluster + migrate). The blue/green paragraph of 4.2.6 could mention it, since "no rollback" was a classic exam assumption.
- The FIS AZ power interruption scenario JSON is single-account only (see report 43).
- Mock questions for 4.2.x (42 files) reviewed by stem/answer: no error spotted.
