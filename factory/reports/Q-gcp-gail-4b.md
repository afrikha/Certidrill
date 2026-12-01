# Q-gcp-gail-4b — report

46 questions in `content/gcp-gail/questions/strategy/` (prefix `gcpgail-4b-`): 4.2.2 ×8, 4.2.3 ×8, 4.3.1 ×8, 4.3.2 ×8, 4.3.3 ×7, 4.3.4 ×7. Single 44, multi 2. Difficulty 18 / 21 / 7. Validator: 0 problem(s).

## Doubts and choices

- **SAIF element names**: options use SAIF's long element names (as in course chapter 42). safety.google now shows short names ("Strong security foundations", "Detection and response"…); meaning is identical. Six element-matching questions — check they don't feel repetitive in one exam.
- **AI Protection (Security Command Center)**: the overview page gives no launch stage for AI Protection as a whole; three of its detection services (Agent Platform Threat Detection, Vulnerability Assessment, Notebook Security Scanner) are Preview. `tool-ai-protection-agents` relies only on inventory and over-privileged agent detection (Premium tier), not on the Preview services. Recheck if the stage changes.
- **Feature attributions** (`explain-feature-attributions`): taught as a concept only; Vertex Explainable AI is deprecated (2026-03-16), so no product is named in the question.
- **Basic roles**: `tool-iam-basic-roles` avoids naming the basic roles (Owner/Editor/Viewer vs the Admin/Writer/Reader names in the profile), since the IAM overview fetched does not name them.
- **Cryptographic hashing** (`priv-one-way-hash`, hard): slightly technical for a leader exam, but it is in the course and the SDP pseudonymization page.
- `rai-governance-review` relies on cloud.google.com/responsible-ai (two review bodies for products and early-stage custom deals); `acct-evaluate-failures` on the same page ("evaluating both when they perform as intended and when they don't").
- Reference `docs.cloud.google.com/vertex-ai/generative-ai/docs/data-governance` now returns the title "Gemini Enterprise Agent Platform and zero data retention" (not used in final questions); responsible AI doc URL is still under `vertex-ai/` (the `gemini-enterprise-agent-platform/...` equivalent returned an error).
