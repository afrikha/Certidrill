# C-wlcor-5 — course chapters 44, 45, 46 and 47 (350-101 WLCOR v1.0), English only

Date: 2026-12-23. Files in `content/wlcor/course/chapters/`:

| Chapter | Objectives | Words (`wc -w`) |
|---|---|---|
| `44-ap-modes.en.md` | 4.3.1 | 2144 |
| `45-wlan-access.en.md` | 4.4.1 | 2143 |
| `46-policies-wlc-dashboard.en.md` | 4.5.1, 4.5.2 | 2056 |
| `47-policies-ise-mdm.en.md` | 4.5.4, 4.5.6 | 2054 |

Check: `check-cert.ts wlcor` with the four ids → referential OK, 0 problems in these chapters. `content:validate --course --chapters …` → 0 problems.

## Sources read (2026-12-23)

`www.cisco.com` was read with WebFetch, which returns extracts and paraphrases: **check the wording before quoting**. `CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; `MW/` = `https://documentation.meraki.com/Wireless/`.

- **44**: `CG/m-sniffer-cg.html` (AP modes, FlexConnect), `CG/m_mesh_ewlc.html` (characters 0 to 200,000), `CG/m_manage_rogue.html`; `SD/217057-configure-access-point-in-sniffer-mode-o.html`; `SD/215100-join-mesh-aps-to-catalyst-9800-wireless.html`; `https://www.cisco.com/c/en/us/td/docs/wireless/access_point/technical-reference/global-use-ap-dg.html`; `https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9164-series-access-points/catalyst-9166i-9164i-dg.html`; 17.9 guide, `m_access_points_survey_mode.html`; `MW/Operate_and_Maintain/How_Tos/Features_and_Integrations/916X_Management_Mode_Checklist_and_Troubleshooting`
- **45**: `CG/m_wlan_9800.html`, `CG/m_wlan_security_9800.html`, `CG/m_wpa3.html`, `CG/m_6-ghz_band_operations.html`; `SD/213911-understand-catalyst-9800-wireless-contro.html`; `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html` (characters 0 to 285,000); `MW/Design_and_Configure/Configuration_Guides/Access_Control`, `…/Client_Addressing_and_Bridging/SSID_Modes_for_Client_IP_Assignment`, `…/NAT_Mode_with_Meraki_DHCP`, `…/Encryption_and_Authentication/WPA3_Encryption_and_Configuration_Guide`; `MW/Operate_and_Maintain/How_Tos/Features_and_Integrations/SSID_Availability`; `MW/Operate_and_Maintain/User_Guides/Radio_Settings/RF_Profiles` and `…/Band_Steering`; Meraki Campus LAN best practices (15 SSIDs)
- **46**: `CG/m_native_profile_ewlc.html`, `CG/m_conf_ipv4_acl_ewlc.html`, `CG/m_ip_theft.html`, `CG/m_deny_wireless_client_session_estbl.html`, `CG/m_config_model.html`; `SD/215441-configure-qos-rate-limiting-on-catalyst.html` (order of priority); best practices (above); `https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/Creating_and_Applying_Group_Policies` and `…/Blocking_and_Allowing_Clients`; `MW/Design_and_Configure/Configuration_Guides/Group_Policies_and_Block_Lists/Applying_Policies_by_Device_Type`; `MW/Operate_and_Maintain/How_Tos/Firewall_and_Traffic_Shaping/Wireless_Client_Isolation` and `…/'Deny_Local_LAN'_settings_in_Cisco_Meraki_MR_firewall`
- **47**: `CG/m_dACL.html`, `CG/m_wlan_security_9800.html` (AAA override, VLAN fallback); `SD/221941-configure-troubleshoot-downloadable-ac.html`; `SD/213970-catalyst-9800-wireless-controllers-commo.html` (missing ACL or VLAN); `https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wlan-security/217043-configure-dynamic-vlan-assignment-with-c.html`; ISE 3.5 guide, `https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_secure_wired_access.html` (MDM section); `https://www.cisco.com/c/en/us/td/docs/security/ise/UEM-MDM-Server-Integration/b_MDM_UEM_Servers_CiscoISE/chapter.html`; `MW/Design_and_Configure/Deployment_Guides/MAC-Based_Access_Control_Using_Microsoft_NPS_-_MR_Access_Points/Configuring_RADIUS_Authentication_with_WPA2-Enterprise` (attributes that name a group policy); `MW/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/Change_of_Authorization_with_RADIUS_(CoA)_on_MR_Access_Points`; Intune: `https://learn.microsoft.com/en-us/intune/device-configuration/templates/configure-wifi`, `…/templates/ref-wifi-settings-apple`, `https://learn.microsoft.com/en-us/intune/device-security/integrate-network-access-control`, `…/compliance/configure-noncompliance-actions`

