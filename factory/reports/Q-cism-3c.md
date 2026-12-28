# Q-cism-3c — question report (2026-12-28)

## Result
- 54 `single` questions in `content/cism/questions/program/`, prefix `cism-3c-`, English only, draft. 9 each for 3.3.3, 3.4.1, 3.4.2, 3.4.3, 3.4.4, 3.4.5.
- Difficulty: 11 easy, 28 medium, 15 hard (20 / 52 / 28 %). Correct positions: a, b, c, d = 14 / 13 / 13 / 14. Correct option longest in 14, shortest in 13.
- `factory/validate.ts` and `content:validate`: 0 problem. `dups.py cism 0.6 40`: 0 close pair.
- The bank was empty at the start; batches 1a to 3d were written at the same time. Four of my questions were replaced because another batch had the same decision with the same answer (dismissal timing, card purchases, supplier bought by a group, transfer tool that refuses large files). Batches finished after this report were not compared: run `dups.py` again at a lower threshold (0.25 to 0.35), because 0.6 did not show these four.

## Sources
- Read in extracts, not whole: SP 800-53 Rev. 5 (PM-12, PS-4, PS-7, SA-9, SR-3, SR-6, SR-8), SP 800-161 Rev. 1 (3.1.2, SA-9, SR-6, SR-8), SP 800-144 (planning, concluding activities), CSF 2.0 (GV.SC), AI RMF 1.0, AI 600-1. NCSC: culture principles 2 and 5, phishing, insiders, shadow IT, supply chain (principles and assessment stages), cloud (shared responsibility, choosing a provider, principles 2, 13, 14), managed service providers, two AI blog posts, AI for managers. OWASP prompt injection cheat sheet.
- SP 800-61 Rev. 3: page opened and text searched for "third party" and "supplier" only.
- For NIST SP references, the link is the csrc.nist.gov page of the publication, not the paragraph.
- isaca.org never opened. No refused host tried, no refusal met. curl with its own identity.

## Professional judgement, for the human reviewer
- No page gives these answers word for word; they are our reasoning from the sources: `suspect-administers-logs` (copy the logs before any suspension, because legal asked for discretion), `bonus-cut-per-incident`, `bidder-with-disclosed-incident`, `new-health-data-old-contract` (amendment before the new data), `supplier-in-financial-difficulty` (test the exit before leaving), `supplier-offers-deletion-today` (recover and verify before deletion).
- `leaver-downloads-design-files`: a professional could prefer to cut access at once. The stem says that the files are still on the company laptop, and the explanation leaves the access decision to human resources, legal and security together.
- Who accepts a risk (business owner) follows the course.
- The 48-hour deadline in `without-undue-delay-clause` and all figures are invented. No law, article or real deadline is named.
- `reviewer-approves-everything`: the weakness of nominal review rests on automation bias in AI 600-1; the remedy (by impact or by sample) is ours.

## Doubts
- SP 800-144 dates from 2011; only lasting principles are used. The page is not marked withdrawn.
- The NCSC page on managed service providers is written for small and medium organizations; it supports only the responsibility matrix and least privilege.
- The NCSC post on language models is from 2023. Used only for: the operator can see and keep prompts, so read the terms. AI RMF draft 2.0 is not used.
