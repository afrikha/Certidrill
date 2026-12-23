# Q-wlcor-3c — 35 questions, domain `implementation` (350-101 WLCOR v1.0), English only

Date: 2026-12-23. Files: `content/wlcor/questions/implementation/wlcor-3c-*.yaml`.

| Objective | Questions |
|---|---|
| 3.3.1 access points | 9 |
| 3.3.2 controller | 15 |
| 3.3.3 dashboard | 11 |

- Types: single 26, multi 6, dragdrop 2, ordering 1. Difficulty: 9 easy, 17 medium, 9 hard. 13 questions have an exhibit.
- Correct positions of the `single` questions: a 7, b 6, c 7, d 6. The correct answer is the longest option in 7 of 26.
- Check: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-3c-` → 35 files, 0 problem(s).

## Sources read (2026-12-23)

`www.cisco.com`, with WebFetch (extracts and paraphrases, not the raw page: check the wording before quoting):

- 17.18 configuration guide: `m_config-wmi.html`, `m_web_admin_settings.html`, `m_enabling_ap_console.html` (first 200,000 of 231,155 characters)
- `c9800-best-practices.html` (first 200,000 of 324,861 characters)
- Configuration model, `m_configuring-profiles.html`
- Notes 214490 (RADIUS and TACACS+ for GUI and CLI), 221144 (HTTP server FAQ, with the 9800 answers), 221107 (access list for the web interface), 221056 (AP join, not cited)

`documentation.meraki.com`:

- Copies that C-wlcor-4 downloaded today with `curl`, read in full: administrators, SAML, organization settings, local status page (three pages), alternate management interface, two-factor authentication, login options, static address, upstream firewall rules.
- Downloaded for this task: SAML login history events, SP-initiated SAML, login attempts, support access.

## Doubts

1. **Console speed of an old access point.** The best practices guide says that access points that joined before 17.12.1 keep 9600 bit/s. The question adds that nobody has changed or reset AP1.
2. **TACACS+ through the service port.** The guide shows `ip vrf forwarding` in the server group, and as another method the global `ip tacacs source-interface … vrf Mgmt-intf`. The question offers only the first one. Its extract writes `Mgmt-int` in one place, a typing error.
3. **`local group X`.** The page says that local users are checked first. It doesn't say what happens to a wrong password of a user who exists locally: the question doesn't mention that case.
4. **403 response.** Note 221107 explains it for IOS XE in general; note 221144 recommends the same access list for the 9800.
5. **Status page after a factory reset.** Some Wi-Fi 6 and later access points broadcast no default SSID when they have no address. The question stops at the reset, which is the documented step.
6. **AMI on a mesh repeater.** Not supported, but the RADIUS traffic of a repeater can use the gateway's interface from MR 32.1: the stem says that the access point is a gateway.

Avoided on purpose: AAA method lists of NETCONF, the wrong clock, the default HTTPS port, the exact firmware of the local status page account, the release in which the service port gained protocols.

## Access

- Every `www.cisco.com` WebFetch was alone in its message; no `curl` on that site. No refusal, and no instruction addressed to an AI was seen.
- No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

Chapter `33-management-access`. The first line is a correction, the others are facts that a question tests and that the chapter doesn't teach.

| Sentence or place | Change | Source |
|---|---|---|
| "Cisco requires new credentials before it allows console, Telnet or SSH access." | Add that Telnet is not supported on 802.11ac Wave 2, 802.11ax and 802.11be access points: SSH only | `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_enabling_ap_console.html` |
| "If no trustpoint is set for HTTPS, the controller generates a self-signed certificate, and browsers display a warning." | Add: temporary without a host name and a domain name (lost at reboot), persistent with both. Smart card login (PIV) needs a trustpoint with the CA and a client certificate | `…/b_wl_17_18_cg/m_web_admin_settings.html` |
| Section `wlc-protocols` | Add `ip http access-class ipv4 <list>`: only trusted subnets, 403 for the others, no effect on web authentication | `https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/ios-xe-17/221107-filter-traffic-destined-to-cisco-ios-xe.html`, `…/221144-cisco-tac-technical-faqs-for-cisco-ios-x.html` |
| Section `wlc-interfaces`, "SSH, HTTPS, SNMP, RADIUS, TACACS+, NTP, syslog" | Add how to source them from the service port (`ip vrf forwarding Mgmt-intf` in the server group), and the order for moving the WMI when an RMI exists | `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html`, `…/m_config-wmi.html` |
| "`group TAC-GRP local`" line of the AAA table | Add the reverse order: `local group` checks the local users first | `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/214490-configure-radius-and-tacacs-for-gui-and.html` |
| "Encrypted passwords can't be decrypted. Before you restore the configuration…" | Add: SNMPv3 users are not in the configuration file | best practices guide |
| Section `ap-cloud-access` | Add: if the status page is disabled and the address is wrong, only a factory reset remains | `https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Troubleshooting_and_Support/Troubleshooting/Using_the_Cisco_Meraki_Device_Local_Status_Page` |
| Section `dashboard-access`, SAML | Add: first matching role only; no dashboard API and no e-mail for SAML administrators; SP-initiated SAML for the mobile app; OAuth 2.0 integrations ignore the login IP ranges; shortest idle timeout across organizations | SAML, SP-initiated SAML and Organization Settings pages on `documentation.meraki.com` |