These URLs can serve as `references` in `course.yaml` (not edited).

Seen only in a search extract, page not opened at that place:
- `ap name <name> mode bridge` (command reference) and `ap name <name> mode clear` (a 17.x guide). The 17.18 guide confirms "Clear" as the way back to client service, and note 215100 gives `capwap ap mode bridge` on the access point.

From the architect's report, not reopened: AP mode feature matrix (bridge mode limited to some models).

## Doubts (question writers: don't rest a question on these)

1. **Reboot between local mode and FlexConnect.** The 17.18 guide says that no reboot is needed; note 217043 says that the access point "reboots into FlexConnect mode". Safe: the tag change makes it leave and join again.
2. **Sniffer command.** Note 217057: `ap name X dot11 5ghz slot 1 sniff 36 <address>`. The 17.18 guide also shows `ap name X sniff dot11a …`. No question on the exact word order. The guide says that only the primary channel is captured, while the note sets a channel width: not in the chapter, don't test it.
3. **Clients when a FlexConnect access point finds its controller again.** An extract says that all clients are disassociated; I couldn't confirm it in the rest of the page. Left out.
4. **Standalone mode and SAE.** The guide lists open, shared, WPA-PSK and WPA2-PSK for new clients. It says nothing on WPA3-SAE.
5. **WPA2 + WPA3 on one WLAN in 6 GHz, on the controller.** The `show wlan` output asks to *disable WPA2*; no page read says in words what a mixed WLAN does in 6 GHz. The chapter recommends two WLANs. The dashboard is clear: transition mode = WPA2 in 2.4 and 5 GHz, WPA3 in 6 GHz.
6. **Default of the SSID broadcast on the 9800.** Best practices: enabled by default; the GUI procedure of the WLAN chapter: disabled by default. No default in the chapter.
7. **WLAN ID range.** The WLAN chapter gives 1 to 512 in a command and 4,096 WLANs elsewhere. Not in the chapter.
8. **VLAN from ISE that is missing on a FlexConnect access point.** Excluded, switched centrally, or fallback, depending on *VLAN central switching* and `aaa-override vlan fallback`. A question must state both settings. The chapter only says to declare the VLAN in the flex profile.
9. **Order of priority on the 9800.** AAA override, local policy, configured, default: the source is a **QoS** note. The guides say separately that AAA wins over local policies and policy profile settings. Nothing was found on a policy profile ACL against an ACL from ISE.
10. **Priority of group policies on the dashboard.** The campus guide puts a policy set on the client's page above a RADIUS one (for traffic shaping); the block/allow page says that RADIUS bandwidth attributes are considered first; the VLAN page says that a device type policy replaces the VLAN of the SSID or user. No question on RADIUS against manual or device type policy.
11. **Meraki idle timeout.** The page says "300 seconds (5 hours)": a mistake on the page. Not in the chapter.
12. **Numbers `10`** before `class` and `activate` in the policy map of chapter 46: the page shows placeholders (`class-num`, `action-index`). My values. The guide gives no command to enable the device classifier; the chapter only says that it must be enabled.
13. **Calendar profile.** The guide doesn't say what happens to clients already connected, nor whether the SSID stays visible.
14. **`show wireless client … detail`** in chapter 47: the three blocks and field names come from note 221941; the values and the VLAN line under *Server Policies* are mine.
15. **MDM polling**: 240 minutes by default, 15 to 1,440, 0 disables it.

Prompt of the VLAN sub-mode in the flex profile (`config-wireless-flex-profile-vlan`): written from knowledge, the extracts show the parent prompt.

## Access

- **Rule slip, twice:** two `www.cisco.com` WebFetches went out with a shell command in the same message (`CG/m_wlan_9800.html` for the `show wlan` output, with a `curl` to documentation.meraki.com; `CG/m_native_profile_ewlc.html` for the prompts, with a local `ls` and `grep`). Every other one was alone. No `curl` on that site.
- `CG/m_access_points_survey_mode.html` answers 404 (the 17.9 page was read instead). No page refused access or addressed an instruction to an AI.
- No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

None known.
