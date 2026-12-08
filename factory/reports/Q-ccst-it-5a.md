# Q-ccst-it-5a — questions CCST IT Support, domain `threats` (EN + FR)

Date: 2026-12-08. 52 standalone questions in `content/ccst-it/questions/threats/`, prefix `ccstit-5a-`, all `status: draft`.

## Counts

| Objective | Count | Files (short ids) |
| --- | --- | --- |
| 5.1.1 | 6 | spoof-header-clue, mfa-prompts-unstarted, dd-threat-reports, ransomware-first-action, m-entered-password, spam-which |
| 5.1.2 | 6 | scan-first-quick, scan-usb-custom, m-offline-scan, o-scan-steps, detection-escalate, mac-xprotect |
| 5.1.3 | 6 | pw-strongest, pw-min-length, pw-periodic-change, m-pw-practices, pw-blocklist-message, dd-pw-guidance |
| 5.2.1 | 9 | hd-vp-urgent, m-hd-verify, hd-mfa-new-phone, hd-why-target, hd-vendor-vpn, hd-staff-list, m-hd-call-red-flags, hd-angry-caller, o-hd-reset-call |
| 5.2.2 | 8 | dd-se-techniques, link-real-domain, tech-support-popup, m-scammer-remote, bec-gift-cards, vishing-code, spear-phishing, usb-found |
| 5.3.1 | 17 | dd-data-classes, m-pii-items, pii-linkable, remote-session-windows, restructuring-folder, proprietary-example, confidential-not-pii, printer-salary, ai-prompt-pii, lost-laptop-report, lock-screen, m-repair-handling, policy-label, m-vendor-redact, caller-colleague-info, minimize-pii, public-info |

- Types: single 37, multi 9 (8 "Choose two.", 1 "Choose three."), dragdrop 4, ordering 2. No scoring NOTE (all or nothing).
- Difficulty: 18 easy (35 %), 26 medium (50 %), 8 hard (15 %).
- Correct option of `single`: a 8, b 10, c 11, d 8. Option lengths rebalanced after a giveaway check (correct option no longer clearly the longest, except where the options are technique names).
- Exhibits (```` ```text ```` blocks): 17 of 52 (email headers and bodies, a `dir /b` listing, ticket notes, a call log, a password-change screen, a CSV extract, an AI prompt, a data classification policy extract, a vendor escalation draft, an SMS, a link).

## Checks

- `CERT=ccst-it npx tsx factory/validate.ts --prefix ccstit-5a-`: 52 files, 0 problem(s).
- `npm run -s content:validate -- --cert ccst-it --prefix ccstit-5a-`: 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-08) and used as references

- Cisco: "What Is Phishing? Examples and Phishing Quiz" (types: spear phishing, whaling, vishing, smishing, BEC, signs), "What Is Social Engineering in Cybersecurity?" (BEC, USB baiting, help desk as a target of physical social engineering, no password sharing), "What Is Malware? - Definition and Examples" (ransomware, trojan, etc.).
- CISA: "Avoiding Social Engineering and Phishing Attacks" (VoIP caller ID spoofing, verify through known contact details, share information only with authorized people, change revealed passwords); advisory AA23-320A "Scattered Spider" (help desk asked to reset passwords and transfer MFA, posing as IT staff to get codes, MFA fatigue / push bombing).
- Microsoft: support.microsoft.com "Virus and Threat Protection in the Windows Security App" (quick/full/custom/offline scan, Protection updates > Check for updates, Protection history; offline scan restarts and runs before Windows loads, usable without an Internet connection); "Protect yourself from online scams and attacks" (no phone numbers in Microsoft error messages, no unsolicited calls, Alt+F4); "Keyboard shortcuts in Windows" (Windows logo key + L locks the computer); learn.microsoft.com "How to protect against phishing attacks - Microsoft Defender for Endpoint"; "How number matching works in MFA push notifications for Authenticator - Microsoft Entra ID"; `Start-MpScan` (fetched, not cited: PowerShell left out as above the profile's level).
- Apple Platform Security "Protecting against malware in macOS" (XProtect automatic checks and signature updates, no manual scan).
- NIST: SP 800-63B-4 §3.1.1.2 (15 / 8 characters, ≥ 64 accepted, no composition rules, no periodic change, forced change on evidence of compromise, blocklist with context-specific words and reason given, no hints or security questions, password managers allowed, paste SHOULD be allowed) — PDF text extracted locally; SP 800-122 (PII definition, linked/linkable, examples incl. medical and employment information, minimization, PII incident response) — PDF text extracted locally; CSRC glossary pages for PII, spoofing, spam, proprietary information (PROPIN), social engineering.

## Doubts and deviations

- **French UI labels not fetched in fr-fr this session**: « Protection en temps réel » (option of the ordering question) and « S.O.S. » for Disk Utility First Aid on macOS (`mac-xprotect`) come from memory; the other Windows Security labels follow chapter 51, whose report says they were checked on the fr-fr page. « Rechercher les mises à jour » under « Mises à jour de la protection contre les virus & menaces » copied from chapter 51.
- **Disk Utility First Aid** ("checks and repairs disk errors, does not look for malware"): general knowledge, no Apple page fetched; used only as a distractor explanation.
- **French term for business email compromise**: « compromission de messagerie en entreprise (BEC) » is my translation; no glossary entry and no fr-fr page checked. To harmonise with ccst-cyber if it has one.
- **Leaving an infected computer powered on** (`ransomware-first-action`): rests on chapter 51 (memory evidence for the security team); no fetched page states "disconnect but do not power off". Kept as the course teaches it.
- **Help desk verification methods** (callback to the directory number, code to the registered device, manager confirmation): no fetched page prescribes them; CISA AA23-320A describes the attack, not the verification procedure. Each question states the company procedure in the stem so that the answer does not depend on an unpublished best practice.
- **Spam "unsubscribe" advice** of chapter 51 not used: no fetched source supports it.
- **Fictional artefacts**: the password-change screen message, ticket notes, call log, SMS text and policy extract are invented for Example Corp, not vendor outputs. Phone numbers use the 555-01xx fictional range; domains use `.example` / example.com.
- **Overlap with other batches**: `m-vendor-redact` (remove PII before an external escalation) is close in theme to `ccstit-1b-doc-screenshot-pii` (mask PII in a ticket screenshot) but tests a different decision (what a vendor needs). `o-hd-reset-call` ends with documenting the verification method; `ccstit-1a-note-password-reset` tests the wording of that note.
- `pw-min-length` uses `shuffle: false` (ascending values); the correct answer is in position d.
