# G-cisa-06 — question report, CISA, objectives 2.3.1 to 2.3.4

Date: 2026-12-29. 48 standalone `single` questions, English only, prefix `cisa-x06-`, 12 for each objective, all in `governance`. Difficulty: 11 easy, 25 medium, 12 hard. None missing.

## Checks

- `CERT=cisa npx tsx factory/validate.ts --prefix cisa-x06-`: 48 files, 0 problems.
- `dups.py cisa 0.6 40`: no pair with this prefix. The closest pairs at 0.22 were compared by meaning with the bank as it stood then; other `x` batches were still being written, so compare again at the end.
- Three questions were replaced after this comparison: a returning employee's old account (already in `cisa-5a-payment-rights-that-came-back`), a table of late reviews (`cisa-1a-which-area-is-due`), and who may accept a loss by amount (`cisa-1b-loss-in-three-departments`, `cisa-x05-eight-branches-one-supplier`).
- Right answers: 12 for each position. Strictly the longest option in 6 of 48, the shortest in 12.
- Stems above 70 words: `four-refused-visits` (75) and `control-that-the-customer-can-skip` (72), question included.
- Rule 19: only the author read the options without the stems, so this isn't an independent measure. Keys most likely to be guessed: `author-of-the-independent-report`, `exit-plan-after-a-purchase`, `four-clauses-for-a-hospital`, `what-patients-were-promised`, `how-four-controls-were-tested`.

## Deduced results

- Calculated again with a script: `loss-left-after-compensation` (400,000), `credit-for-an-eight-hour-stop` (4,000), `requests-that-waited-for-the-customer` (94.7%), `silence-counts-as-agreement` (time limit on 3 July). `five-administrators-who-rotate` (three moves, four people for each system) was counted by hand.
- `calculation-tested-once-in-march`: deduced from the benchmarking of automated controls in AS 2201, appendix B. The standard applies it from one year to the next, not inside one year.
- `two-people-exchange-their-roles`: deduced from the separation of duties. No page gives this example.

## Answers that rest on judgement (second answer still close)

- `old-account-used-each-hour`: a cautious auditor could want the password changed during the hour of preparation. The stem says that the account can't be used from outside, and no option offers both steps.
- `six-months-before-the-move`: documentation is needed too; it doesn't keep the network running if the four specialists leave early.
- `two-operators-who-approve-together`: SP 800-53 only says to "consider rotating" the duties of dual approval.
- `measures-on-the-supplier-s-website`: an announcement of each change is a common compromise; the stem says that the contract can still be changed.
- `module-ordered-next-week`: the use of a new order to obtain a clause is professional practice. The NCSC page supports only the clause itself.
- `computer-center-of-the-group`, `administrator-away-for-a-year`, `claims-left-for-the-return`: professional practice; the pages cited support the principle.
- `criminal-records-of-four-people`: the law is invented and stated in the stem. No real law is meant.

## Limits of the sources

- PCAOB standards (AS 1105, 2201, 2401, 2601) are written for audits of financial statements. The principle only is taken.
- SP 800-53 SA-9(1) and SP 800-35 speak of information security services. `documents-before-the-decision` says so; the other questions apply the reasoning to IT services in general.
- `services-that-cost-nothing`: SP 800-161 supports the inventory of suppliers, not the source chosen to complete it.

## Sources and sites

- Read by extracts: SP 800-53 Rev. 5, 800-35, 800-144, 800-161 Rev. 1; PCAOB AS 1105, 2201, 2401, 2601; NCSC supply chain principles II and III. For SP 800-34 Rev. 1, 800-39, 800-53A Rev. 5, 800-55 Vol. 1 and IR 8286 Rev. 1, only the csrc page was opened.
- No site refused access. isaca.org and the hosts known to refuse were not opened.

## Errors found elsewhere

- None in chapter 23 or in the existing questions read.
