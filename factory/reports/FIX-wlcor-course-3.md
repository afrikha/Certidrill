# FIX-wlcor-course-3 — correction pass, chapters 31, 32, 33 and their quizzes (350-101 WLCOR v1.0), 2026-12-23

`check-cert.ts wlcor`, `check-quiz.ts wlcor` and `content:validate -- --cert wlcor`: 0 problems, 0 warnings. No bank question changed: no correction makes one wrong.
Words (`wc -w`): 31 2,110 → 2,353; 32 2,057 → 2,319; 33 2,184 → 2,449. All three are above the 2,200 words of the guide. The additions are facts that a bank or quiz question uses; some sentences were shortened or removed to compensate.

Short names: CG = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; BP = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html`; C93 = `https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/`; MK = `https://documentation.meraki.com/`.

## Changed files

| File | Change | Source |
|---|---|---|
| `chapters/31` | Local mode: `link-encryption` for the data tunnel; conditions for a controller on the site | CG`m_data_dtls.html`; `https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-campus-lan-wlan-design-guide.html` |
| | Fabric: access points join in local mode; fabric profile; order of the events for access point, client and roaming; the controller registers the MAC address, the edge node the IP address | `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/220427-implement-software-defined-access-for-wi.html` |
| | Mesh, 9800: same bridge group name on different channels for two roots; strict match; backhaul client access; where Ethernet bridging is enabled and where its traffic exits | CG`m_mesh_ewlc.html` |
| | Mesh, dashboard: preferred gateway (one hop), static address = gateway, three strong neighbors | MK`Wireless/Design_and_Configure/Architecture_and_Best_Practices/Wireless_Mesh_Networking`; MK`Wireless/Design_and_Configure/Deployment_Guides/Mesh_Deployment_Guide` |
| | Cloud: Campus Gateway (RADIUS for tunneled SSIDs only, under 20 ms, SSIDs no longer broadcast without it); NAT mode SSID during a loss of the cloud | MK`Wireless/Design_and_Configure/Deployment_Guides/Campus_Gateway_Deployment_Guide`; MK`Platform_Management/Dashboard_Administration/Troubleshooting_and_Support/Troubleshooting/Behavior_during_Connection_Loss_to_Cisco_Meraki_Cloud` |
| `chapters/32` | **Corrected:** the sentence on a redundancy link through a switch is replaced (direct link, copper up to 30 m, fiber beyond, or a dedicated Layer 2 network) | BP |
| | **Corrected:** above 30 W, Meraki asks for CDP *and* LLDP, not LLDP alone | MK`Wireless/Operate_and_Maintain/User_Guides/Monitoring_and_Reporting/Low_Power_Mode` |
| | RJ-45 or SFP redundancy port, never both | CG`m_vewlc_high_availability.html`; BP |
| | One port channel for each controller of a pair | `https://www.cisco.com/c/dam/en/us/td/docs/wireless/controller/9800/17-6/deployment-guide/c9800-ha-sso-deployment-guide-rel-17-6.pdf` |
| | Same VLAN settings on all members; why `src-mac` overloads one link | C93`lyr2/b_1712_lyr2_9300_cg/configuring_etherchannels.html`; BP |
| | 9800-CL: promiscuous mode and forged transmits. Layer 2 client VLANs must exist on the controller | BP |
| | `power inline static`; Perpetual PoE | C93`int_hw/b_1712_int_and_hw_9300_cg/configuring_poe.html`; C93`int_hw/b_1712_int_and_hw_9300_cg/configuring_perpetual_poe_and_fast_poe.html` |
| | MR57 power modes; edge port protections; Campus Gateway VLAN list, UDP 16674 and 16675, split links | MK`Wireless/Product_Information/Overviews_and_Datasheets/MR57_Dual_Uplink%2C_PoE_Redundancy%2C_and_High_Availability`; MK`…/Meraki_Wireless_for_Enterprise_Best_Practices_-_Architecture`; Campus Gateway deployment and design guides |
| `chapters/33` | **Corrected:** NETCONF accepts named AAA method lists since 17.9.1 (table and key point; agrees with chapter 72) | `https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/m_1718_prog_yang_netconf.html` |
| | **Corrected:** Telnet isn't supported on Wave 2, 802.11ax and 802.11be access points | CG`m_enabling_ap_console.html` |
| | **Corrected:** login IP ranges have two options (dashboard and API, or API only); OAuth 2.0; shortest idle timeout | MK`Platform_Management/Dashboard_Administration/Design_and_Configure/Organizations_and_Networks/Organization_Settings` |
| | Temporary and persistent certificate, smart card login | CG`m_web_admin_settings.html` |
| | `ip http access-class ipv4`, 403 response, no effect on web authentication | `https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/ios-xe-17/221107-filter-traffic-destined-to-cisco-ios-xe.html` |
| | Moving the wireless management interface when an RMI exists | CG`m_config-wmi.html` |
| | `local group` order | `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/214490-configure-radius-and-tacacs-for-gui-and.html` |
| | SNMPv3 users missing from the file; TACACS+ sourced from the service port | BP |
| | Status page disabled: factory reset | MK`Platform_Management/Dashboard_Administration/Troubleshooting_and_Support/Troubleshooting/Using_the_Cisco_Meraki_Device_Local_Status_Page` |
| | SAML: first matching role only, new fingerprint, no API and no e-mail, last local administrator, SP-initiated SAML; who can unlock an account | SAML, SP-initiated SAML and administrator pages of MK`Platform_Management/Dashboard_Administration/Operate_and_Maintain/Managing_Dashboard_Access/` |
| `quizzes/32` | Question 09: the fault now says that the port runs only CDP; the explanation names Meraki's guide | Low Power Mode page above |
| `quizzes/33` | Question 04: the need for the same key is now sourced (a type 6 password must match the master key of the device); reference added | `https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-12/configuration_guide/sec/b_1712_sec_9500_cg/controlling_switch_access_with_passwords_and_privilege_levels.html` |
| | Question 08: the rule for counting VTY lines is in the stem | Fact given in the stem |
| | Question 10: explanation reworded; the answer is the same for both readings of "first attribute matched" | SAML page above |

