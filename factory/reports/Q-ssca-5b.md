# Q-ssca-5b — QUESTIONS, SSCA (300-740 v2.0), domain operations, 2026-12-22

## Result

- 32 questions in `content/ssca/questions/operations/`, prefix `ssca-5b-`: 5.3.1 = 15, 5.4.1 = 17.
- Types: 24 single, 5 multi, 2 dragdrop, 1 ordering. Difficulty: 8 easy, 16 medium, 8 hard. 13 questions have an exhibit.
- `CERT=ssca npx tsx factory/validate.ts --prefix ssca-5b-` → 0 problem(s); `content:validate` → 0 problem(s), 0 warning(s).
- Singles: right answers a 6, b 6, c 6, d 6; the right answer is the longest option in 6 of 24.
- Compared by keyword search (Activity Search, Events report, Splunk, XDR, S3, webhook, enrollment) with the SSCA questions present at that time (5a, and 4a to 4e in progress) and with those of SCOR; not a full reading of these batches.

## Sources (read 2026-12-22)

- Secure Access help, `https://securitydocs.cisco.com/docs/csa/olh/<number>.dita`, read with `curl` and its own User-Agent. The article is in the page before the menu, so the raw text is complete. Pages used: 119344, 119666, 119682, 119738, 119774, 120956, 121190, 121193, 121203, 121231, 121239, 121998, 122027, 122081, 122367, 136516, 152901, 152903, 160391, 160673, 160790, 161062, 161097, 169735, 170143, 170480, 173218.
- XDR help (docs.xdr.security.cisco.com): Secure Access integration, Splunk Enterprise integration, Detections, Incident Tuning.
- developer.cisco.com: guides of the Secure Access add-on and app for Splunk (raw text with `curl --compressed`).
- AWS: How Amazon S3 works with IAM (object ARN for `s3:PutObject`).
- No page of `www.cisco.com` was needed. No site refused access. No instruction addressed to an AI was seen in the text read.

## Doubts and choices

- `web-block-firewall-event`: the page gives two exceptions to the suppression of firewall events. The exhibit excludes the first one (same rule), so the second is the answer.
- `bucket-policy-resource`: the policy is the one of page 121203, with one error added. The effect of the missing `/*` comes from the AWS page.
- `own-bucket-properties`: only the periods and Object Lock are documented as unsupported. The page says nothing about the other properties, and the explanation says it in this way.
- `managed-bucket-key-expired`: page 121190 says that the logs continue and that the organization must regenerate the key to access the bucket. The dates of the exhibit are ours.
- `xdr-splunk-investigate-empty`: the page says that the query needs CIM-compliant data and the CIM add-on. The symptom (no result) is the stem's.
- `alert-action-wrong-org` and `app-role-incidents` rest on one page, the guide of the app: priority list for the human review, because the app changes often.
- Page 160597 says that webhooks can use OAuth 2.0 and tokens, page 161102 only Basic: no question on this.
- Page 119983 says that branch connections to private resources are recorded in the Admin Audit log, which contradicts page 119339: no question on this.
- Shortened messages in the tunnel log exhibit are illustrative, as the exhibit title says.

## Chapter to complete / correct

- **52**, "Each user can choose another time zone, but **exported logs stay in UTC**." True for the log files in S3 only. A report exported to CSV uses the time zone of the account: https://securitydocs.cisco.com/docs/csa/olh/122081.dita. Same correction in the key points ("exports are in UTC").
- **52**, Activity Search: add the Event Type filter (AND, one type per event), the column Rule Identity, the system-generated DNS rule names, File Name (needs File Type Control or File Inspection): https://securitydocs.cisco.com/docs/csa/olh/121998.dita; and tenant controls shown as Allowed: https://securitydocs.cisco.com/docs/csa/olh/120956.dita
- **52**, Events report: add the two exceptions in full (different rules, security feature), decryption events limited to traffic inspected by IPS (https://securitydocs.cisco.com/docs/csa/olh/152901.dita), the reuse of an Event ID (https://securitydocs.cisco.com/docs/csa/olh/136516.dita) and the reading of browser-based flows (https://securitydocs.cisco.com/docs/csa/olh/173218.dita).
- **52**, report table: add Network Tunnel Group Usage, resource connector logs and the Zero Trust Access tab of the Remote Access Log (https://securitydocs.cisco.com/docs/csa/olh/152903.dita), and de-identification (https://securitydocs.cisco.com/docs/csa/olh/119738.dita).
- **52**, Overview table, row Security: say that the banner is for the certificates of private resource decryption; SAML and VPN certificates are in Users and Groups (https://securitydocs.cisco.com/docs/csa/olh/119666.dita, 119682).
- **53**, path 1: add the pause of the export after 24 hours of failure, the loss of the kept files, no email, manual restart (https://securitydocs.cisco.com/docs/csa/olh/160673.dita); expired key of a Cisco-managed bucket (121190); schema upgrade that can't be undone (121239).
- **53**, "The log header must be enabled in the export": add the difference with automatic discovery, and the Date Boundary Grace Period (https://developer.cisco.com/docs/cloud-security/cisco-cloud-security-add-on-for-splunk/).
- **53**, app: add the scopes for destination lists, the three roles, and the alert action limited to the selected organization (https://developer.cisco.com/docs/cloud-security/cisco-cloud-security-app-for-splunk/); network restrictions of an API key (119774).
- **53**, XDR: add include and exclude rules (https://docs.xdr.security.cisco.com/Content/Administration/incident-tuning.htm) and the CIM add-on for searches in Splunk Enterprise (https://docs.xdr.security.cisco.com/Content/Integrations/splunk-enterprise-integration.htm).
