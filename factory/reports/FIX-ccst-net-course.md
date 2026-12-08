# FIX-ccst-net-course — correction pass, CCST Networking course chapters and quizzes (EN + FR)

Date: 2026-12-08. Scope: `content/ccst-net/course/chapters/*` and `content/ccst-net/quizzes/*`. 32 chapter files (16 chapters × 2 languages) and 3 quiz files changed. Every fix is made in English and French, and code blocks stay identical in both. Ids, objectives, sections, types, difficulty and `status: draft` are unchanged. No file was created or deleted, apart from this report. No bank question or profile was changed.

Checks (run after the last edit):
- `npm run -s content:validate -- --cert ccst-net`: 526 files, 0 problem(s), 0 warning(s); course 16 chapters, 25/25 objectives, 0 problem(s); quizzes 150 questions, 0 problem(s), 0 warning(s).
- `npx tsx factory/check-quiz.ts ccst-net`: 15 quiz files, 0 problem(s), 0 warning(s).
- `npx tsx factory/check-cert.ts ccst-net`: referential OK, course problems 0.

Applied the settled points. No course claim now depends on the alternating green-amber STAT LED meaning. No chapter presents `show interfaces`, `show mac address-table`, `show cdp neighbors` or `show inventory` as user EXEC commands.

## Changed files (one line each, with the source)

- `11-network-models.{en,fr}.md`:
  - The application-layer mapping is now OSI 6–7 per RFC 1122 §1.1.3, with "most courses add 5" as a teaching convention, in both the table and the trap. No quiz or bank answer depends on the difference.
  - Frame diagram: the preamble and SFD columns (sizes unverified) are removed. The preamble is mentioned only as "not counted in the frame size".
  - "18 bytes of header and FCS around 46 to 1,500 bytes of data" is added. ARP 0x0806 is removed (unconfirmed, as in the bank). EtherTypes now cite RFC 894 (0x0800) and RFC 2464 (0x86DD).
  - Protocol numbers 1/6/17 are kept, now verified.
  - Sources: https://www.rfc-editor.org/rfc/rfc1122.html, rfc894, rfc2464, rfc790 (table: 1 ICMP, 6 TCP, 17 UDP), rfc792 ("ICMP = 1"), rfc768 ("protocol 17"), https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6000-series-switches/24048-148.html (1518 bytes including L2 header and FCS; 18 bytes header + FCS; MTU 1500).
- `12-performance-network-types.{en,fr}.md`:
  - Propagation is now "about 5 to 6 ms per 1,000 km; Cisco's delay guide uses about 6 µs per km, after ITU-T G.114". Source: https://www.cisco.com/c/en/us/support/docs/voice/voice-quality/5125-delay-details.html (figure as fetched by QZ-ccst-net-12).
  - The damaged-pair claim is removed: "a gigabit port that came up at 100 Mbit/s: check the negotiated speed".
  - The overhead bullet no longer cites the preamble or interframe gap.
  - The `ping` block now follows the Microsoft Learn sample layout: name target, "Pinging name [ip] with 32 bytes of data:", Reply lines. The unconfirmed "Ping statistics" lines are removed, and the prose is adjusted. Source: https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping
- `13-cloud-services.{en,fr}.md`: multicloud now means providers used side by side "without binding them together", and NIST does not define the term. Hybrid is now "two or more distinct clouds (private, community or public) bound together", in the trap and the key points. Source: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf
- `14-protocols.{en,fr}.md`: the HTTP/3 fallback sentence now cites RFC 9114 §3.1 ("Connectivity problems (e.g., blocking UDP) … clients SHOULD attempt to use TCP-based versions of HTTP"). Source: https://www.rfc-editor.org/rfc/rfc9114.html
- `21-ipv4-addressing.{en,fr}.md`:
  - Outside local = outside global when no outside address is translated.
  - A port-forwarding inside port may differ from the public port.
  - Off-subnet gateway softened: the setting is wrong, the symptom depends on the OS, and proxy ARP can hide it.
  - The two `ipconfig` blocks are introduced as excerpts, with every label confirmed by the FIX-bank reports.
  - Sources: https://www.cisco.com/c/en/us/support/docs/ip/network-address-translation-nat/4606-8.html (as used by QZ-ccst-net-21), https://documentation.meraki.com/SASE_and_SD-WAN/MX/Design_and_Configure/Configuration_Guides/NAT_and_Port_Forwarding/Port_Forwarding_and_NAT_Rules_on_the_MX, https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/blank-default-gateway-configure-static-ip-address
