# Q-gcp-gail-2b — report

60 questions in `content/gcp-gail/questions/offerings/gcpgail-2b-*.yaml` (12 each for 2.1.6, 2.1.7, 2.2.1, 2.2.2, 2.2.3), single 57 / multi 3, difficulty 24 / 27 / 9. Validator: `60 files, 0 problem(s)`.

## Doubts and choices

- **Gems → skills.** The Gemini Apps Help page says that from November 2026 Gems go away on personal Google accounts and become "skills". It doesn't say whether work (Workspace) accounts are affected. The 2.2.1 Gem questions are set with Workspace work accounts, and the term "Gem" is kept because the exam guide uses it. If Gems are renamed for work accounts too, review: gem-reusable-instructions, gem-sharing, gem-knowledge-files, gem-not-retraining.
- **Gemini Notebook API** (named in objective 2.2.2) is **Preview** ("Create and manage notebooks (API)" page, Pre-GA terms), so no question uses it as a correct answer.
- **Agent design in Agent Studio** is Preview ("Design agents in Agent Studio"), so it isn't used.
- **Gemini Enterprise editions.** Frontline edition: no Made by Google agents, and only the organization agents that the administrator provisions (Agent Gallery page). Question gcpgail-2b-ge-frontline-agents depends on this and is edition trivia. Drop it if it reads as too detailed.
- **Workspace plans.** The page says that Business Standard includes the Gemini app and Gemini Notebook. It doesn't confirm Business Starter, so ws-plan-includes is written for Business Standard only. Meet translated captions are also listed for Business Standard.
- **Google AI plans.** Video generation is listed on the paid plans (Plus/Pro/Ultra) and not on the free plan (gemini-app-video). Gemini Advanced → Google AI Pro/Ultra is inferred from the subscriptions page, which no longer mentions Gemini Advanced.
- **IAM role name.** iam-least-privilege says "a predefined Agent Platform user role" without the display name, because the current name of `roles/aiplatform.user` wasn't checked.
- **Not used (unverified or rate-limited):** Google Workspace Studio, Access Transparency, Agent Identity/Registry/Gateway, ServiceNow actions in Gemini Enterprise.
- **Overlap avoided.** Batches 2d (2.5.2 APIs, 2.5.3 Agent Studio) and 1c (1.3.5 applications: Gemini Enterprise search and permissions, Gemini Notebook, Workspace privacy, Gemini app for individuals) were already present. My first drafts on Speech-to-Text for calls, Natural Language sentiment, Vision OCR, Agent Studio prompt comparison, Translation API, permissions-aware search and Workspace privacy were replaced with different decisions. Some overlap remains between 2.1.7 and 2.5.2: Vision SafeSearch, Document AI invoices and the Translation glossary use the same APIs to test different decisions.
- References use docs.cloud.google.com `/vertex-ai/...` paths that redirect to the new `/gemini-enterprise-agent-platform/...` pages. Titles are the current titles. The privacy hub URL is given without its redirect query string.
