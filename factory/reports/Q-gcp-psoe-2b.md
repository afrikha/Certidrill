# Q-gcp-psoe-2b — questions report (2026-12-01)

## Result
- 42 files in `content/gcp-psoe/questions/data/`, prefix `gcppsoe-2b-`, English only, `status: draft`.
- Objectives: 2.1.5 = 11, 2.1.6 = 11, 2.1.7 = 10, 2.2.1 = 10. Types: single 34, multi 8 (2 per objective; "Choose two.", no scoring NOTE because `multi` is all_or_nothing). Difficulty: 8 easy / 21 medium / 13 hard. Single answers: a 8, b 9, c 9, d 8.
- `CERT=gcp-psoe npx tsx factory/validate.ts --prefix gcppsoe-2b-`: 0 problem(s). `npm run content:validate -- --cert gcp-psoe --prefix gcppsoe-2b-`: 0 problem(s), 0 warning(s).

## Overlap with other batches
Batches 1a, 1b, 2a, 2c and 3a appeared while this batch was being written. These drafts were dropped and replaced because they tested the same decision with the same answer: ATI Medium non-alerting and inbound authentication extension (1a), TTP over IOCs (1a), raw log search for unparsed logs (2a/3a), label plus data RBAC scope per region (1b), parser extension can't read labels (2a), Cloud Storage path for labels (2a), exempted principal for Data Access reads (2a), USER_LOGIN field roles (2a), HR/CMDB export as entity data (2c), IOC validity interval (1b/2c), and Safe Browsing global context (2c). Q1 (`generic-event-login`) still has the same fix family as 1a `auditd-parser-extension` (use a parser extension), but it tests a generic event type against a workaround rule, not a missing field against a custom parser.

## Facts verified (fetched 2026-12-01)
- UDM overview: noun roles (principal must not include files; src; intermediary; observer; about for attachments and DLLs), event type drives required fields, raw log and UDM record both stored, `security_result.action` values.
- Develop parser extensions: can't read `metadata.ingestion_labels`, overwrite parser values, forward-only, `additional.fields` as key-value set.
- Manage asset namespaces: assignment via forwarder, feed and ingestion API body; default "untagged"; Google Cloud parsers populate namespace from project/VPC; `principal.namespace` search example; multiple collectors with regex for mixed sources; ingestion labels narrow searches through separate feeds.
- Ingest Google Cloud logs: direct ingestion doesn't support namespace or label assignment; Data Access volume and burst-limit throttling; Cloud Storage option adds Cloud Storage charges.
- Data RBAC overview: default labels (log type, namespace, ingestion metadata); 200 scopes and 200 custom labels, 300 unique ingestion key-value labels, a label over its limit is banned.
- Route log entries: `_Required` sink can't be modified, `_Default` excludes the `_Required` audit logs, sinks evaluate independently.
- Pricing | Google Cloud Observability: $0.50/GiB one-time with 30 days included, 50 GiB/project/month free, $0.01/GiB/month beyond 30 days, `_Required` free (400 days), vended network logs $0.25/GiB with no free allotment, generation charges apply if flow logs are excluded, routing free, no query charge.
- ATI prioritization overview: Active Breach / High / Medium / inbound IP authentication definitions, High and Medium network indicators outbound only, Medium non-alerting advice, Enterprise Plus, priority features in IoC matches > Event viewer.
- Enrich event and entity data: IP enrichment only for principal/src/target IPs, hash order sha256 > sha1 > md5, VirusTotal enrichment has no GTI score, no override of raw values.
- Entity Context Graph overview: entity/derived/global context; global includes GTI, Safe Browsing, WHOIS.
- GTI score overview: 0–100 potential impact for domains, IPs, file hashes and URLs.
- GTI "Threat Profiles" (gtidocs.virustotal.com): targeted industries/regions, advanced options (actor motivations, source regions, malware roles), at least 90 days recommended, recommendations regenerate next day, Threat Map relevance vs global frequency, top-right quadrant.

## Doubts
- `udm-usage` page could not be read (too long for the fetch tool; curl is blocked by the proxy). These points come from the course or general UDM knowledge and were not seen on a page: USER_LOGIN/NETWORK_DNS conventions, `network.dns.questions.name`, `FILE_COPY` event type, `additional.fields` searchable in UDM search, and that a parser extension can overwrite `metadata.event_type` / `metadata.event_timestamp` (the page only says that extracted values overwrite parser values in general).
- `logging-cost-multi`: the `sample()` function in exclusion filters, `vpc-flow-sampling`: the sampling and aggregation-interval settings, and `compliance-archive`: Archive class and bucket retention policy all come from general Google Cloud knowledge. The fetched pages don't cover them.
- `ati-high-attributed`: an attributed, malicious, high-severity indicator could also meet the Medium model's criteria. The answer relies on the docs placing attributed indicators in High (Medium = no attribution needed). A reviewer should check this.
- `gti-score-compare`: the fetched page says the score represents "potential impact" but doesn't state that higher means more malicious. The question only uses it as the comparable measure.
- `ttp`-style and threat-profile references point to gtidocs.virustotal.com (the official GTI docs host). The validator gave no warning.
- `namespace-search-filter` option b/c values are deliberately non-matching filters. The exact namespace search syntax copies the example on the namespaces page.
- Fetch budget: about 16 WebFetch calls, several of them wasted on long pages whose first 100k characters are navigation.
