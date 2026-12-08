# QZ-ccst-it-61-job-tools — report

File: `content/ccst-it/quizzes/61-job-tools.yaml`, 10 questions, en + fr, all `status: draft`. `npx tsx factory/check-quiz.ts ccst-it 61-job-tools`: 0 problem(s), 0 warning(s). I ran it after writing, and again after the candidate reread and its fixes.

## Plan

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 6.1.1 | 1 | single | Unattended work (closed office, nobody at the PC) → Remote Desktop over the VPN. Quick Assist, Webex and Remote Assistance all need someone present |
| 2 | 6.2.2 | 1 | single | Google `after:` keeps pages updated after the date (vs `before:`, `-`, `filetype:`) |
| 3 | 6.2.1 | 2 | single | A good AI prompt: context, symptom, what works, what was tried, a precise question; no secrets or PII; no "one script for everything" |
| 4 | 6.2.3 | 2 | single | Own unanswered forum thread, fix found later → post the fix with versions and mark it solved (not delete, not leave, not post host names/IPs) |
| 5 | 6.2.4 | 2 | single | An internal article for a client that has been removed everywhere → retire it and point to the current article (not keep, duplicate or add a disclaimer) |
| 6 | 6.1.1 | 3 | single | Windows Home + macOS + Linux, inbound blocked by routers the help desk cannot change → TeamViewer (QA: Windows only, macOS only with Microsoft Support; RDP: Pro host + inbound 3389; VNC: inbound 5900) |
| 7 | 6.2.4 | 3 | ordering | Internal KB → web search (model, version, symptom) → vendor article that matches the version → test on one device → internal article; distractors: roll out to all at once, paste device/user list into a public chatbot |
| 8 | 6.1.1 | 3 | multi (2 of 5) | Work-log exhibit: RDP port 3389 forwarded to the internet because the VPN was slow, and an RDP session left open overnight |
| 9 | 6.2.3 | 3 | dragdrop | Source to use first: company choices → internal KB; vendor known issue → vendor articles; undocumented fault → forum; draft naming internal servers → approved AI assistant (distractors: public chatbot, sponsored repair tool) |
| 10 | 6.2.1 | 3 | multi (3 of 6) | AI exchange exhibit: PII and a host name in a public tool; the bot cannot know the company's policy (confabulation); verify and test on one device. Traps: "predictive AI read the event history", provider accountability, "same input gives the same output" |

Correct options: Q1 c, Q2 d, Q3 b, Q4 a, Q5 c, Q6 b, Q8 [b, d], Q10 [a, d, e].

## Not repeating the mock exam

Before writing, I read the 26 mock-exam questions on these objectives (`content/ccst-it/questions/tools/ccstit-6a-*`) and the KB questions in helpdesk/software (`1b-doc-kb-recurring`, `1b-doc-kb-outdated`). The quiz avoids their decisions: ports dragdrop, Quick Assist order/sign-in/unsolicited call/watch-and-learn, Mac Remote Management, pcAnywhere, the RDP Home host, Intune Remote Help, TeamViewer firewall, exposed VNC, Webex request control, AI types dragdrop, pasting secrets, fake citations, genAI facts, the error query, choosing a result, `site:`, picking a forum reply, forum workaround, redaction, internal KB first, industry KB, escalating per the article, writing a recurring-fix article, updating an outdated article.

Close spots, with a different decision each time:
- Q6 again has "no inbound port" for TeamViewer, but here the platform mix (Home, macOS, Linux) decides.
- Q8 again has "do not expose remote access to the internet" (the mock tests VNC with SSH), here for RDP with a slow VPN as the excuse, together with session closure.
- Q10 again covers confabulation and accountability (in the mock, `m-genai-facts` lists them as training statements). Here the candidate has to analyse an exhibit, and the predictive-vs-generative trap is new.

## Sources fetched on 2026-12-08

- learn.microsoft.com "Use Quick Assist to help users": the helper signs in with an MSA or Entra ID; outbound HTTPS 443; "share their Windows or macOS device"; macOS only in Microsoft Support interactions; unsolicited-contact warning.
- support.microsoft.com "How to use Remote Desktop": the remote PC must run Pro; the client can run any edition; Settings > System > Remote Desktop.
- www.teamviewer.com "Ports and URLs used by TeamViewer": 5938, then 443, then 80; outbound from both devices, no inbound ports; Windows, macOS, Linux, ChromeOS.
- support.google.com "Refine Google searches": `after:`, `before:`, `-`, `filetype:`, quotes, no space after the operator.
- cisco.com "What is Generative Artificial Intelligence (GenAI)?" (creates content, bias, "verify accuracy and completeness") and "What is Responsible AI?" (six principles).
- NIST AI 600-1 (PDF downloaded to scratch and read as text): §2.2 Confabulation ("confidently present erroneous or false content", "hallucinations"), §2.4 Data Privacy, automation bias.
- learn.microsoft.com "Windows release health" (known issues per version). cisco.com "Troubleshooting Overview" (document problems with their solutions; problem/answer database). csrc.nist.gov PII glossary (fetched, not cited).

## Doubts and unverified points

1. **Forum and KB practice has no source on an accepted host** (same finding as Q-ccst-it-1b and 6a). Q4, Q5 and Q7 cite Cisco's "Troubleshooting Overview" as a proxy (document solutions, problem/answer database). Q9 cites Windows release health (vendor known issues). These answers rest on chapter 61: post the fix and mark the solution, retire articles that no longer apply, internal KB first.
2. **TeamViewer unattended access** is not tested. The chapter says "attended or unattended", but the ports page does not say so, and the one KB page I tried did not define it. Q6 therefore names no after-hours requirement.
3. **Quick Assist on Linux**: the Microsoft page names only Windows and macOS. Q6's explanation says Quick Assist "does not exist for Linux" because Linux is absent from that list; no page states it outright.
4. **Accountability**: the Cisco Responsible AI page lists accountability, but it does not say that the technician stays accountable for a fix that an AI suggested. That wording (Q10 option c) comes from chapter 61.
5. **"Same input twice → same result" for predictive AI** (chapter table) is still unverified (see Q-ccst-it-6a). Q10 only uses the generative side ("can give a different answer").
6. **Fictional items**: the expense app error `EXP-4012` (Q2), the budgeting app error `FIN-2207` and its "Options > Security > add-in protection" path (Q10). Q10 presents the path as the chatbot's unverified claim. No real product UI or error meaning is claimed.
7. **French**: « prompt » and « chatbot » are used as in the French chapter. « Connexion Bureau à distance », « Assistance rapide » and « Assistance à distance » follow chapter 61. None of them was checked on a fr-fr page in this run.
8. Nothing in chapter 61 or in the mock questions looked wrong or out of date for these facts. One point the course could add: the Quick Assist page says the helper has the same permissions as the sharer, and that the sharer may have to answer UAC prompts. Chapter 61 does not teach this, so the quiz does not test it.
