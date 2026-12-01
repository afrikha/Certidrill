# QZ-gcp-cdl-61-cost-control — notes

`content/gcp-cdl/quizzes/61-cost-control.yaml`: 10 questions, en + fr, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 6.1.1 (q3, q7), 6.1.2 (q5), 6.1.3 (q2), 6.1.4 (q1, q6, q10), 6.1.5 (q4, q8, q9). Positions 6–10: single ×3, multi ×2 (q9, q10). No scoring NOTE.

## Chapter vs current docs

- **Inform / optimize / operate** is not on "What is Cloud FinOps?" (Google now presents four building blocks: accountability and enablement, measurement and realization, cost optimization, tools and accelerators). Inform / optimize / operate and people / process / technology appear only in Google's older "Getting started with FinOps on GCP" PDF, which still uses "GCP", Data Studio and Forseti. q2 uses that PDF. The chapter could cite the four building blocks too.
- **Spend cap budgets** ("Manage spend cap budgets", fetched 2026-12-01): no launch stage is shown. Eligible services are Gemini API, Gemini Enterprise Agent Platform, Cloud Run and Cloud Run functions, as the chapter says. Caps are enforced on gross estimated costs above 100 % of the budget and stay until someone lifts them. q4 uses a spend cap as the correct answer. If a Preview label appears, rework q4.
- **Dynamic Workload Scheduler**: Calendar mode reserves 1–90 days, and requests for GPUs must start at least 87 hours after submission (calendar mode overview). Flex-start runs up to 7 days, best effort, with up to 53 % discount on supported series (AI Hypercomputer consumption options). No launch stage is shown for either one. The chapter's "Flex-start … up to seven days" is correct.
- Committed use discounts: resource-based Compute Engine commitments can now last up to six years. The chapter says "one- or three-year commitment".
- The project ID being immutable (chapter) is not stated on the resource hierarchy page I fetched. It isn't tested.

## Not verified on a fetched page

- q6 assumes the organization policy that restricts external IPs applies whoever creates the VM. The Organization Policy overview says that services enforce constraints. It doesn't mention the Owner role explicitly.
- q10: the page I fetched shows that folders are an inheritance point for allow, deny and organization policies. That folders can be nested comes from the chapter ("projects and other folders"), not from a quote I fetched. The claim that labels are not copied down the hierarchy is general knowledge.

## Design notes

- New decisions compared with the bank: folders vs labels, a process-dimension example, CUDs for a steady workload, a spend cap on the Gemini API, Billing Account Viewer for read-only cost access, an organization policy on one folder (not the org node), TCO with indirect costs and business impact, DWS Calendar mode vs Flex-start, budget + Pub/Sub automation (spend caps don't cover Compute Engine), and a hierarchy-statements multi.
