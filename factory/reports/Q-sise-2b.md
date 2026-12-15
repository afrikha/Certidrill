# Q-sise-2b — SISE policy questions (2.3.1, 2.4.1–2.4.4)

49 standalone questions in `content/sise/questions/policy/`, prefix `sise-2b-`, all `status: draft`, English only.

- Objectives: 2.3.1 = 25, 2.4.1 = 6, 2.4.2 = 6, 2.4.3 = 6, 2.4.4 = 6.
- Types: single 36, multi 8, dragdrop 3, ordering 2.
- Difficulty: 13 easy, 24 medium, 12 hard.
- Exhibits: 15 of 49, each 15 lines or fewer.
- Checks:
  - `CERT=sise npx tsx factory/validate.ts --prefix sise-2b-` gives 0 problem(s).
  - `npm run content:validate -- --cert sise --prefix sise-2b-` gives 0 problems and 0 warnings.

## Sources fetched (2026-12-15)

- **Catalyst 9300, IOS XE 17.15.x** (security configuration guide and command reference):
  - chapter "Configuring IEEE 802.1x Port-Based Authentication": host modes, violation modes, unauthorized port traffic, open1x, dACL and default ACL, the directive, Wake-on-LAN, MDA, multi-auth VLAN rules, multi-host VLAN, critical actions, SISF prerequisite, `show authentication sessions` layout;
  - chapter "Configuring Identity Control Policies": `access-session` defaults (open, multi-auth, force-authorized), the policy examples, control direction;
  - chapter "Configuring Identity Service Templates": the LOW_IMPACT_TEMPLATE example;
  - Security command reference: `authentication host-mode` and `authentication violation` defaults, `access-session host-mode` default, device-tracking default.
- **Tech notes**:
  - 220919 (Troubleshoot Dot1x on Catalyst 9000): basic port configuration and the `show authentication sessions interface … details` layout;
  - 213919 (802.1X on the 9800);
  - 217043 (dynamic VLAN on the 9800);
  - 221941 (dACLs on the 9800);
  - 213920 (CWA on the 9800);
  - 216510 (EAP chaining with TEAP).
- **Catalyst 9800 17.15 guide**: the chapters 802.11r BSS Fast Transition, Accounting Identity List and RADIUS Call Station Identifier, plus the WPA3 Deployment Guide.
- **ISE 3.5 administrator guide**:
  - Segmentation: smart conditions, Default Network Access protocols, EAP-TLS, PEAP and EAP-FAST settings, the macOS EAP-FAST note, authorization profile common tasks;
  - Basic Setup: certificate usages, wildcard certificates, trusted certificate options, OCSP and CRL;
  - Asset Visibility: certificate authentication profile.
- **Other sources**: the SD-Access design guide (brownfield and greenfield progression through open/monitor, low impact and closed) and RFC 3580.

## Doubts and choices

- **Definitions of the deployment modes.** No current cisco.com page defines monitor, low impact and closed mode together:
  - the ISE Secure Wired Access prescriptive guide is on community.cisco.com, which is not an accepted host and returned 403;
  - the old TrustSec phased deployment guide no longer resolves.

  The questions therefore rest on these sources:
  - the SD-Access design guide for the progression;
  - the 9300 guide for open access, the port ACL and default ACL behaviour, and the unauthorized port traffic;
  - Cisco's IBNS 2.0 "Service template for Low impact mode" example.
- **Critical action keywords.** Cisco documents `authorize` as moving "any new hosts trying to authenticate" and `reinitialize` as moving "all authorized hosts on the port". Whether `reinitialize` also covers new hosts is not stated. `sise-2b-closed-critical-reinitialize` only asks for the hosts that are already authorized.
- **Violation mode `restrict`.** Cisco's text says only "Generate a syslog error". The fact that the new device's traffic is dropped is standard behaviour, but no fetched page states it.
- **Termination-Action.** `sise-2b-termination-action` relies on RFC 3580. The ISE Reauthentication common task wording is contradictory (already logged for SCOR) and is not used.
- **TEAP.** The ISE 3.5 list "Supported Network Access Policy Set Protocols" does not mention TEAP. TEAP and EAP chaining facts come from tech note 216510, which was written for ISE 3.0. The exact EapChainingResult values are not shown in text, so the questions describe the condition and do not quote a value.
- **WPA3 and PMF.** The WPA3 deployment guide CLI example has no PMF command; PMF "Required" comes from its GUI steps and its standards table. The question uses the GUI terms and no `security pmf` command.
- **macOS EAP-FAST note.** `sise-2b-macos-eap-fast-preferred` uses the note in the 3.5 guide, which is about old macOS releases (High Sierra, Mojave, Catalina).
- **dACLs on the 9800.** The facts come from tech note 221941 (17.10.1 or later, central switching only, the authorization method list is mandatory, not usable as a pre-authentication ACL).
- **Exhibits.**
  - `show authentication sessions` uses the layout of the 9300 guide.
  - The `details` output uses a subset of the fields shown in tech note 220919.
  - The Access-Accept attribute list is a plain list, not a device output.
  - The ISE policy settings are described in prose.
- **Reference titles.**
  - The 9300 command reference title ("… - Security [Cisco Catalyst 9300 Series Switches] - Cisco") is the title WebFetch reported.
  - The WPA3 guide is cited as "WPA3 Deployment Guide - Cisco". Other SCOR files cite it without " - Cisco".
  - The SD-Access guide title is "Design Zone - Software-Defined Access - Cisco", as in the existing bank.
- **Overlap.**
  - SCOR already tests `access-session closed`, the preauthentication traffic of a closed port, the voice domain permission and the MDA/multi-auth choice for multiple data devices. The 2b questions test other decisions: removing `access-session closed` for monitor mode, the critical voice and reinitialize actions, multi-auth VLAN mismatch, multi-host VLAN inheritance and the restrict mode.
  - sise-3a already covers NAC State for CWA and the SSID in Called-Station-ID. Neither is a 2b answer.
  - The four 2.4.x questions on mode definitions (`sise-2b-modes-match`, `sise-2b-monitor-brownfield-start`, `sise-2b-closed-greenfield`, `sise-2b-lowimpact-statements`) cover related ground in different formats. A human reviewer may want to check them together.
- **Course.** Chapters 23, 24 and 25 agree with the questions. Chapter 23 says the Preferred EAP Protocol defaults to EAP-TLS when none is chosen. That is not confirmed on a fetched page, and no question uses it.
