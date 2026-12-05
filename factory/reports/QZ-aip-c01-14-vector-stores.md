# QZ-aip-c01-14-vector-stores — notes

`content/aip-c01/quizzes/14-vector-stores.yaml`: 10 questions, `draft`, English only. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 1.4.1 (q1, q6), 1.4.2 (q2, q8), 1.4.3 (q5, q7), 1.4.4 (q3, q9), 1.4.5 (q4, q10). Positions 6–10: single ×3, multi ×2 (q7, q9).

Pages fetched (2026-12-05): `kb-build-managed.html`, `knowledge-base-setup.html`, `kb-test-config.html`, `kb-direct-ingestion.html`.

## Chapter vs current AWS documentation (fix in the chapter, not done here)

- **Aurora prerequisites, "RDS Data API enabled"**: the current prerequisites page does not list the Data API as a prerequisite; it only mentions it in a note on iterative scans ("If you are using the RDS Data API..."). The chapter (table and key points) states it as a requirement. Re-check before keeping it; the quiz does not use it.
- **Aurora full-text index**: the page marks `to_tsvector('simple', chunks)` as the required hybrid-search index and suggests an additional `to_tsvector('english', chunks)` for English content. The chapter only says "a GIN index on `to_tsvector`"; it could name the `simple` configuration.
- **Chunking on Managed vs customer-managed**: the comparison table of `kb-build-managed.html` (as returned by the fetch) gives "built-in (default) or fixed-size" for both types. The chapter gives customer-managed knowledge bases default, fixed-size, hierarchical, semantic, none and custom Lambda. Probably a summary artefact of the fetch (the chunking page still documents hierarchical and semantic chunking), but worth a check on the page itself.
- **September 30, 2026 end of customer-managed Confluence/SharePoint/Salesforce/Web Crawler connectors**: not stated on `kb-build-managed.html`, which only lists "S3 and Custom" for customer-managed knowledge bases. The quiz (q3, q9) relies only on that table, not on the date.
- **Filter operators**: the page says `in`/`notIn`, `stringContains` and `listContains` are "best supported" with OpenSearch Serverless (and Neptune Analytics for some). The chapter's operator table does not mention this.
- `RDS Data API` aside, confirmed as written: public access domain only, `faiss` (no `nmslib`), 2.13+ for k-NN, 2.16+ for binary; keyword mapping for filter fields ("Rewrite first" error); Aurora same account and Secrets Manager; S3 Vectors 1 KB / 35 keys / 10 non-filterable keys; implicit filtering with Claude models; `andAll`/`orAll` up to 5 expressions, one nesting level; Managed KB has 7 connectors, AgentCore Gateway integration and agentic retrieval (customer-managed: not supported); custom data source needs no sync; S3 direct changes overwritten by the next sync; never run direct ingestion and a sync together.

## Not verified on a fetched page

- q6: the assistant calling Retrieve through a cross-account IAM role is general IAM practice, not stated on a fetched page.
- q7, option b: "a B-tree index does not serve containment queries on JSONB" is general PostgreSQL knowledge; the AWS page only says a GIN index is required on `custom_metadata`.
- q9: AgentCore Gateway exposing the knowledge base "as an MCP tool" comes from the chapter; the fetched page says only "AgentCore Gateway integration: Supported" for managed knowledge bases (MCP is not named there).

## Design notes

Mock-exam decisions were avoided (store choice for DynamoDB/S3 Vectors/Neptune, sidecar location, epoch dates, STRING_LIST, shard counts, k-NN memory, inclusion prefixes, ACL, AppFlow, DataSync/Transfer Family, weekly sync, deletion policy, model switch...). New decisions: OpenSearch domain network + engine, nested `andAll`/`orAll`, Confluence on a new design, no sync for custom data sources, keyword mapping for filters, Aurora same-account rule, Aurora hybrid/metadata indexes, implicit filtering, Managed KB + AgentCore Gateway, S3 direct ingestion overwritten by sync.
