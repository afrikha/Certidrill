# Q-enna-2c — questions 2.3.4 and 2.4.1 (2026-12-22)

- 40 questions, prefix `enna-2c-`: 2.3.4 = 18, 2.4.1 = 22. Types: single 29, multi 7, dragdrop 3, ordering 1. Difficulty: 11 / 20 / 9. Exhibits: 19.
- Check: `CERT=enna npx tsx factory/validate.ts --prefix enna-2c-` → 0 problem(s). The correct answer is the longest option in 7 of 29 `single` questions.
- `shuffle: false` on the three questions whose options are numbered (flows, tests, visits).

## Sources

docs.thousandeyes.com and documentation.meraki.com, read with `curl` on 2026-12-22. The 22 reference addresses answer 200. No www.cisco.com page was needed, so none was fetched. No access was refused.

## Doubts

1. **Response time of an HTTP server test**: two definitions at ThousandEyes. `timeout-and-target` speaks of the first byte and of short responses.
2. **Number of concurrent tests** depends on the licence. `three-tests-that-run` gives three as an assumption.
3. **Run Now with changes**: the page says that the settings are edited, then run once. It doesn't say whether the saved test changes. The question doesn't depend on it.
4. **Verify Content**: the Endpoint page searches headers and body; the Cloud and Enterprise page speaks of the body only. `which-edge-answers` concerns Endpoint Agents only.
5. **Page load tests on an image**: the page that excludes `.jpg` targets is four years old, and the list of permitted content types is archived. An HTTP server test stays the best answer in any case.
6. **Zscaler visibility** (`zscaler-end-to-end`): the documented values are in the exhibit.
7. **Smart Threshold**: the page describes learning per application and per network, without a formula. The question asks for no value.
8. All result tables are invented, with documented fields. Sums and averages were recomputed.
9. Left to the other batches: round-robin scheduling, timeout maximums, authentication (2d); Pulse, extensions, licences (2a); VoIP Health with **Ping Nearest Hop** (2b already has it).

## Chapter to complete / correct

- **Chapter 26**, "**Verify Content** | Search the headers and body for a text or a regular expression": correct, but chapter 25 says "**Verify content** reads the body of the response". One sentence could point out the difference. Sources: https://docs.thousandeyes.com/product-documentation/end-user-monitoring/test-settings/configure-tests and https://docs.thousandeyes.com/product-documentation/tests/http-server-tests.
- **Chapter 26**, "To check a change at once, use **Run Now** in the scheduled tests view.": add the two choices, without changes and with changes. Source: https://docs.thousandeyes.com/product-documentation/end-user-monitoring/viewing-data/endpoint-agent-scheduled-tests-view.
- **Chapter 26**, VPN paragraph: could mention that the visibility depends on the VPN product and on the protocol (table of the page), with TCP as the usual recommendation. Source: https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/tests-and-network-integrations/endpoint-agent-vpn-support.
- **Chapter 25**, row "**FTP Server** | Download, upload or list a directory with FTP, FTPS or SFTP": could add that **Verify content** exists in List mode, to check that a file is present. Source: https://docs.thousandeyes.com/product-documentation/tests/web-layer-tests.
- **Chapter 25**, row "**WAN Health** | Shows uplinks that are offline, performing poorly or highly used": could add that high usage means 80% of the bandwidth limit configured on the MX. Source: https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/User_Guides/MI_WAN_Health_Overview.
