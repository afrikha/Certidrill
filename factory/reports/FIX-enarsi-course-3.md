# FIX-enarsi-course-3 — correction pass, ENARSI chapters 33, 34, 41-46 and their quizzes (2026-12-15)

Scope (part 3 of FIX-enarsi-course, see Decisions): chapters 33, 34, 41, 42, 43, 44, 45, 46, the quizzes with the same numbers and `factory/profiles/enarsi.md`. Ids, objectives, section markers and `status: draft` are unchanged; no file was created or deleted. Every page below was read with WebFetch on 2026-12-15.

Checks:
- `npm run -s content:validate -- --cert enarsi`: 684 files, 0 problem(s), 0 warning(s); course 23 chapters, 0 problem(s); quizzes 22 files, 0 problem(s), 0 warning(s).
- `npx tsx factory/check-cert.ts enarsi 33-copp 34-ipv6-first-hop-security 41-device-management 42-snmp-logging 43-dhcp 44-ip-sla 45-netflow 46-catalyst-center-assurance`: course problems (your chapters): 0 (all chapters: 0).
- `npx tsx factory/check-quiz.ts enarsi`: 22 quiz files, 0 problem(s), 0 warning(s).

## Changed files

- `content/enarsi/course/chapters/33-copp.en.md`:
  - The default police burst of 1,500 bytes is removed. No IOS XE page states it: the CoPP page shows 1500 only in sample output. The chapter now says to write burst sizes explicitly. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-plcshp-ctrl-pln-plc-0.html
  - The "only `police` and `set`" row now says that this is what the CoPP restrictions state, and that one of Cisco's own output examples still puts `drop` under a class. Same page.
  - The Catalyst CPU policer command now uses `qos queue stats internal cpu policer`, the form in the page's Catalyst 9000 note and example. The chapter notes that the same page also writes `que stats` and `que stat`. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_control_plane_policing.html
- `content/enarsi/course/chapters/34-ipv6-first-hop-security.en.md`: the guard level now matches what Cisco documents.
  - Rejecting RA and DHCPv6 server messages at `security-level guard` is now attributed only to the legacy `ipv6 snooping policy`. This applies to the exam trap, the symptom table row and the key point.
  - The device-tracking `guard` row now says what the SISF page states: it verifies IP and MAC addresses and drops the packets that fail. The chapter adds that the SISF page does not say a device-tracking policy filters RA or DHCPv6 server messages.
  - Sources: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ipv6_first_hop_security.html and https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_sisf_based_device_tracking.html
- `content/enarsi/course/chapters/41-device-management.en.md`:
  - `ip ssh source-interface` now covers only the SSH client. The claim that it sets the source of SCP/SFTP copies is removed, because the reference describes only the SSH client. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/security/d1/sec-d1-cr-book/sec-cr-i3.html
  - `ip ssh timeout` is given with the command reference spelling. The chapter also says how the 9300 guide spells it: `time-out` in one syntax line, `timeout` in its example. The default (120 s, maximum 120, negotiation phase only) was checked on the same reference.
  - SCP: "AAA must be configured" now presents both Cisco positions:
    - the IOS XE Secure Copy guide requires AAA;
    - tech note 220371 lists "local login or AAA" and shows `login local`.

    Privilege 15 and `ip scp server enable` stay as requirements. The example still uses AAA, and the symptom row and key point are reworded to match. Sources: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9600/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9600_cg/secure_copy.html and https://www.cisco.com/c/en/us/support/docs/troubleshooting/220371-scp-from-clients-on-openssh9-0-to-ios-xe.html
  - FTP password characters: only `@` is kept. It makes the copy fail to parse the server address. `:` and `/` are removed. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-17/configuration_guide/sys_mgmt/b_1717_sys_mgmt_9300_cg/managing_configuration_files.html
  - "A Catalyst 9300 has 99 VTY lines" is now "the number of VTY lines depends on the platform and release". Two 9300 17.15 pages disagree (0-98 against 0-16).
