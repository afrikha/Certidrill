# Q-gcp-adp-2a — QUESTIONS gcp-adp, analysis 2.1.1 / 2.1.2 / 2.1.3 (2026-12-01)

## Result
- 44 files in `content/gcp-adp/questions/analysis/`, prefix `gcpadp-2a-` (`sql-*` = 2.1.1 ×15, `nb-*` = 2.1.2 ×15, `biz-*` = 2.1.3 ×14).
- Types: single 35, multi 9 (3 per objective; one "Choose three." with 6 options). Difficulty: 13 easy, 22 medium, 9 hard (30 / 50 / 20 %). Single answers: a 9, b 9, c 9, d 8.
- `CERT=gcp-adp npx tsx factory/validate.ts --prefix gcpadp-2a-`: 0 problem(s). `npm run content:validate -- --cert gcp-adp --prefix gcpadp-2a-`: 0 problem(s), 0 warning(s).
- Deduplication: the analysis folder was empty. Avoided the decisions already tested in ingestion (`1a-sql-find-duplicates` HAVING COUNT>1, `1a-sql-null-percentage`, `1b-clean-qualify-latest` dedup, SAFE functions, COALESCE). No scoring NOTE (multi is all_or_nothing in the blueprint).

## Sources (fetched with WebFetch on docs.cloud.google.com)
Query syntax (PIVOT/UNPIVOT, ROLLUP/CUBE/GROUP BY ALL, HAVING, QUALIFY, ORDER BY NULLs), numbering, navigation, window function calls, aggregate, approximate aggregate, statistical aggregate, date functions; Estimate and control costs; Query partitioned tables; Use cached query results; Introduction to materialized views; Run parameterized queries; Notebooks and programmatic analysis tools; Create notebooks; Manage notebooks; Introduction to Colab Enterprise; Runtimes and runtime templates; Idle shutdown; Schedule a notebook run; Colab Enterprise access control; Introduction to BigQuery DataFrames; IPython Magics for BigQuery; Visualize geospatial analytics data using a Colab notebook. Reference titles were confirmed through WebFetch (curl to the docs host is blocked by the proxy).

## Doubts
- **`%%bigquery <var>` stores a pandas DataFrame** (`nb-bigquery-cell-magic`): the magics reference page shows only `%%bigquery` and `--params`; the destination-variable form is shown on the geospatial Colab tutorial (`%%bigquery gdf_sf_bikestations ...`), which returns a (Geo)DataFrame. The pandas type is standard but not stated word for word.
- **`to_pandas()` downloads to local memory** (`nb-aggregate-before-to-pandas`): the DataFrames introduction says data stays in BigQuery but doesn't describe `to_pandas()`; behavior from general library knowledge and the course chapter.
- **DATE(timestamp, time zone)** (`biz-daily-orders-mismatch-multi`): the date functions page excerpt confirms `DATE` extracts from a timestamp; the time-zone argument wasn't quoted in the fetched excerpt.
- **Launch stages**: no fetched Colab Enterprise or BigQuery notebook page states a stage for scheduling, visualization cells or idle shutdown; only the comments toolbar is labeled Preview (not used). Gemini in Colab Enterprise not used as an answer.
- **Code Viewer / Code Editor / Code Owner** (`nb-share-code-viewer`): names from "Manage notebooks"; role IDs (`roles/dataform.code*`) not written in the question.
- **RANGE frame with a DATE ORDER BY fails** (`sql-moving-average-7d`, distractor b): the window page says a RANGE frame needs exactly one numeric ORDER BY expression (UNIX_DATE for dates); the exact error wasn't checked.
