# A-gcp-pcne — architect report (2026-11-30)

## Facts (certification page, read 2026-11-30)
- https://cloud.google.com/learn/certification/cloud-network-engineer: 2 hours, "50-60 multiple choice questions", $200, English and Japanese, online or Pearson VUE test centre, valid 2 years, no prerequisite, 3+ years industry experience incl. 1+ year on Google Cloud. No case study mentioned. No retirement notice. Renewal: Google Skills courses/skill badges (no renewal exam guide).
- Exam guide (standard): https://services.google.com/fh/files/misc/042426_professional_cloud_network_engineer_exam_guide_english.pdf — no date printed (file name prefix "042426", probably 24 April 2026, unconfirmed). Weights ~21/20/16/16/14/13 %.

## Output
- `content/gcp-pcne/objectives.yaml`: 6 domains (design, vpc, services, hybrid, operations, security), 22 subsections, 131 objectives. Bullets verbatim, final periods dropped (as in gcp-ace). Truncated bullets were re-fetched in full.
- `content/gcp-pcne/blueprint.yaml`: languages [en], 120 min, 50–60 questions, pass 70/100, professional difficulty 20/50/30, no case study, no series; gcp-ace readiness/progression values, 10 new level titles.
- `content/gcp-pcne/course/course.yaml` + `factory/plans/gcp-pcne.json`: 26 chapters (00 + 25), level professional, every objective in exactly one chapter. Splits: 1.3 (11) → 13-hybrid-design + 14-hybrid-access-dns; 2.4 (11) → 24-gke-cluster-access + 25-gke-pod-networking; 6.2 (10) → 62-firewall-strategy + 63-firewall-rules. No merge possible under the rule (no section has two subsections of 1–3 objectives); 5.1 (2 objectives) and 3.2/4.2/6.3 (3) stay short chapters.
- `factory/profiles/gcp-pcne.md` (393 words).
- Check: `npx tsx factory/check-cert.ts gcp-pcne` → `referential OK: gcp-pcne v2026-11-30, 6 domains, 131 objectives`; 157 course problems = 26 missing chapter files + 131 objectives not yet covered (expected).

## Doubts and deviations
- **Question types**: the page says "multiple choice" only, unlike gcp-ace ("multiple choice and multiple select"). Kept single/multi but lowered multi to 10–20 % (single 80–90 %). Decide whether to keep multi at all.
- Guide oddities kept verbatim: 1.1.6 "e.g." without comma; 4.2.1 "on-premise"; 6.4.3 starts with "Configure" (imperative); 2.2.4 wording "including policy-based routing and dynamic routing".
- 4.2.3 "Configuring Classic VPN (e.g., route-based and policy-based)": Classic VPN dynamic routing (BGP) is deprecated since 2025-08-01 (docs.cloud.google.com/network-connectivity/docs/vpn/deprecations/classic-vpn-deprecation); static-routing Classic VPN remains supported. Questions must not present Classic VPN with BGP as correct.
- 1.3.6 says "Vertex AI": the product is now Gemini Enterprise Agent Platform (from gcp-ace/gcp-pca profiles); writers should use the current name with "formerly Vertex AI".
- Launch stages verified on docs this session: NCC global PSC connection propagation (Preview), IPv6 on NCC HA VPN/VLAN hybrid spokes (Preview), Network Services Monitoring in Network Intelligence Center (Preview), Cloud NGFW L7 for cross-region internal ALB (Preview), Network Security Integration out-of-band GA 2025-03-11 / in-band GA 2026-01-14, Cloud IDS not deprecated. Taken from gcp-pca/gcp-ace profiles without re-checking: global external passthrough Network LB (Preview), Gemini Cloud Assist (Preview), Deployment Manager end of support, renames (Observability Analytics, Cloud Run functions, Agent Platform).
- Cross-Site Interconnect is a new Interconnect type (listed in the Interconnect overview) not named in the guide; out of scope unless a writer needs it as a distractor. NCC Gateway spokes likewise.
- BGP best path selection: legacy is the default for new VPC networks; standard adds always-compare-MED and inter-region cost (docs page configuring-routing-mode). The page states no launch stage.
- Reference hosts: only Google Cloud documentation hosts are needed (docs.cloud.google.com, cloud.google.com); no extra host.
