# C-clcor-3 — COURSE, CLCOR (350-801 v2.0), English only (2026-12-23)

Files written in `content/clcor/course/chapters/`: `18-network-services.en.md` (1.5.1 to 1.5.5), `21-deploying-endpoints.en.md` (2.1.1 to 2.1.3), `22-activation-codes-webex-app.en.md` (2.1.4, 2.1.5), `23-sip-calls.en.md` (2.2.1). `wc -w`: 2,160, 2,095, 2,021 and 2,195 (limit 2,200). `npx tsx factory/check-cert.ts clcor` on the four chapters: 0 problem.

Figures of the exhibits, worked out by hand: pool of 254 - 20 = 234 addresses; SRV weights 60 and 40; 200 OK at 10:15:06.000, repeated after 0.5 s and 1 s, BYE at 10:15:38.000 (64 × 0.5 s = 32 s).

## Rule slips and access

- **Four times**, a www.cisco.com WebFetch was sent in the same message as a shell command: 8800 administration guide chapter_01101 (status messages), BAT guide chapter_01011 (resets), note 226237 (DHCP server), SIP Line Messaging Guide 11.5 chapter_00. All the others were alone. No `curl` on www.cisco.com, no git, no sub-agent.
- No refusal (401, 403, 429) met. No instruction addressed to an AI seen. No page saved in the repository.
- The SIP Line Messaging Guide 11.5 address opens a landing page without content: not used.

## Sources (read 2026-12-23)

WebFetch returns extracts: check a quote before copying it. "Search extract" = seen in a search result only.

`SG/` = https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_ ; `BAT/` = https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/bat/15/cucm_b_bulk-administration-guide-15/cucm_b_bulk-administration-guide-1251su2_ ; `CB/` = https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/ ; `P88/` = https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cuipph/8800-series/english/adminguide/P881_BK_C136782F_00_cisco-ip-phone-8800_series/P881_BK_C136782F_00_cisco-ip-phone-8811-8841_ ; `SD/` = https://www.cisco.com/c/en/us/support/docs/unified-communications/ ; `WX/` = https://help.webex.com/en-us/article/

| Chapter | Subject | Source |
| --- | --- | --- |
| 18 | TFTP, option 150 | `SG/chapter_011111.html`; RFC 5859 |
| 18 | Phone start, voice VLAN, status messages | `P88/chapter_01.html`, `chapter_01110.html`, `chapter_01101.html` |
| 18 | LLDP, LLDP-MED, power | https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/int_hw/b_1712_int_and_hw_9300_cg/configuring_lldp__lldp_med__and_wired_location_service.html |
| 18 | DHCP server | Cisco support note 226237 |
| 18 | DNS of the cluster | `SD/unified-communications-manager-im-presence-service/217581-troubleshoot-im-p-inter-clustering-issue.html` |
| 18 | `_cisco-uds`, `_collab-edge` | https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/expressway/config_guide/X15-2/mra/exwy_b_mra-deployment-guide-x152/exwy_m_requirements-for-mra.html ; `WX/nj8v6wg` |
| 18 | SRV; CUBE lookup | RFC 2782; `CB/configure-and-troubleshoot-dns-lookup-on-cube.html` |
| 18 | Trunk status reasons | `SD/unified-communications-manager-callmanager/213718-calls-through-session-initiation-protoco.html` |
| 18 | NTP | `SD/unified-communications-manager-callmanager/215537-network-time-protocol-ntp-on-cucm.html`; note 118718-technote-cucm-00; `SG/chapter_0111.html` (phones); RFC 5905 |
| 18 | LDAP | `SG/chapter_011011.html`; note 215437-configure-cucm-for-secure-ldap-directory; https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/service-overview-and-network-port-requirements (ports) |
| 18, 22 | Webex devices: start, time | `WX/b2exve`, `WX/WBX000023772` |
| 21 | Manual, autoregistration, self-provisioning, templates | `SG/chapter_011101.html`, `chapter_0100001.html`, `chapter_0100010.html`, `chapter_011010.html`; note 214233-configure-self-provisioning-feature-on-c |
| 21 | BAT, TAPS, resets | `BAT/chapter_01.html`, `chapter_011.html`, `chapter_0110.html`, `chapter_01011.html`, `chapter_01001011.html`; `chapter_0111.html` (updates, search extract) |
| 21 | Control Hub | `WX/n9r1aac` |
| 22 | Codes on Unified CM and MRA | `SG/chapter_0100000.html`; https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/expressway/config_guide/X15-0/mra/exwy_b_mra-deployment-guide-x150/exwy_m_provisioning-mra-devices.html |
| 22 | Codes for Webex Calling, service choice | `WX/ndb7w0db`, `WX/xbxgb3` |
| 22 | Webex App | `WX/nj8v6wg`, `WX/r75fdv`, `WX/pir9ch`, `WX/nw5p67g` |
| 23 | Messages, responses, timers | RFC 3261, 3262 (PRACK), 3326 (Reason), 3398 (Q.850), 3665 (call flows), 7989 (Session-ID) |
| 23 | CUBE | `CB/m_voi-cube-session-id.html`, `CB/m_voip-trace-for-cube.html`; `SD/unified-border-element/215208-configure-debug-collection-for-unified-b.html` |
| 23 | Control Hub call legs | https://help.webex.com/article/frj1efb (search extract) |

