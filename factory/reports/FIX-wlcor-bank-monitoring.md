# FIX-wlcor-bank-monitoring — correction pass, WLCOR question bank, domain `monitoring`

Date: 2026-12-23. Scope: `content/wlcor/questions/monitoring/` (165 files: 6a 42, 6b 38, 6c 55, 6d 30), all read. 19 files changed: 6 in their text, 1 with a reference added, 12 with a title only. None created or deleted. Ids, objectives, types and difficulty are unchanged, and every question stays `draft`.

Checks: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-6` → 165 files, 0 problem(s). `npm run -s content:validate -- --cert wlcor` → 0 problem, 0 warning. The right answer is the only longest option in 11 of 121 `single` questions.

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/`; `CCPORTS` = `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-1-x/install_guide/3rdgen/b_cisco_catalyst_center_31x_3rdgen_install_guide/g_plan_deployment_2_x_x_3rdgen/r_communication_ports.html`; `HA173` = `https://www.cisco.com/c/dam/en/us/td/docs/wireless/controller/9800/17-3/deployment-guide/c9800-ha-rau-apsp-apdp-issu-dg-rel-17-3.pdf`.

## Changed files

Text corrected:

- `wlcor-6d-cc-telemetry-firewall-rule`: two Cisco pages give opposite directions for TCP 25103. The Catalyst Center installation guide says device to Catalyst Center; the port table of the 17.18.5 release notes says Catalyst Center to controller. The direction decided the answer. The exhibit now shows the connection that WLC-1 opens, with its source, peer and port. `CCPORTS`
- `wlcor-6a-cold-patch-two-sites`: the stem now says that the SSO pair uses the ISSU workflow. Without it, the answer contradicted `wlcor-6a-pair-activated-the-classic-way`, where a pair without `issu` reloads together. `HA173`
- `wlcor-6d-cc-telemetry-expired-certificate`: release 17.12.4 in place of 17.18, because the note covers 17.12.1 to 17.12.4; second step of the recovery added to the explanation. `SD/cloud-systems-management/catalyst-center/225713-restore-telemetry-connectivity-down-due.html`
- `wlcor-6a-stop-issu-during-ap-restarts`: answer confirmed by the 17.18 guide ("You cannot use the install abort command during the AP rolling upgrade", use `install abort issu`). Explanation completed, 17.18 page cited in place of note 222405. `CG/m_issu.html`
- `wlcor-6a-issu-two-blockers`: explanation of option c no longer says that it doesn't matter which controller is active (no page says it). `SD/wireless/catalyst-9800-series-wireless-controllers/222405-upgrade-catalyst-9800-wlc-ha-sso-using-i.html`
- `wlcor-6b-wlc-client-traps-absent`: explanation now follows the guide (a host needs both `snmp-server host` and `snmp-server enable traps wireless`; only the type `AP` is enabled by default); third default flag added to the exhibit. `CG/m_snmp_wireless_traps.html`

Reference added:

- `wlcor-6d-cc-intelligent-capture-site`: ports confirmed by a newer page than the 2.3.7 guide. `CCPORTS`

Title only (" - Cisco" added, as in the other files with the same page):

- `SD/wireless/catalyst-9800-series-wireless-controllers/218395-troubleshoot-catalyst-9800-client-connec.html`: `wlcor-6b-wlc-associated-not-working`, `wlcor-6b-wlc-client-that-stays`, `wlcor-6b-wlc-dd-commands`
- `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html`: `wlcor-6b-wlc-ap-messages-missing`, `wlcor-6b-wlc-data-without-requests`, `wlcor-6b-wlc-exclusion-one-wlan`, `wlcor-6b-wlc-one-hour-between-logs`, `wlcor-6c-eap-timeout-corrections`
- `SD/wireless/catalyst-9800-series-wireless-controllers/215661-in-depth-look-into-client-profiling-on-9.html`: `wlcor-6b-wlc-device-types-empty`, `wlcor-6b-wlc-ise-gets-no-attributes`, `wlcor-6b-wlc-sources-for-random-address`
- `SD/cloud-systems-management/dna-traffic-telemetry-appliance/217044-troubleshoot-no-assurance-data-from-wlc.html`: `wlcor-6d-cc-credentials-for-9800`

## Doubts settled without a change

**6a**
- `extend-pack-to-all-sites`: `file <name> ... clear` is the syntax of the 17.3 guide and, according to a search extract, of the command reference. The word order in the 17.18 page (`file flash filename clear`) is isolated.
- `deactivate-pack-scope`, `second-service-pack-blocked`: 17.18 says that deactivation and rollback apply to all sites, and that all sites must be at the same SMU level (`CG/m_smu_ewlc.html`).
- `backup-image-not-written`: compare the backup image, reload, repeat the pre-download (`CG/m_predwnld_image_ap_ewlc.html`).
- `replacement-standby-older-release`: "only when the active image is in committed state" (`CG/m_vewlc_high_availability.html`, from character 100,000). `clients-kept-by-switchover`: same page.
- `iteration-below-threshold`, `no-deauthentication-in-rolling`, `site-filter-and-return`, `automatic-return-manual-activation`: `CG/m_hitless_upgrade.html`. `mesh-in-a-rolling-upgrade`, `bring-access-points-back`: note 215550.
- `return-after-issu-commit`: note 222405 and `HA173` agree.
- `smallest-restart-groups`: `one-shot` exists (note 222405).
- `cold-patch`, `pack-by-site-and-model`, `older-release-without-outage`: `HA173` reread in full text.

