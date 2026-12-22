# FIX-sncf-bank-configuration — correction pass, SNCF question bank, domain `configuration`

Date: 2026-12-22. Scope: `content/sncf/questions/configuration/**` (205 files, `sncf-2a` to `sncf-2d`). Every file was read. 18 files were changed; none was created or deleted. Ids, objectives, types, difficulty and `status: draft` are unchanged.

Checks:
- `npm run -s content:validate -- --cert sncf`: questions 683 files, 0 problem(s), 0 warning(s). The command still reports missing SNCF quizzes (22 at the last run), which other tasks are writing; no problem concerns this domain.
- `CERT=sncf npx tsx factory/validate.ts --prefix sncf-2`: 205 files, 0 problem(s).

Short names used below:
- DG = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/
- AG = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/
- S3 = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/snort3/snort3-custom-policies/
- CR = https://www.cisco.com/c/en/us/td/docs/security/firepower/command_ref/b_Command_Reference_for_Firepower_Threat_Defense/

How the pages were read: WebFetch returns the answer of a small model with short quotes, not the page. Some 10.x pages were also searched in full text, in copies downloaded by earlier tasks (access control rules and policies, prefilter, Security Intelligence, URL filtering, intrusion prevention, EVE, ISE, remediations, ZTNA overview). No page refused access.

## Changed files

- `sncf-2a-acp-existing-session.yaml`: the stem now says that the old rule applied no intrusion or file inspection. The guide says that changed criteria can apply to an existing connection that is being inspected, so the old text was too absolute. Source: DG `access-rules.html`
- `sncf-2a-dns-fail-fast.yaml`: near-duplicate of `sncf-2a-dns-action-match` (Drop or Domain Not Found, same objective). Rewritten on a source zone condition in a DNS rule. The id no longer describes the content. Source: DG `advanced-access-dns.html`
- `sncf-2a-sys-compliance-no-events.yaml`, `sncf-2a-sys-ucapl-effects.yaml`: reference title corrected to the page title ("Security certifications compliance"). Source: AG `system-compliance.html`
- `sncf-2b-disc-netflow-missing-data.yaml`: the Correlation Policies reference is replaced by the page that states the limits of NetFlow hosts. Source: DG `discovery-overview.html`
- `sncf-2b-id-special-identities-match.yaml`: the captive portal reference is replaced by the page that defines the four special identities. Source: DG `access-rules.html`
- `sncf-2b-nap-rule-needs-disabled-inspector.yaml`: second reference added; behaviour confirmed. Source: DG `access-intrusion.html`
- `sncf-2c-eve-without-decryption.yaml`: "In its protect mode" removed (EVE modes are to be avoided). Source: DG `encrypted-traffic-eve.html`
- `sncf-2c-ir-home-net.yaml`: no longer depends on the default values of the variable set; the exhibit is the variable set in use. The recommendation (define HOME_NET, then exclude it from EXTERNAL_NET) is confirmed. Sources: DG `access-intrusion.html`; https://docs.manage.security.cisco.com/cdfmc/r_predefined_default_variables.html
- `sncf-2d-nat-access-rule-address.yaml`: reference added that shows the real address in the access rule. Source: https://www.cisco.com/c/en/us/support/docs/security/firepower-management-center/212702-configure-and-verify-nat-on-ftd.html
- `sncf-2d-nat-catch-all-in-section-1.yaml`, `sncf-2d-nat-mapped-subnet-routing.yaml`: reference added that defines `translate_hits` and `untranslate_hits`. Source: https://www.cisco.com/c/en/us/support/docs/security/asa-5500-x-series-next-generation-firewalls/116388-technote-nat-00.html
- `sncf-2d-nat-exemption-zero-hits.yaml`: same reference; the explanation of option e now counts connections, not packets. Source: same tech note
- `sncf-2d-rt-virtual-router-dynamic.yaml`: "for IPv4 only" removed from the EIGRP explanation; the answer does not need it. Source: DG `routing-vrf.html`
- `sncf-2d-snort-double-inspection.yaml`: the options no longer rely on a VLAN condition, because access control rules match VLAN tags on inline sets only. Sources: DG `access-intrusion.html`, DG `access-rules.html`
- `sncf-2d-snort-rule-latency.yaml`: full reference title. Source: S3 `intrusion-performance/c_packet_and_intrusion_rule_latency_threshold_configuration.html`
- `sncf-2d-zt-second-login.yaml`: the explanation of option c no longer states a product rule that the page does not give. Source: DG `ztna-clientless.html`
- `sncf-2d-zt-universal-block-rule.yaml`: option a was a prefilter rule, whose effect the page does not describe. It is now a rule in the base policy, which is an access control rule and is ignored. Source: DG `ztna-universal.html`

