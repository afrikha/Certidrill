# Q-gcp-adp-2b — QUESTIONS gcp-adp, analysis 2.2.1 / 2.2.2 / 2.2.3 / 2.3.1 (2026-12-01)

## Result
- 56 files in `content/gcp-adp/questions/analysis/`, prefix `gcpadp-2b-` (`dash-*`/`ds-*` = 2.2.1 ×14, `cmp-*` = 2.2.2 ×14, `lookml-*` = 2.2.3 ×14, `ml-*` = 2.3.1 ×14).
- Types: single 45, multi 11 (3/3/3/2 per objective, all "Choose two." with 5 options). Difficulty: 17 easy, 28 medium, 11 hard. Single answers: a 11, b 11, c 12, d 11.
- `CERT=gcp-adp npx tsx factory/validate.ts --prefix gcpadp-2b-`: 0 problem(s). `npm run content:validate -- --cert gcp-adp --prefix gcpadp-2b-`: 0 problem(s), 0 warning(s).
- No scoring NOTE (multi is all_or_nothing in the blueprint). English only.
- Deduplication: no existing gcp-adp question on dashboards, Looker/Data Studio or LookML (only `1a-dq-alert-and-dashboard`, unrelated decision). 2.3.1 stays on choosing the approach/model type; it avoids remote-model SQL (2.3.2), project planning (2.3.3), CREATE MODEL/evaluate syntax (2.3.4) and Model Registry (2.3.6, `2d-*`).

## Sources (fetched with WebFetch)
Looker: Creating user-defined dashboards; Creating alerts; Organizing and managing access to content; Adding and editing user-defined dashboard filters; Scheduling and sending dashboards (incl. Run schedule as recipient, Datagroup update, SFTP, CSV zip); Cross-filtering dashboards; Development Mode and Production Mode; Using version control and deploying; LookML terms and concepts; reference pages measure types, hidden, relationship, type (join), sql_on, dimension_group, filters, value_format_name, drill_fields, label, dimension types, sql_table_name. Data Studio: Data credentials; Connect to Google BigQuery; Use parameters in a custom query; Ways to share your reports; Invite others to your reports; How blends work; About controls; Date range control; Compare Looker and Data Studio; About Data Studio Pro; blog "Looker Studio is Data Studio" (2026-04-10). BigQuery ML: Introduction to ML in BigQuery; End-to-end user journeys; CREATE MODEL for AutoML; Forecasting overview; Anomaly detection overview; Task-specific solutions overview; AutoML beginner's guide (Agent Platform).

## Doubts
- **Symmetric aggregates need a primary key** (`lookml-fanout-multi`): the fetched pages say Looker corrects sums for fanouts and that `relationship` must be right; the primary-key requirement is standard Looker behavior but wasn't quoted on a fetched page.
- **`view_label` / `description`** (distractors in `lookml-label-rename`): their effect (view heading in the field picker / help text) comes from general Looker knowledge; only `label` was fetched.
- **Data Studio charts use one data source unless blended** (`ds-blend-ads-bigquery` reasoning): the blend page supports it; not stated word for word.
- **Data Studio Pro vs free features** (`cmp-pro-capabilities-multi`): Chat/Slack delivery and CMEK are on the Pro page; "personal report links" appear on both the Pro page and the free "Ways to share" page, so they were not used as a Pro-only answer.
- **Launch stages avoided**: `AI.FORECAST`/TimesFM, `AI.KEY_DRIVERS`/contribution analysis, blend union operator, Looker tile groups and period_over_period measures are not used (stage not confirmed or Preview).
- **Exam guide wording**: objective 2.2.2 still says "Looker Studio"; questions use "Data Studio (formerly Looker Studio)" and one question (`cmp-data-studio-rename`) tests the rename, citing the Google Cloud blog (not a docs page).
