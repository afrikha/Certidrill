# Q-wlcor-4a — 38 questions, objective 4.1.1 (350-101 WLCOR v1.0), English only

Date: 2026-12-23. Files: `content/wlcor/questions/operation/wlcor-4a-*.yaml`.

- Types: single 28, multi 6, dragdrop 3, ordering 1. Difficulty: 9 easy, 20 medium, 9 hard. 12 questions have an exhibit (15 lines at most).
- Platforms: 22 on the Catalyst 9800, 16 on the Meraki dashboard.
- Right answers of the `single` questions: a 7, b 8, c 6, d 7. The right answer is the longest option in 3 of 28.
- Check: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-4a-` → 38 files, 0 problems.

## Sources read (2026-12-23)

- `www.cisco.com` (WebFetch, which returns extracts): 17.18 guide (`m_config_model`, `m_config-wmi`, `m_countries_and_regulations`), 9800 best practices (first 200,000 of 324,861 characters), configuration model note 213911, CW9800M installation guide (setup wizard), trustpoint troubleshooting page (read, not cited).
- `documentation.meraki.com` (`curl`, text read directly): networks, cloning, combined networks, templates, tags, organization structure, account and region, inventory, adding and moving devices, static address, upstream firewall rules, regulatory domains, time zone.

## Doubts

1. **What an AP filter matches.** The 17.18 page speaks of the AP name in the filter procedure, while an extract of its association methods mentions Ethernet MAC addresses with regular expressions. The best practices guide says the name only. The questions use the name.
2. **Policy profile without a VLAN** (`policy-profile-without-vlan`): the best practices guide says that the controller then uses VLAN ID 1, which means the wireless management VLAN for centrally switched clients. Only this source was read.
3. **Order of the country change** (`order-country-change`): disable the bands, enter the codes, display, enable again. The page says that the display comes before the return to service; the stem states this requirement too.
4. **Time zone of a cloned network** (`schedule-shifted`): the page says that most settings are copied and doesn't name the time zone. The hours in the stem give the answer.
5. **Local status page account**: the static address page still gives the older default account. No question on it.
6. Not used: country in the AP join profile, wrong clock, default keyword of `capwap-discovery onboarding`, whether the default policy tag can be changed.

## Overlaps to check in the correction pass

- `rf-group-country-lists` with `wlcor-2a-reg-common-channels` (common channels of two countries): different decision.
- `new-radio-settings-only` with `wlcor-2a-rrm-profile-auditorium` (RF profile against global settings): here, which tag carries the profile.
- `slow-roam-between-floors` with the roaming batch (5.4.1), and `first-static-address-place` with `wlcor-3c-ap-status-page-*`.
- No file of the batches 4b to 4f was in the folder when this batch was finished.

## Access

- **One slip**: the WebFetch of the countries page (`www.cisco.com`) went out with a shell command (`echo`) in the same message. Every other one was alone. No `curl` on that site.
- No page refused access. One Meraki address that I guessed doesn't exist. No instruction addressed to an AI was seen.
- No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

No error found. Optional additions to `41-initial-setup-controller.en.md`, which the questions use:

- After "The WLAN profile has **no VLAN**. The VLAN is in the policy profile.": a policy profile without a VLAN uses VLAN ID 1, which places centrally switched clients in the wireless management VLAN; the VLAN name `default` means VLAN 1. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- After "They need no address on the controller for centrally switched WLANs": the exceptions (DHCP relay on the controller, VLAN groups with static clients). Same source.
- "Country" section: all controllers of an RF group need the same countries in the same order. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_countries_and_regulations.html
- "Default tags" section: the same SSID with two different policy profiles gives a slow roam. Source: best practices guide.
- Chapter 42, "Creating the network": Configuration Sync copies settings between two existing networks that are neither combined nor bound to a template. Source: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Organizations_and_Networks/Cloning_Networks_and_Organizations_in_Dashboard
