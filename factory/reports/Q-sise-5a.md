# Q-sise-5a — questions, SISE domain `byod` (5.1.1, 5.1.2, 5.1.3, 5.2.1)

Date: 2026-12-15. 52 standalone questions in `content/sise/questions/byod/`, prefix `sise-5a-`, English only, all `status: draft`, written for Cisco ISE 3.5.

## Counts

| Objective | Questions |
|---|---|
| 5.1.1 Use cases and requirements | 9 |
| 5.1.2 Solution components | 9 |
| 5.1.3 BYOD flow | 9 |
| 5.2.1 Onboarding with the internal CA, switches and wireless controllers | 25 |

- Types: single 37, multi 9 (8 "Choose two.", 1 "Choose three."), dragdrop 4, ordering 2.
- Difficulty: 13 easy, 26 medium, 13 hard.
- Correct option of the single questions: a 10, b 10, c 8, d 9.
- Exhibits: 15 of 52. They show ISE settings as field/value lists, ISE authorization and client provisioning rule tables, Cisco 9800 and Catalyst 9300 configuration excerpts. The CLI uses only commands seen on the fetched Cisco pages. There is no `show` output and no Live Logs layout.
- Checks: `CERT=sise npx tsx factory/validate.ts --prefix sise-5a-` gives `52 files, 0 problem(s)`. `npm run -s content:validate -- --cert sise --prefix sise-5a-` gives `0 problem(s), 0 warning(s)`.

## Sources (fetched on 2026-12-15)

- ISE 3.5 Administrator Guide chapters:
  - Bring Your Own Device: portals, deployment flow, attributes, access key, Android and NAM notes, Retry URL, device limit, the three-certificate chain limit.
  - Basic Setup: the personal-device certificate procedure, the CA service policy reference, the CA hierarchy, ECC and EST, device certificate locations, MAC randomization.
  - Compliance: native supplicant profile fields, client provisioning settings and rules, reports.
  - Segmentation: the default BYOD rules, smart conditions, Web Redirection types, allowed protocols.
  - Guest and Secure WiFi: BYOD Settings of credentialed portals, Originating URL, guest device compliance.
  - Secure Access: URL redirection needed for BYOD.
  - Deployment: behaviour when the PAN is down.
  - Asset Visibility: certificate authentication profile options.
- ISE 3.5 Installation Guide, PSN ports: 8905, 8443, 8084 (EST, Android), Google Play 443, CoA UDP 1700.
- Tech notes:
  - 222841 (BYOD single and dual SSID with Catalyst 9800);
  - 213920 (CWA on 9800);
  - 213919 (802.1X on 9800).
- Catalyst 9300 IOS XE 17.15 Security Configuration Guide: Web-Based Authentication and RADIUS (CoA).

## Overlap with sise-5b (written at the same time)

- When the batch was nearly done, I compared it with the sise-5b files that already existed. I deleted five of my questions that tested the same decisions as 5b questions, and wrote different ones in their place:
  - Android EST with a static FQDN;
  - the EST troubleshooting checks;
  - the per-employee device limit;
  - the Pending registration status;
  - which internal CA certificate issues device certificates.
- The point-of-sale target of `sise-5a-uc-portal-match` became a Blocked List target, because `sise-5b-cert-provisioning-portal-pos` covers that decision.
- A reviewer should check the pair `sise-5a-cfg-registered-condition` / `sise-5b-template-name-authz`. Both separate BYOD certificates from other certificates. Mine uses BYOD_is_Registered and does not offer the template-name condition as an option.

## Doubts and choices

1. **CoA port** (`sise-5a-cfg-coa-port-firewall`): the answer relies on the ISE 3.5 PSN port table ("RADIUS CoA send: UDP port 1700"). The default listening port of the 9800 is not stated on a fetched page. The answer names only the flow from ISE to WLC on UDP 1700.
2. **Random MAC on Android** (`sise-5a-flow-android-random-mac`): Cisco documents two remedies:
   - remove BYOD_is_Registered and MAC_in_SAN from the rule (BYOD chapter);
   - use the MAC Address and GUID SAN (Basic Setup).

   Only the first one is an option. The explanation mentions the second.
3. **Client provisioning global option label**: I found no label for the "no client provisioning resource" option on a fetched page, so `sise-5a-cfg-no-resource-allow` describes the setting in prose. It has no exhibit.
4. **PEAP inner methods** (`sise-5a-cfg-allowed-protocols-tls`): the exhibit marks the inner methods "(inner)". That marker is not a GUI heading.
5. **Tech note 222841** names the supplicant provisioning wizard "Cisco IOS". This is an obvious mistake, and I did not use that wording.
6. **Wording in two questions**:
   - `sise-5a-flow-originating-url` describes the "Originating URL" choice without quoting a field label I could not see.
   - `sise-5a-comp-pan-down-mydevices` relies on "the My Devices portal is not available when the Administrator's portal is down", read as "the PAN is down".
7. **Overlap with guest questions (sise-3a)**: I avoided the 9800 decisions on aaa-override/nac, the open CWA WLAN and the missing CoA on SW1. `sise-5a-cfg-onboarding-dacl` is close to `sise-3a-cwa-dacl-entries`, but its answer adds TCP 8905 for supplicant provisioning.
8. **Defensive content**: certificate copying (MAC_in_SAN) and the access key are taught as protections. There is no attack procedure.
