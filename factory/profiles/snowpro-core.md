# SnowPro Core Certification (COF-C03) — exam profile

- **Format**: pass mark 750 of 1000 (official). To confirm (third parties): 100 questions, 115 minutes, weights 31/20/18/21/10 %. Single or multiple answer ("Choose two."), all or nothing. English only, no case study.
- **Level and stems**: associate breadth. One to three sentences: a direct question, or a short need with one deciding constraint (edition, cost, latency, role). Neutral companies. SQL up to 12 lines, `sql` fence. Difficulty 30/50/20; hard means one option, privilege or limit decides.
- **Current names**: Snowsight Workspaces (Legacy Worksheets and Dashboards retired 2026), Notebooks in Workspaces; Snowflake CLI (SnowSQL is legacy); Snowflake CoWork (was Snowflake Intelligence); CoCo (was Cortex Code; replaces Snowflake Copilot); `AI_COMPLETE`, `AI_EXTRACT`... (`SNOWFLAKE.CORTEX` functions are legacy); GLOBALORGADMIN (ORGADMIN being phased out); Horizon Catalog. Document AI: decommissioned March 2026.
- **Changed facts, old dumps are wrong**: Snowpipe bills per GB, no per-file fee; dynamic tables `AUTO` resolves to ADAPTIVE or FULL; shares accept non-secure views when `SECURE_OBJECTS_ONLY = FALSE`; multi-cluster maximum depends on size (300 at X-Small); VARIANT up to 128 MB; human users with passwords need MFA.
- **Traps**: Enterprise (multi-cluster, 90-day Time Travel, masking, search optimization, materialized views) versus Business Critical (Tri-Secret Secure, private connectivity, failover); 60-second minimum at each start; transient tables: Time Travel 0–1 day, no Fail-safe; Fail-safe: 7 days, Snowflake Support only; result cache 24 hours, up to 31 days; suspension drops the warehouse cache, not the result cache; load metadata 64 days; resource monitors ignore serverless; cloud services billed above 10 % of daily warehouse use; row access policy before masking; future grants; scale up versus out.
- **Avoid**: the Gen2 default (pages disagree), prices, model names, region lists, previews, connector setup, administration of Openflow, Postgres, CoCo Desktop.
- **Out of scope**: advanced data engineering, architecture or data science depth.
- **Sources** (`https://docs.snowflake.com/en/` + path, `.md` works):
  - architecture: `user-guide/intro-key-concepts`, `user-guide/intro-editions`, `user-guide/warehouses-overview`, `user-guide/snowflake-cortex/aisql`
  - governance: `user-guide/security-access-control-overview`, `guides-overview-govern`, `user-guide/cost-understanding-compute`
  - loading: `user-guide/data-load-overview`, `sql-reference/sql/copy-into-table`, `user-guide/data-load-snowpipe-intro`, `user-guide/dynamic-tables/overview`
  - performance: `user-guide/performance-query-exploring`, `user-guide/querying-persisted-results`, `user-guide/tables-clustering-keys`, `user-guide/querying-semistructured`
  - collaboration: `user-guide/data-time-travel`, `user-guide/data-sharing-intro`, `collaboration/collaboration-listings-about`, `user-guide/cleanrooms/overview`
