# FIX-enna-bank-analysis-2: correction pass, ENNA bank, domain `analysis`, batches 3c and 3d

All 104 questions were read (50 `enna-3c-`, 54 `enna-3d-`) and the figures, prefixes and sums that decide an answer were recomputed. 9 files changed. No answer key changed. Checks: `factory/validate.ts` 0 problem for both prefixes; `content:validate -- --cert enna` reports only quizzes that are not written yet. The right option is the longest in 6 of 37 (3c) and 7 of 39 (3d) single questions.

## Changed files

- `enna-3c-calling-path-not-visible`: the stem now says that the call was ICE optimized (the page only says "might be" for a call inside one network). https://help.webex.com/en-us/article/nymfj2d/Integrate-ThousandEyes-with-Troubleshooting-in-Control-Hub
- `enna-3c-control-hub-two-loss-values`: the right option uses the documented fact (loss measured after error recovery) and no longer claims that most packets were recovered; normal latency and jitter added. Same page.
- `enna-3c-media-fallback-to-tls`: the stem gives the rule that the apps change transport only when the ports of the previous one are blocked. https://help.webex.com/en-us/article/WBX000028782
- `enna-3c-transaction-view-workflow`: the stem gives the place of the screenshots. The five steps match the workflow of the page. https://docs.thousandeyes.com/product-documentation/internet-and-wan-monitoring/viewing-data/using-the-transaction-test-view
- `enna-3d-bgp-ios-allow-invalid`: the behavior for Invalid routes is in the stem; the explanation says that Cisco's documents differ on the default. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/configuration/xe-16/irg-xe-16-book/bgp-origin-as-validation.html
- `enna-3d-bgp-ios-invalid-longest`: same rule in the stem, "by default" removed. Same page.
- `enna-3d-ddos-ticket-sale`: paid orders added to the exhibit, because RFC 4732 says that a flash crowd and a subtle attack can't be separated in principle. https://www.rfc-editor.org/rfc/rfc4732
- `enna-3d-ddos-syn-countermeasure`: the 0 % loss is now that of an ICMP test. With a full table of half-open connections, a TCP test would also fail, as `enna-3a-loss-syn-backlog` says. https://www.rfc-editor.org/rfc/rfc4987
- `enna-3d-ddos-flow-records-syn`: same correction (path visualization with ICMP). Same RFC.

## Points settled without a change

- **Default for Invalid routes on IOS XE.** The command reference gives "Invalid prefixes are allowed to be used as the best path" as the default of `bgp bestpath prefix-validate`; the configuration guide says both things. No answer depends on it any more. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/command/irg-cr-book/bgp-a1.html
- **RPKI codes in `show ip bgp`.** The layout (code before `*>`) is in Cisco's sample output, with V and N rows. No sample row with I was seen. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/command/irg-cr-book/bgp-s1.html
- `enna-3d-bgp-prefix-limit-log`: the three messages and the 75 % warning threshold match the tech note. https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/25160-bgp-maximum-prefix.html
- `enna-3c-video-stream-marking`: the QoS At-a-Glance has a table with Interactive-Video AF41, voice EF and call signaling CS3. Right as written. https://www.cisco.com/en/US/technologies/tk543/tk759/technologies_white_paper0900aecd80295aa1.pdf
- `enna-3c-http-codes-situations` (502, 504), `enna-3d-dnsh-dnssec-key-change` (SERVFAIL), `enna-3d-bgp-otc-attribute`, `enna-3d-ddos-dd-mitigation-effects`, `enna-3d-ddos-forgotten-black-hole`: confirmed in RFC 9110, 4035, 9234, 5635 and 7999.
- **Close pairs** compared inside 3c and 3d and with the stems of 3a and 3b: no pair with the same decision and the same facts. `ddos-syn-countermeasure` asks for the remedy, `ddos-flow-records-syn` for the reading of flow records, `enna-3a-loss-syn-backlog` for the check on the server.
- **Reference titles**: compared with the title of each page read. No change.

## Not confirmed / left as is

- Wait minus one round trip as server time is an estimate (Chrome reference). The differences are large in every question that uses it.
- The DDoS exhibits are illustrations; no ThousandEyes page shows the kinds of attack side by side.
- Exhibits that combine fields of two views (`shared-path-plus-wifi`, `laptop-processor-in-calls`, `rtp-shared-queue-remedy`) are not copies of a screen.

## Priority for the human review

- `enna-3d-bgp-ios-allow-invalid`, `enna-3d-bgp-ios-invalid-longest`: Cisco's pages contradict each other on the default; the answers rest on the rule in the stem. The `I*` rows are our illustration.
- `enna-3d-ddos-ticket-sale`: the choice is the best explanation, not a proof.
- `enna-3c-media-fallback-to-tls`: the word "only" in the rule of the stem is ours; the page says that the apps fall back if the ports are blocked.

## Chapter to complete / correct

- Chapter 38, "By default, IOS XE doesn't choose an Invalid route as best path": to qualify. The command reference gives the opposite default (URL above). Suggested: "Depending on the configuration and the document you read, ...; check `bgp bestpath prefix-validate` in your release".
- Chapter 35, "interactive video": the reports Q-enna-3c and QZ-enna-35 ask to replace it. The same document has "Interactive-Video" (AF41) in its application table and "Video" above the three targets, so the sentence isn't wrong. The table also supports the markings EF, AF41 and CS3.

## Access notes

- **Rule broken once:** two www.cisco.com WebFetch calls (command reference `bgp-a1`, maximum-prefix tech note) were sent in the same message. The others were alone in their message.
- www.cisco.com pages were read as extracts given by WebFetch. The other hosts (ThousandEyes, Webex, Chrome, RFC Editor, NIST) were read with `curl` into the private scratch folder; long documents by the relevant sections. No access was refused. No git command.
