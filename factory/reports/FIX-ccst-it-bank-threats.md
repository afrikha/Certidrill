# FIX-ccst-it-bank-threats — correction pass, `content/ccst-it/questions/threats/`

Date: 2026-12-08. Scope: 52 files (batch Q-ccst-it-5a). 18 files changed, each in EN and FR together: 7 with content fixes and 11 with reference titles only. Ids, objectives, types, difficulty and `status: draft` are unchanged. No file was created or deleted.

Checks:
- `npm run -s content:validate -- --cert ccst-it`: 525 files, 0 problem(s), 0 warning(s). Course and quizzes also 0 problems.
- `CERT=ccst-it npx tsx factory/validate.ts --prefix ccstit-5a-`: 52 files, 0 problem(s).

## Changed files (content)

- `ccstit-5a-bec-gift-cards`: the French term is now « Compromission des e-mails professionnels (BEC) », Microsoft Learn's fr-fr term. This settles the 5a doubt. The BEC definition said "an executive, employee or supplier"; EN and FR now say "an executive or a supplier", as Cisco does. Sources: https://learn.microsoft.com/fr-fr/defender-office-365/anti-phishing-protection-about (and mdo-about), https://www.cisco.com/site/us/en/learn/topics/security/what-is-phishing.html
- `ccstit-5a-dd-se-techniques`: same term and definition fix, in the item and in the `bec` explanation. Same sources.
- `ccstit-5a-o-scan-steps`: the update action did not match between languages. EN said "Under Protection updates", FR said « Sous Mises à jour de la protection contre les virus & menaces ». Both now say "Open Protection updates, then select Check for updates" / « Ouvrir les mises à jour de la protection, puis sélectionner Rechercher les mises à jour ». The EN path is "Virus & threat protection > Protection updates > Check for updates". The fr-fr page renders the link label garbled (« Mises à jour > de protection »), so the FR text describes the step instead of quoting a label. These fr-fr labels were confirmed and are used as written: « Protection en temps réel » (settles the 5a doubt), « Rechercher les mises à jour », « Menaces actuelles », « Historique de protection », « Protection contre les virus & menaces ». The reference title was also completed. Sources: https://support.microsoft.com/en-us/windows/virus-and-threat-protection-in-the-windows-security-app-1362f4cd-d71a-b52a-0b66-c2820032b65e and the fr-fr version of the same page.
- `ccstit-5a-ransomware-first-action`: the deciding fact (isolate from the network but leave the laptop on) had no source. The CISA #StopRansomware Guide confirms it: isolate impacted systems, and power a device down only if it cannot be disconnected, because that loses evidence in volatile memory. The explanation and the option b explanation now say this (EN+FR), and the guide was added as a reference. The answer is unchanged. Source: https://www.cisa.gov/stopransomware/ransomware-guide
- `ccstit-5a-mac-xprotect`: « S.O.S. » for First Aid is confirmed on the fr-fr Disk Utility page (settles the 5a doubt). The First Aid explanation now follows Apple's wording: it checks for and fixes errors in the formatting and directory structure of a disk. The Disk Utility page was added as a reference, and the XProtect title was completed. The XProtect facts were re-checked: checks at first launch, when an app is changed and when signatures are updated; signatures update automatically, independent from system updates. Sources: https://support.apple.com/guide/disk-utility/dskutl1040/mac (en-us and fr-fr), https://support.apple.com/guide/security/protecting-against-malware-sec469d47bd8/web
- `ccstit-5a-pw-blocklist-message`: SP 800-63B-4 §3.1.1.2 says "The entire password SHALL be subject to comparison, not substrings or words". The correct option implied matching on words, so it now says the whole password (company name plus a year) is an expected, context-specific password on the blocklist. The explanation names "context-specific words … and derivatives thereof". The answer is unchanged. Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf (text extracted on 2026-12-08). These rules were re-checked in the same pass: 15/8 characters, maximum of at least 64, no composition rules, no periodic change, forced change on compromise, no hints or security questions, password managers SHALL be allowed and paste SHOULD be. They match `dd-pw-guidance`, `pw-min-length`, `pw-periodic-change` and `pw-strongest`.
- `ccstit-5a-confidential-not-pii`: near-duplicate of `ccstit-5a-dd-data-classes`. Both are on 5.3.1, and in both "firewall administrator passwords" was the answer for confidential but not PII. Option b (the answer) is now "The unpublished sales figures of each store for the last quarter", with the explanation rewritten in EN+FR. The answer id is unchanged. Source: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-122.pdf (already cited)

