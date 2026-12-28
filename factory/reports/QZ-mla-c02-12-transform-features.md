# QZ-mla-c02-12-transform-features — quiz of chapter 12 (English only, 2026-12-28)

`content/mla-c02/quizzes/12-transform-features.yaml`: 10 questions, 7 single and 3 multi (positions 6, 8, 9). Objectives in order: 1.2.4, 1.2.1, 1.2.6, 1.2.8, 1.2.3, 1.2.4, 1.2.5, 1.2.7, 1.2.9, 1.2.2. Check: 0 problem, 0 warning. All the reference pages were opened with WebFetch; no site refused access.

## Not stated on an AWS page read today (general ML knowledge)
- **01**: tree-based models don't need scaling. The pages cited describe the algorithms (boosted trees, Euclidean distance), not the scaling advice.
- **03**: effect of bigrams on negation, and "not" in stop-word lists. The page cited only documents the `word_ngrams` hyperparameter.
- **06**: leakage of target encoding, and a large-scale column that dominates PCA. The Data Wrangler page only shows that PCA centers and scales by default.
- **07**: vectors of two models can't be compared. The Titan page confirms that a model optimized for English gives suboptimal results for cross-language queries. No multilingual model is named in the question.

## Points for the reviewer
- **08**: the chunking strategy of a data source can't be changed after its creation (UpdateDataSource and S3 connector pages). The options therefore all say "a new data source". The chapter doesn't mention this limit: worth adding.
- **08**: the chunking page also says that hierarchical chunking is not recommended with an S3 vector bucket, which the chapter doesn't mention.
- **10**: uses `api_invocation_time`, a column of the offline store that the chapter doesn't name; the stem explains it. The chapter presents the event time as sufficient for point-in-time correctness, which is true only if records aren't corrected late with their original event time.
- **10**: the "Create a dataset" page describes `point_time_accurate_join` in the opposite direction to its example, and `as_of` in two different ways. The question uses an Athena query and names neither method.
- **09**: the Nova page recommends mixing instruction data with continued pre-training in some cases, instead of a strict sequence. The options don't depend on the order.
- No error found in the mock-exam questions of 1.2.x on the points checked.
