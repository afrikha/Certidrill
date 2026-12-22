# Q-ssca-3b — 55 questions, 300-740 SSCA, domain `policies` (2026-12-22)

`content/ssca/questions/policies/ssca-3b-*.yaml`: 3.4.1 17, 3.5.1 12, 3.6.1 26. Types: single 40, multi 9, dragdrop 4, ordering 2. Difficulty: 14 easy, 27 medium, 14 hard. Correct answer is the longest option in 7 of 40 `single` questions; positions a to d: 10 each. `CERT=ssca npx tsx factory/validate.ts --prefix ssca-3b-`: 0 problem(s).

## Sources read

- Cisco Secure Access help (www.cisco.com, WebFetch extracts, not raw pages): AI Guardrails rule, AI guardrails classifications, AI Supply Chain report, AI Semantic Inspection report, App Discovery report, security profiles for internet access, access policy, internet access rules (overview and "add"), private access rules (overview, "add", troubleshooting), ZTA enforcement, rule defaults, global settings, Real Time DLP rule, Catalyst SD-WAN integration; Secure Access data sheet; tech note 222303 (source code and DLP).
- AWS WAF developer guide and Azure Web Application Firewall documentation (`curl`, own User-Agent).

## Chapter to complete / correct

- **Chapter 34, section `secure-access-conditions`, to correct:** "The traffic is then evaluated again from the top, so the rule that causes decryption must stand above the rules that depend on it (chapter 42)." The Cisco page gives the opposite: the rule that depends on the URL is on top, and a broader rule **below** it, with decryption enabled, triggers decryption; evaluation then restarts from the top. Chapter 42 already says "another, broader rule below it". Source: https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/internet-access-rules-intro/get_started_with_internet_access_rules.html
- **Chapter 34, to complete** (facts used by the questions; base `.../CiscoSecureAccessHelp/`):
  - the action of a saved rule can't be changed, and a rule with an empty private resource group is dropped entirely (`access-policies-intro/manage-access-policy.html`);
  - User Authentication Interval: once per interval for all private resources, not supported on iOS (`private-access-rules-intro/add_a_private_access_rule.html`, `access-policies-intro/rule_defaults_default_settings_for_access_rules.html`);
  - internet access posture profiles are global, not per rule (same rule defaults page);
  - posture isn't evaluated for branch connections (`private-access-rules-intro/get_started_with_private_access_rules.html`);
  - geolocation rules: Block only, no other destination type, top of the list with exceptions above (`internet-access-rules-intro/get_started_with_internet_access_rules.html`);
  - advanced application controls have no effect in Block, Warn or Isolate rules; encrypted files are blocked by default; schedule (`internet-access-rules-intro/add_an_internet_access_rule.html`).
- **Chapter 33, to complete:** App Discovery needs logging, and its labels don't block (`app-reports-intro/app-discovery-report.html`); file criteria of an AI Guardrails rule, unclassified files included; source code goes through a Real Time rule with the Source Code identifier (https://www.cisco.com/c/en/us/support/docs/security/secure-access/222303-implement-dlp-in-secure-access-to-restri.html).
- **Chapter 32, to complete:** challenge at a lower limit after a blocking rate rule (https://docs.aws.amazon.com/waf/latest/developerguide/waf-captcha-and-challenge-best-practices.html); client fingerprint, learning phase, shared counters, order of the response to an attack (https://learn.microsoft.com/en-us/azure/web-application-firewall/shared/application-ddos-protection).

## Doubts, points for the review

- `ssca-3b-url-path-decryption` uses the rule logic that chapter 42 (4.2.1) also teaches: compare with the 4.2.1 batch.
- `ssca-3b-most-specific-resource` and `ssca-3b-duplicate-resource`: near chapter 34, other data. `ssca-3b-attack-or-growth`: the two anomalies are on the Azure page; that ordinary readers also load the images of a page is general knowledge.
- "Allow override with business justification" is on the AI Guardrails page, but the Real Time page limits it to endpoint channels: not tested.
- `ssca-3b-learning-phase`, `-two-tier-rate` and `-flood-response-order` name the provider in the stem because the behavior is specific to it.
- The page titles of "Add an Internet Access Rule", "Add a Private Access Rule", "Get Started With Private Access Rules", the two rule settings pages, the AI Guardrails rule page and the tech note come from links, search results or existing content, not from the title line of the page.
- The title of the tech note 222303 names a commercial AI application. It appears only in the reference of `ssca-3b-source-code-rule`. "Microsoft Copilot" appears in `ssca-3b-copilot-direction`, as in chapter 33.
- Two drafts were dropped because `ssca-3a-` and one because `ssca-3c-` test the same decision (address typed in a rule, change of the default IPS profile, shared service VPN ID).

## Rule not respected twice

One message held two `www.cisco.com` fetches (AI Supply Chain report and AI Semantic Inspection report); another held one `www.cisco.com` fetch and a local shell command. All the other `www.cisco.com` fetches were alone in their message, and none used `curl`. No access was refused; one Azure address answered 404. No instruction to follow was seen in the pages.
