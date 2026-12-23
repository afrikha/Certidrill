# C-cbrcor-2: course chapters 14, 15, 21, 22 (2026-12-22)

Files: `content/cbrcor/course/chapters/{14-incident-response-metrics,15-cloud-operations,21-ai-analytics-threat-intelligence,22-images-posture-control-gaps}.en.md`. Check: 0 problem for the four chapters. Length: about 1,900 to 2,060 words each without table pipes.

## Sources read
- NIST: SP 800-61 Rev. 2 (3.2.6, 3.3.1, 3.4.2) and Rev. 3 (2.1 to 2.3, Respond and Recover tables), SP 800-55 Vol. 1 (3.3), SP 800-145, 800-144 (4.9), 800-201 (section 2), 800-210, 800-150 (4.3), 800-123 (4.1, 4.2), 800-190 (4.1, 4.2), 800-53 Rev. 5 (CM-2, CM-6, CA-5, RA-5), 800-53A Rev. 5, 800-115, CSWP 29 (CSF 2.0, 3.1), IR 7275 Rev. 4 (XCCDF, table 26).
- OASIS STIX 2.1 and TAXII 2.1; FIRST TLP 2.0; CSA Cloud Controls Matrix page.
- AWS: CloudTrail log examples, VPC flow log examples, AWS Security Incident Response Guide.
- Splunk (help.splunk.com): AI Toolkit algorithms 6.0.2, network traffic anomalies deep dive, ES SOC operations dashboard, threat lists, observables. Talos blog (threat hunting, event clustering, DGA). Cisco ISE 3.4 compliance page (first half only). HashiCorp Packer (terminology, build block, shell provisioner).

## Not verified, or limits
- **Metrics (1.8)**: definitions of chapter 14 are those of the AWS guide, read in its PDF (`docs.aws.amazon.com/pdfs/whitepapers/latest/aws-security-incident-response-guide/`). The HTML pages `/security-ir/latest/userguide/mean-time-to-*.html` returned no text in this session: open them before citing them. A search extract shows a Cisco DevNet blog using MTTC for the whole detect-to-resolve interval, so a question must give start and end points.
- AWS guide follows SP 800-61 Rev. 2. Its order for an EC2 instance is snapshot, then memory; other guides put memory first (order of volatility). A question on the order must name the guide or avoid the snapshot/memory pair.
- SP 800-144 is from 2011: its statement on missing PaaS logs is presented as dated.
- `www.cisecurity.org` answered 403: not used, not worked around.
- Inference or usual practice, not quoted from a standard: the four gap types (missing, coverage, configuration, operation), effects of each NIST cloud characteristic on a SOC, relative lifetime of hash, IP, domain and behavior, action by confidence level, TIP / SIEM / SOAR table, technique-selection table (algorithm behavior itself read at Splunk), clone of an agent identity, the health check that replaces an isolated instance, "multicloud".
- Exhibits that are analyst worksheets, not tool output: incident timelines, quarterly metrics, DNS/DGA scores, compliance worksheet (XCCDF result values are real, the layout is not), control coverage table. The Splunk result rows are invented; the search and field names follow the deep dive (`cisco:asa` is one of its listed data sources).
- No Cisco or Splunk page was found that describes one complete AI-driven threat intelligence workflow (2.12); the chapter stays on tasks and analyst checks.

## For the question writers
- XCCDF: `error`, `unknown` and `notchecked` are not a pass. VPC flow logs: `SKIPDATA` is missing data, `NODATA` is no traffic recorded.
- STIX: `confidence` is the creator's confidence; no `valid_until` = no end date.
- TAXII 2.1 defines collections only; channels are reserved.
