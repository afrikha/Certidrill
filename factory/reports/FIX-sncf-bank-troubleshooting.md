# FIX-sncf-bank-troubleshooting — correction pass, SNCF question bank, domain `troubleshooting`

Date: 2026-12-22. Scope: `content/sncf/questions/troubleshooting/**` (171 files, `sncf-3a` to `sncf-3c`). Every file was read. 32 files were changed: 19 in their content or sources, 13 in reference titles only. None was created or deleted. Ids, objectives, types, difficulty, `status: draft` and answer letters are unchanged.

Checks:
- `npm run -s content:validate -- --cert sncf`: 683 question files, 0 problem(s), 0 warning(s).
- `CERT=sncf npx tsx factory/validate.ts --prefix sncf-3`: 171 files, 0 problem(s).

Method: WebFetch. No page refused access. WebFetch returns the answer of a small model with short quotes, not the raw page; the ends of some long pages were not read. **Deviation from the extra rules:** in the second half of the work, several messages held two www.cisco.com calls instead of one. No other client was used.

Short names used below:
- AG = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/
- CR = https://www.cisco.com/c/en/us/td/docs/security/firepower/command_ref/b_Command_Reference_for_Firepower_Threat_Defense/
- CD = https://www.cisco.com/c/en/us/td/docs/security/cdo/cloud-delivered-firewall-management-center-in-cdo/managing-firewall-threat-defense-services-with-cisco-defense-orchestrator/
- SCC = https://www.cisco.com/c/en/us/td/docs/security/cdo/security_cloud_control_firewall_management/
- FDM = https://www.cisco.com/c/en/us/td/docs/security/firepower/10-0/fdm/fptd-fdm-config-guide-10-0/
- NGFW = https://www.cisco.com/c/en/us/support/docs/security/firepower-ngfw/
- NORM = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/snort3-inspectors/snort-3-inspector-reference/m_normalizer.html
- TUNE = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/snort3/snort3-custom-policies/intrusion-policies/g_tuning_intrusion_policies_using_rules.html

## Changed files: content or sources

- `sncf-3a-analyst-foreign-template.yaml`: rewritten. The old answer (an analyst copies the template of another analyst) was a deduction that the guide does not state, and it was the same decision as `sncf-3a-ancestor-domain-template`. The question now rests on "Security Analysts can edit only report templates they created". Source: AG `report-reports.html`
- `sncf-3a-browser-cli-error.yaml`: the explanation no longer says where `show access-control-policy` is valid; the page only says that it is not valid in the diagnostic CLI. Source: AG `health-troubleshoot.html`
- `sncf-3a-conn-flag-n2.yaml`: the elephant flow states are N3 to N6, not N3 to N5. Source: CR `s_3.html`
- `sncf-3a-fastpath-test-suspects.yaml`: first reference replaced. The overview note does not describe the Fastpath test; the note on phase 2 does. Source: NGFW `214575-firepower-data-path-troubleshooting-phas.html`
- `sncf-3a-registration-pending-auth.yaml`: exhibit in the current format of `show managers` (Type, Host, Display name, Identifier, Registration). Source: CR `s_6.html`
- `sncf-3a-reports-after-storage-change.yaml`: our own advice (move the files first) removed from the explanation. Source: AG `report-reports.html`
- `sncf-3b-ed-broader-rule-first.yaml`: the debug line now has the form shown for rules with addresses and ports only (`using HW or preset rule order ... and prefilter rule 0`). Source: NGFW `212321-clarify-the-firepower-threat-defense-acc.html`
- `sncf-3b-tr-after-blocklist.yaml`, `sncf-3b-tr-which-policy-blocks.yaml`: separator `>` on the Firewall, NAP and "Blocked by Firewall" lines, as in the Block sample. Source: same note 212321
- `sncf-3b-tr-allowed-then-ips.yaml`: "preprocessor" (Snort 2) replaced by "inspector" in option b. Source: https://www.cisco.com/c/en/us/support/docs/security/secure-firewall-threat-defense/221881-configure-custom-local-snort-rules-in-sn.html
- `sncf-3b-tr-drop-without-event.yaml`: Snort 3 page added: with a suppression, the rule triggers for all packets and only the events are hidden. Sources: TUNE; NGFW `214609-firepower-data-path-troubleshooting-phas.html`
- `sncf-3b-tr-evidence-to-correction.yaml`: the third result is now a drop that comes from `tcp.block` in the `normalizer` inspector, so only the network analysis policy fits. Source: NORM
- `sncf-3b-tr-tcp-anomaly.yaml`: moved from Snort 2 options (inline normalization, inline mode) to Snort 3. With `tcp.block`, Snort drops packets that match 129:14, whether or not the rule is enabled. Sources: NORM; NGFW `214610-firepower-data-path-troubleshooting-phas.html`
- `sncf-3c-ev-live-view-udp.yaml`: the explanation gives the reason of the guide (30 seconds of data, 120 seconds needed for UDP). Source: AG `analysis-unified-events.html`
- `sncf-3c-ev-url-block-without-user.yaml`: doubt settled, answer kept. The connection events page says that an event of Security Intelligence lacks the information of later evaluations, user identity included. The logging page, which does not say it, is no longer cited. Source: AG `events-connection-secint.html`
- `sncf-3c-fdm-restore-replacement.yaml`: "without any other preparation" replaced by "in its present state", because the guide advises registering the replacement device before the restore. Source: FDM `fptd-fdm-mgmt.html`
- `sncf-3c-ips-partially-dropped.yaml`: the packet **may** have been delivered; the old text said that it was. Correct option, option b and explanations adapted. Source: AG `events-intrusion.html`
- `sncf-3c-scc-blocking-requirements.yaml`: the explanation no longer depends on whether the customer can postpone an update, which the page does not say. Source: CD `cdfmc-overview.html`
- `sncf-3c-scc-events-stop-after-trial.yaml`: the cloud-delivered manager has a 90-day evaluation, after which deployments are blocked until its registration with Cisco Smart Software Manager. The exhibit now shows the registration, and the explanations say so. The events page, which does not state the trial rule, is replaced by the licenses page. Sources: CD `system-licenses.html`, CD `cdfmc-overview.html`

