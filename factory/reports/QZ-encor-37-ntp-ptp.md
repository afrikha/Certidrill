# QZ-encor-37-ntp-ptp — end-of-chapter quiz, ENCOR chapter 37-ntp-ptp

File: `content/encor/quizzes/37-ntp-ptp.yaml`, 10 questions `encor-qz-37-01` to `-10`, English only, all `draft`, objective 3.3.1 (10/10).
Check: `npx tsx factory/check-quiz.ts encor 37-ntp-ptp` → 0 problem(s), 0 warning(s) (run after writing and again after the candidate reread).

- Difficulty: 1,1,1,2,2 then 3 ×5. Types: single 6 (1–5, 8), multi 2 (6 "Choose two.", 10 "Choose three."), dragdrop 1 (7, reuse true), ordering 1 (9). No NOTE sentence.
- Not in the mock exam (27 encor-3e questions on 3.3.1 read first). New decisions: stratum definition (1), event vs general PTP messages (2), `ntp broadcast client` (3), `show ptp clock` Steps Removed / Offset From Master (4), priority2 does not beat clock class (5; the bank tests the opposite trap, priority1 beating class), outlier rejection and `prefer` vs a lower-stratum server (6), `ptp mode` keywords as requirements (7), untrusted key beats `prefer` and lower stratum, with stratum arithmetic (8), BMCA ranking with a clock from another domain (9), NTP + PTP on one Catalyst 9300 with `ptp priority1 255` (10).

## Sources fetched (2026-12-08)

- System Management Configuration Guide, Cisco IOS XE 17.x — Network Time Protocol (stratum, source comparison, trusted keys, broadcast client, access groups, poll intervals).
- Cisco IOS Basic System Management Command Reference — N through T (ntp master default stratum 8, ntp broadcast client in config-if, ntp server/peer keywords, ntp authenticate).
- Verify NTP Status with the Show NTP Associations Command (220303): output layout and legend.
- Layer 2 Configuration Guide, IOS XE 17.17.x (Catalyst 9300) — Configuring PTP (restrictions, BMCA attribute order, priority1 255, ptp mode keywords, show ptp clock layout, event/general messages).
- Cisco Nexus 9000 Clock Management white paper (priority1/priority2 "lower is better", class 6 = GPS-locked, sub-microsecond precision).
- RFC 8575, YANG Data Model for PTP (definition of steps-removed and offset-from-master).
- Fetch failed: tech note 221062 (Troubleshoot PTP on Catalyst 9000) now returns 404.

## Doubts and inferences

- "Lower wins" for clock class (questions 5, 9, 10) is not written on any fetched Cisco page: the 9300 guide gives the attribute order and says GPS is the highest quality, the Nexus paper shows GPS-locked = class 6 and free-running switch = class 248, and only priority1/priority2 are stated as "lower is better". Question 9 is built so that accuracy, variance and clock identity never decide.
- Question 4: the `show ptp clock` exhibit follows the 9300 guide layout (as in the chapter) with identity, offset, mean path delay and Steps Removed changed; it is 15 output lines plus the prompt. Steps Removed meaning comes from RFC 8575, not from the Cisco page (which does not define it).
- Question 6 deliberately gives no `show ntp associations` exhibit: no fetched page shows which mark an outlier (rejected) server gets with the IOS XE legend.
- Question 7: the guide does not say whether `e2etransparent` takes part in master selection; the SW-A requirement is separated from it by the link-delay measurement (P2P only).
- Question 10: `show ntp status` is shown as its first line only, labelled as such (the guide's full output has six more lines).
- The command reference notes that `ntp authenticate` "does not ensure authentication of peer associations created using ntp server and ntp peer" without the `key` option: question 8 puts `key` on both server lines so that this nuance does not matter.

## Chapter and bank remarks (not edited)

- Chapter: "IOS XE uses NTP version 4 by default". The command reference says the default `ntp peer` version is 4 but its `ntp server` usage text calls NTPv3 "the default"; no question depends on it.
- Chapter: "A device beyond stratum 15 is considered unsynchronized": not stated on the fetched IOS XE 17 page (which also says Cisco's implementation does not support stratum 1 service).
- Chapter: "Steps Removed: 1 means one communication path away from the grandmaster" matches RFC 8575; the 9300 guide does not define the field.
- Chapter, `ptp domain`: the 9300 page gives range 4–127 with default 0 (and 0–255 in the AES67 table), as already reported by Q-encor-3e.
