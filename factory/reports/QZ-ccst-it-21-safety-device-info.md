# QZ-ccst-it-21-safety-device-info — end-of-chapter quiz, CCST IT Support, chapter 21

Date: 2026-12-08.

## Result

- `content/ccst-it/quizzes/21-safety-device-info.yaml`: 10 questions `ccstit-qz-21-01` to `-10`, English and French, `status: draft`.
- Objectives: 2.1.1 ×3 (Q5, Q7, Q8), 2.2.1 ×2 (Q1, Q9), 2.2.2 ×3 (Q2, Q3, Q10), 2.2.3 ×2 (Q4, Q6).
- Difficulty: 1, 1, 2, 2, 2, then 3 for Q6 to Q10. Types: single ×4 (Q1–Q4), multi ×3 (Q5, Q8, Q10), dragdrop ×2 (Q6, Q9), ordering ×1 (Q7). Positions 6–10 have no single question. No NOTE sentence (all or nothing).
- `npx tsx factory/check-quiz.ts ccst-it 21-safety-device-info`: 0 problem(s), 0 warning(s). I ran it before and after the candidate reread.
- Overlap with the 42 mock-exam questions on 2.1.1–2.2.3: I read them all first. The quiz tests decisions the bank does not test: the `hostname` command, the Task Manager Performance tab, the Application log filtered on Error, Mac Storage settings versus the Activity Monitor Disk category, a swollen battery, the Energy and Disk categories and System Report, Apple's Mac Pro memory procedure, a server with two power cords and a UPS, a colon-separated MAC address that looks like IPv6, and how to read a Kernel-Power 41 event.

## Sources fetched (2026-12-08)

- learn.microsoft.com: hostname; msinfo32; Troubleshoot processes by using Task Manager; Eventlog Key (Application, Security and System logs); Event ID 41 The system has rebooted without cleanly shutting down first (System log, Critical, Kernel-Power, written at next start, check events before the shutdown in the System and Application logs).
- support.microsoft.com: System configuration tools in Windows (filter logs by event level, date and keywords); Find information about your Windows device; Caring for your battery in Windows (stop using a device whose battery expands beyond the enclosure, avoid pressure or puncturing).
- support.apple.com: View energy consumption in Activity Monitor; View disk activity in Activity Monitor; Find your computer's name and network address; Change TCP/IP settings on Mac; Change Storage settings on Mac; View About settings on Mac; System Information User Guide; Console User Guide; Install and replace memory in your Mac Pro (2019).
- www.epa.gov: Frequent Questions on Lithium-Ion Batteries (swelling = damage and fire hazard, store away from flammables, no household or recycling bins).
- www.cisco.com: Catalyst 9200 HIG "Preparing for Installation" (more than one power connection: remove all of them; ESD strap with good skin contact).
- www.rfc-editor.org: RFC 4291 (FE80::/10 link-local, not forwarded; 16-bit groups; `::`).

## Doubts and unverified facts

1. **Q1 explanations**: what `whoami` (signed-in account) and `getmac` (adapter MAC addresses) display comes from general knowledge. I did not fetch their pages. Both are real Windows commands, and neither is the correct answer.
2. **Q7 (Mac Pro 2019)**: Apple has replaced this Mac Pro with an Apple silicon model whose memory cannot be upgraded. The product is only the scenario, not an answer. I used it because it is the only fetched vendor procedure with an exact order of steps. Apple has the technician touch the metal housing **while the power cord is still connected**, then unplug the cord before opening the case. This fits the chapter (the cord is out before the case is opened). The chapter could add that some vendor procedures discharge static on the plugged-in housing first.
3. **Q8**: "a UPS keeps powering its output from its battery when the wall circuit is cut" comes from general knowledge; the Event 41 page only calls a UPS a "battery backup power supply". Standby power on a plugged-in, shut-down power supply rests on the chapter only. I found no fetched page that states it. The Cisco page is a switch guide, used for the general rule "remove all connections to de-energize the unit".
4. **Q9**: no `ifconfig` output is shown, only the values, so no answer depends on the unsourced macOS `ifconfig` layout (see the Q-ccst-it-2a report). The hexadecimal netmask (0xffffff00 = 255.255.255.0) is arithmetic.
5. **Q10**: the event fields and message are quoted from the Microsoft page. The ticket around them is a fictional ticket, not tool output.
6. **Q5**: neither fetched source says "do not charge" a swollen battery, so the question does not rely on it. The chapter says "do not puncture or charge it", and its "charge" part is unverified.
7. **French UI labels not checked on fr-fr pages**: Gestionnaire des tâches tabs « Performances », « Processus », « Services », « Utilisateurs »; « Journaux Windows », journal « Application » / « Sécurité », niveaux « Erreur », « Critique », « Information »; Moniteur d'activité categories « Énergie », « Disque », « Mémoire », « impact énergétique »; « Réglages Système > Général > Stockage », « Informations », « Rapport système ». English names are kept in parentheses where a label decides the answer.

## Chapter points (for FIX-ccst-it-course, not edited)

- The section on Windows device information says System Information shows the BIOS. I found no page on an accepted host that confirms msinfo32 shows the BIOS version (only third-party sites), so the quiz does not test it.
- As already reported by Q-ccst-it-2a, the exam tip "On a Mac, the command is `ifconfig`, not `ipconfig`" is inaccurate, because macOS also has an `ipconfig` utility (unverified on an accepted source). The quiz never offers `ipconfig` as a Mac answer.
- No mock-exam question found wrong.
