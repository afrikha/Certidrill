# QZ-gcp-gwa-33-trust-rules-classification — end-of-chapter quiz (2026-12-01)

## Result
- `content/gcp-gwa/quizzes/33-trust-rules-classification.yaml`: 10 questions (8 single, 2 multi "Choose two.", 5 options, no scoring NOTE). Difficulty 1,1,2,2,2,3,3,3,3,3. English only.
- Objectives: 3.3.1 (q1), 3.3.2 (q3, q7), 3.3.3 (q6), 3.5.1 (q4, q8), 3.5.2 (q2, q5, q9, q10).
- `npx tsx factory/check-quiz.ts gcp-gwa 33-trust-rules-classification`: 0 problem(s), 0 warning(s).
- I read the 23 mock-exam questions for 3.3.x and 3.5.x first. The quiz tests other decisions:
  - Trust rules: the scope means owners, editors inherit the owner's limits, turning trust rules off deletes custom rules, and the effects of losing a group or moving to another OU.
  - Labels: Gmail labels are set while composing, Drive supports label search and Gmail doesn't, default classification isn't retroactive, a group policy beats an OU policy and a move into a shared drive keeps an existing label, a DLP rule with user override doesn't replace a manual Gmail label, and folders and shared drives can't be labeled.

## Pages fetched (knowledge.workspace.google.com)
Create and manage trust rules for Drive sharing; Get started as a classification labels admin; Apply Default classification labels to new files automatically. "About DLP for Gmail" was fetched for task 32 and is cited in q8.

## Chapter issues (content/gcp-gwa/course/chapters/33-trust-rules-classification.en.md)
- Gmail: the chapter says "Messages from outside senders and non-Gmail clients can be labeled only by DLP rules". The labels admin page says that labels **can't** be applied to messages from outside senders, and that only non-Gmail-client messages are labeled by DLP. The Gmail DLP page, however, offers Apply classification labels on the Message received trigger. These sources conflict; the chapter should be checked against the current Gmail labels page. No question relies on this point.
- Field types: the labels admin page lists selection, date, number and people fields. The chapter also lists "text", which was not confirmed there.
- Trust rules: the page adds limits that the chapter omits: 500 conditions across all rules, with 1–200 specific users counting as one condition. Block rules don't apply to visitor accounts inside groups when another rule allows visitors. When a user loses Drive and Docs, internal sharing rules stop applying to their files, but receiving blocks still apply. These are minor.
- Precedence of labeling methods (DLP without overwrite > manual > DLP with overwrite > AI > default): partly confirmed. The default classification page says DLP > AI > default, and the Gmail DLP page says a manual label isn't replaced when the rule allows overrides. The full chain is not on one fetched page.

## Unverified or from knowledge
- q10 (option e): a copy made by an employee is owned by that employee, so it is an organization file. This comes from knowledge of Drive copy ownership; the labels page only says that files owned by another organization can't be labeled.
- q9: "Moving a file into a shared drive applies that drive's labels… Existing labels aren't changed" is applied to a value set by a group policy. The page doesn't give this exact example.
- AI classification (editions, minimum training files) was not fetched and isn't tested.
