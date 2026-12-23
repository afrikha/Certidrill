# QZ-cbrcor-211-network-analysis-captures: quiz of chapter 211 (objectives 2.22.1, 2.23.1)

10 questions: 6 single, 2 multi (6, 10), 1 dragdrop (7), 1 ordering (8). Difficulty 1, 1, 2, 2, 2, then 3. 2.22.1: questions 1, 3, 5, 6. 2.23.1: 2, 4, 7, 8, 9, 10. The correct answer is the longest option in 0 of 6 single questions.
Check: `npx tsx factory/check-quiz.ts cbrcor 211-network-analysis-captures`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 30 questions `cbrcor-2f-na-*` and `cbrcor-2f-pc-*` were read first. Nearest pairs, with the difference:

- 02 and `pc-snaplen-limit`: here the period of the file decides, not the length of the packets.
- 03 and `na-firewall-log-limits`: here the trap is an application name taken from the port.
- 04 and `pc-injection-outcome`: here status 200 is a refusal and 302 is the success.
- 06 and `na-sampled-flow`, `pc-beacon-candidate`: here the regular rhythm comes from the exporter's active timeout.
- 07 and `pc-acked-unseen-next`, `pc-retransmission-complete`: here four causes are told apart from raw numbers, without Wireshark's flags.
- 08 and `pc-order-extract`: here packets are ordered by sequence numbers, not analysis steps.
- 09 and `na-nat-attribution`, `pc-mac-of-router`: here the question is who wrote each address of a header.
- 10 and `pc-ftp-upload`: here three streams are combined, and the end of the capture limits the volume.

## Sources and tests

- SP 800-86: WebFetch returned the PDF without readable text; the text was extracted from the file that WebFetch saved (sections 6.1.2, 6.2 to 6.4).
- Cisco IOS Flexible NetFlow Command Reference, first part of the page (active timeout 1,800 s, inactive 15 s, a new flow for the packets that follow); RFC 7239, 8484, 9110, 9293; Wireshark User's Guide (TCP Analysis, Following Protocol Streams, Conversations); `capinfos` and `tshark` manual pages.
- The streams of 07 and 08 and the output of 02 were reproduced on harmless synthetic captures with TShark and capinfos 4.2.2. The other exhibits are invented, with a condensed layout.

## Doubts

- 04: a 200 answer to a refused logon is a behavior of the application; the exhibit shows the page text, so nothing rests on a general rule.
- 09: RFC 7239 is standard, but many proxies write `X-Forwarded-For`. The stem gives the behavior of the proxy; the field name is not taught in the chapter.
- 06: "TCP flags seen" is the cumulative flags field of a flow record. The question also gives the source port and the end times, which suffice.

## Chapter to complete / correct

- Chapter `211-network-analysis-captures`, limitation table: the active timeout is not explained, only "long sessions cut into several records". Suggested addition: an exporter with an active timeout of 1,800 seconds (the default) creates a new record every 30 minutes for one long connection; join the records with the same addresses and ports, add their volumes, and don't take this rhythm for a beacon. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/fnetflow/command/fnf-cr-book/fnf-c1.html
- Same chapter, sentence "`ACKed unseen segment` with `Previous segment not captured` means that the capture missed data, not the receiver": true, but the first flag is not always shown. In our test with TShark 4.2.2, when a later segment was captured before the acknowledgment, only `[TCP Previous segment not captured]` appeared, although the client had acknowledged the missing bytes. Suggested addition: compare the Ack value with the missing range when the flag is absent. Source for the flags: https://www.wireshark.org/docs/wsug_html_chunked/ChAdvTCPAnalysis.html
- Same chapter, `capinfos` output: the current manual page describes the times of the "earliest" and "latest" packet; version 4.2.2 prints "First packet time" and "Last packet time". The labels of the current version were not confirmed. Question 02 uses the 4.2.2 labels, as the chapter does. Source: https://www.wireshark.org/docs/man-pages/capinfos.html
- Optional: one line on forwarded addresses (an entry added by the company's own proxy can be trusted, the entries before it can't). Source: https://www.rfc-editor.org/rfc/rfc7239.html
