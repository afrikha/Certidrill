# C-ccst-it-4 — course chapters 51-threats and 61-job-tools (CCST IT Support, EN + FR)

Date: 2026-12-08. Files written:
- `content/ccst-it/course/chapters/51-threats.en.md`, `51-threats.fr.md` (objectives 5.1.1, 5.1.2, 5.1.3, 5.2.1, 5.2.2, 5.3.1)
- `content/ccst-it/course/chapters/61-job-tools.en.md`, `61-job-tools.fr.md` (objectives 6.1.1, 6.2.1, 6.2.2, 6.2.3, 6.2.4)

## Checks

- `npx tsx factory/check-cert.ts ccst-it 51-threats 61-job-tools`: 0 problems in these chapters (56 in the other, unwritten chapters).
- `npm run -s content:validate -- --cert ccst-it --course --chapters 51-threats,61-job-tools`: 0 problem(s).

## Facts checked (fetched 2026-12-08)

- Windows Security scans (quick, full, custom, "Microsoft Defender Antivirus (offline scan)": restarts, scans before Windows loads; Protection updates > Check for updates; Protection history): support.microsoft.com "Virus and threat protection in the Windows Security app", and its fr-fr page for the French UI labels (« Protection contre les virus & menaces », « Analyse rapide/complète/personnalisée », « Antivirus Microsoft Defender (analyse hors ligne) », « Historique de protection »).
- `Start-MpScan -ScanType QuickScan|FullScan|CustomScan`, `-ScanPath`: learn.microsoft.com Start-MpScan. `Update-MpSignature`, `Get-MpThreatDetection`: not fetched here (also used in ccst-cyber 31-os-security-tools).
- XProtect (automatic checks at first launch, on change, on signature update; signatures updated independently of macOS; no manual scan documented): Apple Platform Security "Protecting against malware".
- NIST SP 800-63B-4 (July 2025) §3.1.1.2: 15 / 8 characters, ≥ 64 max, no composition rules, no periodic change, blocklist with reason, no hints/KBA, password managers allowed, paste SHOULD be allowed (PDF extracted locally).
- PII definition: csrc.nist.gov glossary (NIST SP 800-122).
- Help desk social engineering, MFA fatigue: CISA advisory AA23-320A (Scattered Spider).
- Remote Desktop: Pro edition host, Settings > System > Remote Desktop, clients Remote Desktop Connection / Windows App / Android app (support.microsoft.com "How to use Remote Desktop"); default port 3389 (learn.microsoft.com "Change Remote Desktop listening port").
- Quick Assist: steps, time-limited code, helper MSA or Entra ID, sharer not authenticated, port 443, Ctrl+Windows+Q, "Microsoft never contacts you unsolicited", Intune Remote Help (learn.microsoft.com en-us and fr-fr for « Assistance rapide », « Aider quelqu'un », « Obtenir de l'aide », « Envoyer », « Autoriser », « Demander le contrôle »).
- macOS Screen Sharing / Remote Management (cannot both be on; VNC-compatible; Réglages Système > Général > Partage, « Gestion à distance », « Partage d'écran »): support.apple.com en and fr-fr.
- VNC: RFC 6143 (RFB, TCP 5900, weak password check, no stream protection).
- TeamViewer ports 5938 → 443 → 80, outgoing only: from a web search of www.teamviewer.com knowledge base (search summary, page not fetched).
- Webex remote control (request/grant, host can disable, Control Hub toggles): from a web search of help.webex.com (search summary; the article URL I tried returned "not found").
- Cisco Responsible AI principles (transparency, fairness, accountability, privacy, security, reliability): web search of cisco.com trust-center documents (search summary). Generative AI definition, bias, variable outputs, "verify accuracy": cisco.com "What is Generative AI (GenAI)?" (fetched) and a Cisco design guide (search summary).
- Google search operators (quotes, site:, -, before:/after:, filetype:): support.google.com "Refine Google searches".

## Doubts and deviations

- **Length**: about 2,075 (51) and 1,680 (61) English prose words, above the 600–1,200 "fundamentals" range of BRIEF.md: each chapter merges three (51) or two (61) topic groups with 5–6 objectives; sibling CCST chapters (ccst-cyber) are 1,400–2,900 words. Trim if the reviewer wants the strict range.
- **Windows Remote Assistance** (msra): no current Microsoft page found (two Learn URLs returned 404); described only conceptually (user present, shared session, control with permission). No executable name, invitation file details or port given.
- **"Remote Management"** in 6.1.1 is ambiguous: taught as the macOS Remote Management setting (Apple Remote Desktop) plus RMM platforms and Intune Remote Help.
- **pcAnywhere**: "Symantec's former product, discontinued" from general knowledge (profile also says discontinued); no end-of-life date given.
- **"NIST calls it confabulation"** (NIST AI 600-1) is from memory, not fetched this session.
- Remote Desktop host editions: the Microsoft page names only "Pro"; Enterprise/Education not stated in the chapter.
- French: Intune « Assistance à distance » (Remote Help) collides with Windows « Assistance à distance » (Remote Assistance) in Microsoft's French; the chapter keeps « Remote Help de Microsoft Intune » to avoid confusion.
- The example internal KB article (Outlook credential prompt / Credential Manager) and the ticket are illustrative, not vendor claims.
- No links in the chapters (same as the ccst-cyber chapters); `course.yaml` references untouched.
