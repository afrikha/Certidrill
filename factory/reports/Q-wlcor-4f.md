# Q-wlcor-4f — QUESTIONS, WLCOR (350-101 v1.0), domain operation, 2026-12-23

## Result

- 41 questions in `content/wlcor/questions/operation/`, prefix `wlcor-4f-`: 4.5.3 = 10, 4.5.4 = 15, 4.5.5 = 7, 4.5.6 = 9.
- Types: 30 single, 7 multi, 3 dragdrop, 1 ordering. Difficulty: 9 easy, 22 medium, 10 hard. 16 questions have an exhibit.
- `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-4f-` → 0 problem(s); `content:validate` → 0 problem(s), 0 warning(s).
- Singles: right answer a 6, b 8, c 8, d 8. It is the single longest option in 4 of 30.

## Sources (read 2026-12-23)

`www.cisco.com` was read with WebFetch, which returns extracts and paraphrases, not the full text.

- Catalyst Center 3.1.x user guide: network settings (characters 0 to 200,000), IP-based and URL-based policies, group-based policies, wireless provisioning (0 to 200,000).
- Catalyst 9800, IOS XE 17.18 guide: WLAN security, downloadable ACL, RADIUS call station identifier, NAS identifier. FlexConnect branch deployment guide (0 to 100,000). Notes 221941, 213970, 213920.
- ISE 3.5 administrator guide: Secure Access (100,000 to the end), Segmentation (0 to 200,000). MDM and UEM integration guide (read, not cited).
- Cisco Spaces: captive portal rule, Location Personas, Engagements, note 215423.
- documentation.meraki.com: CoA, RADIUS attributes for group policies, WPA2-Enterprise with RADIUS, Access Control, CWA with ISE, group policies, Spaces integration (the last two aren't cited).
- learn.microsoft.com (Intune): Wi-Fi profile, Apple Wi-Fi settings, network access control, actions for noncompliance.

## Doubts and choices

- **Catalyst Center release.** The pages read are those of 3.1.x, like chapter 48; other certifications cite 3.3.x. No question depends on a default value.
- **`cc-ssid-scheduler-mode`**: the page describes "Client Deny" (clients can't join) and "Enable SSID" (schedules the broadcast) in one sentence each. The question rests on that distinction only.
- **`ise-rule-order-doctors`, `mdm-server-unreachable-result`**: the extract of the 3.5 page describes the order of the rules and the default rule as the last one. The sentence "the first rule that is true decides" was seen only in a search extract of the 3.4 guide.
- **`mdm-server-unreachable-result`**: the stem says that ISE receives no value from the server. The page gives the values used in this case (UnRegistered, NonCompliant); it doesn't say whether an older value is kept, so the stem closes this point.
- **`ise-posture-redirect-requirements`**: the source is the CWA note (AAA override and NAC state in the policy profile) and the downloadable ACL note (no use before authentication). No 9800 page about posture was read.
- **`ise-server-policy-no-address`**: the client details are a summary written by me, not a `show` output, because the VLAN line under "Server Policies" isn't confirmed (doubt 14 of C-wlcor-5). The cause follows from the trunk in the exhibit.
- **`ise-named-acl-branch`**: the stem says "central authentication", because the symptom is different with local authentication.
- **`sp-9800-new-visitors-refused`**: the note gives the command and its place in the design. The symptom without it follows from the role of the command.
- **`mdm-grace-period-timeline`**: the schedule counts from the detection by Intune, as the page says. The times are invented.
- **Not tested, on purpose**: the client rate limit of Catalyst Center (see below), the rule status Monitor Only of ISE (the page contradicts itself), the entries of the redirect ACL for MDM (permit and deny are written for another platform in the ISE guide), the order of priority between several Spaces rules, FlexConnect VLAN-based central switching (WLSI).
- Titles of the Catalyst Center (except IP-based), Spaces configuration guide and 17.18 WLAN security pages follow the form of the other chapters of the same guide.
- Close to other banks, with another decision or angle: `sise-2b-wlc-*` (AAA override, downloadable ACL), `sise-6a-mdm-compliance` (polling, default values), `wlcor-4e-group-policy-vlan-nat-mode` (NAT mode and VLAN).

## Chapter to complete / correct

- **Chapter 48**, table of the SSID options, "Client rate limit | Bandwidth per client | In bits per second, in multiples of 500": the page carries the note "This configuration is applicable for Cisco AireOS Wireless Controllers", then gives upper limits for Catalyst 9800 models. Reread the item before keeping the line. https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-1-x/user_guide/b_cisco_catalyst_center_user_guide_3_1_x/m_configure-network-settings.html
- **Chapter 64**, `EPM Vlan PLUG-IN Status: Conflict` (point open in the pipeline notes): in my extract of note 213970, **both** lines appear for a missing VLAN, "Status: Conflict" and "Status: Activate Failure", followed by "reason: VLAN failure". The chapter would then not be wrong, but incomplete. https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213970-catalyst-9800-wireless-controllers-commo.html
- **Chapter 47**, "`nac` | ISE sends a redirection to a portal (registration, posture, guest) | No portal": note 213920 links the NAC state to accepting the change of authorization from ISE. Add this role. https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213920-central-web-authentication-cwa-on-cata.html
- **Chapter 47**, to complete: a VLAN **name** from ISE, mapped to a different ID in each flex profile (17.18, WLAN Security); the content of Called-Station-ID and NAS-ID (17.18, `m_radius-call-station-identifier.html` and `m_nas-id.html`); Intune answers broad requests made more than once every four hours with an error 503 (https://learn.microsoft.com/en-us/intune/device-security/integrate-network-access-control).

## Access

- **Rule slip, twice**: the WebFetches of note 213970 and of `m_dACL.html` (`www.cisco.com`) went out with a local shell command in the same message (the second one also fetched a Meraki page with curl). Every other `www.cisco.com` WebFetch was alone, and there was no `curl` on that site.
- 404: two Meraki addresses that I guessed. No refusal, and no page addressed an instruction to an AI.
- No git, no sub-agent, no page saved in the repository.
