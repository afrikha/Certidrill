# C-wlcor-7 — course WLCOR, chapters 54, 55, 56, 61 (English only, 2026-12-23)

## Result

| Chapter | Objective | Words (`wc -w`) |
|---|---|---|
| `54-client-operating-systems` | 5.3.1 | 2,155 |
| `55-roaming` | 5.4.1 | 2,076 |
| `56-guest-networking` | 5.5.1 | 2,014 |
| `61-maintenance-upgrades` | 6.1.1 | 2,001 |

`npx tsx factory/check-cert.ts wlcor` with the four chapter ids: 0 problem. `course.yaml` not edited (its `references: []` stay empty: see the pages below).

## Pages read

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; `MW/` = `https://documentation.meraki.com/Wireless/`. Cisco pages were read with WebFetch, which returns extracts: check the wording before quoting.

- **54**: Microsoft Learn `netsh-wlan`, EAP for network access, "EAP - What's changed in Windows 11", Credential Guard known issues, Intune Wi-Fi settings (general and Android Enterprise); Microsoft Support (Wi-Fi in Windows); Apple Support 102509 (private Wi-Fi addresses), deployment guide pages on 802.1X and on joining Wi-Fi; Android Help 9654714 and 9075847; Meraki pages on WPA2-Enterprise for Windows and Android, wireless client troubleshooting, MAC randomization; Red Hat Enterprise Linux 7 (EAP-TLS with `nmcli`) and 9 (Wi-Fi) guides; `CG/m_knob_disable_random_mac_clients.html`.
- **55**: `SD/221671-…` (802.11r/k/v), `CG/m_fast_transition_ewlc.html`, `CG/m_okc.html`, `CG/m_assisted_roam_9800.html`, `CG/m_vewlc_mobility.html`, roaming primer (2021), 9800 best practices (characters 0 to 200,000 of 324,861); `MW/Design_and_Configure/Architecture_and_Best_Practices/Roaming_Technologies`, `…/802.11k_and_802.11r_Overview`, Wireless Layer 3 Roaming Best Practices, Access Control.
- **56**: `CG/m_vewlc_central_web_authentication.html`, `CG/m_pol_guest_foreign_vewlc.html`, `SD/213920-…` (CWA), `SD/216500-…` (CWA with anchor), `SD/226071-…` (foreign-anchor traffic flow), `SD/213912-…` (anchor); Meraki Splash Page Overview, CWA with Cisco ISE, Sponsored Guest, Access Control.
- **61**: `CG/m_issu.html`, `CG/m_smu_ewlc.html`, `CG/m_predwnld_image_ap_ewlc.html`, `CG/m_hitless_upgrade.html`, `CG/m_vewlc_high_availability.html` (first 100,000 characters), the 17.3 deployment guide "High Availability using Patching and Rolling AP Upgrade" (PDF, read in text); Meraki Access Point Firmware Upgrade Strategy, Best Practices for Meraki Firmware.

## Doubts (no question may depend on them)

**54**
- `key-mgmt` values `sae`, `owe`, `wpa-eap-suite-b-192` and `802-1x.domain-suffix-match` were checked on networkmanager.dev, which `lib/vendors.ts` doesn't accept. A question needs another reference, or the host must be added.
- That page says that `wpa-psk` covers WPA2 **and** WPA3 personal, and `sae` WPA3 only. Don't ask which value a WPA3-only SSID needs (see the last section).
- Android: "validation required from Android 11 QPR1" comes from Meraki pages, not from a Google page. Menu names vary with the manufacturer.
- Microsoft's page says that Wi-Fi 7 Enterprise isn't supported in Windows 11. It can change and isn't in the chapter.
- The clinic case is invented. The digit rule (2, 6, A, E) is for unicast addresses.
- Computer against user authentication before sign-in, and Group Policy as a delivery method, are general knowledge; the pages read only name the settings.

