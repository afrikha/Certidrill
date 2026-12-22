# QZ-dcai-25-storage-evaluation — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/25-storage-evaluation.yaml`: 7 single, 2 multi, 1 dragdrop. Objectives: 2.3.1 (4), 2.3.2 (6). The correct option is the longest in 0 of the 7 singles. `check-quiz`: 0 problem, 0 warning. All figures recomputed by script, in decimal units.

## Sources and access

- Cisco: UCS with VAST Data sheet, Cloudian HyperStore design guide, AI POD training design guide (characters 0 to 200,000 of 235,327).
- NVIDIA: SuperPOD H200 storage architecture, GPUDirect Storage overview guide, Megatron Bridge checkpointing. NIST: glossary (RPO, RTO), SP 800-209 (PDF text searched on nvlpubs.nist.gov, page of csrc.nist.gov cited).
- WebFetch returns extracts, not the full text. No site refused access. Two www.cisco.com WebFetch calls (Cloudian guide, VAST data sheet) were sent in the same message as calls to other sites, against the rule of one call alone; never two Cisco pages in one message.

## Doubts

1. All exhibits are invented. None is a published measurement.
2. Question 1: no page read defines "effective capacity". The stem therefore says that the 900 TB assume a reduction of 3:1 and that the files are not reduced. The data sheet is cited for the principle of typical ratios only.
3. Question 7: the pages read describe 4+2, not 8+3, 9+3 or 12+3. The stem gives the rule of k+m schemes and the rule of one fragment per node; the rest is arithmetic.
4. Question 8: the two-step save (local drives, then copy to the shared storage) is described in the stem. The page read does not say what happens if a save starts before the end of the previous one, so the stem sets this as a rule.
5. Question 6: SP 800-209 describes synchronous replication, asynchronous replication (with a delay) and immutability. That replication and erasure coding reproduce a deletion is reasoning, as in Q-dcai-2c.
6. The Cloudian guide is for an older server (UCS C240 M5). It is cited for the principle of erasure coding, and no question names the server.

## Chapter to complete / correct

No error found in `25-storage-evaluation`. Additions:

- Section `checkpoint-writes`, sentence "The checkpoint exists in only one place until it is copied or replicated to another node.": add that the copy to the shared storage must end before the next checkpoint, so its throughput still limits the interval (example: 8 TB at 10 GB/s take 800 s). Tested by question 8. Reasoning; related page: https://docs.nvidia.com/nemo/megatron-bridge/latest/training/checkpointing.html
- Section `availability`, sentence "Two terms decide the last rows.": add an example that checks both objectives with figures (a restore of 30 TB at 2 GB/s takes 4 h 10 min; one copy per hour cannot meet an RPO of 30 minutes). Tested by question 9. https://csrc.nist.gov/glossary/term/recovery_point_objective and https://csrc.nist.gov/glossary/term/recovery_time_objective
- Section `availability`, sentence "Synchronous replication gives an RPO of zero, but each write waits for the second site": it has no source in the chapter. SP 800-209, section on replication, describes both types: https://csrc.nist.gov/pubs/sp/800/209/final

No mock-exam question found wrong. No git command, no sub-agent.
