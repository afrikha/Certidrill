# Q-wlcor-5c — 36 questions, domain `clients` (350-101 WLCOR v1.0), English only

Date: 2026-12-23. Files: `content/wlcor/questions/clients/wlcor-5c-*.yaml`, all on objective 5.3.1.

- Types: single 26, multi 6, dragdrop 3, ordering 1. Difficulty: 9 easy, 18 medium, 9 hard. 15 questions have an exhibit.
- Correct positions of the `single` questions: a 7, b 6, c 6, d 7. The correct answer is the longest option in 6 of 26 (ties included).
- Check: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-5c-` → 36 files, 0 problem(s).
- No other file was in `questions/clients/` when this batch was finished: overlaps with 5a, 5b, 5d and 5e are to be checked by the correction pass.

## Sources read (2026-12-23)

- `www.cisco.com`, with WebFetch (extracts): 17.18 configuration guide, `m_knob_disable_random_mac_clients.html` and `m_vewlc_802_11w.html`.
- Copies that C-wlcor-7 downloaded today, read again for this task: Microsoft Learn (`netsh wlan`, EAP for network access, EAP changes in Windows 11, Credential Guard known issues, Intune Wi-Fi profiles), Microsoft Support (faster Wi-Fi), Apple 102509 and the deployment guide pages on 802.1X and on joining Wi-Fi, Meraki (WPA2-Enterprise on Windows and on Android, client troubleshooting, MAC randomization), NetworkManager reference, Red Hat Enterprise Linux 7.
- Downloaded for this task: Microsoft Learn Wireless Access Deployment (Group Policy), Microsoft Support wireless network report, Apple 102076 and 102285, Red Hat Enterprise Linux 9 chapter 11.

## Doubts

1. **`linux-pmf-disabled`**: the 17.18 page says that `security pmf mandatory` requires clients to negotiate PMF, but the extract has no sentence that a client without PMF is refused. The question rests on "require". The spacing of the `PMF Support` line is approximate.
2. **`fixed-address-changed`**: Apple (102509) and Meraki describe the 24-hour exception differently after a user forgets a network. The question uses an interval of a week, where both agree.
3. **`android-domain-mismatch`, `android-private-ca`**: the validation that recent Android versions require comes from Meraki pages, as in the chapter, not from a Google page.
4. **`server-name-expression`**: the rule "at least one `*`, otherwise literal text" is on the Microsoft page; the matching of the four values was deduced from it.
5. **`laptop-in-another-country`**: the stem states that the US rules don't allow the channel, without a channel number or a limit.
6. **`order-change-radius-ca`**: Microsoft documents that a root must be installed before the profile names it; the rest of the order follows from the requirements in the stem.
7. The exhibits (RADIUS records, addresses, `nmcli` and `netsh` extracts) are invented and shortened. Lines of `netsh wlan show drivers` follow the labels named by Microsoft Support, except the 802.11w line, whose label wasn't on a page read.

Avoided on purpose: the `key-mgmt` value for a WPA3-only SSID, a WLAN with WPA2 and WPA3 in 6 GHz, PMF with Wi-Fi 7, Wi-Fi 7 Enterprise on Windows, computer authentication before sign-in on Windows, the names of Android menus, the list of device models that support OWE.

## Access

- **One slip**: the first WebFetch of `www.cisco.com` went out in the same message as local shell commands. The second one was alone. No `curl` on that site.
- `support.apple.com`, page "Wi-Fi settings" of the deployment guide: 429, not retried. Two guessed addresses answered 404 (a Microsoft Learn schema page, a Meraki 802.11w page).
- The learn.microsoft.com pages show a pointer to an `llms.txt` index; not followed. No page gave an instruction to an AI.
- No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

Chapter `54-client-operating-systems`. Nothing to correct was found. These are facts that a question tests and that the chapter doesn't teach.

| Sentence or place | Change | Source |
|---|---|---|
| "**Connect to these servers** — Names accepted for the RADIUS server" | Add: several names separated by `;`, or a regular expression with at least one `*` | `https://learn.microsoft.com/en-us/windows-server/networking/technologies/extensible-authentication-protocol/network-access` |
| Section `windows`, table of settings | Add **identity privacy**: masks the outer identity; with an empty value, only `@domain` is sent | same page |
| Section `windows`, list of commands | Add `netsh wlan add filter permission=block`, and `randomization=daily` in a profile | `https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh-wlan` |
| "On a Mac, the profile also sets the 802.1X mode" | Add System+User Mode, and Login Window Mode after sleep (log out or restart when the controller's idle session has expired) | `https://support.apple.com/guide/deployment/connect-to-8021x-networks-depabc994b84/web` |
| "**Private Wi-Fi address.**" | Add: on a network known before the upgrade, the device returns to the hardware address if the private one is refused; forgetting the network or resetting the network settings changes a Fixed address | `https://support.apple.com/en-us/102076`, `https://support.apple.com/en-us/102509` |
| Section `apple` | Add: different SSIDs for 6 GHz and 5 GHz give a "limited compatibility" message; use one SSID | `https://support.apple.com/en-us/102285` |
| "Android 10 and later also present a **randomized MAC address** by default." | Add: persistent randomization keeps the address until a factory reset, even if the user forgets the network | `https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Troubleshooting_and_Support/Troubleshooting/Meraki_and_MAC_Address_Randomization` |
| Section `linux`, table of properties | Add `802-11-wireless.bssid` (prevents roaming) and `802-11-wireless-security.pmf` | `https://networkmanager.dev/docs/api/latest/nm-settings-nmcli.html` |
| "on Red Hat Enterprise Linux, the administrator can set the country code" | Add: in `/etc/sysconfig/regdomain`, which turns off the automatic detection; remove the file to restore it | `https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/configuring_and_managing_networking/assembly_managing-wifi-connections_configuring-and-managing-networking` |
| "`local-admin-mac deny`" example | Add the check: `show wlan name <WLAN> \| begin locally` → `Deny LAA clients : Enabled` | `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_knob_disable_random_mac_clients.html` |
