# FIX-wlcor-course-4a — correction pass, chapters 41 to 44 and their quizzes (350-101 WLCOR v1.0), 2026-12-23

`check-cert.ts wlcor`, `check-quiz.ts wlcor` and `content:validate -- --cert wlcor`: 0 problems, 0 warnings. No bank question changed: no correction makes one wrong.
Words (`wc -w`): 41 2,153 → 2,274; 42 2,176 → 2,247; 43 2,122 → 2,326; 44 2,144 → 2,271. All four are above the 2,200 words of the guide: the additions are facts that a bank or quiz question uses, and some sentences were shortened to compensate.

Short names: CG = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; SD = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; BP = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html`; MO = `https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Organizations_and_Networks/`; MW = `https://documentation.meraki.com/Wireless/Operate_and_Maintain/`.

## Changed files

| File | Change | Source |
|---|---|---|
| `chapters/41` | Policy profile without a VLAN (VLAN ID 1 = management VLAN; name `default` = VLAN 1); client VLANs that need an address on the controller; slow roam between two policy profiles; content of saved tags comes from the new controller, after static, location and filter | BP |
| | Same countries in the same order in an RF group | CG`m_countries_and_regulations.html` |
| | `show ap tag sources`, `show ap filters active` | CG`m_config_model.html` |
| `chapters/42` | A service provider can clone an organization (no network, device or licence); Configuration Sync | MO`Cloning_Networks_and_Organizations_in_Dashboard` |
| | An existing network loses its configuration when it is bound; access control among the overrides | MO`Managing_Multiple_Networks_with_Configuration_Templates` |
| | Device tags are case sensitive | MW`How_Tos/Features_and_Integrations/SSID_Availability` |
| `chapters/43` | Internal DHCP server without option 43 | CG`m_dhcp_wlan_9800.html` |
| | `priming-override` off by default; failover priority 1 to 4 | CG`m_set_ap_priority.html` |
| | Claimed global-use access point: conditions to stay in Meraki mode; its country must be in the AP join profile | `https://www.cisco.com/c/en/us/td/docs/wireless/access_point/technical-reference/global-use-ap-dg.html` |
| | `show ap uptime`; access points of one WNCD process | SD`218396-troubleshoot-catalyst-9800-ap-join-or-di.html` |
| | LSC and `allow-mic-ap` | CG`m_locally_significant_certificates.html` |
| | `no wireless management trustpoint`; trustpool policy for expired certificates | `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/config-guide/trustpoints/b-configuring-trustpoints-on-cisco-catalyst-9800-series-controllers/m-troubleshoot-common-issues-for-certificate-configuration.html` |
| | Format of the MAC address: without separators on the command line, other formats in later releases | SD`213916-catalyst-9800-wireless-controllers-ap-au.html` |
| | The clock is no longer listed as a cause of a DTLS failure: no page describes this symptom | Pipeline note |
| `chapters/44` | **Corrected:** `ap name … mode clear` replaced by the AP mode value **Clear**; local accounts and RADIUS group in the flex profile; exit of Flex+Bridge traffic at the root | CG`m-sniffer-cg.html` |
| | Handshake: the client can also connect again during the capture | SD`217057-configure-access-point-in-sniffer-mode-o.html` |
| | Containment limited to monitor mode access points | CG`m_manage_rogue.html` |
| | Air Marshal scanning on a dual-radio access point | MW`User_Guides/Monitoring_and_Reporting/Air_Marshal` |
| | `ap-type capwap` ends the survey state | `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-9/config-guide/b_wl_17_9_cg/m_access_points_survey_mode.html` |
| | Meshing disabled before a migration to the controller | MW`How_Tos/Features_and_Integrations/916X_Management_Mode_Checklist_and_Troubleshooting` |
| | The exam trap on bridge mode no longer depends on separators | CG`m_mesh_ewlc.html`; note 213916 above |
| `quizzes/43` | 04: option d names the setting **AP Fallback to Primary** instead of `no capwap fallback` | BP |
| | 09: explanation b no longer says that a claimed access point stays with the dashboard (a DNS name leads to the controller here) | Global-use guide above |
| | 10: option b is now the radio MAC address, so nothing depends on the format | Note 213916 above |
| `quizzes/44` | 05, 08, 09: value **Clear** instead of `mode clear`; the exhibit of 09 lists the modes instead of commands | CG`m-sniffer-cg.html` |

`quizzes/41` and `quizzes/42`: read again, no change needed. Chapters 41 and 43 now teach the commands and rules that quizzes 41 and 43 use. `factory/profiles/wlcor.md`: nothing outdated for these chapters.

## Not confirmed / left as is

- **`mode clear` on the command line.** The 17.18 guide says "use clear in AP mode" without a command. `ap name … mode bridge` is in the command reference, seen in a search extract.
- **Local mode to FlexConnect: reboot or not.** The guide says no, note 213945 says yes. The chapter quotes the guide and only relies on the new join.
- **Backhaul client access.** The mesh page says "disabled by default", and a sample output of the same page shows it enabled. The chapter follows the text, like chapter 31.
- **MAC address with separators.** Note 213916 accepts any format in later releases (no release number); the 17.18 mesh page says that the authorization fails. The chapters give the format that always works.
- **What an AP filter matches.** The 17.18 page speaks of Ethernet MAC addresses in its summary and of names in the procedure. The chapter keeps the name.
- **Local authentication: 128 kbps and 100 ms.** On the 17.18 page, not added: no question uses it.
- **Migration refused by meshing.** The message is in the CW916x checklist; the chapter states it for the dashboard in general.
- **Wireless client VLAN persistence** (17.3), an exception to the slow roam: not added; the chapter says "by default".

## Priority for the human review

1. Chapter 43, "When the access point doesn't join" (most of the new text).
2. Chapter 41, the three consequences under the table of profiles.
3. Chapter 44, return from monitor or sniffer mode, and quiz 44, question 09.

## Access

- **One slip on www.cisco.com**: the WebFetch of `m_mesh_ewlc.html` (second part) went out with a local search in the same message. Every other one was alone. No `curl` on that site.
- WebFetch returns extracts, and long pages were read in part. Meraki pages were read with `curl`, in the private scratch folder.
- No refusal, no instruction addressed to an AI seen. No git, no sub-agent, no page saved in the repository.
