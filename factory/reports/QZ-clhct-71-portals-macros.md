# QZ-clhct-71-portals-macros: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/71-portals-macros.yaml`, 10 questions.

- Objectives: 7.1.1 two (4, 8), 7.1.2 two (1, 5), 7.1.3 three (2, 6, 9), 7.2.1 three (3, 7, 10).
- Types: single 7, multi 1, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Exhibits in questions 3, 7, 9 and 10.
- The right answer is never the longest option of a `single` question. Positions: c, a, b, d, b, c, d.
- Check: `npx tsx factory/check-quiz.ts clhct 71-portals-macros` gives 0 problem, 0 warning. The two macros of the exhibits pass `node --check`. They were not run on a device; the macro of question 7 contains its two errors on purpose.
- Read first: the 22 questions `clhct-7a-hub-*`, `-dev-*`, `-ros-*` and `-mac-*` (the 33 questions of the batch existed), `Q-clhct-7a.md`, `C-clhct-8.md`, the CLCOR questions on applications and secrets.

## Pages read

All 200, except one:

- `https://developer.webex.com/` with Playwright: `app-hub/docs/choose-your-app-hub-app-type`, `app-hub-submission-process`, `app-hub-customer-onboarding`, `workspace-integrations`; `messaging/docs/integrations`, `personal-access-token`, `getting-started`; `admin/docs/service-apps`, `integrations`, `developer-sandbox-guide`; `devices/docs/devices`. `messaging/docs/access-the-api` answered 404 and wasn't used.
- `https://roomos.cisco.com/` with Playwright: `xapi`, the elements Audio Volume, Audio Volume Set and Macros Mode; `doc/TechDocs/MacroIntroduction`, `MacroTutorial`, `Integrations`, `UiExtensions`.
- `https://help.webex.com/en-us/article/` with curl: `bbtwoj`, `gj962f`, `igy96e`.
- No www.cisco.com page.

## Doubts

1. Question 1: the pages say that **Try It** uses the token of the signed-in person and works with administrator accounts. None of them writes "it is a real request" in these words; the chapter does.
2. Question 4: the article says that the policy "does not remove existing bot memberships". That a person then removes the bot from the space is ordinary use of a space, not a step of the article.
3. Question 5: the page adds that the invalidation can take time. The question asks only for the action.
4. Question 6: several solutions could technically meet some needs. The stem asks for the best fit, and the targets name what decides (no server, many customers with a fixed list, local network, no notification in one's own organization).
5. Question 9: the page of the devices describes the two levels of access. Which error a bot with **Read Only** receives isn't given, so the stem says "refused".
6. Neighbours to compare in the review: question 3 and `clhct-7a-mac-stopped-after-restart`; question 5 and `clcor-5e-auth-secret-exposed` (the newest secret there, the older one here); question 8 and `clcor-5e-auth-order-service-app` (own organization there, customer here); question 6 and `clhct-7a-mac-needs-another-solution`.

## Chapter to complete / correct

Chapter `71-portals-macros`:

- Section `developer-portal`, "So if the current secret is *stolen*, regenerate twice: the second regeneration invalidates it.": right. Add the other case, which question 5 tests: if the exposed secret is the one *before* the newest, one regeneration is enough. Source: https://developer.webex.com/messaging/docs/integrations
- Section `where-code-runs`, "only after an administrator gives it access to the **workspace** of the device.": add the two levels, **Read Only** (details and states) and **Full Access** (commands too), which question 9 tests, and that all the devices of the workspace receive the same access. Source: https://developer.webex.com/devices/docs/devices
- Section `where-code-runs`, table of solutions: add that cloud xAPI alone sends no notification to the program, and that a WebSocket program can combine several devices without the cloud. Source: https://roomos.cisco.com/doc/TechDocs/Integrations
- Section `roomos-portal`, "You draw it in the **UI Extensions Editor**.": optional, add that the editor accepts the roles Admin, RoomControl and Integrator, while the Macro Editor needs Admin. Source: https://roomos.cisco.com/doc/TechDocs/UiExtensions
- The points of `Q-clhct-7a.md` for this chapter remain valid.

No sentence was found wrong. No instruction addressed to an AI was noticed in the pages.
