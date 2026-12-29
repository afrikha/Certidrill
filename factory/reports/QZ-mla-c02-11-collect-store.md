# QZ-mla-c02-11-collect-store — quiz of chapter 11 (English only, 2026-12-28)

`content/mla-c02/quizzes/11-collect-store.yaml`: 10 questions, 7 single and 3 multi (positions 8, 9, 10). Objectives in order: 1.1.8, 1.1.1, 1.1.5, 1.1.2, 1.1.3, 1.1.3, 1.1.4, 1.1.6, 1.1.7, 1.1.9. Check: 0 problem, 0 warning. All the reference pages were opened with WebFetch; no site refused access.

## Not stated on an AWS documentation page read today
- **09**: the documentation page shows only the cosine index (`vector_cosine_ops`). That an HNSW index with another operator class is ignored by a `<=>` query comes from pgvector general knowledge and from the search summary of an AWS blog post ("Running pgvector in production on Amazon Aurora PostgreSQL"), whose body could not be read with WebFetch. The post is not a reference.
- **08**: loss of leading zeros when a CSV column is read as a number is general knowledge. The Glue page only says that inferred types can be adjusted to STRING. The daylight saving rule is documented for the Redshift `CONVERT_TIMEZONE` function, cited as an illustration; the Glue job would use the Spark equivalent.
- **04**: prices were not compared; "less expensive than Standard-IA" is on the storage class page. S3 Glacier Instant Retrieval is not offered as an option, because monthly reads make the comparison depend on prices.

## Points for the reviewer
- **06**: Kinesis now has an account-level On-demand Advantage mode with warm throughput, another valid way to prepare for a known peak. It is not among the options, and the chapter doesn't mention it (to add to the chapter).
- **06**: the page says that an on-demand stream accommodates double the peak of the previous 30 days. The next sale is therefore placed four months later.
- **10**: the PutRecord page now says that a record goes to the online store only if its event time is *greater* than the stored one. The chapter ("latest event time") is compatible, but doesn't say what happens with an equal event time.
- **02**: the Aurora integration with S3 Tables is in preview and isn't mentioned.
- No error found in the chapter or in the mock-exam questions of 1.1.x on the points checked.
