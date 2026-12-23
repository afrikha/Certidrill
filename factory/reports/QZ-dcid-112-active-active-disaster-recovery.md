# QZ-dcid-112-active-active-disaster-recovery: quiz report (2026-12-23)

`content/dcid/quizzes/112-active-active-disaster-recovery.yaml`: 10 questions, all on 1.7.2. Types: single 8, multi 1, dragdrop 1. The correct option is the longest in 2 of 8 `single` questions; right answers a 2, b 2, c 2, d 2.
Check: `check-quiz.ts dcid 112-active-active-disaster-recovery`: 0 problem, 0 warning. Calculations of positions 3, 4, 6, 9 and 10 redone.

## Sources (read on 2026-12-23)

With WebFetch, which returns extracts, each call alone in its message: FlashStack with ACI Multi-Pod (characters 0 to 100,000 of 149,000), ACI Multi-Pod and service nodes (0 to 100,000 of 125,000, read but not used as a reference). With `curl`: NIST SP 800-34 Rev. 1 (page and PDF) and SP 800-209 (PDF), searched by keyword. Downloads only in the private scratch folder. No refusal, no instruction addressed to an AI, no git command, no sub-agent.

## Doubts

- Split brain and distance of synchronous replication: the pipeline note is settled by the FlashStack page (5 ms, third site in a separate failure domain, independent access to the mediator). The questions still give the limit or the rule in the stem or exhibit (positions 4, 8, 10).
- Position 8: the behavior after the loss of the arbiter alone isn't documented in the pages read, so the rule that the arrays follow is stated in the stem and decides the answer.
- Position 5: the design "same subnet, active in one site at a time" comes from the chapter and from general design knowledge. No page read describes it; the NIST guide only covers the need to redirect the users. The correction pass may look for a Cisco page.
- Position 7: that a wrong policy stops at the boundary of a control plane is the reasoning of the chapter, supported by the single APIC cluster of a Multi-Pod fabric.
- Position 9: invented traffic; the peak rule for synchronous writes is given by the requirement "never be slowed".
- Positions 3, 6 and 10: invented figures, all in the stem or exhibit. In position 6, the restart of the application itself is part of step 2.

## Mock-exam questions

No error seen in the 13 questions of 1.7.2. Neighbours, with another decision: position 6 and `dcid-1e-dr-dns-failover-time`; position 8 and `dcid-1e-dr-mediator-rules`; position 10 and `dcid-1e-dr-longest-copy-interval`.

## Chapter to complete / correct

- `112-active-active-disaster-recovery`, section `recovery-objectives`: the maximum tolerable downtime, used as a wrong option in position 1, isn't mentioned (already reported by Q-dcid-1e). Source: https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
- Same chapter, section `network-role`, table row "Same subnet, active in one site at a time": add a source for this method; none of the four sources of the chapter was seen to describe it in the extracts read.
- No sentence of the chapter was found wrong.
