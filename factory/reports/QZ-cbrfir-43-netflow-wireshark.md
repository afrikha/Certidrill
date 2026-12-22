# QZ-cbrfir-43-netflow-wireshark: quiz, CBRFIR chapter 43 (2026-12-22)

10 questions, all on 4.3.1: single 6 (01, 02, 03, 05, 07, 09), multi 2 (04, 10), dragdrop 1 (06), ordering 1 (08). Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. The correct answer is never the longest option of a `single` question (01, 02 and 05: equal lengths).

## Checks

- Display filters of 03, 04, 06 and 09 were run with TShark 4.2.2 on a synthetic capture (generated packets, no real traffic). Results as in the answers: bare `tcp.flags.syn` matches every TCP packet, `contains` respects case, `matches` ignores it.
- 09: the packet count and the bytes of the flow record come from this synthetic capture. The record layout is condensed.
- 07, 08, 09, 10: intervals, start times in UTC, header arithmetic and volumes recalculated by script.
- Sources read with WebFetch: Wireshark (wireshark-filter, tshark, User's Guide 4.10, 6.4 and 8.5, field references frame, tcp, http, tls), RFC 3954, RFC 9293, RFC 3022, ATT&CK T1046, T1071.004 and T1570, Cisco Flexible NetFlow guide and command reference. The long pages were returned in part.

## Differences from the mock-exam questions of 4.3.1

- 07: the column is already `frame.time_delta_displayed`, but the filter mixes three servers. `net-beacon-delta-column` tests the other column (`frame.time_delta`).
- 06: accepted, refused and received connections. `net-new-connections-filter` tests only the requests sent.
- 10: position outside the translation, time zone and capture filter together. No mock-exam question of 4.3.1 combines them.
- 05: direction of a transfer among several sessions. `net-upload-conclusions` asks what one conversation proves.
- 08: order of activities from last seen, duration and two time zones. `net-flow-to-packet-steps` orders the steps of the method.

## Choices and doubts

- The User's Guide and the manual say that `matches` ignores case. No sentence saying that `contains` respects case was seen in the parts read; it was confirmed with TShark.
- 05 and 09 rest on volumes and flags. These are deductions, so the exhibits give all the data (unsampled records, header size, no lost packet), as the pipeline note asks.
- 10: "ports changed" on the capture sheet is there because the analyst can't use the internal source port to isolate the session. The key does not depend on it.
- No question depends on a point listed as unsettled in `factory/cisco9-pipeline.md`.

## Mock-exam questions

No error found in the 19 questions of objective 4.3.1. The doubt of Q-cbrfir-4b on the timeouts is settled: the `cache (Flexible NetFlow)` command gives 1,800 s (active) and 15 s (inactive) as defaults. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/fnetflow/command/fnf-cr-book/fnf-c1.html

## Chapter to complete / correct

No error found in `43-netflow-wireshark`. One point to confirm and additions proposed:

- `43-netflow-wireshark`, section `reading-flow-records`, sentence "Names in **uppercase are key fields**, which separate one flow from another; names in **lowercase are nonkey fields**, collected as extra data.": not confirmed. The part read of the guide shows both cases in an example without explaining them. Confirm in the `show flow monitor` entry or present it as an observation. Sources: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ntw-servs/b-network-services/m_fnf-fnetflow.html and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/fnetflow/command/fnf-cr-book/fnf-m1.html (the entry is at the end of the page, which WebFetch cut off)
- `43`, section `filters-for-malicious-traffic`, sentence "Use `frame.time_delta_displayed` for this work: it measures the time since the previous **displayed** packet.": add that the filter must keep one destination, otherwise the column mixes the intervals of several servers (helps question 07). Source: https://www.wireshark.org/docs/dfref/f/frame.html
- `43`, same section, row "Upload in clear HTTP": add that the size condition hides the smaller requests of the same upload, so the volume must be read without it (helps question 09). Source: https://www.wireshark.org/docs/dfref/h/http.html
- `43`, same section, to add as a row: "Open ports found by the scan" → `ip.dst == 10.20.5.41 && tcp.flags.syn == 1 && tcp.flags.ack == 1` (helps question 06). Source: https://www.wireshark.org/docs/dfref/t/tcp.html
- `43`, section `from-flow-to-packet`, sentence ""The capture shows nothing" can mean that the sensor was in the wrong place or started too late.": add the capture filter and address translation. A sensor outside the firewall sees the translated address, not the internal one (helps question 10). Source: https://www.rfc-editor.org/rfc/rfc3022.html
