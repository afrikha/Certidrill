# FIX-scor-course, part 2: chapters 24-26, 31-34 and 41-43 and their quizzes (2026-12-15)

Scope: `content/scor/course/chapters/{24,25,26,31,32,33,34,41,42,43}-*.en.md` and the matching quizzes. Inputs: the Review / FIX notes of `factory/cisco4-pipeline.md` (scor rows), and these reports: C-scor-3, 4 and 5; Q-scor-2c, 2e, 3b, 3c, 4a and 4b; QZ-scor-24 to 26, 31 to 34 and 41 to 43; FIX-scor-bank-network, -cloud and -sse.

All files keep `status: draft`. Ids, objectives, types, difficulty and section markers are unchanged. No file was created or deleted. No bank question was changed: none of the chapter fixes makes a bank answer wrong, and FIX-scor-bank-* had already aligned the Event Hub, HEC URI, Replace Cert, sysopt, SISF, `test aaa` and decryption-source questions.

Checks:
- `npm run -s content:validate -- --cert scor`: 1102 files, 0 problems, 0 warnings. Course: 0 problems. Quizzes: 27 files, 0 problems, 0 warnings.
- `npx tsx factory/check-cert.ts scor`: 0.
- `npx tsx factory/check-quiz.ts scor`: 27 files, 0 problems, 0 warnings.

Secure Access help pages answered 503 to WebFetch. They were read with curl and a browser user agent; the text comes from the page's `__dita$html` block.

## Changed files

- `24-hardening-aaa.en.md`
  - `test aaa group` works for TACACS+ as well as RADIUS (222880). It is deprecated, and on Catalyst 9000 it is a hidden command that prints PARSER-5-HIDDEN (220919).
  - SISF-based device tracking is required for 802.1X and is disabled by default (9300 17.15). Added to the table and the key points.
  - MPP and CPPr are IPv4-only and do not filter IPv6; Cisco recommends CoPP in mixed environments (13608).
  - Removed the "30 seconds" MAB timer, which Cisco pages contradict.
  - The `(config-sg-tacacs+)#` prompt was confirmed on 222880.
  - Sources: https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine-33/222880-configure-tacacs-with-ise-gigabit-ether.html ; https://www.cisco.com/c/en/us/support/docs/lan-switching/8021x/220919-troubleshoot-dot1x-on-catalyst-9000-seri.html ; https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html ; https://www.cisco.com/c/en/us/support/docs/ip/access-lists/13608-21.html
- `25-ftd-access-control.en.md`
  - The 10.x guide lists two inbound decryption types: Replace Cert (the default) and Known Key. It also has the Decrypt - Replace Cert action.
  - Intrusion and file inspection of encrypted payloads is disabled by default.
  - A Trust rule does not prevent decryption; use Do Not Decrypt.
  - Cisco's example: an application condition with HTTP but not HTTPS stops the URL conditions from applying to HTTPS.
  - Inside an Allow rule, the inspection order is discovery, then file, then intrusion.
  - Policy inheritance: the child policy's rules are nested between the parent's Mandatory and Default sections.
  - New table for Spero, local and dynamic analysis (threat score and threshold), with the order in which they apply.
  - Sources: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/encrypted-traffic-overview.html ; .../advanced-access-file.html ; .../access-rules.html
- `26-ftd-vpn.en.md`
  - sysopt permit-vpn does not work for route-based VPNs, so access control rules are always needed. Updated in the text, the trap, the troubleshooting table and the key points.
  - Dynamic VTI: Cisco recommends borrowing its IP from a loopback, and the borrow-IP interface must never be the tunnel source of any VTI. The chapter no longer says that a tunnel source is "required", because the guide says both "optional" and "mandatory".
  - FTD does not inherit DfltGrpPolicy attributes.
  - Added the access control rule direction for RA VPN: outside zone, VPN pool as source, inside as destination.
  - Lead sentence: menu paths are those of FMC 7.6, and later releases may reorganize them.
  - Sources: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/760/management-center-device-config-76/secure-connections-s2s.html ; .../secure-connections-remote-access.html
- `31-cloud-models-frameworks.en.md`
  - Removed the Microsoft matrix and its unconfirmed "Shared" cells. In its place is a layer table built from the NIST control definitions and Cisco's cloud-security page, plus a note to read each provider's own matrix.
  - The "never moves" list is now data, identities and access policy (Cisco).
  - App Discovery: "risk information such as web reputation score", the data-sheet wording.
  - The CASB inline/API table is now labelled as Cisco's functions sorted by mode. It is sourced on the DLP policy page (Real Time, SaaS API, Discovery Scans) and the Cloud Malware page (immediate scan, retroactive scan after one week, response actions).
  - Sources: https://www.cisco.com/site/us/en/learn/topics/security/what-is-cloud-security.html ; https://www.cisco.com/c/en/us/products/collateral/security/secure-access/secure-access-ds.html ; https://securitydocs.cisco.com/docs/csa/olh/118847.dita ; https://securitydocs.cisco.com/docs/csa/olh/118888.dita ; https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf
