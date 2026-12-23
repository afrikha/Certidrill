# Q-enna-3c — questions on real-time streaming (3.2.3) and browser waterfalls (3.3.1)

50 files `content/enna/questions/analysis/enna-3c-*.yaml`: 17 on 3.2.3, 33 on 3.3.1. Types: 37 single, 8 multi, 3 dragdrop, 2 ordering. Difficulty: 12 easy, 25 medium, 13 hard. Exhibits: 26. Correct option the longest in 5 of 37 single questions; positions a 7, b 11, c 9, d 10.

Checks: `CERT=enna npx tsx factory/validate.ts --prefix enna-3c-` and `content:validate -- --cert enna --prefix enna-3c-`: 0 problem.

## Sources (read 2026-12-22)

- docs.thousandeyes.com (`curl`): metrics, RTP Stream view, voice tests, DSCP options, agent-to-agent test, dynamic tests view, Local Networks view, Real User Tests view, Endpoint Agent events, Webex Meetings and Webex Calling guides, HTTP server tests and view, web-layer tests, page load view, waterfall page, transaction view.
- help.webex.com (`curl`): ThousandEyes in Control Hub, network requirements for Webex. developer.chrome.com: network reference. RFC 6298, 9110, 9113.
- www.cisco.com (WebFetch, one, alone in its message): QoS Best Practices At-a-Glance.

All figures in the exhibits are invented and recomputed (sums of phases, transfer rates, waves, combined loss). None comes from a real test.

## Doubts and choices

1. **Combined exhibits.** `shared-path-plus-wifi` and `laptop-processor-in-calls` put fields of the dynamic tests view and of the Local Networks view in one table, as chapter 35 does. `rtp-shared-queue-remedy` adds the interface load to RTP results. The HTTP server tables list metrics under their documented names, not as a copy of a screen.
2. **Wait minus one round trip = server time** is an estimate (Chrome reference). Only large differences decide an answer.
3. **Values given in the stem because sources differ or depend on the system**: Response Time as time to the first byte, the events that end DOM Load Time and Page Load Time, six connections per domain, the one-second SYN timer, the QoS policy and the policer rate, the preference order of the media transports.
4. **`priority-class-undersized`**: the loss of about 5% follows from 540 kbps offered to a policer of 512 kbps. It is arithmetic, not a quoted result.
5. **`calling-path-not-visible`**: Cisco writes that such a call "might be considered" ICE optimized. The stem asks for the most likely explanation.
6. **`transaction-view-workflow`**: the page lists timeline, Map and Table, Waterfall, Console Logs, screenshots. The stem says that object timing comes before the messages. The place of the screenshots at the end follows the page only.
7. **`compression-lost`**: the size of the file in the browser isn't a column of the waterfall documented by ThousandEyes. The exhibit is a comparison made by the engineer.
8. No question uses a point listed as unsettled in `factory/cisco12-pipeline.md` (Control Hub values between good and poor, protocol of dynamic tests, direction of the RTP latency, NTLM, transaction completion).

## Overlap with the other batches

`enna-3a-` and `enna-3b-` were compared by title and, for the close ones, by text. Two drafts repeated a decision of `enna-3a-dscp-remarked` and `enna-3b-dns-one-domain-slow` and were replaced by `loss-hidden-in-aggregate` and `distant-cdn-edge`. A high CPU load also appears in `enna-3b-five-agents-conclusions` (one of three conclusions) and in `laptop-processor-in-calls`. The `enna-3d-` files arrived at the end: their titles and two close files (CDN addresses, HTTP flood) were compared, without a repeated decision.

## Chapter to complete / correct

- Chapter 35, `symptoms-metrics`: "give the usual targets for voice and for interactive video". According to the WebFetch answer, the document has one box "Video" with the same three values and doesn't write "interactive". Suggested: "for voice and for video". Source: https://www.cisco.com/en/US/technologies/tk543/tk759/technologies_white_paper0900aecd80295aa1.pdf
- Chapter 35, `evidence-sources`: could add that the Table tab of a dynamic test groups by agent (destinations aggregated) or by agent and destination IP. Source: https://docs.thousandeyes.com/product-documentation/end-user-monitoring/viewing-data/endpoint-agent-dynamic-tests-view
- Chapter 36, `errors-scope`: could add code 502 (invalid response from the server behind a gateway) beside 504. Source: https://www.rfc-editor.org/rfc/rfc9110

## Access notes

- One `git status --short` was run at the very start, before the rule "no git" had been read. No other git command.
- Two guessed addresses returned 404 (a Chrome page, a ThousandEyes guide); the correct addresses were used or the page was dropped. No access was refused.
- docs.thousandeyes.com pages carry a pointer to `llms.txt` and `.md` versions for AI tools. Ignored.