## Doubts settled without a change

- **Trust and Fastpath skip discovery**: confirmed. DG `access-rules.html`, DG `advanced-access-prefilter.html`
- **Correlation**: no connection tracker on malware, traffic profile change or VPN troubleshooting events; allowed on connection, intrusion, discovery, user identity and host input events. An allow list creates no event on its initial evaluation. AG `correlation-policies.html`, AG `correlation-compliance-lists.html`
- **Order of the ISE procedure** (`id-user-control-steps`): confirmed. DG `identity-ise.html`
- **Layer priority and threshold types** (`ir-layer-priority`, `ir-threshold-count`): confirmed; 35 matches with a count of 10 give 3 events. S3 `intrusion-policies/t_editing_snort_3_intrusion_policies.html`, S3 `intrusion-policies/g_tuning_intrusion_policies_using_rules.html`
- **Merge and Replace, multiton instances** (`nap-*`): confirmed. S3 `network-analysis-policies/c_custom_network_analysis_policy_creation_for_snort3.html`
- **Counters of `show snort statistics`** (`snort-read-statistics`): confirmed. CR `s_8.html`
- **`show nat detail` with Origin / Translated**: this layout is in the command reference. CR `s_6.html`
- **Arithmetic and routing**: subnets, longest prefix, NAT order, QoS totals and rule shadowing were recomputed; no error found.
- **Retired names**: none is used as a correct answer.

## Not confirmed / left as is

- The 10.x Object Management page is truncated for WebFetch before variable sets and Security Intelligence lists. The cloud-delivered Management Center pages were used for these two subjects.
- `sncf-2a-dns-sinkhole-real-server`: the page confirms the two logging options, not which one suits a real sinkhole server. The question keeps the logic of the option names (log only, or block and log).
- `sncf-2d-snort-restart-changes`: the page lists what restarts Snort; that the other changes do not is deduced from their absence.
- `sncf-2d-snort-ml-statements`, `sncf-2d-snort-asymmetric-flow`: the wrong options contradict the described mechanism, but Cisco does not deny them word for word.
- `sncf-2d-rt-identity-nat-egress`, `sncf-2c-dev-time-based-rule`, `sncf-2b-id-everyone-unknown-checks`: scenarios built from documented rules; no Cisco page shows the exact case.
- `sncf-2d-rt-longest-prefix`: the layout of `show route` was not read again on CR `s_7.html`. The answer depends only on the prefixes.
- Titles of topic pages: WebFetch does not always return the HTML title. The titles of docs.manage.security.cisco.com pages are the page headings.

## Chapter to complete / correct

To correct:

- **23-dns-policy-security-intelligence**, table row "| Redeploy after a content change | Yes for a custom list, no for the Global lists | No |": wrong for a custom list. Deploy when the list is first added to a policy; replacing the contents of a list already in use needs no redeployment. Source: https://docs.manage.security.cisco.com/cdfmc/t_updating_security_intelligence_lists.html
- **31-gui-cli-troubleshooting**, "If `acl-drop` does not increase but the blocked packets in `show snort statistics` do, the block comes from Snort: go to the events, then to the engine debug.": wrong. Blocked Packets are "blocked in the data plane and not sent to Snort". The counter of flows that Snort dropped is Blacklisted Flows. Source: CR `s_8.html`
- **27-correlation**, table row "**Host profile qualification** | … | Malware events" and "Host profile qualification is not available for malware events; connection trackers are not available for malware, traffic profile and VPN troubleshooting events.": also unavailable for traffic profile changes and for the detection of a new IP host. Source: AG `correlation-policies.html`