- `32-cloud-workload-security.en.md`
  - Multicloud Defense: added the combined model. Forwarding mode does not inspect contents; it is typically used for east-west and for egress filtering by IP, L4, tags or FQDN. Proxy mode is required for decryption, IPS, DLP, antimalware and WAF (new exam trap).
  - Gateways run in the customer's accounts.
  - Secure Workload: added policy analysis and decommissioning (hit count, last used). Removed "formerly ADM", which is not on a fetched page.
  - The CWPP/CNAPP sentence is now sourced on the CNAPP paper hosted on cisco.com (CWPP as the foundation, plus CSPM and CIEM, across the lifecycle) instead of Microsoft Learn.
  - The eBPF verifier also checks the loader's privileges.
  - Sources: https://www.cisco.com/c/en/us/products/collateral/security/multicloud-defense/multicloud-defense-wp.html ; https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/tetration-analytics/cisco-secure-workload-dsv3a.html ; https://www.cisco.com/c/dam/global/en_uk/solutions/collateral/CNAPP-managing-security-at-scale.pdf
- `33-splunk-cloud-logging.en.md`
  - HEC URI forms: dash form on AWS stacks; dot form on Google Cloud or Azure; `splunkcloudgc.com` for FedRAMP on GovCloud; port 8088 on a free trial; the Enterprise form.
  - Tokens are created under Settings > Add Data > monitor > HTTP Event Collector. Global settings are under Settings > Data Inputs > HTTP Event Collector > Global Settings and cannot be changed on Cloud.
  - The token advice was softened: "one token per source" is now described as a common practice, based on the fact that disabling one token does not affect the others.
  - Event Hub: inputs must be no more than the partitions. The page lists several forwarders as unsupported, but from add-on 5.0.0 several Splunk environments can read one Event Hub with Enable Blob Checkpoint Store (storage account and container, duplication risk). The chapter states both.
  - The Security Cloud app guide still says CDO, now Security Cloud Control.
  - `_internal` is confirmed for the AWS add-on only.
  - Sources: https://help.splunk.com/en/splunk-enterprise/get-started/get-data-in/10.0/get-data-with-http-event-collector/set-up-and-use-http-event-collector-in-splunk-web ; https://splunk.github.io/splunk-add-on-for-microsoft-cloud-services/Configureeventhubs/
- `34-devsecops.en.md`
  - Removed the "OS packages" ambiguity. Dependency scanning covers the libraries the application declares; image scanning covers the OS packages and libraries in the built image, after build and push.
  - PodSecurityPolicy was deprecated in 1.21 and removed in 1.25 (kubernetes.io pod-security-policy page, an accepted path).
  - PSA: enforce applies to pods only; warn and audit also apply to workload resources.
  - Terraform write-only arguments: `password_wo` and its companion `password_wo_version`, the only one stored in state. Increment the version to apply a new value.
  - Sources: https://kubernetes.io/docs/concepts/security/pod-security-policy/ ; https://kubernetes.io/docs/concepts/security/pod-security-admission/ ; https://developer.hashicorp.com/terraform/language/manage-sensitive-data/write-only
- `41-sse-sase-private-access.en.md`
  - The menu path is Admin > Licensing (120500, 118847).
  - Connectors: DTLS and TLS must come from the same originating IP, or the connection is downgraded to TLS (120766).
  - New ECMP paragraph (154996):
    - ECMP works within one tunnel group only;
    - each tunnel needs a unique ID and a unique source IP and UDP source port;
    - stateless ECMP can return traffic on another tunnel;
    - tunnel groups with NAT do not support ECMP for private access.
  - Tunnel table: PFS may fail to rekey; IP fragmentation is not supported; IKE fragmentation is enabled (120435).
  - Posture timeouts do not apply to mobile ZTA (118919).
  - Rule-level IPS and security profiles are not compatible with ZTA-enrolled device sources (120556).
  - Removed the unconfirmed "action cannot be changed after saving" (120547).
  - Sources: https://securitydocs.cisco.com/docs/csa/olh/120500.dita ; .../120766.dita ; .../154996.dita ; .../120435.dita ; .../118919.dita ; .../120556.dita ; .../120547.dita