- `22-ipv6-addressing.{en,fr}.md`:
  - RFC 6177 (/48 no longer the single default; /56 suggested for homes) is cited.
  - `3fff::/20` is added as a documentation prefix (RFC 9637, verified: "Address Block: 3fff::/20", reserved from the global unicast space) in the text, the table, the "2 or 3" tip and the key points.
  - The temporary address is now "can be preferred" (RFC 8981).
  - The `ipconfig` block is an excerpt without the unconfirmed IPv4 continuation line under Default Gateway.
  - Sources: https://www.rfc-editor.org/rfc/rfc6177.html, rfc9637, rfc8981, Cisco tech note 213272 (layout, per FIX-ccst-net-bank-addressing).
- `31-cables-media.{en,fr}.md`:
  - Cat 6 at 55 m for 10 Gb/s is now tied to the Catalyst 9200 installation guide, with Cat 6a named for 10GBASE-T at full length.
  - The guide's limit is added: 90 m of solid-core cable plus two patch cords of up to 5 m each.
  - STP is now "a metal shield".
  - The unverified shape claims are removed: "push-pull" (SC), "bayonet twist-lock" (ST) and "bayonet" (BNC).
  - LX/LH on multimode: 550 m only with a mode-conditioning patch cord (bank wording).
  - Bluetooth, cordless phones and wireless cameras are no longer placed in 2.4 GHz. They are now "listed by Meraki among common sources of interference"; microwave ovens and baby monitors stay in 2.4 GHz.
  - "Coated windows" is removed from the cellular section.
  - The 6 GHz wording is now safe under transition mode ("WPA2 not permitted in 6 GHz operation"; transition SSID = WPA2 on 2.4/5 GHz only) and states "Wi-Fi 6 adapter not 6E-capable (2.4 and 5 GHz only)".
  - Sources: Catalyst 9200 HIG (as checked by QZ-ccst-net-31), https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/gigabit-ethernet-gbic-sfp-modules/datasheet-c78-366584.html, https://documentation.meraki.com/Wireless/Operate_and_Maintain/FAQs/Wi-Fi_6E_Frequently_Asked_Questions, https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9100ax-access-points/wpa3-dep-guide-og.html
- `32-endpoints-connectivity.{en,fr}.md`:
  - The full form `ip address` is given, with short forms `ip addr` and `ip a`, in the table, the tip and the key points.
  - The Windows APIPA `ipconfig` block (unconfirmed "Windows IP Configuration" and "Wireless LAN adapter Wi-Fi:" lines) is now a described example.
  - The Linux block keeps only the commands; the values are described in prose, with no invented `inet`/`brd` lines.
  - Source: https://man7.org/linux/man-pages/man8/ip-address.8.html
- `41-device-hardware.{en,fr}.md`:
  - The STAT alternating green-amber row is now "model-specific, read the exact model's guide" (settled rule), in the table and the key points.
  - "Power sourcing equipment" (PSE, unverified) is replaced by "supplies the power … powered device".
  - "Different circuit or PDU" is replaced by the 9200 guide's "two different phases".
  - The order of work is now "typical steps". It no longer claims power-on before patch cords, and it notes that the console cable is connected before power-on (Configuring the Switch page).
  - "Two power circuits" is dropped from the key points.
  - Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9200/hardware/install/b-c9200-hig/configuring_the_switch.html
- `42-routing-switching.{en,fr}.md`:
  - VLAN 1 is now "default VLAN, created at startup, cannot be deleted" (no "every port belongs to it").
  - Access port: "configured … on a Catalyst 9300 the default mode is dynamic auto".
  - The `show ip route` block (layout not seen on a fetched page) is now a described example.
  - `show interfaces status` values are aligned on the errdisable tech-note layout (`full 1000`). The unconfirmed `notconnect`/`a-full` row and the "`trunk` for a trunk" remark are removed.
  - Sources: Catalyst 9300 17.12 Configuring VLANs and Configuring VLAN Trunks pages, https://www.cisco.com/c/en/us/support/docs/lan-switching/spanning-tree-protocol/69980-errdisable-recovery.html
