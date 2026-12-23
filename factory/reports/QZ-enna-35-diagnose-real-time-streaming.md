# QZ-enna-35-diagnose-real-time-streaming — end-of-chapter quiz

`content/enna/quizzes/35-diagnose-real-time-streaming.yaml`: 10 questions on 3.2.3 (7 single, 2 multi, 1 dragdrop). Check: 0 problem, 0 warning. Single answers: b d a c b d c; the right option is the longest in 2 of 7 (one of them tied).

## Sources

- `docs.thousandeyes.com` with curl: RTP Stream view, Voice Tests, metrics, dynamic tests view, Webex Meetings guide, VPN support. `help.webex.com` with curl: ThousandEyes in Control Hub. No refusal. The ThousandEyes pages carry a pointer for AI tools (`llms.txt`, `.md` versions): ignored.
- `www.cisco.com`: QoS Best Practices At-a-Glance, one WebFetch alone in its message.

## Doubts

- All the figures are invented. The MOS values 4.4 and 3.4 of question 06 repeat those of the chapter for the same loss and latency; the others (02 and 08) are plausible values, not calculated ones. No question asks to calculate a MOS.
- 03: the round trip of a dynamic test (an agent-to-server measurement) is documented. The question doesn't use the latency of the RTP stream test, whose direction is unsettled.
- 05: the two limits are in the stem. The green interval (260 ms, 2.4%) is under both lower limits, so nothing falls between good and poor.
- 08 and 09: the QoS policy is in the stem. Reading the results of the two markings is general QoS reasoning, not a quoted table.
- 10: the diagnosis by common element is reasoning on data given in the exhibit.
- No question names the protocol of a dynamic test.

## Chapter to complete / correct

- Chapter 35, section `symptoms-metrics`, sentence "give the usual targets for voice and for interactive video", and in `key-points` "Voice and interactive video targets": the document says "Video", not "interactive video". Confirmed again. Source: https://www.cisco.com/en/US/technologies/tk543/tk759/technologies_white_paper0900aecd80295aa1.pdf
- Chapter 35, section `marking-transport`, sentence "Audio is usually marked EF, video AF41 (34) and signaling CS3 (24)": the extracts of the same document list these markings but don't assign them to voice or video. A more explicit source should be added.
- No other sentence found wrong.
