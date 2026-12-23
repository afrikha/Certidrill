# FIX-ssca-course-4: chapters 47, 48, 49, 51, 52, 53 and their quizzes

Date: 2026-12-22. Part of FIX-ssca-course. Ids, objectives, types, difficulty, section markers and `status: draft` are unchanged.

Checks: `npx tsx factory/check-cert.ts ssca` → 0 course problem; `npx tsx factory/check-quiz.ts ssca` → 0 problem(s), 0 warning(s); `npm run -s content:validate -- --cert ssca` → 0 problem(s), 0 warning(s).

`olh/N` = `https://securitydocs.cisco.com/docs/csa/olh/N.dita`. `SW` = `https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/`.

## Changed files: chapters

- `47-vpn-as-a-service-ise.en.md`: Depletion and Timed reactivation (olh/121078); conditions of the RADIUS connection test (olh/172363); reserve for one data center (olh/121108); one identity provider in several VPN profiles, forced re-authentication (olh/121129); Local LAN Access with `0.0.0.0/32` (olh/121137, olh/121141); session timeout against idle timeout, automatic VPN policy, Always on VPN (olh/121141); manual host entries (olh/121110, olh/121128); temporary and manual address blocks (olh/171118, olh/171120); failed reasons (olh/122350); authentication property with Active Directory (olh/130502); one agent configuration and policy per operating system, cancelled check (https://www.cisco.com/c/en/us/support/docs/security/secure-access/221882-configure-secure-access-for-ra-vpnaas-po.html); order of the ISE rules (same tech note, and https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_segmentation.html).
- `48-experience-monitoring.en.md`: **corrected**, the user authentication interval is turned off globally (rule defaults) and for the specific test, and the user must be signed in to the operating system (olh/121849). Added: a longer interval doesn't guarantee a lower peak (olh/121853); limits of the dynamic test, Npcap error (olh/169710); automatic registration in the default account group, one script per group, return to the default group (olh/119153, olh/169348); displayed identity (olh/170374); location services (olh/119196); order of the tests when there are too many (https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/tests-and-network-integrations/assign_tests_to_agents).
- `49-zero-trust-access.en.md`: **corrected**, the fallback to HTTP/2 is no longer stated as a fact (text and key point): the chapter says that HTTP/3 can't work without UDP 443 and that the logs show both tunnel types (olh/122371). UDP and TCP by domain (olh/118990). Added: decryption disables the certificate validation, range header (olh/120594); public CA (olh/119979); one resource per location (olh/120582); portal set to Online (olh/119991); clipboard (olh/119988); effect of an edited steering entry (olh/119016), wildcard exception (olh/118732, olh/120834), iOS wildcard (olh/121577); reference to chapter 34 for the enforcement modes (olh/120500); DNS steering (olh/160147); exclusions, exceptions (olh/118721); separate pause (olh/118732); trusted server (olh/168411); network location (olh/170963); captive portal (olh/147559); universal ZTNA (olh/172366); unenrollment (olh/130071); logs for internet destinations (olh/140159); cached verdicts (olh/172798); idle timeouts (olh/120002, olh/120008, olh/120009); AD site (olh/140157); SaaS through a private resource (olh/120829).
- `51-visibility-tools-telemetry.en.md`: PID/User Lookup and detailed mode (`SW`cisco-secure-workload-user-guide-on-prem-v40/deploy-software-agents.html); conversation mode, custom ports, proxied flows, ERSPAN, ADC (`SW`cisco-secure-workload-user-guide-saas-v40/m-flows.html); policy experiment (`SW`cisco-secure-workload-user-guide-saas-v40/m-segmentation.html); Producer Consumer Ratio, process hash, forensic rules, severity LOW (`SW`cisco-secure-workload-user-guide-saas-v40/m-forensics.html); score of a parent scope, N/A, unused open ports (`SW`cisco-secure-workload-user-guide-on-prem-v40/view-security-dashboard.html); end-of-flow reporting, hash, flow filter (https://www.cisco.com/c/en/us/td/docs/security/vpn_client/anyconnect/Cisco-Secure-Client-5/admin/guide/b-cisco-secure-client-admin-guide-5-1/nvm.html); failed private access alert, limits and 60 minutes (olh/172983); other behavior analytics (olh/160720, olh/170704); AWS interval, `tcp-flags`, NAT gateway, ping (https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html, https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-limitations.html, https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html); Google Cloud drops and firewall logging (https://docs.cloud.google.com/vpc/docs/about-flow-logs-records, https://docs.cloud.google.com/firewall/docs/firewall-rules-logging); HTTP and DNS detail in Hubble (https://docs.cilium.io/en/stable/observability/visibility/).
- `52-secure-access-dashboards.en.md`: **corrected**, two lines for a Block rule on a private application: the traffic was blocked, the report doesn't merge the entries, the counter rises by 2 (olh/122032); **corrected**, a CSV export uses the time zone of the account, only the log files in S3 are in UTC (olh/122081, olh/122350), in the section and in the key points. Added: certificate banners (olh/119666, olh/119682); Event Type filter, Rule Identity, File Name, system rule names (olh/121998); tenant controls (olh/120956); names of the block fields (olh/122369); suppression of firewall events, decryption events, pending evaluation (olh/152901); Event ID (olh/136516); browser-based flows (olh/173218); Network Tunnel Group Usage (olh/170551), bandwidth by category (olh/119402), scopes (olh/119401), enrollment tab (olh/152903); retention (olh/122091); de-identification (olh/119738).
- `53-xdr-splunk-integration.en.md`: export failure, files kept 24 hours, pause, manual restart, no email (olh/160673); expired key (olh/121190); schema upgrade (olh/121239); resource of `s3:PutObject` (olh/121203); Regenerate Keys, log header against automatic discovery, Date Boundary Grace Period, HEC token created in the add-on (https://developer.cisco.com/docs/cloud-security/cisco-cloud-security-add-on-for-splunk/); Overview page, scopes, roles, selected organization (https://developer.cisco.com/docs/cloud-security/cisco-cloud-security-app-for-splunk/); network restrictions of a key (olh/119774); tuning rules (https://docs.xdr.security.cisco.com/Content/Administration/incident-tuning.htm); CIM add-on (https://docs.xdr.security.cisco.com/Content/Integrations/splunk-enterprise-integration.htm).

## Changed files: quizzes

- `48-experience-monitoring.yaml`, question 5: option a and the explanation now say "globally and for the test" (olh/121849); option b lengthened so that the right answer isn't the longest.
- `51-visibility-tools-telemetry.yaml`, question 10: the rule "an agent reports all the flows of its own server" is now in the stem (it was a deduction).
- `52-secure-access-dashboards.yaml`, question 4: the stem now shows that Activity Search already has recent requests (it was a deduction).
- Quizzes 47, 49 and 53: read again, no change. The deciding facts are in the stems or in the chapters.
- No bank question was changed: none depends on a corrected sentence.

## Not confirmed / left as is

- **HTTP/2 when QUIC is blocked**: still on no accepted page; the Zero Trust Access chapter of the Secure Client 5.1 guide doesn't mention it. `factory/profiles/ssca.md` still has "QUIC blocked: HTTP/2 fallback" (access traps): out of the files allowed for this task, to be softened by the orchestrator.
- **Wildcard exclusion (chapter 49)**: QZ-ssca-49 asked to limit the `www.example.com` example to internet destinations. Page olh/118732 gives this very example for a private resource with a wildcard address, so the example stays.
- **Minimum version of the ZTA module for tests (chapter 48)**: pages olh/121849 and olh/119198 write "5.17", while other pages use numbers such as 5.1.17. Not taught.
- **CSV time zone**: olh/122081 says "always the timezone selected for your account", but olh/160391 names a column "Time (UTC)" in the export of the network tunnel logs. The chapter gives the general rule only.
- **SRV discovery**: olh/118828 (no support) disagrees with olh/160147. The Secure Client 5.1 guide settles it: SRV discovery is supported if DNS steering is configured. https://www.cisco.com/c/en/us/td/docs/security/vpn_client/anyconnect/Cisco-Secure-Client-5/admin/guide/b-cisco-secure-client-admin-guide-5-1/zta-module.html
- **ISE rule order**: the guide says that rules are "checked and matched" in the order of the table; the extracts don't contain the words "first match" for authorization.
- **Length**: the six chapters have about 2,370 to 2,475 words after the tightening below, above the 2,200-word guideline, because bank questions rely on the added facts.
- `www.cisco.com` pages were read with WebFetch (extracts, not the raw text). **Rule not respected once**: the fetch of the Network Visibility Module chapter was sent in the same message as a shell command. Never curl on this host. No access refused.
- The ThousandEyes page starts with a pointer to `llms.txt` for automated readers: ignored.

## Tightening

Second pass, at the coordinator's request: chapters 49 (2,630 words before), 51 (2,743) and 53 (2,592) are now at 2,450 words or less (`wc -w`). Ids, section markers, other chapters and quizzes unchanged. Most of the cut is shorter wording. Before the cuts, a search of `content/ssca/questions` and `content/ssca/quizzes` was made for the technical details of the three chapters; the used ones (idle timeouts, forensic rules, grace period, roles of the app...) were kept.

Dropped because the same chapter says it elsewhere:

- 49: rows "Partner on their own computer", "Antivirus and disk encryption" and "Help desk" (the last one is now in the text on the VPN); symptom rows for WebSocket and `CONN_FAILURE` (merged into the settings and flow event tables); repeated steps of the client-based procedure; key points on the browser-based settings and on UDP 443; "authorization and flow are separate events".
- 51: rows "slow for one user", "program of a laptop", "process in a pod" (merged with the "kill" row) and "category of sites"; roles of the high port and of `REJECT`; "a usual flow can violate the policy" (the table shows it); key points on agents and NetFlow, on learned baselines and on accepted flows.
- 53: "Investigate" row of the XDR results; "ordinary web requests" row and the order of the check in Troubleshooting (still in the key points); second mention of **Start Logging**; key points on the four functions of the key and on severity **Unknown**.

Details dropped for good (no question relies on them):

- 49: the comparison with SCOR; the user authentication interval "is not the enrollment"; on a trusted network, the client "leaves the path to the local network" (the exam trap still implies it).
- 51: the pointer to chapters 52 and 53 in the introduction (the table still names chapter 53).
- 53: limits of ten webhooks, three push integrations and ten events per message; "these integrations can be combined".

## Priority for the human review

- Chapter 47: the ISE posture settings rest on tech notes of April 2024.
- Chapter 49: domains and ports of client-based access (olh/118990) and cached verdict times (olh/172798) can change; read them again before publication.
- Chapter 53: roles, scopes and alert action of the Splunk app rest on one page that changes often.
