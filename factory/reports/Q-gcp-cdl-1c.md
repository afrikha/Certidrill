# Q-gcp-cdl-1c — QUESTIONS gcp-cdl, transformation 1.2.3 / 1.2.4 (2026-12-01)

28 questions, prefix `gcpcdl-1c-`, EN + FR: 1.2.3 × 14, 1.2.4 × 14; single 22, multi 6; difficulty 11 / 13 / 4.
`CERT=gcp-cdl npx tsx factory/validate.ts --prefix gcpcdl-1c-` → 0 problem(s); `npm run content:validate -- --cert gcp-cdl --prefix gcpcdl-1c-` → 0 problem(s), 0 warning(s).

## Sources fetched (all references point to these pages)
- Geography and regions (docs/geography-and-regions): regions/zones, zone = single failure domain, most regions ≥ 3 zones, zonal/regional/multi-regional scopes and examples, DR recommendations.
- Regions and zones (compute/docs/regions-zones): only the first part of the page was read (truncated fetch).
- Network edge locations (vpc/docs/edge-locations): "over 200" locations, connection via Cloud Interconnect / peering.
- Network Service Tiers overview: Premium vs Standard, Standard doesn't support Cloud CDN.
- Cloud CDN overview: caching at the network edge (GFE closest to the user).
- VPC networks (vpc/docs/vpc): VPC networks global, subnets regional.
- Shared responsibilities and shared fate (Architecture Center): IaaS = Compute Engine, PaaS = App Engine (also GKE, BigQuery), SaaS = Google Workspace, Cloud Run functions in a FaaS/serverless category.
- The WebFetch hourly quota ran out mid-task; no other page was used.

## Decisions and doubts
- **Overlap with batch 1b (1.2.2)**: 1b already has Cloud CDN for distant users, a global load balancer with one IP for three regions, Premium Tier routing and "deploy closer to distant players". I dropped my four questions on these decisions and wrote other 1.2.3 decisions (zone naming, single zone for interruptible tests, global VPC resource, edge-location facts).
- Close to batch 1a (1.1.2), but each tests a different decision: `gcpcdl-1a-benefit-ha-design` / `-high-availability` (HA as a benefit) vs `gcpcdl-1c-zone-failure-ha` (the action, with a data residency constraint); `gcpcdl-1a-benefit-security-shared` (general shared responsibility) vs `gcpcdl-1c-workspace-sharing` (SaaS access control).
- Service-model classification follows the course chapter 12 and the shared-responsibility page. Products whose model is debatable (GKE, BigQuery, Cloud Storage, Cloud Run) are never the deciding element. Cloud Run functions is called "serverless functions", not PaaS.
- `gcpcdl-1c-data-residency`: relies on Cloud Storage having a region in Germany (europe-west3 Frankfurt) and on the EU multi-region spanning several EU countries. Both are well known but were not re-fetched (quota).
- `gcpcdl-1c-zone-name`: the zone naming format (us-central1-a) comes from the regions-zones page, whose fetch was truncated before the zone list.
- French: no Google Cloud French glossary exists. Terms used: « emplacement en périphérie », « point de présence », « emplacement multirégional », « domaine de défaillance », « groupe d'instances géré régional », « reprise après sinistre », « sur site », « modèle de responsabilité partagée », « serverless », « scaling » (as the gcp-cdl course and objectives do). Multi-select stems end with « Choisissez deux réponses. » (the exact French wording of the Google exam is unknown). A shared Google Cloud French glossary would be useful.
