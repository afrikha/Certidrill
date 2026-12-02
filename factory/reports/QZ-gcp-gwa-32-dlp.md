# QZ-gcp-gwa-32-dlp — end-of-chapter quiz (2026-12-01)

## Result
- `content/gcp-gwa/quizzes/32-dlp.yaml`: 10 questions (8 single, 2 multi "Choose two.", 5 options, no scoring NOTE). Difficulty 1,1,2,2,2,3,3,3,3,3. English only.
- Objectives: 3.2.1 (q2, q6, q8), 3.2.2 (q1, q5, q7), 3.2.3 (q4, q9), 3.2.4 (q3, q10).
- `npx tsx factory/check-quiz.ts gcp-gwa 32-dlp`: 0 problem(s), 0 warning(s).
- I read the 20 mock-exam questions for 3.2.x first. The quiz tests other decisions: an Inactive rule has no effect, Drive-inserted files fall under Drive DLP, user options after a Chat block, a group beats an OU in scope, rule templates, Chat doesn't scan linked content, Active plus Audit only to measure, password-protected attachments go to attachment compliance, the most restrictive Gmail action wins (fixed by exclusion), and where custom text reaches the stopped user.

## Pages fetched (knowledge.workspace.google.com)
About DLP for Gmail; Create data protection rules; About DLP for Chat; About DLP for Drive.

## Chapter issues (content/gcp-gwa/course/chapters/32-dlp.en.md)
- "Chat: incoming messages from other organizations are not scanned": the Chat page lists "Incoming messages" and "**Linked content**" as not scanned. The chapter mentions linked Drive files only indirectly ("governed by Drive rules"). It should say that Chat DLP doesn't scan linked content at all. Quiz q6 relies on the page.
- Conflicting Gmail rules: the page adds that rules with the same action are applied in alphabetical order of the rule resource name, and that content changes rank below delivery actions. The chapter only says "stricter action wins".
- The chapter's Chat conversation condition ("conversation type external") matches the page only loosely. The page describes conversation scopes (externally owned spaces, guest access, spaces, group chats, 1:1) and no explicit internal/external condition.
- The match-type refinements (likelihood, minimum unique matches, proximity) are not on the "Create data protection rules" page. The quiz doesn't rely on them.

## Unverified or from knowledge
- Per-app actions within one multi-app rule (chapter): the page only says "available actions depend on the apps you chose". No question relies on this.
- q8: the claim that a Gmail attachment compliance rule can target encrypted (password-protected) attachments comes from the Gmail DLP page's pointer to attachment compliance. The attachment compliance page itself was not fetched.
- q3 (option d) and q10 (option d): wording about Chat conversation scope and about received mail not alerting the sender is inferred from the pages, not quoted from them.
