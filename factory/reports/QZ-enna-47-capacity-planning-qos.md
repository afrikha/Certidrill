# QZ-enna-47-capacity-planning-qos — end-of-chapter quiz (2026-12-23)

`content/enna/quizzes/47-capacity-planning-qos.yaml`: 10 questions (7 single, 2 multi, 1 dragdrop), all on 4.5.1. Check: 0 problem, 0 warning. Single answers: a c b d a c b; the right option is the longest in 1 of 7.

## Sources

- curl, docs.thousandeyes.com: Using the Device Layer View, metrics page (Capacity and Available Bandwidth), Network Tests, WAN Insights capacity planning, capacity screen, Understanding Recommendations.
- WebFetch, one per message (summaries with quotes, not raw text): the two Cisco pages below.
  - https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-scheduling.html (first 100,000 of 113,653 characters)
  - https://www.cisco.com/c/en/us/support/docs/quality-of-service-qos/qos-policing/19645-policevsshape.html
- No refusal.

## Doubts

- 01: "typically" is the word of the page. The question asks for the typical meaning only.
- 03: the page presents these readings as clues, so the stem says "suggest".
- 04: the default thresholds (80 and 85%) and the four months of growth are given in the stem.
- 06: the extract is invented and shortened, with real field names. The rates follow the documented sharing: 20 and 60 Mbps guaranteed, then the remaining 10 Mbps divided equally between ERP and BACKUP. Sent: 6 + 25 + 65 + 4 = 100 Mbps.
- 07: no page lists a proof for each change. The pairs follow from the counters and from the function of each change.
- No question on the voice targets, whose source is an old white paper, or on a linear forecast.

## Chapter to complete / correct

- Chapter 47, no sentence found wrong.
- To complete, section "Recommend a QoS change": after the priority queue and the minimum guarantees, the excess is divided equally between the `bandwidth` classes by default. This explains why a class can send more than its guarantee. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-scheduling.html
