# G-pmp-06 — second series, domain `people`, 1.4.3, 1.4.4, 1.5.1, 1.5.2 (PMP), 2026-12-29

## Result
- 57 questions, prefix `pmp-x06-`, English only, `status: draft`: 15 / 14 / 14 / 14. None missing.
- 48 single, 6 multi, 3 dragdrop. Difficulty: 12 easy, 32 medium, 13 hard. Right answers of the single questions: a 11, b 9, c 16, d 12; the right option is strictly the longest in 9 of 48. Stems of 70 words at most (tables and lists not counted).
- `validate.ts --prefix pmp-x06-`: 0 problem. `dups.py pmp 0.6 40`: no pair with this batch. Pairs at 0.25 compared by meaning, plus the stems of the parallel batches x05 (1.4.1, 1.4.2) and x07 (1.5.3 to 1.5.5).
- Three drafts were replaced because the decision existed already: a common hour in UTC (pmp-1d-three-cities-one-hour), the order of four announcements (pmp-x05-the-press-on-thursday), reasons and actions for four heads (pmp-3c-four-groups-before-the-launch).

## Nearest questions left (another decision)
- a-voice-nobody-understands / pmp-x05-a-voice-that-cuts-out: find that the accent isn't the cause, against adapting a rule about cameras.
- two-sites-that-never-meet / pmp-1d-two-members-want-to-leave and pmp-1d-nine-in-the-evening: same family of options, third answer (two meetings), because two sites have no subject in common.
- last-week-of-the-installers, one-subject-in-five-days / pmp-qz-14-02, pmp-1d-four-possible-successors: when to collect, and what is worth passing on, against how and to whom.
- twelve-hundred-signatures / pmp-1d-the-permit-has-been-signed: number of voices against the power to stop the works; in both, a finished vote or permit removes influence.
- four-lines-of-a-plan / pmp-1e-plan-written-three-months-ago: which change, against whether a change is needed.

## Rule 12
- The usual good answer is WRONG in: a-guide-to-foreign-visits, each-question-costs-a-day (division by feature), two-sites-that-never-meet (rotation), once-every-two-years (work side by side), a-module-three-weeks-early, a-step-added-to-the-instructions (trial by a newcomer), the-same-names-three-times (search again), a-closure-still-secret (interviews, workshop), maintenance-from-which-month (as early as possible), comments-on-missing-parts (feedback at each iteration), a-flood-in-the-workshop (light contact), thirty-days-or-sixty (lawyer, question to the customer).
- About 24 single questions offer names, dates, numbers or a grid.
- I read the 48 shuffled groups of options without the stems (`nostem.py export`): about 24 keys seemed to stand out. I wrote them, so this isn't a measure; an independent reading is needed. Most likely to be guessed: last-week-of-the-installers, tenants-not-yet-chosen, three-projects-at-one-warehouse, safety-file-in-four-parts, a-copy-for-the-supplier, perhaps-look-at-the-valve, minutes-gained-and-lost, news-through-the-head-of-site.

## Answers that rest on judgement (second-best answer to check)
- question-four-in-portuguese: asking the three sites again could be defended for comparison; the two others answered the right question.
- perhaps-look-at-the-valve: direct words would also work; site B finds them rude, and a level gives the same information.
- each-question-costs-a-day: many agile teams avoid a division by step. The stem says that each site has one trade only, and that finished screens raised no question.
- once-every-two-years: a written text with drawings; the stem says that the movement is hard to describe and easy to repeat once seen.
- four-blanks-in-the-register: the finance director first, by influence; the dates leave time for them second.
- what-the-director-thinks: "undecided"; two months of helpful acts, and a refusal under a freeze that applied to each director.
- comments-on-missing-parts: going on with the trials; the team itself says when it can judge.
- thirty-days-or-sixty: the clause on the prevailing language is given by the stem; no national law is involved.

## Points without a page that states the answer
- Time zones, holidays, languages, two people for each subject, trial of a written procedure, degrees of involvement, return to a promise of a vote: general practice (course chapters 14 and 15), as `C-pmp-2`, `Q-pmp-1d` and `Q-pmp-1e` already say. Praxis supports the effect of culture and language on understanding, tacit and explicit knowledge, cause and effect in a lesson, areas of interest, influence, attitude, the person best placed to engage, and one source of messages for several projects.
- The clock change of Madrid and Paris in the night of 27 to 28 March 2027 (last Sunday of March), and its absence in Nairobi and Mumbai, are given by the stem; the rule itself comes from memory.

## Deduced results
- Computed with a script: five-days-on-two-calendars (Tuesday against Wednesday), minutes-gained-and-lost (22 hours a week), four-blanks-in-the-register (15 March).
- Checked by hand: clocks-change-in-march (14:00 then 13:00 UTC), six-weeks-with-the-specialist (3 subjects x 2 people), thirty-days-or-sixty (8 days left), twelve-weeks-before-the-work (4 + 2), who-can-do-what-in-july, ratings-in-january-and-june.

## Sources and errors found elsewhere
- Opened: 21 Praxis pages, of which 16 are cited (risk, contract and change management read in part), and the Scrum Guide (Sprint Review only). `/knowledge/facilitation` answers 404. No site refused access. pmi.org and question sites were not opened.
- No error found in chapters 14 and 15 or in the stems and answers read; the explanations of the existing questions were read for a few only.
- `stems.py` stops with an error when another writer moves a file while it reads: run it again.
