# Q-cism-1b — report (2026-12-28)

## Result
- 54 `single` questions in `content/cism/questions/governance/`, 9 for each of 1.2.3, 1.2.4, 1.3.1, 1.3.2, 1.3.3 and 1.3.4. English only, `status: draft`.
- Difficulty: 12 easy, 26 medium, 16 hard (22 / 48 / 30 %). Right answer: a 13, b 13, c 15, d 13. It is the longest option in 6 questions of 54.
- `validate.ts --prefix cism-1b-`: 54 files, 0 problem. `dups.py cism 0.6 40`: 0 close pair, with the 54 questions of batch 1a present; I also read their stems. One question too close to `cism-1a-risk-owner-choice` was rewritten (`sponsor-best-profile`). Other batches (domains 2 to 4) were still being written: run the check again on the full bank.

## Sources
- Extracts read, by search in the text, not whole documents: CSF 2.0; SP 800-12 Rev. 1 (ch. 5); SP 800-39 (task 3-2 and risk response); SP 800-53 Rev. 5 (AC-1, PL-4, PM-1, PM-3, PM-6, PS-8, SC-7(4)); SP 800-55 v1 and v2; SP 800-100 (ch. 2, 5, 7); IR 8286 Rev. 1; IR 8286C Rev. 1; NCSC board toolkit and culture principles 1 to 6.
- The references of the NIST publications point to their csrc.nist.gov page, not to the paragraph.
- isaca.org and the hosts listed as refused were not opened. No access was refused. One NCSC address that I guessed answered 404 and isn't used.

## Professional judgement, for the human reviewer
These answers follow from facts stated in the stem and from the principles of the sources, but no page states them word for word:
- Who approves or decides: `policy-approval-authority` (the stem says who has authority and that no delegation exists), `exception-shared-network` (the stem quotes the policy), `authority-limit-split-purchase`, `overdue-treatment-no-answer` (the stem quotes the procedure).
- `procedure-ownership`: the team that performs the task owns the procedure.
- `sponsor-best-profile`, `sponsor-replaced-midway`, `sponsor-meet-leaders-before`: order of actions with leaders. The NCSC advises individual contacts and knowing one's audience, but doesn't treat these cases.
- `exception-renewal-new-threat`, `exception-register-missing-date`: the end date and the periodic review extend SP 800-53 SC-7(4), which covers network traffic only.
- `exception-against-contract`: an internal exception doesn't release the company from a contract. General principle, no legal source opened.

## Choices
- `case-loss-limit-decides` rests on a limit and a rule of choice stated in the stem, not on the net benefit formula, which report C-cism-2 lists as unverified. All figures are invented.
- Senior management's approval of the enterprise policy is never assumed (doubt in C-cism-1): each stem names the authority.
- No EU article or deadline, no clause number, no product name.
- Difficulty is my estimate.