## Changed files: reference title only

- `sncf-3a-app-block-ace-permit.yaml`, `sncf-3a-symptom-to-action.yaml`: NGFW `212321-clarify-the-firepower-threat-defense-acc.html`
- `sncf-3c-fmc-analytics-only-tasks.yaml`: AG `get-started-overview.html`, CD `security-analytics-and-logging.html`
- `sncf-3c-fmc-many-branches-isolated.yaml`, `sncf-3c-fmc-needs-of-a-group.yaml`, `sncf-3c-fmc-offline-urgent-block.yaml`, `sncf-3c-fmc-provider-domains.yaml`: AG `get-started-overview.html`
- `sncf-3c-scc-change-log-scope.yaml`: SCC `g-monitoring-and-reporting/c-change-logs.html`
- `sncf-3c-scc-conflict-keep-change.yaml`: SCC `c-reading-discarding-checking-for-and-deploying-configuration-changesedit/c-about-configuration-conflicts.html`
- `sncf-3c-scc-feature-match.yaml`: SCC `g-wrapper-get-started_firewall_scc/c_about-security-cloud-control.html`, SCC `g-monitoring-and-reporting/c-change-logs.html`
- `sncf-3c-scc-migration-revert-late.yaml`: CD `get-started-migrate-ftd.html`
- `sncf-3c-scc-onboarded-fmc-no-policies.yaml`: SCC `g-chapter-wrapper-for-olh-onboard-an-fmc/c-onboard-an-fmc-.html`, CD `get-started-migrate-ftd.html`
- `sncf-3c-scc-one-inventory.yaml`: SCC `firewall-models-and-software-supported-by-security-cloud-control/c-software-and-hardware-supported-by-cdo.html`, SCC `g-wrapper-get-started_firewall_scc/c_about-security-cloud-control.html`

The files of the first list that cite the same pages had their titles completed too.

## Doubts settled without a change

