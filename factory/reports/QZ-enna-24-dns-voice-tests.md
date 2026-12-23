# QZ-enna-24-dns-voice-tests — end-of-chapter quiz (2026-12-23)

`content/enna/quizzes/24-dns-voice-tests.yaml`: 10 questions, 5 on 2.3.2 and 5 on 2.3.3 (7 single, 1 multi, 1 dragdrop, 1 ordering). Check: 0 problem, 0 warning. Single answers: c a b d c a b; the right option is the only longest in 0 of 7.

## Sources

Pages of `docs.thousandeyes.com` read with curl: DNS Tests, Voice Tests, SIP Server view, RTP Stream view, metrics, DSCP options. No refusal, no `www.cisco.com` page needed. The pages carry a pointer for AI tools: ignored.

## Doubts

- 06: that a lost query explains the 3,016 ms follows from the documented wait of three seconds per attempt; the figures are invented.
- 08: the sequence joins three documented facts (three seconds per attempt, up to two retries, TCP after a truncated answer). The stem says that the first query is lost and that the next answer is truncated.
- 10: the effect of DSCP 0 rests on the policy of the routers, given in the stem.
- No question on the starting point of a DNS Trace, on RTP latency as a round trip, or on a MOS value.

## Chapter to complete / correct

- Nothing found wrong in chapter 24.
- Section "SIP Server test" says that the Connect error is never shown with UDP. It could add that the **Connect Time** metric isn't present either (https://docs.thousandeyes.com/product-documentation/tests/voice-tests/using-the-sip-server-view), tested in 05.
