# QZ-ccst-it-23-desktop-components: end-of-chapter quiz, CCST IT Support, chapter 23 (EN + FR)

Date: 2026-12-08. File: `content/ccst-it/quizzes/23-desktop-components.yaml` (10 questions, `ccstit-qz-23-01` to `-10`).

## Result

- `npx tsx factory/check-quiz.ts ccst-it 23-desktop-components`: 0 problems, 0 warnings. I ran it again after rereading the quiz as a candidate.
- Objectives: 2.4.1 (Q1, Q6), 2.4.2 (Q3, Q7), 2.4.3 (Q5, Q10), 2.4.4 (Q4, Q9), 2.4.5 (Q2, Q8).
- Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. Types: 7 single, 2 multi ("Choose two.", 5 options), 1 dragdrop. Positions 6–10 use dragdrop, multi, multi, single, single. There is no NOTE sentence. Exhibits are in Q7 (memory manual), Q9 (Driver tab) and Q10 (PCIe lane sharing in the manual).
- Mock-exam overlap: I read the 22 bank questions for 2.4.1–2.4.5 and the 2.5.3 Device Manager error-code items. The quiz tests decisions the bank does not test: where Windows shows processor type, reuse or upgrade before recycling, reseating a RAM module that is not detected, Disable device compared with Uninstall device, M.2 length codes, tool-to-information matching across operating systems, RAM purchase against the maximum capacity and identical-module rules, physical destruction of failed drives, reinstalling a damaged driver when Roll Back is the trap, and a PCIe slot disabled by M.2 lane sharing.

## Pages fetched (2026-12-08) and used as references

- support.microsoft.com "Update drivers through Device Manager in Windows": Uninstall device then restart reinstalls the driver; "best drivers ... already installed"; Roll Back needs admin rights; get drivers only from the manufacturer's site.
- support.microsoft.com "Find information about your Windows device": Settings > System > About > Device specifications shows processor type, installed RAM, and 32-bit or 64-bit.
- www.epa.gov/recycle "Electronics Donation and Recycling": delete data, remove batteries, consider upgrading instead of buying new.
- csrc.nist.gov SP 800-88 Rev. 2 (September 2025): title and abstract only.
- support.apple.com 108317 (iMac memory: keyed notch, press until it clicks, same capacity and speed, check memory after installing) and 116943 (Chip vs Processor).
- man7.org uname(1): `-m` prints the machine hardware name.
- learn.microsoft.com "Troubleshoot processes by using Task Manager": the Performance tab has CPU and memory views.
- www.cisco.com UCS C240 M5 "Maintaining the Server": M.2 module for SATA or NVMe drives, slot availability that depends on configuration (riser slot 2 requires CPU2), ESD, standby current.

## Doubts and unverified facts

1. **Hardware basics have no page on an accepted host.** This gap was already reported by Q-ccst-it-2b. Q5 (M.2 2280/2242 size code = width × length in mm) and Q10 (a card fits a slot of its width or wider, never a narrower one; M.2/PCIe lane sharing) rest on general knowledge I am sure of and on the chapter. Their reference, the Cisco UCS C240 M5 page, covers the topic only partly. Q10's answer comes from the exhibit, which states the sharing rule. Q7 cites the Apple iMac memory page for the keying and identical-module rules. The DDR4 and DDR5 notch difference comes from the chapter.
2. **Windows labels from knowledge, not from a fetched page**: "System type" on the About page (Q1 explanation), msinfo32 System Summary "BaseBoard" (Q6 explanation), the Driver tab labels (Driver Provider, Driver Date, Driver Version, Digital Signer: Q9 exhibit, same as the bank), the processor name on Task Manager's Performance > CPU view (Q6), the yellow warning icon, "Other devices", and "Disable device" / "Enable device". The Microsoft driver page does not describe Disable. The chapter does.
3. **The `x86_64` example in Q6** comes from the chapter. The man page gives only "machine hardware name".
4. **Q8.** "A drive that no computer detects cannot be overwritten, so destroy it" is reasoning from the chapter (sanitize or destroy per policy) and from the policy stated in the stem. I could only fetch the SP 800-88 Rev. 2 abstract, so I did not check its Clear/Purge/Destroy text.
5. **French UI labels not checked on fr-fr pages**, as for the chapter: « Paramètres > Système > Informations système » (About), « Spécifications de l'appareil », « Historique des mises à jour », « Désactiver l'appareil / Activer l'appareil », « Autres périphériques », « Performances > Mémoire », « Résumé système ». Where it matters, the English label is kept in parentheses.
6. **R2 and e-Stewards are not tested.** The EPA page that names them (smm-electronics) is outside the accepted `/recycle/` path, as Q-ccst-it-2b already noted.

## Chapter and mock exam

- No error found in chapter 23 for the facts I fetched. Chapter point for a later fix: the Microsoft driver page says that after Uninstall device, Windows *tries* to reinstall at restart, and that some devices (printers) may need a manual reinstall. The chapter's table says flatly "Windows reinstalls the driver".
- No mock-exam question found wrong or out of date.
