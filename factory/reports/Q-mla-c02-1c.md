# Q-mla-c02-1c — QUESTIONS MLA-C02, domain `data` (English only, 2026-12-28)

## Result
- 53 questions, prefix `mlac02-1c-`: 1.2.4 to 1.2.7 = 8 each; 1.2.8, 1.2.9 and 1.3.1 = 7 each.
- Types: 44 single, 9 multi (8 with 2 correct of 5, 1 with 3 correct of 6). Difficulty: 15 easy, 28 medium, 10 hard. Correct options of the singles: 11 each for a, b, c, d.

## Sources
- AWS documentation pages read with `curl` (Markdown copies of docs.aws.amazon.com), not WebFetch; titles of the references compared with the live HTML pages. No site refused access. No practice assessment, sample question or third-party site opened.
- Some guessed addresses returned 404 (for example the Nova fine-tuning data page) and were not used.

## Not verified on an AWS page (general ML knowledge)
- Effect of a log transform, of scaling and of binning on a linear model; cumulative reading of PCA beyond the Data Wrangler example.
- Dot product equal to cosine similarity for unit vectors; two embedding models with incompatible vector spaces (AWS only says that the query uses the ingestion model).
- Byte pair encoding; harm of stemming and stop-word removal for foundation models; back-translation as augmentation (AWS documents custom terminology, not this use).
- Brute-force reversal of an unsalted hash; re-identification by postcode, birth date and gender.
- `pii-databrew-reversible-join`: the DataBrew page doesn't say that `ENCRYPT` is non-deterministic. This is deduced from the AWS Encryption SDK, which uses a unique data key for each message.

## Contradictions between AWS pages, avoided
- Glue dynamic rules: the feature table says they are supported for the Data Catalog, the DQDL page says ETL only. `dq-dynamic-rowcount` uses an ETL job, where both pages agree. Chapter 13 says "ETL jobs only": to recheck.
- "Fail job after loading data to target": the page says that the job fails and that no data is saved. Not used as an option.
- Bedrock Data Automation as a Knowledge Bases parser: one page says preview. It appears only as a wrong option, for a reason unrelated to the preview.
- Bedrock continued pre-training is not listed by AWS: `fmd-cpt-raw-corpus` is about SageMaker AI.

## Doubts for the reviewer
- "Customer-managed knowledge base" is used in the chunking questions, as in chapter 12, because the options of the managed type differ from page to page.
- `emb-batch-corpus`: batch inference for Titan Text Embeddings V2 is available only in some Regions; the stem gives no Region.
- `emb-nova-embedding-purpose` and `txt-tfidf-document-frequency` test precise parameters: perhaps more detailed than the exam.
- Data Wrangler `Ordinal encode` doesn't promise a business order, so `fe-ordered-category-map` uses the DataBrew mapping step.