- `42-secure-internet-access-investigate.en.md`
  - Rewrote the global Decryption trap. The global settings act on the firewall-based IPS only, not on the SWG. Disabling them reduces effectiveness rather than disabling features (119690, 119694).
  - For IoT devices and printers, the chapter now recommends a security profile without decryption (121155) and notes the contradictory scope of "Disable Decryption for Specific Sources".
  - Notification-page certificates are presented as a documented contradiction (119816 and 119856 against 119805 and 120240).
  - New Do Not Decrypt table:
    - IPS always uses the system list, which cannot hold applications;
    - security profiles can use any list;
    - exclusion by content category has limits;
    - an Isolate profile must not exclude what it isolates (120111, 120240).
  - IPS lists are described with Cisco's wording, without a strict order for the two middle lists. "Maximum Security" is only an example name on 119716, not a Cisco list (118739, 119716).
  - Removed the unsourced "safe domains with samples" sentence. It is replaced by Cisco's note that the threat score is not an authoritative classification and that samples are retained for a limited time (160448, 160450).
  - Sources: https://securitydocs.cisco.com/docs/csa/olh/119690.dita ; .../119694.dita ; .../121155.dita ; .../119816.dita ; .../119856.dita ; .../119805.dita ; .../120240.dita ; .../120111.dita ; .../118739.dita ; .../160448.dita
- `43-dlp-ai-guardrails.en.md`
  - DLP for private resources does not scan CSV and TXT files (120078).
  - EDM workflow:
    - the template uses sample data only;
    - Data Not Indexed vs Data Indexed (only an indexed identifier can join a classification, and its fields are then frozen);
    - the indexer runs locally and generates hash fingerprints (120069, 120039).
  - Secure ICAP payload toggle and the block-all-password-protected-files option are marked as controlled availability (161429, 161425).
  - Proximity: no number any more (10 vs 20 terms).
  - Discovery scan: first 5 MB of plain text of files up to 50 MB, against the general 50 MB statement (120084, 118847).
  - SaaS API Delete: "some messaging platforms" instead of "Webex only" (step 9 text and table disagree, 168772).
  - The built-in classifications are still listed without a count.
  - Sources: https://securitydocs.cisco.com/docs/csa/olh/120078.dita ; .../120069.dita ; .../120039.dita ; .../161429.dita ; .../161425.dita ; .../120079.dita ; .../120084.dita ; .../168772.dita
- `content/scor/quizzes/33-splunk-cloud-logging.yaml`
  - Q5 (`scor-qz-33-05`) was ambiguous with add-on 5.x horizontal scaling. The stem now says that the company will not enable the Blob Checkpoint Store; the answer is unchanged (b).
  - The explanation and options a and d now cite the Blob Checkpoint Store condition.
  - Source: https://splunk.github.io/splunk-add-on-for-microsoft-cloud-services/Configureeventhubs/
- `content/scor/quizzes/43-dlp-ai-guardrails.yaml`
  - Q7 explanation: removed the "limited to 10 KB" claim, which is not on 120069 or 120039. The answer is unchanged.
  - Source: https://securitydocs.cisco.com/docs/csa/olh/120069.dita

Unchanged after checking against the chapter fixes:
- chapter files: none (all ten chapters were changed);
- quizzes 24, 25, 26, 31, 32, 34, 41 and 42: their answers agree with the corrected chapters (for example, quiz 26 already uses sysopt not working for route-based VPNs, and quiz 24 already uses MPP and IPv6).

## Not confirmed / left as is

- **CIS benchmark PDFs** (ch24): still unread (registration needed). The chapter uses only the CIS FAQ and Cisco pages, and no statement depends on PDF content.
- **RADIUS default ports** (ch24): the 9300 page contradicts itself, and the chapter already says so and advises explicit ports. The PARSER-5-HIDDEN text prints `test platform-aaa group`; the chapter does not quote that form.
- **FMC 7.6 Platform Settings syslog** (one-way TLS vs uploading the FTD certificate; port 1470 vs 1025-65535): not used by the chapter.
- **Dynamic VTI tunnel source**: optional or mandatory, depending on the 7.6 section. The chapter now states neither.
- **RA wizard**: the 7.6 page lists "group policy" twice (with the connection profile, and again after client address assignment). The chapter keeps the first grouping.
- **"Cisco Cloud Control"**: the product-page name is not added. The documentation still says Security Cloud Control.
- **AWS shared controls** (ch31): patch management, configuration management and training come from AWS's shared-responsibility wording. They were kept, unflagged, but the AWS compliance page is not an accepted host.
- **Event Hub**: the add-on page still carries the "multiple heavy forwarders not supported" limitation next to the 5.0.0 scaling text. The chapter states both.
- **EDM template 10 KB limit**: not found on the fetched EDM pages, so it was left out of the chapter and removed from quiz 43.
- **Investigate figures** (ch42): the risk-score bands (40 and 90 shared between bands) and the `dga_score` range are kept as documented, and no question depends on the boundary values.
- **Word counts** (`wc -w`, markers excluded): ch41 about 2,760, ch42 2,810, ch43 2,440, ch33 2,320, ch34 2,280, ch31 2,250 and ch26 2,250 are above the 2,200 target because of the required additions. check-cert reports no problem.
- **Bank**: no bank question was changed.
