# QZ-sncf-25-network-analysis-intrusion-snort — end-of-chapter quiz, SNCF, chapter `25-network-analysis-intrusion-snort`

Date: 2026-12-22. 10 questions in `content/sncf/quizzes/25-network-analysis-intrusion-snort.yaml`, all `status: draft`. Types: 5 single, 3 multi, 1 dragdrop, 1 ordering. Objectives: 2.4.2 = 4, 2.2.4 = 3, 2.6.1 = 3.

| Position | Objective | Type | Difficulty | What is tested |
| --- | --- | --- | --- | --- |
| 1 | 2.4.2 | single | 1 | Base policy when access comes before protection |
| 2 | 2.6.1 | single | 1 | IPS license for intrusion inspection |
| 3 | 2.2.4 | single | 2 | Testing one inspector rule without the Detection mode |
| 4 | 2.4.2 | single | 2 | Correcting a custom rule, which can't be edited |
| 5 | 2.6.1 | multi | 2 | What reduces the work of Snort, and what reduces only events |
| 6 | 2.4.2 | single | 3 | Threshold type and tracking, with counts per source and server |
| 7 | 2.4.2 | ordering | 3 | From an undiscovered network to deployed recommendations |
| 8 | 2.2.4 | dragdrop | 3 | Effective inspector values after a Merge upload and an LSP |
| 9 | 2.6.1 | multi | 3 | Signature, SnortML and decryption, from four test results |
| 10 | 2.2.4 | multi | 3 | Wrong direction in a network analysis rule, and Drop or Reject |

Check: `npx tsx factory/check-quiz.ts sncf 25-network-analysis-intrusion-snort`: 0 problem(s), 0 warning(s).

## Sources (2026-12-22)

- WebFetch, one cisco.com call per message, no refusal: Snort 3 guide (tuning with rules, editing, custom network analysis policy, advanced settings, recommendations, access control rule pages); inspector reference (`m_snortml`, `m_sip`, `m_ssh`, `m_smtp`, `m_binder`); 10.x device guide (`access-intrusion`, `get-started-deployment`); 10.x administration guide (`system-licenses`, first 100,000 characters). Two guessed inspector addresses (`m_snort_ml`, `m_ftp_server`) returned 404.
- WebFetch returns the answer of a small model with short quotes. Most of `access-intrusion` was also read in full text, from the copy saved by R-cisco-15.

## Doubts

1. **Q8**: the old defaults are the real ones (ssh 19600 and 80, smtp 512, sip 256). The "new LSP" defaults are invented; the exhibit title says "example". For an inspector that is both in the file and in the policy, the page says only that the file takes precedence. It doesn't say what happens to other overrides of the same inspector, so the question avoids this case.
2. **Q9**: no Cisco page read says that SnortML needs decryption for HTTPS. It is deduced from the general rule on encrypted payloads and from the HTTP inspector that SnortML requires. The state of the SnortML rule is given in the exhibit, so the question doesn't depend on the base policies that enable it.
3. **Q10**: the page says that the source zone is the zone where the traffic originates. The case itself (rule written for one direction only) is ours, as are the exhibits.
4. **Q5**: "a disabled rule is not evaluated" is documented. The effect of each option on the load is our conclusion.
5. **Q7**: the page asks for discovered hosts. The deployment of the discovery policy as a separate step comes from the general rule on policy changes.
6. **Q4**: the page adds that a rule must be set to Disable before its deletion; the option doesn't mention this step.

## Mock-exam questions

No error found in the 41 questions of these objectives. Some quiz facts are also tested there one at a time (rule actions, upload options, threshold type Threshold, SnortML rule set to Block in `sncf-4b-ai-snortml-rule-block`); situations and decisions differ. `sncf-2b-nap-rule-needs-disabled-inspector`, marked "to confirm" in the pipeline notes, is confirmed by the full text of `access-intrusion` (see point 6 below).

## Chapter to complete / correct

Chapter `25-network-analysis-intrusion-snort` (`content/sncf/course/chapters/25-network-analysis-intrusion-snort.en.md`). Sources:

- INTRUSION = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/access-intrusion.html
- DEPLOY = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/get-started-deployment.html
- NAP = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/snort3/snort3-custom-policies/network-analysis-policies/c_custom_network_analysis_policy_creation_for_snort3.html
- NAPRULES = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/snort3/snort3-custom-policies/advanced-nap-access-control/c_advanced_settings_for_network_analysis_policies.html
- TUNING = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/snort3/snort3-custom-policies/intrusion-policies/g_tuning_intrusion_policies_using_rules.html
- EDIT = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/snort3/snort3-custom-policies/intrusion-policies/t_editing_snort_3_intrusion_policies.html
- SNORTML = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/snort3-inspectors/snort-3-inspector-reference/m_snortml.html

1. **To check**, section `snort-engine`, sentence "Some changes restart Snort at deployment and interrupt inspection for a short time; changing the total number of intrusion or network analysis policies in use is one of them.": NAPRULES confirms it for network analysis policies. No page read confirms it for intrusion policies, and the restart list of DEPLOY names neither. No question depends on it.
2. **To complete**, section `tuning`, row "**Threshold**: Limit, Threshold or Both, by source or destination": define the three types. Limit logs the first matches up to the count, Threshold logs one event each time the count is reached, Both logs one event per period after the count is reached. A rule has only one threshold: a new one overwrites it (used by Q6). Source: TUNING.
3. **To complete**, section `network-analysis-policy`, sentence "When you upload JSON, choose between merging with the existing overrides and replacing them.": with Merge, the file takes precedence for the inspectors that it contains; Replace removes all previous overrides (used by Q8). Source: NAP.
4. **To complete**, same section, sentence "every uploaded value becomes an override that no longer follows Talos updates.": this is also true of a value equal to the default (used by Q8). Source: NAP.
5. **To complete**, section `custom-rules`, sentence "A Snort 3 custom rule cannot be edited in place: delete it and create it again.": the rule must first be set to Disable, and a rule group must be excluded from all intrusion policies before its deletion. Source: TUNING.
6. **Confirmed**, section `two-policies`, sentence "If an intrusion rule needs an inspector that is disabled in the network analysis policy, the system uses the inspector anyway with its current settings, while the interface still shows it as disabled.": INTRUSION says that the system automatically enables and uses the inspector. The words "with its current settings" are not in the 10.x text. No question depends on them.
7. **To complete**, section `snort-engine`, sentence "It is an inspector (`snort_ml`) with its own intrusion rule.": the rule is 411:1, and enabling it also enables the inspector. Source: SNORTML.
8. **To complete**, section `groups-overrides-recommendations`, sentence "A **rule override** is not changed by later LSP updates.": a rule stays overridden even if its action is set back by hand to the default; only "Revert to default" removes the override. Source: EDIT. No question depends on it.
9. **To complete**, section `two-policies`: a network analysis policy and an intrusion policy are selected separately, and the system doesn't coordinate the pair; the zones of a network analysis rule follow the direction in which the traffic originates (used by Q10). Sources: INTRUSION, NAPRULES.
