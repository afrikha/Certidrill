# QZ-enna-33-diagnose-local-network-wireless — end-of-chapter quiz (2026-12-23)

`content/enna/quizzes/33-diagnose-local-network-wireless.yaml`: 10 questions on 3.2.1 (7 single, 2 multi, 1 dragdrop). Check: 0 problem, 0 warning. Single answers: c b b d a c b; the right option is the longest in 1 of 7, plus one tie between four equal options. `shuffle: false` on 02 (laptops 1 to 4).

## Sources

- `docs.thousandeyes.com`, read with curl: Local Networks view, data collected by Endpoint Agent, how the Endpoint Agent works. No refusal. The pages carry a pointer for AI tools: ignored.
- `documentation.meraki.com`, read with curl: SNR and signal strength, wireless client connections and performance, troubleshooting wireless issues. No refusal.
- `www.cisco.com`, one WebFetch alone in its message: 12027-53 (switch port and interface problems). WebFetch gives excerpts; the end of the page wasn't read.

## Doubts

- 04, 08, 09, 10: "first bad segment" and "what the affected users share" are the reasoning of the chapter. The deciding data are in the stems.
- 07: Meraki says that a loud access point can be heard by a client that can't transmit back reliably. The figures are invented, and the signal of the laptops at the access point isn't a ThousandEyes metric: the table is neutral.
- 05: the scale of the signal quality is given in the stem as approximate; no value between the two ends is asked.
- 06: the layout of the capture is a neutral summary, not the output of a tool.
- 10: a gateway that answers only a part of the probes is our extension of the chapter's 100% case; three agents with 0% application loss prove it in the exhibit.

## Chapter to complete / correct

- Nothing found wrong in chapter 33.
- Section `wifi-patterns`, row "Low RSSI, low SNR": could add that raising the power of the access point improves only one direction ("a loud AP can be heard by a client that cannot transmit back reliably"). Source: https://documentation.meraki.com/Wireless/Troubleshooting_and_Support/Troubleshooting/Troubleshoot_Wireless_Client_Connection_and_Performance_Issues
- Section `gateway-lan`, "No address": could add the capture on both interfaces of the access point (Discover forwarded, no Offer: look at the wired side). Same source.
- Section `gateway-lan`, "A physical fault on a wired port": could add the exchange of one element at a time (cable, port, device). Source: https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6500-series-switches/12027-53.html
- Section `gateway-lan`, "The gateway that doesn't answer": the partial case (40% gateway loss, 0% application loss) could be added to the 100% case.
