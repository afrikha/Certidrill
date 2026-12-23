# Q-ssca-3a — QUESTIONS, SSCA (300-740 v2.0), domain policies, 2026-12-22

## Result

- 46 questions in `content/ssca/questions/policies/`, prefix `ssca-3a-`: 3.1.1 = 15 (`tls-`, `s3-`, `kms-`…), 3.2.1 = 17 (`spa-`), 3.3.1 = 14 (`aid-`).
- Types: 33 single, 8 multi, 3 dragdrop, 2 ordering. Difficulty: 11 easy, 25 medium, 10 hard. 16 questions have an exhibit.
- `CERT=ssca npx tsx factory/validate.ts --prefix ssca-3a-` → 0 problem(s); `content:validate` → 0 problem(s), 0 warning(s).
- Singles: right answer a 7, b 9, c 10, d 7; it is the longest option in 8 of 33.
- Two drafts were replaced because `ssca-3b-change-rule-default` and `ssca-3b-typed-destination-ips` test the same decisions. 3d had no file yet when the comparison was made.

## Sources (read 2026-12-22)

- Secure Access help on www.cisco.com (WebFetch, one per message): private access rules and their troubleshooting, private resources, certificates for private resources, traffic decryption, global settings, rule defaults, IPS profiles, file inspection, file type controls, security profiles for private access, real-time DLP rules; tech note 222492. WebFetch gives extracts, not raw pages.
- AI Defense: data sheet, AI PODs reference architecture, and **the Inspection API and Management API documentation on developer.cisco.com, which is readable** (`curl --compressed`; index in `https://developer.cisco.com/docs/ai-defense-inspection/llms.txt`).
- AWS (S3, KMS, EBS, ELB, VPN, Direct Connect, IAM), Google Cloud (encryption in transit, envelope encryption, CMEK), RFC 9846, 9325, 4301, 2784.
- `securitydocs.cisco.com` (AI Defense user guide, Secure Access help) returns the menu and an empty article, with WebFetch and with curl. Not worked around: no question depends on it.
- No instruction addressed to an AI was seen in the pages.

## Doubts and choices

- **Inspection API, rules against policy:** the Authentication page says that a request can't override the policy of the connection with `enabled_rules`; the Best Practices page says that the rules of a chat request take precedence. No question on this. `aid-api-no-event` says that the connection has no policy; "no event with rules in the request" is on two pages.
- **`aid-policy-reading`**: the policy table is ours. The families follow the data sheet (malicious URLs = security, health data = privacy, harmful content = safety).
- **`aid-agent-tool`**: the data sheet names tool allowlists and blocklists for MCP at runtime, without the screen.
- **`spa-file-analysis-order`**: the step in which the first user receives the file isn't in the list, because the page doesn't place it against the submission to the sandbox.
- **`spa-decrypt-protocol`**: from the instruction "Select a protocol that includes TCP and does not include UDP" for decrypted addresses. The question asks for the setting to correct, not for a symptom.
- **`spa-incomplete-chain`**: the pages ask for the intermediate certificates and say that devices must validate the certificate. The warning on the laptops is given in the stem.
- **`kms-disable-first`**, option d: that an alias isn't needed to use a key is general AWS KMS knowledge, not read on the cited page.

## Chapter to complete / correct

`CSA` = `https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/`

- **32**, "Turning decryption off globally to repair one application also ends intrusion prevention, file inspection and file type blocking everywhere." Too strong: the features aren't disabled, they become less effective for encrypted traffic, and unencrypted traffic isn't affected. Source: `CSA`access-policies-intro/manage_global_settings_for_access_rules.html
- **32**, decryption list ("The certificate that the resource needs is present in Secure Access."): add the private key, PEM only, the intermediate certificates, and the protocol choice (TCP without UDP). Sources: `CSA`private-resources-intro/manage_private_resources.html and `CSA`certificates-intro/manage_certificates_for_private_resource_decryption.html
- **32**, table row "Antivirus scanner": add that archives nested deeper than 16 levels, corrupt files and scanning errors are blocked. Source: `CSA`file-inspection-analysis-intro/manage_file_inspection_and_file_analysis.html
- **32**, file type controls: add that the real type is evaluated, not only the extension. Source: `CSA`file-type-controls-intro/manage-file-type-control.html
- **32**: add decryption logging (global settings, then Activity Search) and **Log Only Security Events**. Sources: tech note https://www.cisco.com/c/en/us/support/docs/security/secure-access/222492-troubleshoot-secure-access-decryption-an.html and `CSA`private-access-rules-intro/add_a_private_access_rule.html
- **32**, open point of C-ssca-4 on DLP and the "Any" private destination: the note is on `CSA`private-resources-intro/manage_private_resources.html (Secure Access doesn't run DLP on that traffic). No question here uses it.
- **33**, runtime section: add MCP inspection (a tool result is sent with the `method` and `params` of its call; notifications aren't inspected), one API key per connection, and "rules named in the request: result in the response only, no event". Sources: https://developer.cisco.com/docs/ai-defense-inspection/inspect-an-mcp-json-rpc-2-0-message/ and https://developer.cisco.com/docs/ai-defense-management/introduction/
- **33**, "Data location": add that the connection is opened from the data plane only. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/AI_defense_on_Cisco_AI_PODs_reference_architecture.html
- **31**: add that a load balancer with a TCP listener passes TLS through without decrypting (https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html), what EBS encryption covers (https://docs.aws.amazon.com/ebs/latest/userguide/how-ebs-encryption-works.html), "disable a key when in doubt, delete only when sure" (https://docs.aws.amazon.com/kms/latest/developerguide/deleting-keys.html), and that TLS 1.2 suites with static RSA have no forward secrecy (RFC 9325).
