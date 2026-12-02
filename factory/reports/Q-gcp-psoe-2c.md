# Q-gcp-psoe-2c — questions GCP-PSOE, domain `data` (2026-12-01)

## Result
- 40 standalone questions in `content/gcp-psoe/questions/data/`, prefix `gcppsoe-2c-`, English only, `status: draft`.
- Per objective: 2.2.2 = 10, 2.2.3 = 10, 2.3.1 = 10, 2.3.2 = 10.
- Types: single 32, multi 8 (2 per objective, 5 options, "Choose two.", no scoring NOTE because `blueprint.scoring.multi` is `all_or_nothing`).
- Difficulty: 8 easy / 20 medium / 12 hard. Single answers spread 8/8/8/8 over a–d; multi answer pairs varied.
- `CERT=gcp-psoe npx tsx factory/validate.ts --prefix gcppsoe-2c-`: 40 files, 0 problem(s). `npm run content:validate -- --cert gcp-psoe --prefix gcppsoe-2c-`: 0 problem(s), 0 warning(s).
- No existing gcp-psoe questions were in the repository when the batch was written, so there was nothing to de-duplicate against. Content is aligned with course chapter `22-entity-context-threat-intel.en.md`.

## Sources fetched
docs.cloud.google.com/chronicle: Data enrichment and aliasing overview, Configure aliasing (DHCP/EDR sections only, see below), Entity Context Graph overview (merge keys, look-back, limitations), Integrate your own threat intelligence feeds (log types, required fields, timing, troubleshooting), Create context-aware analytics (graph vs udm, UDM event required, intervals). gtidocs.virustotal.com: Livehunt guide, Digital Threat Monitoring, Monitors (templates), Google Insights In-the-Wild Prevalence, Private Scanning.

## Doubts
- **GTI references are on `gtidocs.virustotal.com`** (Google's GTI documentation host), not docs.cloud.google.com; titles are the page titles as fetched ("Livehunt", "Monitors"...). The validator accepts them; a reviewer may prefer another host if one exists.
- **`gcppsoe-2c-gti-ioc-feed-migration`**: the `GTI_IOC` feed and the deprecation of `MANDIANT_ACTIVE_BREACH_IOC` come from the exam profile and the course chapter (checked 2026-11-30 by those tasks), not re-fetched here. How rules reference the old feeds was deliberately left generic.
- **Configure aliasing page**: WebFetch only returned the asset (DHCP, EDR) sections; user aliasing details were taken from the ECG overview merge keys. `gcppsoe-2c-edr-other-vendor` relies on "EDR aliasing fields come exclusively from `CS_EDR`" (fetched) and on asset context aliasing linking a product-specific asset ID to a hostname (inferred from the page's description of asset context aliasing plus the asset merge key `entity.asset.asset_id`).
- **`gcppsoe-2c-dhcp-parser-fields`**: DHCP indexed fields include `principal.ip/mac/hostname` too, so no `principal.*` option was offered; the wrong options use `about`, `intermediary` and free-text fields, which are not in the indexed list.
- **`gcppsoe-2c-geoip-own-locations`**: "enrichment block" wording follows the overview page; the exact UI name of the feature was not checked. The answer combines it with a data table (search-time join, so it covers past events), the decisive point.
- **`gcppsoe-2c-safe-browsing-search`**: based on the ECG limitation "Safe Browsing data can only be used in rules, and is timeless".
- **Log type names** `MISP_IOC`, `STIX`, `CSV_CUSTOM_IOC`, `CS_EDR` fetched; `UDM` (as a log type) and `GENERIC_EVENT`, `USER_UNCATEGORIZED` (event type) from memory, used only in distractors.
- A question on an entity attribute changing mid-week (which value a rule uses) was dropped: the ECG page's adjacent-interval behavior ("matching uses all values") made a single answer indefensible.
- Entity-only rules: "a rule cannot be driven by entity data alone" follows the context-aware analytics page (multi-event rules must include a UDM event); Risk Analytics entity-only rules exist and were not used, to avoid contradiction.
