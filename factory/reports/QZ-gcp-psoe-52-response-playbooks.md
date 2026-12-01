# QZ-gcp-psoe-52-response-playbooks — report

File: `content/gcp-psoe/quizzes/52-response-playbooks.yaml` (10 questions, 8 single + 2 multi, all 9 objectives covered). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-01)
- Embed AI agents in playbooks (agentic-automation): Pre-GA, AI Agents category, Automatic/Manual, async (Not Run/Running/Completed), error handling Stop/Skip, Retry on failure, outputs verdict + confidence_level, 5 automatic investigations per hour.
- Develop custom transformers (custom-transformers-logical-operators): Pre-GA, Left Side mandatory / Right Side optional, Input parameter, timeouts 1/3 min, not in triggers or webhooks, All environments permission for extension packs.
- Manage playbook actions (using-actions-in-playbooks): Manual action, Assign To user or SOC role, message, Time to respond (action fails at deadline), If previous action fails in a following conditional step.
- Integrate Security Command Center with Google SecOps: Update Finding (Finding Name = full resource names, comma-separated; Mute Status; State Status Active/Inactive), Workload Identity Email requires Quota Project ID.

## Doubts / unverified
- Q3 (phishing enrichment), Q8 (gap-driven playbook) and Q9 (reuse a block, test before enabling) rest on SOC design reasoning taught by the chapter; the only fetched reference is the generic "Manage playbook actions" page, which does not discuss enrichment priorities, blocks or the simulator. A better reference (playbook blocks page, Playbook Simulator page) was not fetched to save the fetch budget.
- Q4: the Workload Identity Email / Quota Project ID pair was read in the SCC integration page section on configuration; the summary listed it for both the integration and the findings connector. The required IAM roles of that service account were not in the fetched part.
- Q5: the documentation describes the timeout path (Time to respond, then If previous action fails in a subsequent conditional step) only briefly; the exact UI label of the condition was not double-checked.
- Q2, Q7, Q10 test Pre-GA features (agentic automation, custom logical operators); the objectives name them, and the stems state the stage.

## Chapter vs. current docs
- Chapter 52 matches the fetched pages for agentic automation, transformers/operators and Update Finding. Nothing found out of date.
- The "Set the SLA" page (fetched for chapter 53) shows two conflicting versions on stage SLA behavior when a case returns to an earlier stage (resume vs reset); not relevant to chapter 52.