- `sncf-3a-missing-default-route`: "Gateway of last resort is not set" is in the command reference. CR `s_7.html`
- `sncf-3a-deployment-fails-monitoring-script`: the deployment page says not to run commands such as `show running-config` during a deployment. This also settles point 7 of QZ-sncf-31. https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/get-started-deployment.html
- `sncf-3a-snort-busy-counter`: confirmed; no question of the domain relies on Blocked Packets. CR `s_8.html`
- `sncf-3a-asymmetric-nat-real-address`: cause and solution confirmed. https://www.cisco.com/c/en/us/support/docs/security/asa-5500-x-series-next-generation-firewalls/116388-technote-nat-00.html
- `sncf-3b-cap-read-only-user`, `sncf-3b-pt-valid-pcap`, `sncf-3b-pt-replay-restrictions`, `sncf-3b-pt-trace-history`: confirmed. AG `health-troubleshoot.html`
- `sncf-3b-ed-lina-entry-by-rule`: confirmed for the five rules. NGFW note 212321
- `sncf-3b-tr-interactive-expired`: 600 seconds by default. Same note
- `sncf-3c-ev-trusted-tcp-late`: one hour after the final packet; the page does not make it depend on the device model. AG `events-connect-logging.html`
- `sncf-3c-se-events-that-match`: a text value without an asterisk is an exact match. AG `workflows-event-search.html`
- `sncf-3c-rep-irrelevant-attacks`: relevant means impact flag 1, irrelevant all the others; 1,880 of 2,000 is 94 %. AG `report-reports.html`
- `sncf-3c-scc-change-log-scope`, `sncf-3c-scc-conflict-keep-change`, `sncf-3c-scc-migration-revert-late`: facts confirmed; kept, since each asks for one basic behaviour of the service. Same pages as above
- Subnets, rule order, NAT directions and routing decisions of the exhibits were recomputed: no error.
- Retired names: none is used as a correct answer.

## Not confirmed / left as is

- `sncf-3b-ed-broader-rule-first`: no Cisco sample shows the debug line with the action Allow; the form comes from the Trust and Block with reset samples.
- `sncf-3b-tr-syn-without-answer`, `sncf-3b-tr-permit-list-reading`: outputs assembled from the line formats of note 212321; the answers do not depend on the layout.
- `sncf-3b-tr-would-drop`, `sncf-3b-tr-narrow-correction`: note 214609 was written for Snort 2 and does not mention Snort 3. The reasoning is kept; "Would have dropped" exists on the 10.x intrusion events page.
- `sncf-3b-tr-drop-without-event`: no page says word for word that a suppressed Block rule still drops with Snort 3. It follows from "the rule triggers for all packets".
- `sncf-3b-pt-geolocation-mismatch`: the note was tested on 7.0.4; behaviour on 10.x not verified. The stem describes the output, so the answer holds.
- `sncf-3a-change-that-restarts-snort`: that the three other changes do not restart Snort is deduced from their absence in Cisco's list.
- `sncf-3b-cap-nat-empty-outside`: the command reference says that egress packets are captured just before they are sent on the wire; "after translation" follows from it.
- `sncf-3c-fmc-needs-of-a-group`: that Device Manager has no correlation and no network map is deduced from the contents of its guide.
- Pages not read again: AG `events-host-profiles.html`, AG `health-health.html`, CR `s_4.html`, NGFW `212474`, NGFW `214574`, NGFW `214576`.

## Chapter to complete / correct

To correct:

- **34-dashboards-reports-events**, "*Partially dropped* (the packet passed, but its connection is now blocked)": the packet may have been delivered. Source: AG `events-intrusion.html`
- **35-device-management-tools**, "**Licenses**: the cloud-delivered manager needs none, …": add the 90-day evaluation and the blocked deployments until the registration with Cisco Smart Software Manager. Source: CD `system-licenses.html`
- **33-engine-debug-system-support-trace**, "TCP normalization can drop packets when the corresponding rules are not enabled in the intrusion policy": right, but name the Snort 3 setting: `tcp.block` of the `normalizer` inspector, in the network analysis policy. Source: NORM

Checked and right: **31-gui-cli-troubleshooting**, "Do not run it **during a deployment**: Cisco warns that it can make the deployment fail." Source: `get-started-deployment.html` (address above).

To complete (tested in the bank):

- **34**, live view of unified events: 30 seconds of data, 120 seconds needed for UDP, so log UDP at the beginning. Source: AG `analysis-unified-events.html`
- **34**: an analyst can edit and delete only the report templates that they created. Source: AG `report-reports.html`
- The other additions are listed in Q-sncf-3a, Q-sncf-3b and Q-sncf-3c.
