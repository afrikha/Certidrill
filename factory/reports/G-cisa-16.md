# G-cisa-16 — second series, domain `protection`, 5.3.1 to 5.3.4 (2026-12-29)

## Result
- 46 `single` questions, English only, `status: draft`, prefix `cisa-x16-`: 12 / 12 / 11 / 11. **None missing.**
- Difficulty: 10 easy, 24 medium, 12 hard (22 / 52 / 26 %). Right answers: a 11, b 13, c 10, d 12. The right option is strictly the longest in 8 questions and strictly the shortest in 14.
- Stems: 70 words at most without the final question, tables and lists not counted. With the question, three reach 72 or 73 (update-that-restores-a-password, suspicious-files-in-a-virtual-machine, rights-given-at-the-start).
- `validate.ts --prefix cisa-x16-` and `content:validate`: 0 problem. Two questions keep a fixed order (`shuffle: false`): sender-that-cant-be-outside, pages-read-on-the-office-network.

## Compared by meaning
- `dups.py` 0.6: one pair, photos-erased-with-the-work-files / `cisa-5b-phone-returned-by-an-employee` (0.62). Reverse situation: a personal phone, where the work area alone is erased, against a phone of the company, erased whole. Kept.
- At 0.25, the pairs were read. Eight drafts were replaced, because batches written at the same time test the same decision: seven in `cisa-x09-` (name of a closed campaign, log of a container, rights of four containers, traffic inside one physical server, images with one name, maximum number of copies, machines spread over servers) and one in `cisa-x15-` (second proof inside an open application).
- Batches x17 and x18 had no file yet when this comparison was made: compare again when they are complete.
- Close subjects kept: line-filled-by-an-attack / `cisa-5c-flight-lists-of-ten-years` (there the line is almost empty and the application is the limit); a-second-kind-of-address / `cisa-5b-from-a-machine-to-the-offices` (a test that covers one path of two: the address here, the direction there); payment-containers-after-a-failure / `cisa-5b-containers-that-share-a-system` (automatic placement here, reading of a rule there); firm-bought-on-friday / `cisa-5b-accountant-with-their-own-pc` (laptops lent here, remote screen there).

## Rule 19
- The usual careful answers (test again, reinforce awareness, wait, assess, accept the risk, report) are WRONG options in about 20 questions, among them a-second-kind-of-address, two-old-scanners-in-a-hospital, routers-in-ninety-homes, firm-bought-on-friday, vpn-that-users-start-by-hand, update-that-restores-a-password, phones-reported-after-six-days, nine-alerts-out-of-ten, link-created-in-may.
- I read the options without the stems myself; this is not an independent measure. Most likely to be guessed: registers-with-three-programs, same-password-on-three-hundred-pcs, password-that-containers-need, recovery-address-of-an-engineer, rights-of-a-web-server, two-old-scanners-in-a-hospital.

## Deduced results
- Computed with a script: one-sensor-may-stop (550, 440 and 210 units against 400), cameras-for-eight-years (dates).
- From the rules in the stem: rule-left-on-the-second-firewall, sender-that-cant-be-outside, first-application-to-move, pages-read-on-the-office-network.
- machine-that-calls-its-maker, suspicious-files-in-a-virtual-machine and payroll-data-between-two-servers ask for the MOST likely explanation; the stem rules out the others or makes them rarer.

## Answers that rest on judgement (what decides)
- update-that-restores-a-password: a cautious team would wait for a better update; the flaw is being used and the trial succeeded.
- routers-in-ninety-homes: advising employees to update their routers remains useful; the question is about the company's systems, and the laptops have been tested.
- firm-bought-on-friday: a link limited to the ledger is defensible elsewhere; nobody knows the state of the firm's PCs.
- phones-reported-after-six-days: removing the payment could make people less careful. The interviews give the cause of the delay; the NCSC page supports the principle (no fear of blame), not this measure.
- loudspeaker-in-the-board-room: switching its microphone off during meetings would also do; it isn't offered.
- server-that-nobody-needs: SP 800-94 (2007) adds that decoys need qualified staff and a check of their legality.
- version-that-the-provider-removes, link-created-in-may, copies-in-another-country: the division of tasks comes from the stem and from the shared responsibility page; no source describes these cases.
- nine-hundred-people-at-home, visitors-who-fill-the-line, three-days-of-photos-on-a-tablet: SP 800-53 (CP-7, SC-6, CP-9) supports the principle only.

## Unverified or limited facts
- false-network-in-the-car-park: SP 800-53 IA-3(1) supports mutual authentication; no page read describes the check of the server's certificate by a wireless client. General technical knowledge.
- extension-that-changed-owner: CM-7(5) allows a list limited to versions; browser extensions aren't named.
- SP 800-41 (2009), 800-94 (2007), 800-111 (2007), 800-125 (2011), 800-144 (2011) and 800-153 (2012) are old; their pages show no withdrawal. SP 800-97 is withdrawn and not used.

## Sources
- Read by extracts, with curl's own identity: NIST SP 800-41 Rev. 1, 800-46 Rev. 2, 800-53 Rev. 5, 800-63B-4, 800-94, 800-111, 800-114 Rev. 1, 800-124 Rev. 2, 800-125, 800-125A Rev. 1, 800-144, 800-153, 800-167, 800-190, 800-207, 800-213; MITRE ATT&CK T1078.003, T1498, T1557.004; NCSC, 10 Steps (engagement and training); learn.microsoft.com (shared responsibility, activity log, language support policy, managed identities). No product is named in a stem.
- No site refused access. isaca.org and the hosts known to refuse were not opened. One guessed NCSC address answered 404.

## Errors found elsewhere
- None in chapter 53 nor in the 42 existing questions of these objectives (stems and right answers read; explanations read for four of them).
