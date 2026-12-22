# C-ssca-4 — chapters 32, 33, 34, 35 (2026-12-22)

Files: `content/ssca/course/chapters/{32-private-inspection-waf-ddos,33-ai-defense-access-guardrails,34-edge-application-policy,35-secure-workload-segmentation}.en.md`. Check: 0 problem for the four chapters; 2,180 to 2,197 words each (`wc -w`).

## Sources read (WebFetch, extracts and not raw pages)

`CSA` = `https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/`

- 32: `CSA`private-access-rules-intro/add_a_private_access_rule.html and troubleshoot_private_access_rules.html; `CSA`security-profiles-intro/security-profiles-for-private-access.html; `CSA`file-inspection-analysis-intro/manage_file_inspection_and_file_analysis.html; `CSA`ips-profiles-intro/manage_ips_profiles.html; `CSA`traffic-decryption-intro/manage_traffic_decryption.html; `CSA`data-loss-prevention-intro/add_a_real_time_rule_to_the_data_loss_prevention_policy.html; https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html, types-of-ddos-attacks.html, waf-rule-statement-type-rate-based-high-level-settings.html (same folder); https://learn.microsoft.com/en-us/azure/web-application-firewall/shared/application-ddos-protection; https://www.cisco.com/c/en/us/products/collateral/security/sec-cloud-waf-protect-service-plan-ds.html
- 33: https://www.cisco.com/c/en/us/products/collateral/security/ai-defense/ai-defense-ds.html; https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/AI_defense_on_Cisco_AI_PODs_reference_architecture.html (gateway or API, connections, data plane); https://www.cisco.com/c/en/us/products/collateral/security/secure-access/secure-access-ds.html; `CSA`data-loss-prevention-intro/add_an_ai_guardrails_rule_to_the_data_loss_prevention_policy.html; `CSA`ai-guardrails-data-classification-intro/manage-ai-guardrail-classifications.html; `CSA`ai-related-reports-intro/ai_supply_chain_report.html and get-started-with-mcp-semantic-agent.html
- 34: `CSA`access-policies-intro/manage-access-policy.html; `CSA`internet-access-rules-intro/get_started_with_internet_access_rules.html; `CSA`private-access-rules-intro/about-zta-enforcement.html; `CSA`secure-access-integrations-intro/integrate-catalyst-sd-wan.html; https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/security/ios-xe-17/security-book-xe/m-firewall-17.html; https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/cvd/secure-firewall-sdwan-deployment-guide.html; Meraki: MX_Firewall_Settings, Layer_3_and_7_Firewall_Processing_Order, Using_Layer_3_Firewall_Rules, Site-to-Site_VPN_Firewall_Rule_Behavior, Cisco_SASE:_Sites_Connectivity, Cisco_Secure_Access_Integration_-_Design_Best_Practices
- 35: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-saas-v40/m-segmentation.html; `…/cisco-secure-workload-user-guide-on-prem-v40/deploy-software-agents.html` and `manage-inventory-for-secure-workload.html`; https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/use-case/m-zero_trust_microsegmentation.html; https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/integration/fmc/cisco-secure-workload-and-fmc-integration-guide.html

The Threat Defense access control facts of chapter 34 (default actions, Monitor, Trust, early packets, policies on Allow rules) come from the reviewed chapter SNCF 22, not from a page read again.

## Doubts (no question may depend on them)

- **"Any" private destination and DLP.** SCOR 43 says that a rule with "Any" private destination is not sent to the DLP engine. The parts of the DLP pages read here do not say it: left out.
- **IPS lists.** Cisco calls "Balanced Security and Connectivity" less strict than "Connectivity Over Security", which contradicts the other lists: ranking of the lists not taught.
- **Rule-level IPS and security profiles with ZTA-enrolled device sources** (SCOR 41): not seen in the parts read, left out.
- **AI Defense user guide** (`securitydocs.cisco.com/docs/ai-def/user/…`): the pages opened return only their menu. `developer.cisco.com` pages for the AI Defense APIs returned the home page or did not answer. No individual guardrail or rule name is taught, only the three families. Gateway or API comes from the AI PODs reference architecture.
- **AI supply chain and MCP** functions exist in both products: a question must state whether a user downloads or a developer integrates.
- **Source code in prompts:** the data sheet says Secure Access controls it; whether an AI Guardrails classification covers it is not stated. The chapter sends it to a real-time DLP rule.
- **AI semantic inspection:** no monitor-only mode is described; not tested.
- **Secure Workload:** what happens to the enforced rules when the agent loses its connection is not stated in the part read. When a workload leaves a CVE filter after patching is not stated either: left out. The mechanism for Linux Kubernetes pods was not verified.
- **Meraki site-to-site outbound rules:** the page read does not state the default action.
- **Illustrative, not product facts:** group names, ports, thresholds and rule tables in the exhibits; the column layout is ours.

## Process notes

- **Rule not respected once:** one message held a `www.cisco.com` fetch (file inspection page) together with a `docs.manage.security.cisco.com` fetch. Every other `www.cisco.com` fetch was alone in its message. No `curl`.
- No instruction addressed to an AI was seen in the pages. One guessed address (`m-unified-security-policy.html`) answered 404.