## Changed files (reference titles only)

Titles now follow the full page `<title>` read on 2026-12-08, as the other ccst-it and ccst-cyber FIX passes did:
- "… | Microsoft Support":
  - `ccstit-5a-detection-escalate`, `m-offline-scan`, `scan-first-quick`, `scan-usb-custom` (Virus and Threat Protection in the Windows Security App);
  - `ccstit-5a-lock-screen` (Keyboard shortcuts in Windows);
  - `ccstit-5a-m-scammer-remote`, `tech-support-popup` (Protect yourself from online scams and attacks).
- "… | Microsoft Learn":
  - `ccstit-5a-link-real-domain`, `m-entered-password`, `spoof-header-clue` (How to protect against phishing attacks - Microsoft Defender for Endpoint);
  - `ccstit-5a-mfa-prompts-unstarted` (How number matching works in MFA push notifications for Authenticator - Microsoft Entra ID).

The facts these questions rest on were confirmed again on the pages:
- Windows Security: offline scan restarts, runs without loading Windows, and can be used without an Internet connection; results are in Protection history; the custom scan covers only the files and folders you select; the French labels « Antivirus Microsoft Defender (analyse hors ligne) », « Analyse rapide/complète/personnalisée ».
- Scams page: "Microsoft error and warning messages never include a phone number", no unsolicited calls, Alt+F4.
- Keyboard shortcuts page: Windows key+L locks the PC.

These titles were already complete and stay as they are: the Cisco pages (checked with WebFetch: "What Is Phishing? Examples and Phishing Quiz - Cisco", "What Is Social Engineering in Cybersecurity? - Cisco", "What Is Malware? - Definition and Examples - Cisco"), the CISA pages ("Scattered Spider | CISA", "Avoiding Social Engineering and Phishing Attacks | CISA"), the CSRC glossary pages, and the NIST PDFs (document titles). The CISA and Cisco facts cited by the bank were re-read:
- help desk staff are more at risk;
- employees should not disclose passwords;
- USB drives are left in strategic places;
- attackers pose as IT or help desk staff to get credentials or OTPs and ask help desks to reset passwords or transfer MFA;
- MFA fatigue and push bombing;
- VoIP caller ID spoofing;
- verify by contacting the company directly;
- change revealed passwords.

## Not confirmed / left as is

- **Help desk verification methods** (callback to the directory number, code to the registered device, manager confirmation): no fetched page prescribes them. CISA describes the attack only. These questions are kept because each stem states the company procedure, so the answer does not depend on an unpublished best practice.
- **`mfa-prompts-unstarted`**: the explanation says an MFA prompt appears only after the password is entered. Passwordless phone sign-in can also produce prompts, but the stem asks what the prompts "most likely" indicate, so the answer holds. Left as is.
- **Near-duplicates kept**: `hd-vp-urgent` and `hd-angry-caller` are both about pressure from a senior caller, but they test different decisions. In the first, known details are not proof, so call back. In the second, the caller failed the check, so offer the procedure's alternative. `hd-vp-urgent` and `o-hd-reset-call` also differ: one asks for a single decision under pressure, the other for the order of the full procedure. `usb-found` and the `dd-se-techniques` USB item differ in type and decision.
- **Spam "unsubscribe" advice** from chapter 51 is still unused: no source supports it.
- **Out of scope, for the quiz pass**: `content/ccst-it/quizzes/51-threats.yaml` still uses « Compromission de messagerie en entreprise (BEC) » (lines 366 and 381). The Microsoft Learn term is « compromission des e-mails professionnels (BEC) ».
- The fictional artefacts (ticket notes, call log, SMS, password-change screen, policy extract) are invented for Example Corp, as the 5a report says. They are not vendor outputs.
