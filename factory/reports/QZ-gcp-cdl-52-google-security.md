# QZ-gcp-cdl-52-google-security — notes

`content/gcp-cdl/quizzes/52-google-security.yaml`: 10 questions, en + fr, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 5.2.1 (q7), 5.2.2 (q2), 5.2.3 (q4), 5.2.4 (q5), 5.2.5 (q1, q6), 5.2.6 (q8), 5.2.7 (q3, q9), 5.2.8 (q10). Positions 6–10: single ×3, multi ×2 (q7, q9). No scoring NOTE (multi scored all or nothing).

## Chapter vs current docs (fix in the chapter, not done here)

- **AI Protection needs SCC Premium** for most of what the chapter lists (AI inventory/discovery, AI posture, over-privileged agents, Google Recommended AI Essentials framework, Event Threat Detection rules for AI assets). Only the Security Essentials framework and the Model Armor integration are in Standard (AI Protection overview, fetched 2026-12-01). The chapter's 5.2.1 and 5.2.6 tables don't say so. Agent Platform Threat Detection, Agent Platform Vulnerability Assessment and Notebook Security Scanner are Preview.
- **SCC tiers**: the service tiers page now lists four tiers: Standard-legacy, Standard, Premium, Enterprise (deprecated, shuts down 2027-05-21, organizations move to Premium). Standard is at no additional charge. The chapter lists only Standard and Premium (plus Enterprise deprecated). This is enough for the exam.
- **Gemini in Google SecOps**: SecOps Chat (natural-language search generation, YARA-L rule generation, threat-intel research) is marked **pre-GA** on "SecOps Chat Overview" (fetched 2026-12-01). The mock question `gcpcdl-5c-ai-gemini-natural-language` uses natural-language search as its correct answer: check whether the feature it relies on is GA. I did not use Gemini in SecOps as a correct answer here.
- Encryption in transit: traffic to external IP addresses leaves Google's networks and is not encrypted automatically. The chapter says "encryption by default at rest and in transit" without this nuance (q6 relies on it).

## Not verified on a fetched page

- The VPC overview I fetched doesn't say that a VM with no external IP can't be reached from the internet. q3 only says such VMs "are not exposed directly", which is general knowledge.
- q7's least-privilege-for-agents point is from the chapter and the AI Protection page (over-privileged agents). No IAM page was fetched for this quiz.
- Cloud NGFW Enterprise (IPS) can inspect traffic. q9 therefore avoids the claim that firewall rules "never inspect content". The wrong claim it uses is that firewall rules filter by user account.

## Design notes

- The bank covers almost every product of the chapter as a single answer. New decisions here: default encryption at rest, the "Google global visibility" source alone, VPC as the private network, agentless VM vulnerability scanning in SCC, curated detections, encryption in transit between regions (no VPN needed), defense in depth beyond Model Armor (least privilege + Sensitive Data Protection masking), the SCC tier AI Protection needs, Cloud Armor, firewall and IAP claims, and Google Cloud Data Boundary.
- No Preview or deprecated feature is a correct answer. The deprecated SCC Enterprise tier is a distractor in q8.
