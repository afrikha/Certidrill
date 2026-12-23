# Q-wlcor-6c — QUESTIONS, WLCOR domain `monitoring` (2026-12-23)

55 questions in `content/wlcor/questions/monitoring/`, prefix `wlcor-6c-`, all for 6.3.1 (troubleshoot client connectivity).
`CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-6c-`: 55 files, 0 problem(s). `content:validate`: 0 problem, 0 warning.

| Item | Result |
|---|---|
| Types | single 40, multi 9, dragdrop 4, ordering 2 |
| Difficulty | easy 15, medium 28, hard 12 |
| Exhibits | 18 questions |
| Right answers of the singles | a 10, b 10, c 10, d 10 |
| Correct option strictly the longest | 4 of 40 singles |

Subjects: scope and method, traces and debug bundle, captures and choice of the tool, passphrase, EAP and RADIUS, addresses (the largest group), portal, access after the connection, disconnections. Catalyst 9800 and Meraki dashboard.

## Rules

- **Three slips on www.cisco.com**: three WebFetch went out in the same message as a local shell command (note 213920, best practices from character 200,000, 17.18 load balancing page). All the others were alone. No `curl` on that site.
- No refusal by a site (one guessed address of note 218395 answered 404), no git, no sub-agent, no page saved in the repository. No page addressed an instruction to an AI.

## Pages read

- `SD/catalyst-9800-series-wireless-controllers/`: 213970, 218395, 213949, 213920, 221055, 221912, 213919; `SD/catalyst-9800-80-wireless-controller/221973-…`; ISE note 226277 (5440, not used in the end).
- 17.18 guide: `m_embedded_packet_capture`, `m_debug_ra_ewlc`, `m_ap_packet_capture`, `m_client_load_balance_ewlc` (not used). Best practices, characters 0 to 300,000 of 324,861.
- WebFetch returns extracts: log lines and commands come from them, not from the full page.
- documentation.meraki.com, read with `curl` (the longest pages in part): client connection and performance issues, common event log messages, DHCP and DNS issues, client issues with packet captures, wireless issues, MR RADIUS, RADIUS authentication issues, splash page traffic flow, blocking clients.

## Doubts

1. **`history-gets-shorter`**: the exhibit is a table of my own, not the literal output of `show debugging` or `show platform condition`.
2. **`packet-trace-finds-nothing`**: the guide says that the MAC or IP filter applies to the outer header only, and note 213949 that a client MAC condition gives little useful output. The stem limits the question to packets that arrive from the access point.
3. **`address-from-ap-management`**: note 221973 says that a native VLAN mismatch gives addresses of the management VLAN even with VLAN `default`. The exhibit values are mine.
4. **`third-helper-never-asked`**: "only the first two helper addresses are used" is in note 221973 only.
5. **`server-ignores-client-subnet`**: the distractor `server-override standard` is an IOS XE command that I know, not checked on a page today. It doesn't decide the answer.
6. **`tag-equals-native-vlan`**: not every switch drops a frame tagged with the native VLAN. The stem states that these ports do.
7. **`old-entry-blocks-laptop`**: the note clears the entry with the MAC address of the legitimate client. The answer names the action, not the arguments.
8. **`radius-checks-in-order`**: the order is the one of the Meraki flow chart. The stem states the logic (settings, reachability, packets toward the server).
9. **`acl` and `vlan` traces**: note 213970 shows both `EPM Vlan PLUG-IN Status: Conflict` and `Activate Failure` for a missing VLAN. No question depends on the word; `trace-line-to-cause` uses only the ACL line.
10. **`two-clients-ap-capture`**: "one client at a time per site" is the sentence of the guide. The table gives the site of each client.

Close subjects in other batches: `wlcor-5e-syn-without-answer`, `wlcor-5e-anchor-*` and `wlcor-5b-lwa-*` (portal), `wlcor-5a-timeout-new-tablets` (EAP timeout, here `eap-timeout-corrections`), `wlcor-6b-wlc-dd-commands` (commands), `wlcor-2b-frames-m1-m2-repeat` (wrong key in a capture, here in a trace), `wlcor-4e-ip-theft-dhcp-vs-arp` (here the origins of the conflict). Three drafts were replaced because 5e or 6b already tested the same decision.

## Chapter to complete / correct

- `64-connection-failures`, section *authorization*: the exhibit and the table line "`EPM Vlan PLUG-IN Status: Conflict` | The VLAN from RADIUS doesn't exist on the controller". Asked for the exact lines, the extract of note 213970 contains **both** "EPM Vlan PLUG-IN Status: Conflict" and "EPM Vlan PLUG-IN Status: Activate Failure", then "reason: VLAN failure, timeout: 60". The chapter isn't wrong; it could show the line `reason: VLAN failure`, which is unambiguous. Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213970-catalyst-9800-wireless-controllers-commo.html
- `63-troubleshooting-method`, section *radioactive*, could add the **client debug bundle** (`debug wireless bundle client`: trace, control plane capture and access point logs together, not supported with SSO), tested in `one-operation-for-support` and `bundle-on-redundant-pair`. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_debug_ra_ewlc.html
- `63-troubleshooting-method`, section *capture-point*, could say that the data plane packet trace filters on the outer header only (`packet-trace-finds-nothing`). Same source.
- `64-connection-failures`, section *address*, could add three facts on the DHCP relay of the controller: only the first two helper addresses are used, `ip dhcp relay source-interface` when the uplink makes a reverse path check, and `link-selection standard` for option 82 (`third-helper-never-asked`, `relayed-request-dropped`, `server-ignores-client-subnet`). Also the case of an SSID tagged with the native VLAN of the trunk on the dashboard (`tag-equals-native-vlan`). Sources: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-80-wireless-controller/221973-troubleshoot-dhcp-client-connectivity-is.html and https://documentation.meraki.com/Wireless/Troubleshooting_and_Support/Troubleshooting/Wireless_Issue_Resolution_Guide
