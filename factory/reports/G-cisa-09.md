# G-cisa-09 — CISA, domain `operations`, 4.1.1 to 4.1.4, second series (2026-12-29)

## Result
- 52 `single` questions, English only, `status: draft`, prefix `cisa-x09-`: 13 for each of 4.1.1, 4.1.2, 4.1.3 and 4.1.4. None missing.
- Difficulty: 12 easy, 26 medium, 14 hard. Right answers: 13 in each position. The right option is strictly the longest in 12 questions and strictly the shortest in 5. Stems of 70 words at most (lists not counted), 53 on average.
- `validate.ts` and `content:validate`: 0 problem. `dups.py` at 0.6: one pair with this batch, storage-that-doubles / `cisa-4a-order-for-more-storage` (see below). At 0.25, the closest pairs shown were read by meaning.
- Seven questions keep a fixed order of options (`shuffle: false`): program-delivered-with-the-computer, one-machine-four-servers, count-of-december-list-of-january, closing-on-the-thirty-first, stop-at-record-7400, two-servers-at-ninety-percent, storage-that-doubles.

## Same subject as another question, other decision
- storage-that-doubles / `cisa-4a-order-for-more-storage`: there a constant growth and a delivery time; here the pattern of growth that the report got wrong.
- two-servers-at-ninety-percent / `cisa-4a-three-suppliers-in-june`: there each supplier is needed; here one server is enough.
- sixty-stops-of-two-minutes / `cisa-2b-forty-minutes-on-a-monday`: the reverse situation (many short stops, not one long stop).
- patch-postponed-four-times / `cisa-qz-41-06`: same arithmetic of a server less; here it explains why a patch isn't installed.
- three-hundred-messages-a-night / `cisa-qz-41-05`: there the recipient was wrong; here the number of messages.
- six-images-with-one-name and rights-of-four-containers / `cisa-5b-image-corrected-on-monday` and the 5.3.4 questions on containers: other facts.
- program-delivered-with-the-computer, one-machine-four-servers / `cisa-4a-three-hundred-drawing-licenses`, `cisa-qz-41-08`: other contract rules.
- Batches written at the same time on neighbouring objectives (4.1.5, 4.2.x, 5.x) were not compared beyond what `dups.py` saw.

## Deduced results (sums and dates redone with a script)
- two-servers-at-ninety-percent (99%), two-providers-one-month (8.7 h and 3.6 h), count-of-december-list-of-january (830), closing-on-the-thirty-first (5), two-services-on-one-server (one pair out of six stays below 80%).
- three-evenings-forty-jobs: a password of ninety days changed on the following morning gives 1 March, 31 May, 30 August.
- By hand: storage-that-doubles, program-delivered-with-the-computer, one-machine-four-servers, stop-at-record-7400, six-controllers-on-the-shelf (at most 3 a year for 18 months).

## Unverified facts
- License terms, scheduler rules and return codes are invented and stated in the stems. The pages cited support the principle.
- path-lost-at-the-restart: the page cited describes one operating system's command; the stem is neutral.
- which-jobs-run-again, results-that-nobody-opens, two-services-on-one-server, five-hundred-and-never-more: simple reasoning; no page states the case.
- first-disk-failed-in-may: the page speaks of a "degraded" state in general, not of disks.
- SP 800-125 (2011), SP 800-145 (2011) and SP 800-190 (2017) are old: principles only.

## Answers that rest on judgement (human review)
- six-controllers-on-the-shelf: a cautious auditor could still ask for more spares; the highest rate known decides.
- patch-postponed-four-times: a third server costs money; the stem allows no interruption, and neither server can take the load.
- test-that-stopped-the-growth: raising the limit works for the test described; the unknown size of the tests decides.
- three-tries-in-two-minutes: a second line would work too; the question asks for the simplest measure.
- laptops-that-leave-the-list: the grace period of the page cited concerns accounts of devices; its extension to a search for lost laptops is ours.
- sixty-stops-of-two-minutes: the average time between failures would also answer; the number of stops is the figure offered.
- two-servers-at-ninety-percent: one page read (reading a service agreement) warns that such products are approximate, because failures are rarely independent. The stem states independence.

## Rule 19
- Usual answers are wrong options where the stem rules them out: set a deadline, test again, order more, alert somebody, get an approval, ask for a second count.
- About 25 questions offer names, dates or numbers that mean little without the stem.
- The author alone read the options without the stems; this isn't an independent measure. Keys most likely to be guessed: name-of-a-closed-campaign, laptops-that-leave-the-list, first-disk-failed-in-may, three-years-of-recordings, log-of-march-in-october, four-questions-of-a-director.

## Sources
- Read by extracts, with curl's own identity: NIST SP 800-53 Rev. 5, 800-125, 800-145, 800-190, 800-193, SP 1800-16, CSF 2.0, SP 800-40 Rev. 4; Microsoft Learn pages cited in the questions. Product names appear only in the titles of references.
- No site refused access. Three guessed Learn addresses and one guessed NIST address answered 404. isaca.org and the refused hosts were not opened.

## Errors found elsewhere
- None in the questions and chapter sections read.