- `content/enarsi/course/chapters/42-snmp-logging.en.md`:
  - SNMPv3 users: only users created at authNoPriv or authPriv are hidden from `show running-config`; noAuthNoPriv users are shown. This applies to the bullet, the troubleshooting row and the key point. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/snmp/command/nm-snmp-cr-book/nm-snmp-cr-s5.html
  - Added (QZ-42 Q10): an SNMPv3 authentication failure generates a Report PDU and no authenticationFailure trap. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/snmp/command/nm-snmp-cr-book/nm-snmp-cr-s3.html
  - Added (QZ-42 Q08):
    - dynamic subscriptions do not persist when the publisher or the subscriber reboots;
    - configured subscriptions survive reboots and transport interruptions;
    - a rising drop count with flat records sent means the collector cannot keep up (new symptom row).

    https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/model-driven-telemetry.html
  - Timestamps: "disabled by default" is now presented as a conflict. The 9300 guide says disabled; the command reference says time stamps are applied by default, and that `service timestamps` with no arguments means `debug uptime`. The chapter says to configure them explicitly. The key-point defaults are labelled Catalyst 9300. Sources: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9300_cg/configuring_system_message_logs.html and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/fundamentals/command/cf_command_ref/R_through_setup.html
- `content/enarsi/course/chapters/43-dhcp.en.md`:
  - `ipv6 nd prefix 2001:db8:10::/64 no-autoconfig` is now `... 2592000 604800 no-autoconfig`, the documented syntax: `no-autoconfig` comes only after the two lifetimes, and the values are the defaults. The table cell and a sentence explaining this were added. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipv6/command/ipv6-cr-book/ipv6-i3.html
  - Option 82: "a snooping switch inserts option 82 with giaddr 0" and "an IOS relay or server discards" are replaced by what the relay guide says:
    - a Layer 2 switch between the clients and the relay may insert option 82;
    - the relay agent discards such packets by default;
    - `trusted` / `trust-all` accept them.

    This applies to the trap paragraph, the exam tip, the options table, the troubleshooting step and the key point. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipaddr_dhcp/configuration/xe-3s/dhcp-xe-3s-book/dhcp-relay-agent-xe.html
  - 169.254: "most desktop operating systems fall back" now rests on RFC 3927, which lets a host without a routable address configure 169.254/16. The client step reads "no lease (usually no Offer)". https://www.rfc-editor.org/rfc/rfc3927.html
  - Option 121: "the client ignores the router option" is now attributed to RFC 3442. The chapter adds that the IOS XE client does not request `classless-static-route` by default (command reference default). This applies to the table and the key point. https://www.rfc-editor.org/rfc/rfc3442.html and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipaddr/command/ipaddr-cr-book/ipaddr-i1.html
  - DHCPv6 link-address: "the server uses it to choose the pool" is now RFC 8415's definition: the server may use it to identify the client's link. https://www.rfc-editor.org/rfc/rfc8415.html
  - Added (QZ-43 Q9 relies on it): a client without an address broadcasts from source 0 (RFC 2131 §4.1), so an inbound ACL that permits only the subnet drops new clients' Discovers. https://www.rfc-editor.org/rfc/rfc2131.html
  - The DHCP ping timeout was already absent (2 s vs 500 ms); nothing changed.
- `content/enarsi/course/chapters/44-ip-sla.en.md`:
  - Non-Cisco jitter: the trap "IP SLA cannot measure it" is replaced. The ICMP jitter operation needs no responder and works toward devices fully compliant with RFC 792. Cisco cannot determine the accuracy of measurements a non-Cisco device provides, and ICMP jitter gives no MOS or ICPIF. A table row, a bullet and the key point were added. The CLI keyword of the operation is not given, because the page does not show it. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_sla_icmp_jitter.html
  - MOS/ICPIF: UDP jitter gives them only with the `codec` option (`g711alaw`, `g711ulaw`, `g729a`), now stated in the table, a bullet, the statistics row and the key point. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_sla_udp_jitter_voip.html
  - `show ip sla application`: "lists the operation types the image supports" is now "global information about IP SLAs", as the page says. The bullet that repeated it was removed. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/26-x/configuration_guide/nmgmt/b_26x_nmgmt_9300_cg/configuring_service_level_agreements.html
  - `timeout` and `threshold` "5000 ms default": no default is stated in Cisco's text; 5000 appears only in sample output. The table now says so, and the key point says to set both explicitly. Same 9300 26.x page.
  - The UDP jitter interval row already gave no default (10 vs 20 ms); unchanged. `debug ip sla error`/`trace` behaviour (operation 0, trace enables error) was checked on https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/debug/command/i1/db-i1-cr-book/db-i3.html; unchanged.
