# Q-gcp-gwa-2c — QUESTIONS gcp-gwa, domain services (2026-12-01)

## Result
- 45 questions in `content/gcp-gwa/questions/services/gcpgwa-2c-*.yaml`, 3 per objective (2.3.7, 2.3.8, 2.4.1–2.4.3, 2.5.1–2.5.4, 2.6.1–2.6.4, 2.7.1, 2.7.2).
- Types: single 40, multi 5 ("(Choose two.)", no scoring NOTE because blueprint scores multi all_or_nothing). Difficulty: 14 easy / 22 medium / 9 hard. Single answers spread a 10 / b 11 / c 9 / d 10.
- `CERT=gcp-gwa npx tsx factory/validate.ts --prefix gcpgwa-2c-`: 45 files, 0 problem(s). `content:validate --cert gcp-gwa --prefix gcpgwa-2c-`: 0 problems, 0 warnings.
- Existing stems checked: no other question in the bank covers 2.3.7–2.7.2. The only nearby question, `gcpgwa-3a-ret-chat-90-days` (Vault default retention), tests a different decision from `gcpgwa-2c-chat-dm-history-vault` (history forced on).

## Pages fetched (knowledge.workspace.google.com unless noted), 2026-12-01
Cancel or transfer events or secondary calendars before deleting a user; Automatically add events to calendars; Turn off Meet meetings and calls for your organization; Manage Meet settings (for admins) (both halves); Manage meeting access settings for your users; Turn Meet recording on or off for your organization; Turn meeting transcription on or off; Turn chat on or off for your organization; Control external Chat & spaces chat options; Turn chat history on or off for an organization; Set a space history option for users; Automatically accept chat invitations; Allow users to install Chat apps; Take action on reported Chat content; Turn the Gemini App on or off; Manage access to Gemini features in Workspace services; Review Gemini usage in your organization; Generative AI in Google Workspace Privacy Hub; Turn AppSheet on or off for users; Google Apps Script overview (developers.google.com).

## Doubts and points from the course or from knowledge, not fetched (reviewer please confirm)
- **2.6.3 path**: "Generative AI > Gemini app > Apps > Workspace apps / Other Google apps" comes from course chapter 27. The fetched page only links to "Control Gemini App access to Workspace services"; that page was not fetched. The conversation-history prerequisite and core vs. additional service facts were verified.
- **2.4.2 Domain/Access**: the fetched pages give only the one-line descriptions ("who can join meetings created by your organization" / "the meetings users in your organization can join"). The option values were not verified, so the questions name only the settings, never their values.
- **2.4.1 multi**: "users cannot create meetings while Meet is off" (option b, wrong) is implied by the page but not stated in those words. The page states that users can still receive calls and join meetings created by others.
- **2.5.4 allowlist**: the page says the allowlist step follows "Hide or show Google Workspace Marketplace apps to your users" (that step was truncated). "Allow users to install Chat apps" off + admin install for the dev-app question rests on "To fully restrict development apps, you must restrict users from installing all apps" and "Admins can install Chat apps for users". Google's wording ("all apps") could mean the Marketplace install setting rather than the Chat-specific one.
- **2.5.2 moderation**: Moderation Tool path, actions and privilege were verified. Supported editions were not stated on the page and are not used.
- **2.7.2 ownership transfer**: that an AppSheet app's ownership can be transferred to another user is from knowledge (AppSheet docs not fetched). The "owned apps are blocked" fact was verified.
- **2.7.1**: the Apps Script overview page does not mention triggers. The questions avoid trigger-only scenarios because AppSheet bots can also run on schedules.
- **2.6.2 edition question**: Feature access is limited to Enterprise Standard/Plus + some Education offerings (verified). "Business Plus cannot turn off Gemini in Gmail alone" assumes no other per-service switch exists for Business editions.
- **2.4.3 recording download**: the recording page says Viewer/Commenter copy/download behavior changed on 2026-04-30. Its wording is ambiguous, so this point was deliberately not tested.
- No course chapter exists yet for Calendar, Meet and Chat (24–26). These questions were written from the fetched pages only.
