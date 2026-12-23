# QZ-wlsi-33-mdns-gateway — report (2026-12-23)

10 questions, objective 3.4.1: single 6, multi 2, ordering 1, dragdrop 1. Difficulty 1, 1, 2, 2, 2, then 3. Check: `1 quiz file(s), 0 problem(s), 0 warning(s)`. The right answer is the longest option in 1 of the 6 `single` questions (a command keyword).

## Sources read

www.cisco.com with WebFetch, which returns extracts and paraphrases chosen by a tool, not the full text:

- 17.18 configuration guide, Multicast Domain Name System, whole page (two readings)
- Support notes 222239 (FlexConnect mDNS) and 215352 (mDNS on the 9800)
- Best practices guide `guide-c07-743627.html`, mDNS section, not cited

RFC 6762 (text, curl): searched for the group addresses, the port and the link-local scope only.

## Doubts and choices

- Question 10: the guide says that a service policy filters the services when they are learned or answered, and that it is attached to a policy profile. That the IN list of the device's WLAN and the OUT list and location filter of the client's WLAN decide follows from this; no page read shows an example with two different policies. All the services asked for are in the IN list of the laptop's WLAN, so the filtering of queries by an IN list doesn't matter.
- Question 8: the symptoms are built from the documented role of each setting, not quoted from a troubleshooting page. That a bridging WLAN isn't filtered by the service lists follows from the description of bridging.
- Question 6: the last event, an ordinary IP session, isn't described on the mDNS pages (general knowledge, as in chapter 33).
- Question 3: the guide names Apple TV, AirPrint and Google Chromecast in the default list.
- Question 9 uses wireless devices only, because wired services escape the location filters by default.
- No question depends on the points left open by C-wlsi-3 and Q-wlsi-3b: the spelling of the WLAN mode command, the attachment command of the mDNS flex profile, the command that disables link-local multicast, the VLAN and MAC wired filter (the guide contradicts itself).
- No question on a guest anchor, because chapter 33 gives only one of the two supported cases.

## Chapter to complete / correct

Chapter `33-mdns-gateway`:

- section `flexconnect-guest`: "The **anchor** is the gateway: its WLAN is in gateway mode, and the WLAN on the foreign controller stays in bridging mode." To complete: with the gateway on both controllers, the foreign one handles the announcements and the queries of the guests (already reported by Q-wlsi-3b; confirmed). Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_mdns_gateway.html
- section `service-lists-policies`, to complete: the meaning of `message-type` (already reported by Q-wlsi-3b; confirmed): `announcement` for the advertisements, `query` for the queries of the clients, `any` for both. Same source.
- section `location-filters`: "The global filter is **`lss`** when you enable the gateway." To complete: the extract of the guide says that the location is disabled in the default service policy, so a WLAN without a custom policy may not filter by place. Reread the sentence on the page. No question depends on it. Same source.
- section `three-modes`, the best practices guide confirms "Since IOS XE 17.9, the gateway sends its packets from the wireless management interface" (from 17.9.1).

No mock-exam question of 3.4.1 was found wrong.

## Access and rules

- **Rule slip, once**: the WebFetch of note 222239 on www.cisco.com went in the same message as a local shell command. Every other www.cisco.com fetch was alone. No `curl` on that site.
- No refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved in the repository.
