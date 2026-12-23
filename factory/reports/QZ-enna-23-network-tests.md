# QZ-enna-23-network-tests — end-of-chapter quiz (2026-12-23)

`content/enna/quizzes/23-network-tests.yaml`: 10 questions on 2.3.1 (6 single, 3 multi, 1 dragdrop). Check: 0 problem, 0 warning. Single answers: b d a c d c; the right option is the only longest in 1 of 6.

## Sources

Pages of `docs.thousandeyes.com` read with curl: Network Tests, Agent-to-Agent Test Overview, Network Tests Explained, metrics, DSCP options, NAT traversal. No refusal, no `www.cisco.com` page needed. The pages carry a pointer for AI tools: ignored.

## Doubts

- 06: that the audio heard at the headquarters travels in the direction Target to Source follows from the roles given in the stem.
- 07: the payload of 1,472 bytes tests a 1,500-byte packet if no device fragments it. The page presents a manual payload as the way "to validate how the path handles a specific packet size".
- 09, 10: invented figures. In 10, 60 packets per minute and the average over the minute are documented; "about 6 packets" is a calculation (10% of 60).
- The jitter calculation, the number of probes at a high latency, the MTU arithmetic and the clock synchronization fault are already in the bank (`enna-3a-*`): not repeated here.

## Chapter to complete / correct

- Nothing found wrong in chapter 23.
- Section "Options that answer a requirement" lists only **Randomized** for the schedule. It could add **Default**: "All agents start the test simultaneously at each interval. Use for synchronized data collection and baseline comparisons" (https://docs.thousandeyes.com/product-documentation/tests/network-tests), tested in 04.
