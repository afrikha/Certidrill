# Q-wlsi-7b — QUESTIONS, WLSI (300-120 v1.2), domain `monitoring`, English only (2026-12-23)

53 files in `content/wlsi/questions/monitoring/`, prefix `wlsi-7b-`, all draft.

| Objective | Questions |
|---|---|
| 7.3.2 | 8 (single 6, multi 1, dragdrop 1) |
| 7.4.1 | 19 (single 14, multi 3, dragdrop 1, ordering 1) |
| 7.4.2 | 13 (single 9, multi 3, dragdrop 1) |
| 7.4.3 | 13 (single 9, multi 2, dragdrop 1, ordering 1) |

Types: single 38, multi 9, dragdrop 4, ordering 2. Difficulty: 13 easy, 27 medium, 13 hard. Exhibits: 17 questions. Positions of the right answer (single): a 9, b 10, c 10, d 9. The right answer is the longest option in 7 of the 38 singles.
Check: `CERT=wlsi npx tsx factory/validate.ts --prefix wlsi-7b-` → 53 files, 0 problem.

## Rule slips and access

- **www.cisco.com, once**: the read of the Assurance page on the network health score went in the same message as a local shell command. Every other www.cisco.com fetch was alone in its message. No `curl` on that site.
- No page refused access. No page addressed an instruction to an AI. No git, no sub-agent, no page saved in the repository.

## Sources (read 2026-12-23)

All read with WebFetch, which returns extracts and paraphrases: log lines and names come from these extracts. `CG/`, `SD/` as in C-wlsi-7; `AS/`, `ISE/` as in C-wlsi-8.

- **Controller**: `SD/` 218395, 213970, 213949, 221055, 220852, 213921, 213945; `CG/m_ip_theft.html`, `CG/m_ap_packet_capture.html`, `CG/m-sniffer-cg.html` (characters 90,000 to 190,000); roaming primer. The FlexConnect branch guide was read (first 100,000 characters) and not used.
- **ISE**: `ISE/b_ISE_admin_troubleshooting.html`, `b_ISE_admin_maintain_monitor.html`, `b_ISE_admin_segmentation.html` (RADIUS settings, from character 200,000); notes 214975 (EAP-TLS), 224925 (5405, 11007), 118673 (11036, not used in a question).
- **Catalyst Center**: `AS/` pages on the health of a device, network health score, health of a client, health of all clients, Intelligent Capture (both parts); note 226132 (`SD/226132-troubleshoot-wireless-issues-with.html`, new source); 2.3.7 user guide, *Design Feature Templates*: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237/b_cisco_dna_center_ug_2_3_7_chapter_01001.html

## Points to check in the correction pass

1. **`neighbors-must-know-the-oven`, `report-only-two-types`**: the CleanAir feature template was read in the 2.3.7 guide only, and the extract says that its provisioning reference is for AireOS controllers. The stems name no controller model. Confirm in a 3.x guide, or remove the two questions.
2. **`one-value-over-the-limit`**: the thresholds are in the exhibit. The page scores a radio measurement 10 or 1, hence the score of 1 for an access point with a single radio.
3. **`same-link-local-new-mac`**: the guide advises a lower idle timeout for devices that change WLAN out of range. The "two minutes" of the stem are mine.
4. **`two-profiles-one-vlan-apart`**: the global option is `wireless client vlan-persistent` in the primer. The spelling varies between pages (C-wlsi-8), so the question describes it in words.
5. **`request-without-a-pair`**: assembled from the line formats of the CWA note. The change of server after 5 seconds is a scenario, not a documented trace.
6. **`capture-that-never-arrives`**: no page describes the symptom of a missing profile. The answer rests on the documented chain capture profile, AP join profile, site tag. The FTP settings are a comment in the exhibit, because the guide's extract gives no command.
7. **`answer-from-another-node`**: note 214975 gives "failover, PSN down or latency" for an unexpected policy server. The stem excludes load balancing.
8. **`packet-seen-but-never-logged`**: the guide says "may have an invalid UDP checksum". The stem excludes the other causes of a missing line.
9. **`right-password-still-rejected`**: the values are in the exhibit. Whether a new attempt extends the period isn't stated on the page, and the question doesn't depend on it.
10. **`account-disabled-by-a-log-filter`**: the guide warns that the account "can be disabled". The five weeks and the account are mine.
11. **`sniffer-on-a-busy-floor`**: the extract gives the change to a dedicated sniffer mode and the two restarts. Reread the exact sentence.
12. **Exhibits**: tables written for the question, except the log lines and the command names. No complete `show` output is reproduced.

