# FIX-scor-bank-endpoint — correction pass, `content/scor/questions/endpoint/` (2026-12-15)

165 files read (5.1.1–5.7.1). 34 files changed and none created or deleted. Ids, objectives, types, difficulty and `status: draft` are unchanged; the objective counts are still 24/24/24/24/23/23/23. Checks:
- `npm run -s content:validate -- --cert scor --prefix scor-5` → 165 files, 0 problem(s), 0 warning(s).
- `CERT=scor npx tsx factory/validate.ts --prefix scor-5` → 0 problem(s).

## Changed files

### Content changes

| File | Change | Source |
| --- | --- | --- |
| `scor-5b-grace-period` | The stem now says that Cache Last Known Posture Compliant Status is enabled and that the cached compliant status has not expired. The explanation gives the cache condition. | https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_compliance.html |
| `scor-5c-etd-ms-allow-list-verdicts` | Rewritten (multi, choose 2). The old answer depended on the Allow Lists page, which contradicts the Base Policy page. New decision: a Phish Test bypass rule proposed for an allow-listed partner. The rule bypasses all analysis, and Cisco supports bypass rules only for phish tests and security mailboxes. Distractors: EnvelopeFrom matching, "threats still remediated", effect after up to 20 min. | Message Bypass Rules; Add a New Message Bypass Rule (docs.cmd.cisco.com) |
| `scor-5c-etd-safe-sender-threat` | Rewritten. The old answer ("respected for Spam/Graymail, not threats") depended on the contradiction about the "Apply policy to Microsoft Safe Sender messages" checkbox and on the Base Policy allow-list sentence. New decision: a Safe Sender match does not stop analysis, and only a bypass rule does. The stem no longer states any remediation outcome. | Microsoft Allow Lists and Safe Senders; Content Analysis (docs.cmd.cisco.com) |
| `scor-5c-etd-hybrid-onprem` | Option c (the user's Safe Senders list overrides threats) depended on the contested Safe Sender and allow-list behaviour. It is replaced by "domain not in the imported domains list", and the stem now says that every mailbox uses the one imported domain. | Move and Reclassify Messages; Mail Flow Configuration: Journal Message Sources |
| `scor-5c-etd-gateway-predelivery` | The explanation no longer names "deliver to quarantine" as a Gateway Mode action, because that value is the default but is not listed among the options. | Base Policy; Setup for using Secure Email Threat Defense as a Gateway |
| `scor-5c-etd-verdict-headers` | The stem now says that the incoming base policy quarantines threats. It no longer calls this the default. | Base Policy; Verdict and Confidence Headers |
| `scor-5c-etd-journal-base-defaults` | The explanation for option b no longer cites the Gateway Mode "Deliver to Quarantine" defaults. It gives the journal defaults instead. | Base Policy |
| `scor-5c-etd-url-rule-intranet` | Explanation a: bypass rules are supported for phishing simulations and security mailboxes. Before, it said phishing simulations only. | Message Bypass Rules |
| `scor-5a-ise-mdm-polling` | Rewritten. The old answer was the default polling value, and the MDM polling units are logged as contradictory. New decision: how ISE learns of a compliance change, by polling at the configured interval and then sending a CoA. Distractors: the MDM sends a RADIUS CoA, the five-minute availability check, a posture agent. `shuffle: false` was removed because the options are no longer numeric. | ISE 3.3 Admin Guide – Secure Access |
| `scor-5a-ise-guid-random-mac`, `scor-5a-ise-jailbreak-rule` | The "15 minutes" polling value was removed from the distractors. They now say "Shorten the MDM compliance polling interval". | ISE 3.3 Admin Guide – Secure Access |
| `scor-5a-ise-two-mdm-servers` | Option c ("use MDMServerName in the redirect rule") was ambiguous. The guide says not to use it in the unregistered/noncompliant rule, but also says the condition must be at the top of the MDM conditions when there are several MDM servers. It is replaced by "enroll each laptop in both MDM servers": a device can be enrolled in only one MDM server at a time. | ISE 3.3 Admin Guide – Secure Access |
| `scor-5b-ravpn-ise-posture-module` | Rewritten, still 5.3.1, single. The old answer was "add the ISE Posture module to the FTD group policy". That is contested: the Secure Client 5.1 Deploy page says FTD can configure only the core VPN module and its profile. New decision: the ISE client provisioning policy (OS → Secure Client configuration with the compliance module) delivers the resources. The FTD deployment of the module is no longer tested. | Assess Endpoint Compliance Using Cisco Secure Client ISE Posture Module and Cisco Secure Firewall Management Center |
| `scor-5b-web-deploy-upgrades` | The stem now covers core VPN module upgrades only. Before, it said "versions and modules", which the Deploy page contests for FTD ("FTD downloads the core VPN module only"). The explanation was adjusted to match. | Secure Client 5.1 – Deploy |
| `scor-5b-vpn-no-ise-dap` | Distractor c was "Umbrella module in the VPN group policy" and is now "Umbrella module on the laptops". This avoids implying that FTD deploys extra modules. | Secure Client 5.1 – Deploy |
| `scor-5b-agentless-limits` | Distractor a, disk encryption, is contested: the agentless list says it is supported, but the condition page says "only when you use the ISE posture agent". Distractor c, patch management, is only partly supported (no Enabled or Up To Date checks). They are replaced by Firewall conditions and Application conditions, which are both supported. The explanation no longer relies on removal of the plug-in. | ISE 3.3 (and 3.5) Admin Guide – Compliance |
| `scor-5b-agentless-windows-prereq`, `scor-5b-posture-type-match` | Removal of the agentless plug-in is contradictory: the process flow says it is removed, but the option "Remove Agentless Plugin after each run" is disabled by default and recommended off. The plug-in is no longer described as removed, so the t4 target and the explanations do not depend on it. | ISE 3.3 Admin Guide – Compliance |

### Reference titles only (item 5, full page `<title>`)

- Meraki pages: the suffix " - Cisco Meraki Documentation" was added. Files:
  - `scor-5a-ade-corporate-ipads`
  - `scor-5a-android-erase-mode`
  - `scor-5a-android-work-profile`
  - `scor-5a-auto-quarantine`
  - `scor-5a-byod-selective-wipe`
  - `scor-5a-lost-mode-supervision`
  - `scor-5a-mdm-core-functions`
  - `scor-5a-policy-not-enforced`
  - `scor-5a-sentry-enrollment-ssid`
  - `scor-5a-sentry-policy-posture`
  - `scor-5a-software-inventory`
  - `scor-5a-wiped-device-quarantine`
- ISE 3.3 Secure Access chapter: the suffix " - Cisco" was added. Files:
  - `scor-5a-inventory-source-match`
  - `scor-5a-ise-corporate-wipe`
  - `scor-5a-ise-mdm-flow-order`
  - `scor-5a-ise-mdm-setup`
  - also in the polling, GUID, jailbreak and two-MDM files listed above
- All other reference titles were checked against the live `<title>`, or against the PDF Title metadata (Secure Endpoint User Guide, NIST CSWP 29), and match.

## Checked, no change needed

- **Full Wipe from ISE** (`scor-5a-ise-corporate-wipe`): the explanation already says that the result depends on the MDM vendor, and Corporate Wipe is the only certain answer.
- **Meraki enrollment URL**: no endpoint question names m.meraki.com or enroll.meraki.com. Manual enrollment appears only as "with the network ID".
- **Secure Endpoint "Files" conviction-mode default**: no question states or uses it. `scor-5c-se-files-audit-blocking` shows Files: Audit in its exhibit.
- **Cache TTLs**: the guide (Windows Connector: Cache) gives malicious 1 h, clean 1 week, unknown 1 h and application blocking 1 h. `scor-5c-se-cache-clean-blocked` agrees with these values (exhibit and explanation).
- **Other facts re-verified in the Secure Endpoint User Guide PDF (2026)**:
  - the Android telemetry conditions;
  - the first 5 files reported by Malicious Activity Protection;
  - isolation: up to 200 IPv4 addresses, no ports, Orbital not available during isolation;
  - Terminate and Quarantine needs Block;
  - quarantine is kept 30 days or until the folder reaches 100 MB;
  - Inbox items are kept 30 days;
  - indicators of compromise: computed over 7 days, and a Cloud IOC is reported once per 4 h;
  - SPERO step-up lasts 30 s;
  - a Simple Custom Detection cannot hold a file signed by a certificate that has not been revoked.
- **ISE facts re-verified**:
  - remediation timer: default 4 min, range 1–300;
  - posture lease expiry;
  - grace period: 1–90 days, disabled by default;
  - agentless prerequisites: PowerShell on 5985 and an administrator account;
  - Query Multiple MDM/UEM Integrations is off by default;
  - GUID identifiers.
- **Temporal Agent unsupported conditions** (QZ-scor-52): DE encryption, PM Up To Date and PM Enabled, and macOS daemon checks. `scor-5b-contractor-temporal` requires only an installed antimalware product, so it is unaffected.
- **ISE 3.5 "Visibility" requirement type**: `scor-5b-audit-requirement` cites ISE 3.3 and offers no Visibility option.

## Not confirmed / left as is

- **MDM polling "units contradiction"** (logged by Q-scor-6a): the ISE 3.3 Secure Access chapter consistently gives 240 minutes (four hours, range 15–1440 min). The "3600 seconds" field belongs to the SNMP settings of network devices. The questions were still made independent of the value, as instructed.
- **Overlap across objectives, same decision and same answer, kept because the objectives differ**:
  - `scor-5a-exploit-prevention-event` (5.1.1) and `scor-5c-ev-exploit-prevention-event` (5.6.1): both say there is no quarantine after an Exploit Prevention block.
  - `scor-5a-low-prevalence-hunt` (5.1.1) and `scor-5c-ev-low-prevalence` (5.6.1): both answer Low Prevalence Executables.
  - A reviewer may want one of each pair rewritten.
- **`scor-5c-etd-ms-allow-list-verdicts`**: the id is kept, but the question now tests bypass rules, not allow-list verdicts.
- **Base Policy page**: it also says mailbox actions are not applied when Microsoft 365 has already remediated the message (`scor-5c-etd-retrospective-verdict`, explanation of option c). That sentence is not contested and was kept.
- **ISE 3.5 Compliance URL**: the URL is `.../b_ISE_admin_3_5/b_ISE_admin_compliance.html`. It was read to confirm the agentless, disk-encryption and temporal-agent points; no question cites it.