**55**
- **FT over the DS by default**: the 17.18 guide says that it is enabled when a WLAN is created; the 2021 primer says that over the air is the default. The chapter states no default, only the recommendation to keep over the DS disabled.
- **Adaptive or mixed**: adaptive is the default on a 9800, but the best practices now recommend mixed mode.
- **802.11r on a WLAN with non-FT clients**: the 17.18 guide says that such clients can't join an "FT-enabled WLAN", without the case of mixed mode. A question must say "FT only".
- **Dashboard, 802.11r and layer 3 roaming**: two pages exclude "Layer 3 roaming" in general; others allow 802.11r with a concentrator. All agree on NAT mode and distributed layer 3 roaming: ask only about these.
- **Dashboard, OKC with distributed layer 3 roaming**: one page says supported, a search extract of another says not. Not in the chapter.
- **Mobility**: keepalive ranges differ inside the 17.18 page. The state names of `show wireless mobility summary` come from a search extract of `SD/213913-…`.
- 802.11v on the dashboard: on by default from MR 29.1; the chapter says "current firmware". 802.11k can be disabled only from MR 33.1.4.
- That WPA2-Enterprise EAP is "normally the longest part" of a roam is general knowledge.

**56**
- **Anchor priority**: the pages don't say whether 1 or 3 is the highest, nor the default. No question on the number.
- **HTTPS in the redirect ACL**: the 17.18 guide shows port 443 as an option, the tech note advises against HTTPS redirection. Use HTTP only in a question.
- **DNS and DHCP**: the 17.18 guide says that the redirect ACL lets them pass implicitly; the tech note writes the DNS lines. The chapter writes them. No question on a missing DNS line.
- **CoA with an anchor**: the traffic flow note says that it goes to the foreign controller. The CWA anchor note asks for CoA support on both controllers and doesn't say which one receives it.
- Accounting on the foreign controller, for every method: 17.18 guide.

**61**
- **ISSU between releases**: the 17.18 chapter lists upgrades within and between "major releases" (17.3.x to 17.6.x) and excludes "minor releases" (17.4.x to 17.5.x); the 17.3 guide speaks of extended and standard maintenance releases. No question on a pair of releases.
- **Auto-abort timer**: six hours in most places, "six to eight hours" in one paragraph. The keyword of `install activate issu` is `auto-abort-time` in the 17.18 page and `auto-abort-timer` in the 17.3 guide: not in the chapter, no question on it.
- **Pre-download command for an APSP**: `ap image predownload` (17.18) or `install activate prepare` / `install prepare activate` (17.3 guide). Not in the chapter.
- **Return in N+1**: the chapter uses `ap image move destination` as in the 17.18 workflow; the guide also shows a report name after the address.
- **Clients in RUN state after a switchover**: kept. For the others, the page says both "removed" and "reauthenticated"; the chapter says that they start again.
- Hot patch, cold patch on an SSO pair, APDP without restart, and rollback after the commit come from the 17.3 guide. The 17.18 chapter doesn't contradict them in the extracts.
- The outputs of `show install summary` and `show ap image` follow the layout of the 17.18 pages with invented values, checked: 7 + 111 + 2 = 120, and 6:00:00 − 5:41:49 = 0:18:11. The version string is invented.

## Access

- **Slip**: one WebFetch of www.cisco.com (a guessed address, answer 404) went out in the same message as a WebSearch. All the others were alone, and there was no `curl` on that site.
- `support.apple.com`, page "Wi-Fi roaming support": 429, not retried. The other Apple pages answered normally.
- The learn.microsoft.com pages show a pointer to an `llms.txt` index; not followed. No page gave an instruction to an AI in the parts read.
- No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- WLCOR: none known for these four chapters.
- Outside this task, CCNA `content/ccna/course/chapters/15-client-connectivity.en.md`, sentence "The saved profile uses `wpa-psk` (WPA2-Personal) while the SSID now advertises WPA3 only: the profile must change to `sae`." The current NetworkManager reference (https://networkmanager.dev/docs/api/latest/nm-settings-nmcli.html) describes `wpa-psk` as "WPA2 + WPA3 personal". To be checked by the owner of that chapter.