Not used, because pages disagree, are silent, or a "Doubts" section forbids it: interferers on a Catalyst Center map, the `EPM Vlan PLUG-IN` status word, SNR threshold (9 or 10 dB), the 100 records of the live log, axes of the persistence chart, 2.4 GHz in spectrum analysis, retention of the health timeline (7 or 30 days), ISE codes 22056, 24408, 12321 and 15039 (community pages only).

## Overlap

- A draft on 11007 after a change to local authentication was replaced: `wlsi-6c-*` already tests the network devices to declare from several angles. The case stays only as "Case A" of `two-cases-for-the-ise-team`.
- `login-done-state-unchanged` is close to `wlsi-6a-coa-lost-on-service-port` (another cause). `order-cwa-in-the-trace` uses the CWA flow as trace reading, not as configuration.
- `one-character-in-the-acl` is close to `wlcor-6c-redirect-acl-name` (WLCOR), with an authorization ACL instead of a redirect ACL.

## Chapter to complete / correct

No sentence of the chapters 73, 74 and 75 was found wrong. These additions are tested by the batch:

- **Chapter 73**, section `catalyst-center`, after "**Which access points suffer, and since when?**": the comparison of up to five radios on a floor (**Compare AP Radios**, map and comparison view), and the reason code of a channel change in the **Event Viewer**. Source: `AS/…chapter_0110/t_monitor_and_troubleshoot_the_health_of_a_device.html`.
- **Chapter 73**, after "A session lasts **10 minutes**, and at most 10 sessions run at the same time.": the data stays available for up to two weeks with the timeline. Source: `AS/…chapter_01110/g-how-to-configure-and-use-intelligent-capture.html`.
- **Chapter 73**: the CleanAir feature template (custom design, list of types, Persistent Device Propagation, attachment to the network profile), if point 1 above is confirmed.
- **Chapter 74**, table "Three other signatures": add the delete reasons that are normal (session timeout, idle timeout with its optional threshold, change of WLAN, channel change) and `Auth event no-response`. The names of VLANs are case-sensitive. Source: `SD/213970-…`.
- **Chapter 74**, "Wired devices win against wireless ones.": even when the wireless client has its address from DHCP. Add the case of the IPv6 link-local address and the shorter idle timeout. Source: `CG/m_ip_theft.html`.
- **Chapter 74**, table "What the controller can and can't see": with local authentication, the controller has no access VLAN, VLAN name or cipher. Source: `CG/m-sniffer-cg.html`.
- **Chapter 75**, "ISE can also **reject** the requests of a client with repeated failures for a period": the defaults now have a page: 5 failures, then 5 minutes (5 to 180). Source: `ISE/b_ISE_admin_segmentation.html`.
- **Chapter 75**, live logs: the field **Policy Server**, the report **RADIUS Errors** (past five days), and the warning on collection filters with the inactivity setting. Sources: note 214975, `ISE/b_ISE_admin_maintain_monitor.html`.
- **Chapter 75**, section `intelligent-capture`: enabling anomaly capture on the controller or on access points (the two exclude each other), the limit of 2,000 packets in an export, the OTA sniffer, the two checks when the button is missing. Section `client-health`: score 0 = inactive, `--` = new. Sources: `AS/` pages of chapters 0111 and 01110.