`quizzes/31`: read again, no change needed. `factory/profiles/wlcor.md`: nothing outdated for these chapters.

## Not confirmed / left as is

- **Redundancy link through a switch.** BP asks for a different switch from the one of the RMI links. The 17.6 SSO guide asks for the same stack member as the uplinks in two topologies, and for a back-to-back link in the topology with split links. The chapter no longer says which switch to use.
- **Spare root of a mesh.** Same channel in the 17.1 guide only; not added. "In the same VLAN" (roots) rests on the same-subnet advice of the 17.1 guide: I didn't see it in the extracts of the 17.18 page.
- **Ethernet bridging.** The 17.18 page says "every parent" and also "all the MAPs in that sector". The chapter names the access point, its parents and the root, without saying that the others don't need it.
- **Backhaul client access.** The text of the 17.18 page says "disabled by default", and a sample output of the same page shows it enabled for `default-mesh-profile`. The chapter follows the text.
- **Default of the data encryption.** Not written in words on the page; the sample output shows it disabled.
- **Quiz 33, question 02.** The configuration model describes "an username, password and a secret for privileged AP management". No 9800 page read describes the prompt on the access point itself.
- **`ip vrf forwarding Mgmt-intf` in the server group.** I didn't see the command in my extracts of BP, which mention a source-interface example. It rests on the reading of Q-wlcor-3c.
- **1 Gbps limit with a power injector** (note 215467): the note says it for injectors in general, without a list of models. Not added; no question uses it.
- **Adjusted ease and its 20 % bonus:** 17.1 guide only, and the rule is in the stem of the question. Not added.
- Meraki facts were checked on the text copies that the earlier tasks downloaded the same day.

## Priority for the human review

1. Chapter 33, table line on NETCONF and the SAML list.
2. Chapter 32, redundancy port and the paragraph on the Campus Gateway.
3. Chapter 31, "Order of the events" in the fabric.

## Access

- **One slip:** two `www.cisco.com` WebFetch calls (BP and `m_vewlc_high_availability.html`) went out in the same message. All the others were alone, and there was no `curl` on that site.
- No refusal, no instruction addressed to an AI seen. No git, no sub-agent, no page saved in the repository.
