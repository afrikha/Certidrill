# QZ-gcp-pcde-15-development-environments — report

File: `content/gcp-pcde/quizzes/15-development-environments.yaml` (10 questions, 8 single / 2 multi, English only). Check: `npx tsx factory/check-quiz.ts gcp-pcde 15-development-environments` → 0 problem(s), 0 warning(s).

Objectives: 1.5.1 (q1, q5, q6, q10), 1.5.2 (q2, q7), 1.5.3 (q4, q9), 1.5.4 (q3, q8). The 16 mock-exam questions of these objectives were read; the quiz tests other decisions (gcloud named configurations, running timeout for image refresh, User role per workstation + Operation Viewer, configuration service account for private images, Private Google Access vs Cloud NAT, MCP authentication of agents, `resource.service` allow condition, AI migration practices).

Pages fetched (2026-12-01): workstations access-control, customize-container-images, architecture, set-up-security-best-practices; shell how-cloud-shell-works; sdk configurations; mcp control-mcp-use-iam, authenticate-mcp; Google Cloud blog "Five Best Practices for Using AI Coding Assistants".

## Doubts and unverified points

- q6: the access-control page does not state explicitly that a role granted on a workstation configuration is inherited by the workstations created from it (distractor c relies on standard IAM inheritance). The Operation Viewer requirement for the User role is stated on the page.
- q5: the docs say a running timeout "helps keep workstations updated"; they do not describe exactly when a workstation re-pulls an updated tag (assumed: at the next start).
- q7: the customize page says the configuration must specify a service account with pull permissions; it does not name the role (Artifact Registry Reader assumed) nor say what happens when no service account is set.
- q9 references a Google Cloud blog post (cloud.google.com/blog), not product documentation; no official doc page on AI-assistant practices was found within the fetch budget.
- Antigravity facts (chapter: replaced Gemini Code Assist IDE extensions and Gemini CLI for individual tiers from 2026-06-18) were confirmed only by press coverage in a web search, not on an official Google page; no quiz question depends on them.

## Chapter issues against current docs

- Chapter: "Developers connect through ... a local TCP tunnel" and access roles are correct. It omits that the Cloud Workstations User and Creator roles also require Cloud Workstations Operation Viewer on the project (access-control page) — worth adding.
- Chapter's MCP section: the docs also allow `resource.service`, `tool.name` and `request.auth.oauth.client_id` in deny policies (client ID only in deny policies), and API keys work only for services that don't require a principal — not in the chapter.
- Chapter says Cloud Shell is "free": the how-cloud-shell-works page does not state cost (not verified).
- Security best practices page recommends `--disable-ssh-to-vm` and DNS records for `*.pkg.dev` with Private Google Access; not in the chapter.
