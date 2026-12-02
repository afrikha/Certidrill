# Q-gcp-pcse-2a — questions, gcp-pcse domain boundary (2.1.1–2.1.5)

## Result
- 50 files in `content/gcp-pcse/questions/boundary/`, prefix `gcppcse-2a-`: 10 per objective; single 40 / multi 10 (2 multi per objective, "Choose two.", 5 options, no NOTE sentence because `multi` is all_or_nothing); difficulty 10 easy / 25 medium / 15 hard.
- `CERT=gcp-pcse npx tsx factory/validate.ts --prefix gcppcse-2a-` → `50 files, 0 problem(s)`; `npm run content:validate -- --cert gcp-pcse --prefix gcppcse-2a-` → 0 problem(s), 0 warning(s).
- No overlap with other gcp-pcse prefixes (grep of key terms on 2026-11-30: none of them covered 2.1.x).

## Facts verified (WebFetch, docs.cloud.google.com, 2026-11-30)
- Firewall evaluation order (AFTER_CLASSIC_FIREWALL default, BEFORE_CLASSIC_FIREWALL), goto_next, implied actions; apply_security_profile_group only in hierarchical and global network policies; secure tags vs network tags (network tags only in VPC firewall rules).
- Firewall endpoints zonal (org- or project-level), one per zone per network; TLS inspection policy regional, attached to the endpoint association, `--tls-inspect` on the rule; URL filtering implicit deny, SNI without TLS inspection, wildcards OK, no serverless egress; FQDN objects don't support wildcards; antivirus DEFAULT action alerts on SMTP/IMAP/POP3 and blocks FTP/HTTP/SMB; signature overrides beat severity overrides.
- IAP TCP range 35.235.240.0/20, IAP-secured Tunnel User, IAM condition `destination.port`; CAS tiers (DevOps: no listing/revocation; tier immutable); frontend mTLS modes; SSL policy default COMPATIBLE / TLS 1.0.
- compute.vmExternalIpAccess (instance URIs, not retroactive); subnet valid/prohibited ranges; PUPI import not default in peering; ULA internal IPv6, access type immutable; Cloud NAT manual allocation.
- Cloud Armor policy types and targets, rate-based ban (ban 60–3,600 s), WAF sensitivity 1–4 (default 4) and CRS 4.22 names (`sqli-v422-stable`), field exclusions, Adaptive Protection full alerts = Enterprise, Google Threat Intelligence `iplist-fastly` (Enterprise).
- Secure Web Proxy: default deny, proxy-only subnet REGIONAL_MANAGED_PROXY (/23 recommended), auto-created Cloud NAT `swg-autogen-nat` (automatic allocation, can switch to manual), next hop routing mode, TLS inspection (CA pool same region, `tlsInspectionPolicy` in the gateway security policy, `tlsInspectionEnabled` on rules), no UDP/HTTP/3/IPv6.

## Doubts and deviations
- Cloud Armor named IP address lists (`sourceiplist-*`) are **deprecated** in favor of Google Threat Intelligence feeds: the CDN-origin question uses `evaluateThreatIntelligence('iplist-fastly')`; the deprecated feature is not used as an option.
- Reference titles: the docs host is not reachable from the workspace with curl, so titles come from WebFetch/WebSearch results. Not confirmed exactly: "Tags for firewalls", "Intrusion prevention service overview", "SSL policies overview", "Identity-Aware Proxy overview", "Preconfigured WAF rules overview", "Private IP" (Cloud SQL), "VPC Network Peering", "Policies overview" (Secure Web Proxy `policies-overview`, which may now redirect to `policies-and-rules-overview`).
- Cloud Armor default rule: the security policy page says the default rule's default action is deny; not used in any question (it conflicts with what gcloud has historically created).
- Next hop routing mode of Secure Web Proxy has no Preview label on its page (only `all_ports` is Preview); used as the correct answer in `gcppcse-2a-swp-next-hop-mode`.
- `gcppcse-2a-ngfw-antivirus-smtp`: the per-protocol antivirus override is documented on the threat signatures page; the exact gcloud flag syntax is only paraphrased in the explanation.
