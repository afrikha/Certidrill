# G-cism-04 — report (2026-12-29)

56 `single` questions written, `cism-x04-*`, in `content/cism/questions/risk/`: 14 each on 2.1.1, 2.1.2, 2.1.3 and 2.1.4. None missing. Difficulty 12 easy / 28 medium / 16 hard (21 / 50 / 29 %). Right answers: 14 at each position; strictly longest option in 14 of 56.
`validate.ts --prefix cism-x04-`: 0 problem(s). `dups.py cism 0.6 40`: 0 close pairs. At 0.25, the pairs shown for this batch share words, not the decision.

## Sources
- Opened and searched, not read whole: SP 800-30, 800-37, 800-39, 800-53, 800-53A (landing page), 800-60 Vol. 1, 800-115, 800-150, IR 8286, 8286A, 8286C, 8286D, FIPS 199 (landing page), SP 800-40 (landing page), FIRST TLP 2.0, and the NCSC pages on penetration testing, asset management, vulnerability disclosure and supply chain attack examples.
- Some NIST PDF files and the TLP page were read from copies that earlier tasks had downloaded from the same addresses.
- isaca.org not opened. No site refused access. The first download of SP 800-30 was cut off; the copy used is complete.

## Unverified facts
- None that decides an answer. `addresses-used-two-years-ago`: SP 800-150 asks for rules on how long indicators are kept; the review date for each address is our application of it.
- `from-140-flaws-to-three`: SP 800-115 describes scans with and without an account. That a tool still produces a report after a failed sign-in is general practice.

## Deduced results (checked with a script)
- `cost-of-losing-a-data-set`: 70,000 / 60,000 / 49,000.
- `four-hosting-offers`: 6 h, 12.5 h, 8 h, 9 h a year.
- `eighty-two-percent-of-victims`: users and non-users attacked at nearly the same rate (ratio about 0.93, "about as often").

## Answers that rest on judgement
- `attack-announced-for-the-weekend`: act on an unconfirmed warning because the measure costs nothing. Second answer: closer watching.
- `cabinet-locked-or-open`: a trade-off belongs to management (SP 800-39 names priorities and trade-offs in the risk frame).
- `low-appetite-seven-high-projects`: seven informed decisions contradict the statement.
- `owner-rates-under-the-scale`: the owner rates within the approved scale. The limit of the owner's freedom comes from the stem.
- `identity-service-already-assessed`: reuse of the group's results. Second answer: exclusion, ruled out because the owner must see every risk.
- `fourteen-reasons-for-a-closed-building`: grouping by effect, because of the decision to support.
- `hidden-account-before-the-test`: SP 800-115 recommends reporting at once and stopping on the systems concerned.
- `two-weeks-of-applications`: a single yearly rating follows the worst period (SP 800-60 mentions criticality that varies with time).
- `finding-that-makes-the-theft-possible`: separation of duties (SP 800-53 AC-5) applied to two findings.

## Same subject as an existing question, another decision
- `hidden-account-before-the-test` / `cism-4c-test-or-attack` (there, the activity is that of the testers).
- `charts-and-transfers`, `four-hosting-offers` / `cism-2c-lower-appetite-cascade` (there, a limit is divided between units).
- `twelve-applications-one-platform` / `cism-2a-compiled-site-list` (aggregation, but of confidentiality).
- `label-for-clients-in-need` / `cism-2a-restricted-bulletin-supplier` (choose a label / respect one).
- `told-in-may-about-january` may be close to supplier contract questions of 3.4.x written in the same series: to compare once all batches are delivered.

## Errors found elsewhere
None. No independent blind review was made: the author alone reread the options without the stems. Those most likely to be guessed: `hidden-account-before-the-test`, `boxes-in-the-storage-room`, `finding-that-makes-the-theft-possible`.
