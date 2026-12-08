# FIX-ccst-it-bank-tools — correction pass, `content/ccst-it/questions/tools/` (en + fr)

Scope: 26 files from batch Q-ccst-it-6a (6.1.1, 6.2.1–6.2.4). I read all of them in both languages. Ids, objectives, types, difficulty, the section markers and `status: draft` are unchanged. No file was created or deleted. I made every content fix in both languages.
Check: `npm run -s content:validate -- --cert ccst-it --prefix ccstit-6` gives 26 files, 0 problem(s), 0 warning(s).

Sources read on 2026-12-08:
- Microsoft, Apple, TeamViewer, Google, Webex, CSRC and the RFC Editor: fetched directly, `<title>` read from the HTML.
- The NIST AI 600-1 PDF: text and Title metadata extracted locally.
- www.cisco.com refuses scripted requests with 403, so I read the four Cisco pages with WebFetch.

## Changed files
- **Reference titles completed** to the pages' full titles, in 20 files:
  - "Common Windows Update errors - Windows Client | Microsoft Learn" (https://learn.microsoft.com/en-us/troubleshoot/windows-client/installing-updates-features-roles/common-windows-update-errors). Files: `ai-fake-citation`, `forum-pick-reply`, `kb-escalate-step`, `m-kb-industry`, `search-error-query`, `search-pick-result`.
  - "Use Quick Assist to help users | Microsoft Learn" (https://learn.microsoft.com/en-us/windows/client-management/client-tools/quick-assist). Files: `m-before-control`, `o-quick-assist`, `pcanywhere-procedure`, `qa-helper-signin`, `qa-unsolicited-call`, `qa-watch-learn`, `remote-help-audit`.
  - "Windows release health | Microsoft Learn" (https://learn.microsoft.com/en-us/windows/release-health/). Files: `forum-workaround`, `kb-internal-first`.
  - "Change Remote Desktop listening port on Windows and Windows Server | Microsoft Learn". File: `dd-tool-ports`.
  - "Protect yourself from online scams and attacks | Microsoft Support". File: `qa-unsolicited-call`.
  - "How to use Remote Desktop | Microsoft Support". File: `rdp-home-host`.
  - "Allow Apple Remote Desktop to access your Mac - Apple Support" and "Turn Mac screen sharing on or off - Apple Support". File: `mac-remote-mgmt`.
  - Cisco, titles read with WebFetch:
    - "Solutions - AI and Machine Learning Primer: A Technology Overview for Business Decision Makers - Cisco" and "What is Generative Artificial Intelligence (GenAI)? - Cisco". File: `dd-ai-types`.
    - "What is Responsible AI? - Cisco". File: `m-genai-facts`.
    - "Understand New Generative AI Content Control and Expansion of DLP AI-tools Coverage - Cisco". File: `m-kb-industry`.
- `ccstit-6a-forum-pick-reply`: the clean-boot wording now follows Microsoft's term for 0x80070020. The English exhibit changes from "Do a clean boot" to "Do a clean restart". The French changes « démarrage minimal » (exhibit and explanation) to « redémarrage propre », the term on the fr-fr page « Effectuer un redémarrage propre ». Sources: the common-windows-update-errors page above (en-us) and https://learn.microsoft.com/fr-fr/troubleshoot/windows-client/installing-updates-features-roles/common-windows-update-errors
- `ccstit-6a-kb-escalate-step`: the French button label « Rechercher des mises à jour » could not be confirmed on a fr-fr page. The stem and KB step 2 now say "check for updates again" / « relancer la recherche de mises à jour » (no button name). The answer does not change.
- `ccstit-6a-rdp-home-host` (fr): « Paramètres > Système > Informations système » becomes « la page « À propos de » (Paramètres > Système) ». That is the label on Microsoft's fr-fr page « Système > à propos de ». The exhibit title becomes « Ordinateur de l'accueil - À propos de ». Source: https://support.microsoft.com/fr-fr/windows/how-to-use-remote-desktop-5fe128d5-8fb1-7a23-3b8a-41e636865e8c
- `ccstit-6a-mac-remote-mgmt`: the option b explanation said that Apple's steps for each setting start by turning the other one off. Only the Screen Sharing page says so. It now says "Apple states that the two cannot be on at the same time". Source: https://support.apple.com/guide/mac-help/turn-screen-sharing-on-or-off-mh11848/mac. Two French labels were confirmed on the fr-fr pages of mh11851, mh11848 and mchlp1066:
  - « Réglages Système > Général > Partage », « Gestion à distance », « Partage d'écran », « Autoriser l'accès pour »;
  - « Session à distance » (Remote Login), which gives SSH or SFTP access.
- `ccstit-6a-m-genai-facts`: the explanation credited "Cisco and NIST" with the training-data bias point, but the question does not cite the Cisco page that says it. It now rests on NIST AI 600-1, which it does cite: "Harmful Bias… possibly due to non-representative training data, that result in discrimination, amplification of biases". The answer does not change.
- `ccstit-6a-qa-watch-learn`: the option a explanation said that "Remote Desktop is meant for working with nobody at the other end", and no fetched page says that. It now says what the pages do state:
  - Remote Desktop lets you use the PC "as if you were sitting in front of the remote PC";
  - Quick Assist lets support staff "view its display… and provide instructions to users directly on their devices".

  A second reference, "How to use Remote Desktop | Microsoft Support", was added.
- `ccstit-6a-webex-request-control`: the option c explanation (cohost) rested on general knowledge. It now uses what the page says. Control comes from the sharer giving it or accepting a request. The host and cohost roles are tied only to turning remote control off for attendees. Source: https://help.webex.com/en-us/article/ndtm2gp/Webex-App-|-Provide-or-request-remote-desktop-control

## Checked, no change needed
- **Common Windows Update errors.** The six error codes match the page:
  - 0x80240020: sign in to the device and allow the restart;
  - 0x80070020: ERROR_SHARING_VIOLATION, non-Microsoft filter drivers;
  - 0x800f081f: CBS_E_SOURCE_MISSING, component store corruption, DISM then SFC;
  - 0x80072F8F: TLS 1.2;
  - 0x8024401B: proxy authentication, check with the network and proxy teams;
  - 0x80072EE2: time-out.

  The page's "Applies to: Windows 10, Windows 11" matches the exhibit in `search-pick-result`.
- **Quick Assist.** The page confirms:
  - port 443 and TLS 1.2; no domain, role or policy needed; the helper signs in with an MSA or Microsoft Entra ID, local AD is not supported, and the sharer does not authenticate;
  - the labels Help someone, Get help, Submit, Allow, Request control and Allow/Deny, and that the code is time-limited;
  - Microsoft never makes unsolicited contact, Remote Help is recommended within a single tenant, and Remote Help has RBAC and session logging.

  These French labels are confirmed on the fr-fr page: Aider quelqu'un, Obtenir de l'aide, Envoyer, Autoriser, Demander le contrôle, autoriser ou refuser.
- **Remote Desktop.** The host must run Pro; the client can run any edition or another OS. The default port is 3389.
- **TeamViewer.** TCP/UDP 5938 gives the best performance, then 443, then 80 as a last resort. Connections are outbound only, so no inbound ports are needed.
- **RFC 6143.** Port 5900. The RFC gives no protection against observation or tampering, calls VNC Authentication cryptographically weak with the password truncated to 8 characters, and recommends IPsec or SSH. The `ss -tln` exhibit matches the column layout of iproute2 6.1 (run locally).
- **Google "Refine Google searches".** `site:` restricts results to a site, no space after the operator (the `site: nytimes.com` example), `-` excludes, `filetype:` filters by file type.
- **Scams page.** Microsoft "does not make unsolicited calls to offer technical support".
- **NIST AI 600-1.** Confabulation, including "confabulated logic or citations that purport to justify" (`ai-fake-citation`), and the data privacy (leakage) risk.
- **Cisco pages.**
  - The primer covers outcome probabilities from historical data and classification.
  - The GenAI page says GenAI "generate[s] original content".
  - Responsible AI lists Accountability among its six principles.
  - 225009 is a Cisco Umbrella feature document, a valid example of an "industry KB article".
- **Near-duplicates:** none needs a rewrite. The pairs below test different decisions or objectives:
  - `ai-fake-citation` (apply: the docs contradict the AI) and `m-genai-facts` (training statements);
  - `forum-pick-reply` (6.2.3) and `search-pick-result` (6.2.2);
  - `qa-helper-signin` (statement) and `o-quick-assist` (sequence);
  - `dd-tool-ports`, `teamviewer-firewall` (inbound vs outbound) and `vnc-exposed` (secure exposure).
- **Retired products:** none is a correct answer. pcAnywhere appears only as the outdated procedure.
- **Exhibits:** no subnet or routing arithmetic in this domain. All exhibits are consistent with their stems.

## Not confirmed / left as is
- **Help-desk practice has no source on an accepted host** (doubt 2 of Q-ccst-it-6a). This covers internal KB first, internal vs industry KB, forum etiquette and following an article's escalation path. `kb-internal-first`, `m-kb-industry`, `forum-workaround` and `m-forum-redact` keep their proxy references.
- **pcAnywhere discontinued.** This comes from the exam profile, a settled fact; it has no fetched source. The answer in `pcanywhere-procedure` follows from "the approved tool is Quick Assist" anyway.
- **Windows Remote Assistance** is still not tested (no current Microsoft page).
- **French "Remote Help".** It stays in English in `remote-help-audit`. The fr-fr Learn page calls it « Assistance à distance » (Intune), but chapter 61 uses that name for Windows Remote Assistance, so translating it would confuse the two.
- **Course chapter 61 (fr line 17 and key points)** still says that Remote Desktop works "sans personne à l'autre bout". No fetched page says this; the batch question no longer depends on it. For FIX-ccst-it-course.
- **Unchanged reference titles.**
  - RFC 6143 ("RFC 6143: The Remote Framebuffer Protocol"): the RFC Editor's HTML has no `<title>`.
  - NIST AI 600-1: the PDF's Title metadata, kept.
  - The Cisco titles were read through WebFetch only, as in FIX-ccst-it-bank-helpdesk.