**6b**
- `client-events-not-exported`: the 17.18 messages have severity 7, and a level includes the more severe ones only (`CG/m_syslog_server.html`).
- `db-weak-signal-alert-triggers`: 15 dB and at least five clients, on the smart threshold page.
- `db-onboarding-not-available`: N/A when the device had no connection activity in the past two hours. `db-authentication-every-hour`: 3600 seconds.
- `exclusion-one-wlan`, `still-excluded-after-fix`: setting of the policy profile, 60 seconds by default (`CG/m_ip_theft.html`).

**6c**
- `nak-after-changing-ssid`, `address-from-ap-management`, `third-helper-never-asked`, `relayed-request-dropped`, `server-ignores-client-subnet`, `old-entry-blocks-laptop`, `ip-theft-three-origins`: note 221973. The distractor `server-override standard` exists (IOS XE 17 DHCP relay guide, search extract).
- `trace-line-to-cause`, `bssid-down-two-events`, `eap-timeout-corrections`, both MIC questions: note 213970. `redirect-acl-name`, `portal-opens-by-address-only`: note 213920.
- `trace-window-ten-minutes`, `history-gets-shorter`, `silent-debug`, `fault-once-a-day`: note 213949. `fault-every-two-hours`: 1800 seconds, note 213919.
- `packet-trace-finds-nothing`, `bundle-on-redundant-pair`, `one-operation-for-support`: `CG/m_debug_ra_ewlc.html`. `second-tablet-same-capture`: `CG/m_embedded_packet_capture.html`. `two-clients-ap-capture`: `CG/m_ap_packet_capture.html`.
- `tag-equals-native-vlan`, `access-after-splash-expiry`, RADIUS questions, event messages: Meraki pages downloaded again.

**6d**
- `ise-security-group-per-client`: value in hexadecimal, RADIUS before the SSID in the order of priority. `cloud-access-points-not-registered`: the page requires name resolution and option 6 for the access points. `devices-export-to-phones`: `CG/m_device_ecosystem.html`.

**Close pairs** compared, in the domain and with the quizzes 61 to 65: the four N+1 questions, `ise-blocking-setting` and `ise-catalyst-center-requirements`, `spaces-token-too-old` and `spaces-order-catalyst-center`, `cloud-tunnel-stays-down` and `cloud-monitoring-design-errors`, the two MIC questions, `still-excluded-after-fix` (controller: wait) and `db-end-of-exclusion` (dashboard: end it). Different decisions, or the stem gives the reason of the difference. `wlcor-6c-eap-timeout-corrections` (corrections) and `wlcor-5a-timeout-new-tablets` (cause) stay too.

## Not confirmed / left as is

- `6d-cc-intelligent-capture-site`: the supported modes (local, FlexConnect) are read in the 2.3.7 guide only.
- `6d-ise-policies-to-dashboard`: confirmed by the Meraki page only, which asks for ISE 3.2 patch 1.
- `6b-cc-*`: filters and Client 360 functions rest on the 2.3.7 Assurance guide.
- Not opened again, because no report raised a doubt that decides an answer: Cisco Spaces guide, ISE integration page, Catalyst Center user and platform guides, DevNet pages, notes 222431, 215661, 221912 and 221055, best practices guide, native profiling and telemetry pages.
- `show` outputs are shortened and have invented values.

## Priority for the human review

- `wlcor-6d-cc-telemetry-firewall-rule`: Cisco's port tables contradict each other on the direction of TCP 25103. The exhibit now decides.
- `wlcor-6d-cc-telemetry-expired-certificate`: procedure of one note, for a defect of 17.12.1 to 17.12.4.
- `wlcor-6a-pack-by-site-and-model`: the rule for an access point that joins later is only in the 17.3 guide (2020).

## Chapter to complete / correct

- Quiz `65-platform-integrations`, the question whose rule 5 is "Catalyst Center → WLC-1, TCP 25103": its error is exactly the direction that the 17.18.5 release notes print (https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/release-notes/rn-17-18-5-9800.html). The stem or the exhibit should state that the controller opens the telemetry connection. This quiz isn't in the scope of this task.
- Chapter 65, "No firewall blocks TCP 25103 from the controller to Catalyst Center.": right, add the installation guide to the sources. `CCPORTS`
- Chapter 64, line "`EPM Vlan PLUG-IN Status: Conflict`": note 213970 shows both `Conflict` and `Activate Failure` for a VLAN from RADIUS that is missing on the controller. The chapter isn't wrong; name both words. `SD/wireless/catalyst-9800-series-wireless-controllers/213970-catalyst-9800-wireless-controllers-commo.html`
- Chapter 61, "Before the commit, `install abort issu` returns to the old release, also one controller at a time.": add that `install abort` without `issu` can't be used during the rolling restart of the access points. `CG/m_issu.html`

## Access

- **One slip**: the WebFetch of note 222405 (www.cisco.com) went out with a local search in the same message. Every other one was alone. No `curl` on that site. WebFetch returns extracts, not whole pages.
- `documentation.meraki.com`: 12 pages with `curl`, the others from the text copies made the same day by the earlier tasks.
- No refusal, no instruction addressed to an AI. No git, no sub-agent, no page saved in the repository.
