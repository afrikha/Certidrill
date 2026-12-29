# G-cisa-14 — question report, CISA, objectives 5.1.1 to 5.1.4

Date: 2026-12-29. 48 standalone `single` questions, English only, `status: draft`, prefix `cisa-x14-`, 12 for each objective, all in `protection`. Difficulty: 10 easy, 24 medium, 14 hard. None missing.

## Checks

- `CERT=cisa npx tsx factory/validate.ts --prefix cisa-x14-` and `content:validate`: 48 files, 0 problems.
- `dups.py cisa 0.6 40`: no pair with this prefix. Pairs at 0.25 and above were read as listed during the work (closest: 0.43). Other `x` batches were still being written: compare again at the end.
- Two drafts were dropped after the comparison by meaning: an average that hides a weak part (`cisa-x01-four-activities-one-score`), and two cooling units that no longer cover each other (`cisa-qz-41-06`, same reasoning with servers).
- Right answers: 12 for each position. Strictly the longest option in 7 of 48, strictly the shortest in 14. Stems: 70 words at most, question included, lists not counted.
- `highest-setting-of-the-alarm` keeps a fixed order of options (`shuffle: false`).
- Rule 19: only the author read the options without the stems, so this isn't an independent measure. Keys most likely to be guessed: `three-controls-that-do-not-work-yet`, `targets-of-the-large-banks`, `one-address-two-levels`, `results-the-director-has-not-seen`, `stranger-with-a-genuine-card`, `button-that-looks-like-a-light-switch`.

## Close subjects in the bank (other decisions)

- `no-usable-copy-in-june` and `copies-of-what-the-owner-selects` / `cisa-5a-logs-that-nobody-reads`: there, who must act; here, which system is hit, and which document leaves out the owner's share.
- `sign-in-service-rated-moderate` / `cisa-5a-booking-system-with-health-data`: there, the level of reference; here, a shared control built for a lower level.
- `bell-in-an-empty-building` / `three-steps-tested-one-by-one`: both about the alert. In the first, nobody hears it; in the second, the power cut stops it.
- `highest-setting-of-the-alarm` / `cisa-5a-leak-at-three-in-the-morning`: both compare delays; here, a setting is calculated.
- `volunteers-who-were-already-careful` / `cisa-qz-51-06`: both correct a report on a course; the reasons differ (group that chose to come, filter).

## Deduced results (recalculated with a script or by hand)

- `sixty-accounts-a-month`: 400 - 4 x 60 = 160, or 8%. `highest-setting-of-the-alarm`: 31 - 28/4 = 24 °C; the limit is "above 31 °C", so 24 is accepted.
- By hand, from the rules in the stem: `no-usable-copy-in-june`, `level-four-on-a-draft`, `partner-with-another-scale`, `two-sites-three-hours-apart`, `ten-hours-of-fuel`, `first-day-of-each-quarter`.

## Answers that rest on judgement (second answer still close)

- `minimum-that-leaves-a-risk`: adding the control to the common baseline is a real practice; excluded because the other systems stand inside guarded buildings.
- `one-address-two-levels`: a central approval of each level would also reveal the differences. It isn't offered as an option.
- `sixty-ratings-of-their-own-controls`: departments that rate each other could agree to be kind; the trial shows 58 right ratings out of 60.
- `part-of-the-bonus-for-each-click`: the figures suggest that people hide their errors, they don't prove it. The question asks for the BEST explanation.
- `address-that-nobody-reads`: sending the right address to the 400 people would also help. It isn't offered as an option.
- `nine-hundred-reports-a-month`: a tool that sorts reports is another usual answer. It isn't offered as an option.
- `four-completions-of-one-course`: the badge records may be incomplete; the explanation says so.
- `key-returned-on-friday`: changing 14 locks has a cost, which the stem doesn't give. SP 800-53 (PE-3) asks for keys to be changed when they are lost.

## Not stated by a source (professional judgement)

- The rules of the companies, the scales of levels and the legal limit of `images-kept-for-fourteen-days` are invented and given in the stems. No real law is meant.
- `images-kept-for-fourteen-days`, `ten-hours-of-fuel`, `pay-slips-in-the-corridor`, `names-under-the-black-bars`: SP 800-53 supports the aim of the control; the measure chosen is our deduction.
- `one-address-two-levels`: SP 800-37 describes the owner of information; "one owner for each kind of data" is our conclusion.
- `course-of-each-january`: SP 800-50 asks for activities throughout the year; it gives no figures on forgetting.
- `server-chosen-by-the-administrator`: the split between owner and administrators is a rule of the stem.
- No question depends on the points that `C-cisa-4.md` lists as unverified (reporting line, generator tests under load, types of fire suppression, safety of occupants). `three-steps-tested-one-by-one` speaks of extinguishers without naming a type.

## Sources and sites

- Read by extracts, with curl's own identity: SP 800-53 Rev. 5, 800-53B, 800-37 Rev. 2, 800-50 Rev. 1, 800-55 Vol. 1, 800-60 Vol. 1 Rev. 1, FIPS 199, CSWP 29. The csrc page of each was opened, and none is marked withdrawn.
- PCAOB AS 1105 and AS 2315: the passages used were read (relevance, evidence that disagrees, population that suits the objective). These standards are written for audits of financial statements.
- SP 800-60 Vol. 1 Rev. 1 dates from 2008 and FIPS 199 from 2004: principles only.
- No site refused access. isaca.org and the hosts known to refuse were not opened. A guessed address of SP 800-12 Rev. 1 returned a web page instead of the document, which is not used.

## Errors found elsewhere

- None in chapter 51 or in the 42 existing questions on these objectives (their explanations were not read).
