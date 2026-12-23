# QZ-enna-31-diagnose-loss-congestion-jitter — end-of-chapter quiz (2026-12-23)

`content/enna/quizzes/31-diagnose-loss-congestion-jitter.yaml`: 10 questions on 3.1.1 (7 single, 2 multi, 1 dragdrop). Check: 0 problem, 0 warning. Single answers: b d a c d b c; the right option is the longest in 2 of 7, both times tied with another option.

## Sources

- `docs.thousandeyes.com`, read with curl: network tests, network tests explained, metrics, path visualization, how path trace works, missing packet loss, missing information, agent-to-agent test overview. No refusal. The pages carry a pointer for AI tools: ignored.
- `www.cisco.com`, one WebFetch alone in its message: 224129 (interface packet drops in IOS XE routers). WebFetch gives excerpts, not the full page.
- RFC 7567, searched by keyword.

## Doubts

- 04, 08, 10: "the component shared by the failing paths" and "a loss or delay that stops at the next hop isn't that of the traffic" are the reasoning of the chapter. All the data that decide are in the stems.
- 03: the page describes drops "after a specific probe volume" for an ICMP rate limit; the figures are invented.
- 07: the interface values are shown as a neutral table, not as an IOS XE output. No unit is given for the output drops.
- 10: the explanation says "suggests congestion"; the question only asks where the delay begins.
- Figures recalculated: 24%, 80 ms and 7 ms in 06; increases of 62, 63 and 63 ms in 10.

## Chapter to complete / correct

- Nothing found wrong in chapter 31.
