# QZ-ccst-it-51-threats — report

File: `content/ccst-it/quizzes/51-threats.yaml`. It has 10 questions in English and French, all `status: draft`. `npx tsx factory/check-quiz.ts ccst-it 51-threats` gives 0 problems and 0 warnings, both before and after the reread.

## Layout

| # | Objective | Difficulty | Type | Decision tested |
|---|---|---|---|---|
| 01 | 5.1.1 | 1 | single | Ads and a browser redirect right after a free "PDF converter" install: malware (adware), not spam, spoofing or phishing |
| 02 | 5.1.3 | 1 | single | Password always used with MFA: the NIST SP 800-63B-4 minimum is 8 characters. Distractors: 15 (single factor) and 64 (maximum to accept) |
| 03 | 5.2.1 | 1 | single | Which help desk request needs the strictest checks: registering a new MFA phone |
| 04 | 5.1.2 | 2 | single | Quick scan finds nothing, symptoms continue, the user must keep working: Full scan. The offline scan restarts the PC |
| 05 | 5.3.1 | 2 | single | Screenshot with a full card number for a ticket every IT member can read: mask the whole number before attaching it |
| 06 | 5.1.3 | 3 | multi (2 of 5) | Reused password exposed in a breach: change the work password now despite "no periodic change" and MFA, and change it everywhere it was reused |
| 07 | 5.1.1 | 3 | multi (2 of 5) | Spoofing clues in a header: look-alike domain (digit 1 for letter l) and an outside Reply-To. Distractors: the quotes around the display name, the matching display name, the shared mailbox |
| 08 | 5.3.1 | 3 | single | Failed, undetectable SSD with HR data: secure disposal and destruction, not e-waste, warranty return or storage |
| 09 | 5.2.2 | 3 | dragdrop | Phishing, spear phishing, whaling, BEC (the executive is the disguise, not the target) and in-person impersonation. Distractors: vishing and smishing |
| 10 | 5.2.1 | 3 | multi (2 of 5) | Errors in an MFA-change ticket: telling the caller the verification steps, and calling back the number the caller gave instead of the directory number |

Every objective is tested at least once: 5.1.1, 5.1.3, 5.2.1 and 5.3.1 twice each, and 5.1.2 and 5.2.2 once each. Positions 6–10 use multi and dragdrop.

## How the quiz differs from the mock exam

I read the 52 mock-exam questions on objectives 5.x (`content/ccst-it/questions/threats/ccstit-5a-*`) first.

- **Q02:** `pw-min-length` asks for the single-factor minimum (15). Q02 asks for the MFA case (8), where 15 is the trap.
- **Q06:** `pw-periodic-change` explains why there is no periodic change. Q06 is the opposite case: a change is forced when there is evidence of compromise.
- **Q07:** `spoof-header-clue` tests a display name over an outside domain. Q07 tests a one-character look-alike domain and a Reply-To mismatch.
- **Q09:** `dd-se-techniques` matches vishing, smishing, whaling and USB baiting. Q09 tests phishing against spear phishing against whaling against BEC, plus impersonation. The whaling example is new: an email to the CFO about the year-end report, not a lawsuit sent to the CEO.
- **Q10:** `m-hd-verify` and `o-hd-reset-call` test the right verification method. Q10 tests two subtler errors: a "callback" to the caller's own number, and telling the caller the procedure.
- **Q08:** `m-repair-handling`, `printer-salary` and `lost-laptop-report` do not cover disposing of failed media.

## Sources fetched (and cited)

- **NIST SP 800-63B-4** (PDF, July 2025, text extracted locally), §3.1.1.2:
  - minimum 15 characters for single-factor passwords and 8 for MFA-only use;
  - systems should accept at least 64 characters;
  - no periodic change, but a change is forced on evidence of compromise.
- **NIST SP 800-122** (PDF): card numbers are among the PII examples, and PII use is to be minimized. Footnote 21 says that partial identifiers are also often PII, so Q05 masks the whole number rather than "all but the last four digits".
- **NIST SP 800-88r2** "Guidelines for Media Sanitization" (September 2025):
  - overwriting cannot sanitize media damaged to the point of being inoperable;
  - destruction may be the only option when the media fails.
- **CISA:**
  - "Avoiding Social Engineering and Phishing Attacks": look-alike addresses, attackers posing as repair people, and "if you reused a password, change it everywhere";
  - "Scattered Spider" (AA23-320A): attackers ask help desks to reset passwords and transfer MFA, and first try to learn the reset steps.
- **Cisco:**
  - "What Is Social Engineering in Cybersecurity?": spear phishing, whaling and BEC;
  - "What Is Malware?": adware.
- **Microsoft Support:** "Virus and Threat Protection in the Windows Security App", in en-us and fr-fr. The French UI names come from the fr-fr page: Analyse rapide, Analyse complète, Analyse personnalisée, Antivirus Microsoft Defender (analyse hors ligne), Historique de protection.
- **RFC 5322**, §3.6.2: the meaning of the Reply-To field.

## Doubts and points to review

- **Q03 and Q10 (inform the user):** the chapter says to inform the user "through a known channel" after an MFA device change. No fetched source says this (the CISA advisory has no help-desk mitigation), so no question relies on it.
- **Q04 (when to run a Full scan):** the Microsoft page does not say to run a Full scan after a clean Quick scan. The answer rests on the chapter's table and on the stated constraint (the user must keep working, which rules out the offline scan).
- **Q07 (domains):** the domains use the reserved `.example` TLD (`examplecorp.example`, `examp1ecorp.example`), not `example.com`, so that the look-alike is not a real registered domain.
- **Q09 (French):** the French term for business email compromise, « Compromission de messagerie en entreprise (BEC) », is copied from the mock-exam item. It is still unverified, as already noted for Q-ccst-it-5a.
- **Q08 (scope):** this question touches e-waste (domain 2) but is filed under 5.3.1, because what decides it is recognizing that the drive holds PII. The chapter covers it in one line: "follow the disposal procedure for drives".
- **Tailgating and shoulder surfing:** the chapter lists them, but no accepted host defines them (no NIST glossary entry, and nothing on the Cisco or CISA pages), so the quiz leaves them out. FIX-ccst-it-course may want a source.
- **Chapter and mock questions:** I found nothing wrong or out of date in chapter 51 or the 5.x mock questions.