## Doubts (no question may depend on these)

1. **Option 150 against option 66.** RFC 5859 says that 150 should win. `WX/xbxgb3` gives the default sequence 66, 160, 159, 150 for PhoneOS phones. `SG/` recommends 150 and gives no order. The chapter gives none.
2. **LDAPS port.** Cisco's example uses 636 for synchronization and 3269 for authentication. The chapter accepts both. A stem must give the port that the directory listens on.
3. **LDAP server not reachable.** The pages read don't say what Unified CM does. Don't test it.
4. **CDP and LLDP together.** The phone guide says that the switch locks to the first protocol that carried a power request; the switch guide asks to disable LLDP where CDP negotiates power. Don't test which one wins.
5. **`_cisco-uds`.** The Expressway guide says that it is no longer required for MRA itself since X12.5, but still for clients inside. The rule "never resolvable from outside" stays. A sample in `WX/nj8v6wg` shows the SRV name as its own target: don't copy it.
6. **Stratum on the publisher.** The note says less than 4 "for optimal performance". It is advice, not a limit.
7. **`utils network host`.** The PTR diagnosis is built from the sample of note 217581. No output is shown in the chapter.
8. **Self-provisioning authentication.** The guide allows no authentication, a PIN or password, or a common code; the note speaks of a PIN as if it were always needed. The stem must state the setting. "Service on the publisher only" comes from the note: not in the chapter.
9. **Symptom tables of chapters 21 and 22** come from the documented prerequisites, not from a Cisco table of symptoms. Examples: calling search space of the temporary line, no free number left, missing `TCT` device. A question must show the setting that decides.
10. **A wrong or expired activation code.** The message on the phone isn't documented in the pages read. The lifetimes (168 hours on Unified CM; 30 and 7 days in Webex) are left out on purpose: don't test them.
11. **Workspace row of the CSV file.** `WX/n9r1aac` says "phone number or extension" in one place and "phone number is mandatory" in another. Don't test it. The empty fields of a user row are clear.
12. **Limit of phones for autoregistration.** The guide gives a figure: a sizing figure, left out.
13. **Two tools seen in search extracts only**: Session Trace in RTMT (chapter 36 owns it) and the call legs in the troubleshooting view of Control Hub.
14. **Two dialogs through Unified CM.** The word "B2BUA" for Unified CM was seen only in an old guide: the chapters say "two dialogs", like chapter 11.
15. **The 32-second drop.** The timer is in RFC 3261. The causes given (firewall, NAT, wrong route) are usual ones: the stem must show the lost ACK.
16. **403 for a caller that isn't trusted** and **480 for a phone that isn't registered** are typical uses. The RFC gives only the general meaning, and a product can choose another code. Show the response in the exhibit.

## Notes for other chapters

- 26: the status messages of the phone before registration are in 18; 26 starts at the REGISTER.
- 24: `183` with SDP and `488` are only named in 23.
- 36: Session Trace is only named in 23.
- 43: SRV on CUBE is explained in 18 (lookup only); redundancy and OPTIONS stay in 43.
- 310: 18 stops at name, port, TLS and account.

## Chapter to complete / correct

None known.
