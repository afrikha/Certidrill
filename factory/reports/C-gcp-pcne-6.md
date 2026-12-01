# C-gcp-pcne-6 — course chapters 53, 61, 62, 63 (2026-12-01)

## Result
- Files (English only): `content/gcp-pcne/course/chapters/53-network-intelligence-center.en.md`, `61-cloud-armor.en.md`, `62-firewall-strategy.en.md`, `63-firewall-rules.en.md`.
- `npx tsx factory/check-cert.ts gcp-pcne 53-network-intelligence-center 61-cloud-armor 62-firewall-strategy 63-firewall-rules`: referential OK, 0 problems for these chapters (17 for all chapters = chapters not written yet).
- `npm run content:validate -- --cert gcp-pcne --course --chapters ...`: 0 problem(s).
- Prose length (code excluded, tables included): about 2,420 / 2,230 / 2,220 / 1,790 words. **Deviation**: 53 above the 2,200 target (6 tools, one section each plus a tool-selection section mapped to all six objectives), consistent with chapters 11–22.
- `content/gcp-pcne/questions/` does not exist: no stems to grep.

## Verified on docs.cloud.google.com / cloud.google.com (WebFetch, 2026-12-01)
- Cloud NGFW overview (tiers, policy types vs load balancers, cross-region internal ALB L7 = Preview), Cloud NGFW pricing (Essentials free incl. address groups; Standard = FQDN + threat intelligence, per GiB north-south evaluated; Enterprise = endpoint hour + GiB inspected; Standard waived when Enterprise applies).
- Firewall policy rule details (priority 0–2147483547 unique, actions, INTERNAL_MANAGED_LB target restrictions, sources/destinations, secure tag constraints) and evaluation order (org → folders → regional system policies → VPC rules → global → regional → implied; BEFORE/AFTER_CLASSIC_FIREWALL; implied goto_next; deny wins at equal priority in VPC rules; implied allow for internal managed LB forwarding rules).
- NGFW Enterprise IPS architecture (zonal endpoints, threat-prevention profile, profile groups, hierarchical and global policies only).
- Migration with dependencies (`gcloud beta compute firewall-rules migrate` flags, tag mapping file with `sa:`, bind only running VMs, templates and GKE manual, exclusion patterns, `--force`, roles).
- Firewall Rules Logging (TCP/UDP, allowed once, denied per 5-tuple every 5 s, implied rules not loggable, supported policy types).
- Cloud Armor: policy types and attachment, default rule priority, preview, deny codes; WAF rules (CRS 4.22 recommended, sensitivity 1–4 default 4, 64 KB body); Adaptive Protection (1-hour baseline, Enterprise for signatures/suggested rules, auto deploy); advanced network DDoS (per region, 24 h training, create policy → update ADVANCED → network edge security service); rate limiting (all parameters, keys, 3 keys); bot management (reCAPTCHA, tokens, cookies, 30-minute action tokens); Threat Intelligence feeds and syntax; named IP lists deprecated; Enterprise tiers.
- Network Intelligence Center: Network Topology, Connectivity Tests (config vs live, 95 % threshold, supported endpoints), Performance Dashboard, Firewall Insights, Network Analyzer, Flow Analyzer; VPC Flow Logs config (intervals, secondary sampling defaults 50 %/100 %, not-logged cases, 30-day retention).

## Doubts / not verified (from established knowledge)
- **Main doubt**: Cloud NGFW tier of geolocation objects (written as Standard) and secure tags (written as Essentials): the pricing/overview pages only named FQDN + threat intelligence for Standard and address groups for Essentials.
- Configuration-analysis result names "ambiguous / undetermined" (phrased "for example"); `connectivity-tests create/rerun` flags; `roles/networkmanagement.admin`.
- gcloud flags not seen on fetched pages: `--enable-layer7-ddos-defense`, `--recaptcha-redirect-site-key`, `--redirect-type=google-recaptcha`, `network-edge-security-services create --security-policy`, throttle/ban flags (`--rate-limit-threshold-*`, `--ban-duration-sec`, `--enforce-on-key`), NGFW Enterprise commands (`security-profiles threat-prevention create`, `security-profile-groups create`, `firewall-endpoints create --billing-project`, `firewall-endpoint-associations create`, `--security-profile-group`, `--tls-inspect`), firewall policy flags (`--src-secure-tags`, `--target-secure-tags`, `--dest-fqdns`, `--firewall-policy-region`), subnet flow log flags, `get-effective-firewalls`.
- Expression `token.recaptcha_session.score` (page only says "token score"); WAF signature opt-out syntax kept generic (not shown on fetched part).
- Firewall Insights observation-period default not stated (written "configurable"); Network Analyzer "backends unreachable by health checks" given as a load balancer example (not named on the page).
- GKE: auto-created VPC firewall rules, Shared VPC firewall permission for GKE, secure tags on GKE nodes; "one global network firewall policy per network"; metadata server always allowed and TCP 25 egress blocked; IAP range `35.235.240.0/20`; `199.36.153.8/30` for private.googleapis.com; Firewall log name `compute.googleapis.com/firewall`.
- Cloud Armor Enterprise lists "hierarchical security policies" as a feature: deliberately not taught (stage not confirmed).
