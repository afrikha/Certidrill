# FIX-ssca-course, part 2: chapters 31 to 36 and their quizzes (2026-12-22)

Six chapters and two quizzes changed. Section markers, objectives, ids, types and difficulty are unchanged; everything stays `status: draft`. No bank question and no profile line changed.
Checks: `npx tsx factory/check-cert.ts ssca`: 0 problem. `npx tsx factory/check-quiz.ts ssca <chapter>` for 31 to 36: 0 problem, 0 warning. `npm run -s content:validate -- --cert ssca`: 0 problem, 0 warning.
Length (`wc -w`): 31 about 2,240, 32 about 2,470, 33 about 2,390, 34 about 2,630, 35 about 2,490, 36 about 2,620. Above 2,200 because of facts that bank or quiz questions rely on.

- `CSA` = `https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/`
- `OP` = `https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/`

The `www.cisco.com` pages were read as WebFetch extracts, not as raw pages; the AWS, Microsoft, Meraki, RFC and developer.cisco.com pages with curl.

## Changes

### 31-cloud-encryption
- MACsec: ExpressRoute Direct only, not a provider's circuit; Direct Connect dedicated connections, link aggregation groups and partner interconnects, not hosted connections. https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-encryption ; https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html
- Disabled key: example of the attached EBS volume; disable first, delete later (section and key point). https://docs.aws.amazon.com/kms/latest/developerguide/unusable-kms-keys.html ; https://docs.aws.amazon.com/kms/latest/developerguide/deleting-keys.html
- TCP listener passes TLS through. https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html
- Certificate hidden from passive sensors in TLS 1.3; `TLS_RSA_WITH_*` without forward secrecy. https://www.rfc-editor.org/rfc/rfc9846.html ; https://www.rfc-editor.org/rfc/rfc9325.html
- Scope of EBS encryption; `kms:Decrypt` to read an S3 object. https://docs.aws.amazon.com/ebs/latest/userguide/how-ebs-encryption-works.html ; https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html

### 32-private-inspection-waf-ddos
- **Corrected** (exam trap, symptom table, key point): global decryption off does not disable IPS, file inspection or file type blocking; they lose their effect on encrypted traffic, and unencrypted traffic is not affected. `CSA`access-policies-intro/manage_global_settings_for_access_rules.html
- File label criterion: name of the sensitivity label, not its display name; case-sensitive. `CSA`data-loss-prevention-intro/add_a_real_time_rule_to_the_data_loss_prevention_policy.html
- Conditions of decryption (TCP without UDP), and no DLP with the **Any** private destination, an open point of C-ssca-4 that is now read on the page. `CSA`private-resources-intro/manage_private_resources.html
- Certificate with its key, PEM, intermediate certificates. `CSA`certificates-intro/manage_certificates_for_private_resource_decryption.html
- Archives above 16 levels, corrupt files and scanning errors are blocked. `CSA`file-inspection-analysis-intro/manage_file_inspection_and_file_analysis.html
- File type controls evaluate the extension and the type. `CSA`file-type-controls-intro/manage-file-type-control.html
- Decryption logging (global settings page above); **Log Only Security Events**. `CSA`private-access-rules-intro/add_a_private_access_rule.html
- WAF: scope-down statement and requests of a client over the general limit; second rule with CAPTCHA or Challenge. https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based-request-limiting.html ; https://docs.aws.amazon.com/waf/latest/developerguide/waf-captcha-and-challenge-best-practices.html
- WAF: attack or organic growth, client fingerprint, count per country, learning phase of 24 hours on Application Gateway. https://learn.microsoft.com/en-us/azure/web-application-firewall/shared/application-ddos-protection