- `51-troubleshooting.{en,fr}.md`:
  - Step 8 now follows the Cisco page: go back to step 4, and document changes so they can be backed out within the maintenance window. The unsupported "undo the change" wording is gone.
  - The troubleshooting approaches are labelled "common practice, not part of Cisco's model".
  - The impact × urgency matrix, whose ranking of the mixed cases had no source, is replaced by a sentence. Only the clear-cut cases are ranked; mixed cases follow the help desk's own rules. Key points adjusted.
  - The TAC case items are kept (supported by the current TAC page). `show tech-support` is kept (Cisco tech note 215914 names "regular show tech-support").
  - Sources: https://www.cisco.com/en/US/docs/internetworking/troubleshooting/guide/tr1901.html, https://www.cisco.com/c/en/us/support/web/tac/technical-services-resource-guide.html, https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9300-series-switches/215914-useful-outputs-from-catalyst-9000-switch.html
- `52-capture-diagnostics.{en,fr}.md`:
  - The display-filter example `tcp.port == 443` (unchecked) is replaced by `tcp`.
  - `/4` and `/6` are "needed only when the target is a name", and `/t` now explains Ctrl+Break (statistics) versus Ctrl+C (quit). Both follow the Learn ping page.
  - The `ping` block follows the Learn sample layout (name target with `[ip]`).
  - The `tracert` block follows the Learn tracert layout, as in the bank: name target, two-line header ending "over a maximum of 30 hops:".
  - The `ipconfig` block is introduced as an excerpt (all labels confirmed).
  - The `ip address` full form is added.
  - Sources: https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping, https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tracert, https://www.wireshark.org/docs/wsug_html_chunked/ChWorkBuildDisplayFilterSection.html
- `53-device-access-show.{en,fr}.md`:
  - `% Ambiguous command` is shown in its full form: "`show con` returns `% Ambiguous command: \"show con\"`", in the text and the key points.
  - The `show privilege` output line and the `Password:` line (unverified) are removed from the enable/disable block.
  - `show interfaces status` is aligned on the bank layout (`full 1000`; the err-disabled and notconnect rows show `auto auto`).
  - The `show ip route` block is now a described example.
  - Console 9600 baud, 8 data bits, no parity, 1 stop bit, no flow control is now verified on the 9200 HIG. SSH 22, Telnet 23 and TACACS+ 49 are verified (RFC 4253 §4.1, RFC 854, RFC 8907).
  - Sources: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9200/hardware/install/b-c9200-hig/configuring_the_switch.html, https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/command_reference/b_1715_9300_cr/using_the_command_line_interface.html, https://www.rfc-editor.org/rfc/rfc4253.html, rfc854, rfc8907
- `61-security-concepts.{en,fr}.md`:
  - "Symmetric for large amounts of data, because it is much faster" now cites NIST SP 800-175B Rev. 1 ("much slower … not used to process large amounts of data").
  - Added: "a digital signature is generated with the private key and verified with the matching public key (FIPS 186-5)".
  - Port values (SSH 22, Telnet 23, TACACS+ 49, RADIUS 1812/1813) are verified in RFC 4253, 854, 8907, 2865 and 2866.
  - Sources: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-175Br1.pdf, https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.186-5.pdf
- `62-wireless-security.{en,fr}.md`:
  - The 6 GHz paragraph and the key point are safe under transition mode: WPA2 is not permitted in 6 GHz operation, and a transition SSID uses WPA2 on 2.4/5 GHz and WPA3 on 6 GHz.
  - The home-router order is now presented as "a common order" (CISA gives none), with the reason the admin password comes first.
  - The 6 GHz ticket row now says the adapter does not support 6 GHz (not Wi-Fi 6E or later).
  - The RADIUS "logs nothing" row no longer lists a wrong shared secret. It now gives a wrong address, blocked UDP 1812, or a router unknown to the server as a RADIUS client (RFC 2865: silently discarded).
  - Sources: Cisco WPA3 Deployment Guide (URL above), https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/WPA3_Encryption_and_Configuration_Guide, https://www.rfc-editor.org/rfc/rfc2865.html, https://www.cisa.gov/news-events/news/home-network-security
