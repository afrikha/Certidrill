# QZ-dcit-32-buffer-credits (2026-12-23)

`content/dcit/quizzes/32-buffer-credits.yaml`: 10 questions, objective 3.1.2. `check-quiz.ts dcit 32-buffer-credits`: 0 problem, 0 warning.

- Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Right answers of the `single` questions: a 2, b 1, c 2, d 2. The right answer is the longest option in 1 of 7.

## Sources read on 2026-12-23

- www.cisco.com with WebFetch (extracts, not full text), each fetch alone in its message: MDS 9.x congestion management chapter (characters 0 to 200,000 of 297,000), interface buffers chapter, note 226524 on the congestion counters.
- No page refused access, and none showed an instruction addressed to an AI. No sub-agent.

## Doubts

- Exhibits are built by hand, with fictional values. The tables without a prompt (questions 6, 7 and 9) are summaries of several commands.
- Question 5: the rule "frames stuck on the receive side wait for another port of the same switch" is the method of the chapter. The extracts read today give its parts (receive credits withheld by the switch, congestion that moves back to the source), not the whole procedure in one passage.
- Question 7: the congestion chapter says to check whether credit loss recovery happens for the same device on fabrics A and B at the same or similar times. The conclusion (the device, not a link) is supported in the stem by the absence of errors and by the two independent fabrics. The chapter of the course doesn't mention this check.
- Question 10: the order of the events is put together from two passages (credits, and the condition for an LRR). The limit of 90 ms given by the chapter wasn't in the extracts, so the question doesn't use it.
- Conversion used in question 9: 4,800,000 × 2.5 microseconds = 12 seconds out of 20, 60 percent.

## Chapter to complete / correct

- `32-buffer-credits`, section `counters-by-level`, table: the guide splits latency in two levels, 1.5 for TxWait at 30 percent or more and 1 below it. The table gives only level 1. Already reported by Q-dcit-3a. Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/congestion_avoidance_isolation.html
- Same chapter, section `slow-drain-or-overutilization`, row "Lost credits", to add: compare the same device in fabrics A and B. Events at the same times in both point to the device, events on one link only to the physical layer. Same source.
- Same chapter, section `follow-the-congestion`, to add: the RxWait of one end is always a little lower than the TxWait of the other end of the link. Source: https://www.cisco.com/c/en/us/support/docs/storage-networking/mds-9000-nx-os-san-os-software/226524-understanding-mds-congestion-counters.html