To complete (tested in the bank, not taught or only in part):

- **21-system-settings-objects**, "You cannot turn off change management while tickets are still open: approve or discard them first.": name the ticket states that prevent it. Also: audit log to up to five syslog servers, one with TLS; client certificates from the same CA as the server certificate, with a risk of lockout. Source: AG `system-config.html`
- **21-system-settings-objects**, "An **FQDN** network object matches the addresses that DNS returns, so the device needs DNS servers in its platform settings.": add that the DNS servers of the Management interface are not used. Also: network wildcard masks (Snort 3, IPv4); source and destination ports of one rule share the transport protocol. Source: DG `objects-object-mgmt.html`
- **22-access-control-policy**, "A rule matches when **all** its configured conditions match: …": add that VLAN tag conditions match only on inline sets, and that a rule with zones is deployed only to devices that have interfaces in them. Also: Trust can prevent FTP or SIP secondary channels; recommended rule order by action. Source: DG `access-rules.html`
- **22-access-control-policy** or **25-network-analysis-intrusion-snort**: elephant flows, bypass and throttle (Snort 3; only under performance stress; not for trusted, prefiltered or fast-forwarded flows). Source: DG `advanced-access-elephant-flow.html`
- **23-dns-policy-security-intelligence**: conditions of a DNS rule (source zone, source network, VLAN, dynamic attributes); the rule action applies whatever the name of the list. Source: DG `advanced-access-dns.html`
- **25-network-analysis-intrusion-snort**, "Settings can be edited in the interface or as **JSON**. When you upload JSON, choose between merging with the existing overrides and replacing them.": add that the file wins for a common inspector with Merge, that Replace deletes all previous overrides, and that a new multiton instance needs its binder rule. Source: S3 `network-analysis-policies/c_custom_network_analysis_policy_creation_for_snort3.html`
- **25-network-analysis-intrusion-snort**, "**Threshold**: Limit, Threshold or Both, by source or destination": define the three types. Source: S3 `intrusion-policies/g_tuning_intrusion_policies_using_rules.html`
- **25-network-analysis-intrusion-snort**: packet and rule latency thresholds. Source: S3 `intrusion-performance/c_packet_and_intrusion_rule_latency_threshold_configuration.html`
- **25-network-analysis-intrusion-snort**: inspector rules disabled by default; asymmetric flows; inspection order (discovery, files and malware, intrusions); a flow inspected twice. Source: DG `access-intrusion.html`
- **26-discovery-detectors-eve**, "A basic detector can search for ASCII or hexadecimal patterns at any offset, or for typed patterns such as a URL, a user agent, an SSL host, …": add that SSL Host is compared with the server name of the Client Hello. Also: creating a user-defined application restarts Snort at once. Source: DG `discovery-app-detection.html`
- **29-nat**, "**Block allocation** reserves a block of ports for each host, for large-scale PAT.": add that it reduces translation logging. Source: DG `network-policies-nat.html`
- **33-engine-debug-system-support-trace** or **31-gui-cli-troubleshooting**: meaning of the counters of `show snort statistics`. Source: CR `s_8.html`

Checked and right, a source can be added:

- **29-nat**, "`translate_hits` counts new connections in the direction of the rule, `untranslate_hits` those in the opposite direction." Source: tech note 116388 (address above)
- **29-nat**, "**Access control rules use the real address.**" Source: tech note 212702 (address above)
- **22-access-control-policy** and **26-discovery-detectors-eve**: Trust and Fastpath skip discovery. Source: DG `access-rules.html`, DG `advanced-access-prefilter.html`
- **25-network-analysis-intrusion-snort**: the disabled inspector is still used, and shown as disabled. Source: DG `access-intrusion.html`

Not to add: "only users who belong to at least one group are downloaded" (report Q-sncf-2b, chapter 24). It was not found in the part of DG `identity-realms.html` that was read.