- `quizzes/11-network-models.yaml`: Q5 option d's explanation no longer states that the preamble and SFD are 8 bytes. It now says that 1,526 counts 8 bytes too many in the stated range, and the answer is unchanged. Source: the 24048-148 tech note above.
- `quizzes/42-routing-switching.yaml`: in the AP-trunk question, option d and its explanation no longer claim "the VLAN of every port by default". They now say "VLAN 1, the default VLAN" and give the reason an access port carries one VLAN only. The answer is unchanged. Source: Catalyst 9300 Configuring VLANs page.
- `quizzes/62-wireless-security.yaml`:
  - Q3: the stem now says the adapter's data sheet lists Wi-Fi 6 but not Wi-Fi 6E. Option c, the explanation and the option b explanation are aligned with Meraki ("6 GHz … made available to devices that support Wi-Fi 6E") and "WPA2 is not permitted in 6 GHz operation". The answer is unchanged.
  - Q6: the stem now says the router's quick-start guide asks for the administrator password to be changed before any other setting, so the order admin → Wi-Fi follows from the stem. The explanation is aligned and the answer is unchanged.

## Not confirmed / left as is

- **Preamble.** No official Cisco page with the preamble or SFD sizes was found (only Cisco Community posts). The chapter now names the preamble without a size or purpose.
- **Windows `ping` header case.** The Learn sample prints "pinging" in lowercase and indents the lines. The chapters keep the usual "Pinging", like the bank.
- **`show interfaces status` Type value.** `10/100/1000BaseTX` was not seen for a 1G port on a fetched page (the bank keeps the same value). No text depends on it.
- **`show ip route` layout.** It is no longer in the course. The codes C/L/S/S* and the "Gateway of last resort" wording are kept in prose as Cisco's standard terms. Two fetches of the IOS XE PI command reference did not reach the `show ip route` entry. The bank question `ccstnet-5b-show-ip-route-default` still shows a full routing-table exhibit. It is outside this task's scope, and the FIX-ccst-net-bank-diagnostics report lists it as checked. A bank reviewer may want to recheck its layout.
- **Kept from earlier reports, not refetched:** the 6 µs/km figure (QZ-12), the Cat 6 = 55 m and 90 m + 2 × 5 m rule (QZ-31, Catalyst 9200 HIG), Cat 6a = 100 m at 10 Gb/s, the 9200 "two different phases" PSU wording (QZ-41), outside local = outside global (QZ-21, tech note 4606), and the Meraki port-forwarding public/local port mapping (QZ-21).
- **From standard knowledge (no fetched page):**
  - geostationary altitude of about 36,000 km;
  - about 940 Mbit/s for a single TCP stream on gigabit Ethernet (the iperf3 sample);
  - macOS `ping` running until Ctrl+C;
  - `nmcli device wifi list`;
  - the meaning of "Destination host unreachable";
  - WPA2 passphrase of 8–63 characters;
  - the Cisco three-tier campus vocabulary.

  None of these decides a quiz answer.
- **"Port map".** It is kept as a plain term next to Cisco's "physical and logical maps", which the chapter already names.
- **Cisco Prime Infrastructure.** The chapters do not name it (retired). Catalyst Center is the NMS example.
- **French terms not checked on a fr-fr Cisco page:** « transceiver », « logement », « cache », « orange » for amber, « appareil alimenté (powered device) », « cordon de conditionnement de mode » (same as the bank), « Ctrl+Pause » for Ctrl+Break, and « serveur de rebond (jump host) ». The shared glossary has "jump box" → « jumpbox » as unconfirmed, and I did not settle it. « calibre » does not appear in chapter 41.
- **Length.** All English chapters are ≤ 2,200 words. The French files of chapters 12 (2,359) and 52 (2,209) are over 2,200 by raw `wc -w`, as before this pass. The validator reports 0 problems.
- **Process.** One read-only `git status` was run to list the changed files. No other git command was used.
