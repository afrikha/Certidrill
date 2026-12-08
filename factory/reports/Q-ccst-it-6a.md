# Q-ccst-it-6a — CCST IT Support, domain `tools` (6.1.1, 6.2.1–6.2.4), EN + FR

Date: 2026-12-08. 26 questions in `content/ccst-it/questions/tools/`, prefix `ccstit-6a-`, all `status: draft`.

## Result

- Per objective: 6.1.1 = 13, 6.2.1 = 4, 6.2.2 = 3, 6.2.3 = 3, 6.2.4 = 3.
- Types: single 19, multi 4 (all "Choose two.", 5 options), dragdrop 2, ordering 1. No NOTE sentence.
- Difficulty: 9 easy / 13 medium / 4 hard (35 / 50 / 15 %).
- Exhibits in 9 questions (Settings About excerpt, `ss -tln`, AI chat, search results, forum post and thread, internal KB article).
- Correct single answers spread a 4 / b 5 / c 5 / d 5. Multi keys: [b, d], [b, e], [a, c], [c, e].
- `CERT=ccst-it npx tsx factory/validate.ts --prefix ccstit-6a-` → 26 files, 0 problem(s).
- `npm run -s content:validate -- --cert ccst-it --prefix ccstit-6a-` → 0 problem(s), **1 warning** (see first doubt).
- Overlap check: the existing questions 1b-doc-kb-recurring (write a KB article), 1b-doc-kb-outdated (update an outdated article), 1b-doc-error-code-search (0x80070422 in ticket notes) and 2b-m-driver-sources are not repeated. This batch tests other decisions: look in the internal KB first, industry vs internal KB, follow the article's escalation path. It uses other error codes.

## Sources fetched on 2026-12-08 (and cited)

- learn.microsoft.com "Use Quick Assist to help users": steps and labels, time-limited code, helper signs in with a Microsoft account or Microsoft Entra ID and the sharer does not authenticate, no domain needed, port 443, the helper has the sharer's permissions, "Microsoft will never contact you" unsolicited, Intune Remote Help (RBAC, session logging and auditing) recommended within a single tenant.
- support.microsoft.com "How to use Remote Desktop": the host must run Pro and the client can run any edition. learn.microsoft.com "Change Remote Desktop listening port…": 3389. The canonical URL is under `/remotepc/`.
- www.teamviewer.com "Ports and URLs used by TeamViewer": 5938, then 443, then 80, and no inbound ports. This settles the search-only doubt of C-ccst-it-4.
- RFC 6143: TCP 5900, no protection of the data stream, VNC Authentication is weak and truncates the password to 8 characters, recommends SSH or IPsec.
- support.apple.com "Allow Apple Remote Desktop to access your Mac" and "Turn Mac screen sharing on or off": System Settings > General > Sharing. Screen Sharing and Remote Management cannot both be on.
- help.webex.com "Webex App | Provide or request remote desktop control": the participant requests control and the sharer accepts. Either person can stop control. Both use the desktop app.
- NIST AI 600-1 (PDF, text extracted locally): confabulation ("hallucinations"), data privacy (leakage), harmful bias, automation bias. csrc.nist.gov PII glossary.
- cisco.com "What is Generative Artificial Intelligence (GenAI)?" (bias from non-inclusive training data), "What is Responsible AI?" (six principles, including accountability) and "AI and Machine Learning Primer" (ML predicts outcomes from historical data).
- learn.microsoft.com "Common Windows Update errors" (0x80240020, 0x80072F8F, 0x800f081f, 0x80070020, 0x8024401B, 0x80072EE2) and "Windows release health".
- support.microsoft.com scam page: the page now shows the title "Protect yourself from online scams and attacks" (the URL slug still says tech-support-scams).
- cisco.com support document 225009 (Umbrella generative AI content control). It is cited only as an example of a Cisco support document.

## Doubts and deviations

1. **Host not accepted**: `ccstit-6a-search-site-operator` cites Google's "Refine Google searches" (support.google.com/websearch/answer/2466433). This is the only source for `site:` and for the "no space after the operator" rule. `lib/vendors.ts` allows only `/android/` and `/drive/` on support.google.com, so content:validate shows a warning (not a problem). Request: add `/websearch/` to the `support.google.com` docsPaths, or I can replace the question.
2. **Help desk practice has no source on the accepted hosts** (forum etiquette, internal vs industry KB, escalation per article). Same finding as Q-ccst-it-1b. The forum and KB questions rely on course chapter 61. Their references are proxies: NIST PII, Microsoft's update-error page where the vendor's mitigation confirms the answer, Windows release health for vendor known issues, and the Cisco 225009 document as an example of an industry article. These links are weak for `kb-internal-first` and `m-kb-industry`.
3. **Predictive vs generative AI**: no Cisco page defines both. The dragdrop rests on the Cisco ML primer (prediction from historical data) and the Cisco GenAI page (creates new content). The URL `…/what-is-generative-ai.html` returns 404; the current URL is `…/what-is-generative-ai-genai.html`. The course chapter's line "same input twice → same result" for predictive AI is not verified and is not tested here.
4. **Windows Remote Assistance** (named in 6.1.1) is not tested: there is still no current Microsoft page (C-ccst-it-4 found the same).
5. **pcAnywhere discontinued**: taken from the profile, no fetched source. The question's reference is the Quick Assist page, which covers the approved tool.
6. **Webex**: the fetched page does not mention Control Hub. The chapter's "remote control can be disabled… in Control Hub" stays unverified (course FIX). The distractor "being a cohost gives control" is judged wrong from general knowledge; the page only describes request/accept and give control.
7. **Remote Desktop and the local user**: the Microsoft page does not say what the local user sees during a session. `qa-watch-learn` therefore does not claim that the console locks; it says RDP is meant for working with nobody needed at the other end.
8. **French UI labels not verified on a fr-fr page**: « Paramètres > Système > Informations système » (About), « Session à distance » (Remote Login), « Autoriser l'accès pour », « Refuser » (Quick Assist Deny), « Rechercher des mises à jour », « démarrage minimal » (clean boot). Webex French labels are avoided (described in prose). « Remote Help » is kept in English, as in chapter 61.
9. Exhibits use Windows 11 version 25H2, which is listed on Windows release health. The AI conversation in `ai-fake-citation` contains a deliberately invented article title, presented as the assistant's confabulation; Microsoft's real meaning of the code is given in the stem.