- `content/enarsi/course/chapters/46-catalyst-center-assurance.en.md` (all on the Catalyst Assurance 3.3.x guide):
  - Client health is the **sum** of the onboarding and connectivity scores, not their average (4 + 6 = 10, 4 + 2 = 6 with link errors); 0 for inactive clients. https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_0111/c_understand_client_health_score_and_kpi_metrics.html
  - WAN Link Utilization: the system-generated WAN tag must be assigned manually to the port. https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_0110/t_monitor_and_troubleshoot_the_health_of_your_network.html
  - Auto-resolution 24-hour row:
    - interface errors are now limited to switches and third-party devices (the page has no router error rule);
    - "unexpected reboot" becomes "device reboot";
    - high CPU is limited to switches and routers.

    https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_01001/c_automatic_issue_resolution.html
  - Maintenance mode: reports of total device counts still include devices in maintenance mode. https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_0110/c_understand_network_health_score_and_kpi_metrics.html
  - The reachability text (every minute, three failed pings, 15-minute window) was already right, as QZ-46 confirmed; unchanged.
- `content/enarsi/questions/services/enarsi-4c-sla-multi-verify-commands.yaml` (bank, changed because of the ch44 fix): the explanation of distractor b said `show ip sla application` "lists the operation types and features that the image supports", the claim removed from the chapter. It now says "displays global information about IP SLAs on the device". Answer and options are unchanged. Source: the 9300 26.x IP SLA page above.

## Not changed

- Chapter 45 and `factory/profiles/enarsi.md`: no Review / FIX note or report remark concerns them. QZ-45 found chapter 45 consistent, and no trap in the profile is outdated.
- Quizzes 33, 34, 41-46: no answer depends on a corrected statement. Each relies on facts the chapters now teach:
  - QZ-42 Q08 and Q10: facts added to ch42;
  - QZ-43 Q9: fact added to ch43;
  - QZ-43 already writes `2592000 604800 no-autoconfig`;
  - QZ-44 uses `show ip sla application` only as a distractor, with the page's wording.

## Not confirmed / left as is

- **Ch41 VTY lines.** Line allocation (a session takes any free line whose `transport input` accepts it) is on no fetched Cisco page. Cisco says only that a user can attempt to connect to any line. QZ-41 Q7 and Q10 and the ch41 key point rely on it. Left as is.
- **Ch41 named ACLs on lines.** The 9300 quote "You cannot apply named ACLs to lines" is kept as attributed to that guide. Other pages disagree (Q-enarsi-4a), and the examples use numbered ACLs.
- **Ch42 logging defaults.** `logging monitor` (debugging vs disabled) and the buffer size are given only as Catalyst 9300 values, or not given; no answer depends on them.
- **Ch43 DHCP ping timeout** (2 s vs 500 ms): still not stated.
- **Ch34 EtherChannel.** The 9300 guide allows FHS policies on port channels; the IOS XE router guide says RA guard is not supported on EtherChannels. The chapter frames it as a Catalyst 9300 restriction; not changed.
- **Ch44 ICMP jitter CLI keyword.** Not shown on the fetched page, so the chapter names the operation in prose only.
- **Ch46 client health example.** The onboarding score of 4 is derived from the page's totals (6 and 10 with connectivity 2 and 6).
- **Length.** Chapters 34, 43, 44 and 46 are now about 2,260-2,450 words with tables (no code). They were already near the 2,200 target; the corrections added sentences. The validators do not flag them.