### 33-ai-defense-access-guardrails
- Source code: the example of the first table is now customer data, and the DLP row speaks of source code **files** (machine learning identifier, not for form data). `CSA`built-in-data-identifiers-intro/built-in_data_identifiers.html
- Gateway: its URL replaces the URL of the model; connection opened from the data plane only. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/AI_defense_on_Cisco_AI_PODs_reference_architecture.html
- Inspection API: one key per connection, regenerated key and 401 (https://developer.cisco.com/docs/ai-defense-inspection/authentication/); every turn submitted (https://developer.cisco.com/docs/ai-defense-inspection/inspect-model-response-request-or-output/); no event when the request names the rules (https://developer.cisco.com/docs/ai-defense-management/introduction/); MCP results and notifications (https://developer.cisco.com/docs/ai-defense-inspection/inspect-an-mcp-json-rpc-2-0-message/)
- Lists of allowed and blocked tools at runtime. https://www.cisco.com/c/en/us/products/collateral/security/ai-defense/ai-defense-ds.html
- No custom identifier for AI guardrails: Real Time DLP rule for the company's own terms. `CSA`ai-guardrails-data-classification-intro/manage-ai-guardrail-classifications.html
- Files without a label; Copilot limit dated. `CSA`data-loss-prevention-intro/add_an_ai_guardrails_rule_to_the_data_loss_prevention_policy.html
- App Discovery needs logging, labels do not block. `CSA`app-reports-intro/app-discovery-report.html

### 34-edge-application-policy
- Decryption and rule order (point "FIRST" of the notes): the chapter already agreed with the Cisco page; text kept. `CSA`internet-access-rules-intro/get_started_with_internet_access_rules.html
- Geolocation rules, same page. Action of a saved rule, empty resource group: `CSA`access-policies-intro/manage-access-policy.html
- SAML for users and groups behind a branch, no posture for branches, rule-level IPS and security profiles not compatible with ZTA-enrolled devices as source: `CSA`private-access-rules-intro/get_started_with_private_access_rules.html
- Global posture for internet access: `CSA`access-policies-intro/rule_defaults_default_settings_for_access_rules.html ; encrypted files and schedule: `CSA`internet-access-rules-intro/add_an_internet_access_rule.html
- Monitor action, URL and application in one rule. https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/access-rules.html
- Policy-based routing: user groups, trusted DNS servers. https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/cvd/secure-firewall-sdwan-deployment-guide.html
- Self zone (default action, BFD, IPsec) and IPv6 rules. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/app-aware-firewall.html
- Meraki, new table and two sentences: hybrid spoke (https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/SASE/Getting_Started/Cisco_Secure_Access_Integration_-_Design_Best_Practices); sessions started by an IPsec peer (https://documentation.meraki.com/SASE_and_SD-WAN/MX/Design_and_Configure/Configuration_Guides/Site-to-site_VPN/Site-to-site_VPN_Firewall_Rule_Behavior); default route through a hub, FQDN, cellular failover (https://documentation.meraki.com/SASE_and_SD-WAN/MX/Design_and_Configure/Configuration_Guides/Firewall_and_Traffic_Shaping/MX_Firewall_Settings); exit hub (https://documentation.meraki.com/SASE_and_SD-WAN/MX/Design_and_Configure/Configuration_Guides/Site-to-site_VPN/Site-to-Site_VPN_Settings); group policy on a VLAN (https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/Creating_and_Applying_Group_Policies); QUIC (https://documentation.meraki.com/SASE_and_SD-WAN/MX/Operate_and_Maintain/Content_Filtering_and_Threat_Protection/Content_Filtering)

### 35-secure-workload-segmentation
- **Corrected** (section, table, key point): the exploit count is the number of times that the CVE was seen exploited during the previous year. `OP`view-vulnerability-dashboard.html, also for the updates every 24 hours and the data packs.
- **Corrected**: the catch-all is that of the lowest-priority enforced workspace, as in chapter 36. `OP`manage-policy-lifecycle-in-secure-workload.html
- Effective query, draft state, commit, impact review; limits of the pod scan. `OP`manage-inventory-for-secure-workload.html
- Package Visibility, Preserve Rules disabled by default, broadcast and multicast options. `OP`deploy-software-agents.html
- Merge, Override, catch-all option, manual changes, network discovery policy for virtual patching. https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/integration/fmc/cisco-secure-workload-and-fmc-integration-guide.html
- AWS security groups hold allow rules only. https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html

### 36-secure-workload-policy-lifecycle
- **Corrected**: the confidence is a column of the discovered policies, not a filter of the Conversations view. `OP`manage-policy-lifecycle-in-secure-workload.html
- Same page: redundant policy removal (branch only), compression, single scope and branch, service discovery on agent, inventory without an agent, approved policies, new discovery after a change of members, deleted later versions, no request without a primary workspace, provider's policy that remains, other workspaces to analyze, RST flows, quick analysis in both directions.
- **Enforcement wizard rewritten** with what an opened page says: primary workspace, choice of the version, other workspaces, **Accept and Enforce**; `p*` is created by each new analysis. Removed because not seen on an opened page: comparison with the version in force, list of impacted workloads and of inherited policies. https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/3_9/cisco-secure-workload-user-guide-on-prem-v39/manage-policy-lifecycle-in-secure-workload.html
- Check-in every 30 minutes, inactive after more than two missed ones, **Skipped**: `OP`monitor-configurations-in-secure-workload.html ; 2.5 MB and 7.5 MB: `OP`configuration-limits-in-secure-workload.html
- Conversations and Detailed fidelity, PID/User Lookup, two enforcement alerts: `OP`deploy-software-agents.html ; OpenAPI and HTTP proxy: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-saas-v40/m-flows.html
- Segmentation Compliance Score. `OP`view-security-dashboard.html

### Quizzes
- `ssca-qz-34-03`: rested on two facts joined; the stem now gives the first-match rule. `CSA`access-policies-intro/manage-access-policy.html
- `ssca-qz-33-10`: the Copilot limit is dated in the explanation. Same source as the guardrails rule above.
- Quizzes 31, 32, 35 and 36 were reread and not changed: the other doubts of the QZ reports are covered by the stem, the exhibit or a documented sentence.

## Not confirmed / left as is

- **Global decryption setting:** the help page says that the features are not disabled, but also describes the setting as the one that enables or disables the IPS. The chapter follows the explicit sentence on the effect.
- **Files above 50 MB:** the page says in one sentence that only the first 50 MB are scanned and that files above 50 MB are not scanned. Text of chapter 32 kept.
- **Enforcement section of the 4.0 guide:** still not readable; the wizard rests on release 3.9. The return to an earlier version follows from the choice of the version, no sentence says it.
- **Istio sidecar ports:** 15006 seen on the page; the paragraph on changed mesh settings was cut in my extract, it was read for QZ-ssca-35.
- **Discovery of a branch, inventory:** Cisco says that agentless addresses are left out except in three cases; the chapter gives these cases.
- **Precedence between `enabled_rules` and the policy:** the authentication page allows `enabled_rules` only for connections without a policy, another page disagrees (Q-ssca-3a). Not taught.
- **AI Defense user guide:** one guessed address on securitydocs.cisco.com answered 404; not pursued. The chapter names no individual guardrail.
- **Multicloud Defense** as an enforcement point of AI Defense: documented, left out because the profile excludes it.
- Not added, already in chapters 42, 44, 49 or 51: Microsoft 365 Compatibility, advanced application controls, user authentication interval, Attack Surface score.

## Priority for the human review

- Chapter 36, enforcement wizard (release 3.9, see above).
- Chapter 34, hybrid spoke: Meraki marks the page as a draft (FIX-ssca-bank-policies-2).
- Chapter 33, Copilot limit and scope of AI semantic inspection: check again before publication.

## Process notes

- **Rule not respected twice:** the first fetch of the Real Time DLP rule page was sent in the same message as a fetch of an AWS page, and the fetch of "Manage the Access Policy" in the same message as an empty shell command. The other `www.cisco.com` fetches were alone in their message; none used curl.
- No access was refused. No instruction addressed to an AI was seen in the pages. No git command was run.
