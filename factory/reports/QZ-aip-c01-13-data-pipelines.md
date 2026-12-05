# QZ-aip-c01-13-data-pipelines — report

File: `content/aip-c01/quizzes/13-data-pipelines.yaml` (10 questions, 1.3.1 ×3, 1.3.2 ×2, 1.3.3 ×3, 1.3.4 ×2; multi at 7 and 10). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
- Inference using Converse API (document block rules, image/video S3 URIs Nova-only, citations: txt/pdf only and no s3Location)
- DataFreshness - AWS Glue (NULL rows fail; S3 file freshness via `_metadata.file_modification_time`)
- ColumnLength - AWS Glue (NULL treated as zero-length string)
- Partitioning speakers (diarization) - Amazon Transcribe (up to 30 speakers, ShowSpeakerLabels/MaxSpeakerLabels)
- Dominant language - Amazon Comprehend (scores independent, not percentages; sync and async APIs)

## Doubts / unverified
- Q7: the Converse page states the S3-URI rule for video blocks and shows a Nova Pro example; it doesn't list all video-capable models. Option a (Claude with an S3 video source) is wrong because non-Nova models reject S3 URIs, whatever their video support.
- Q7 option e: the page says the calling role needs s3:GetObject; it doesn't discuss bucket policies for a Bedrock service principal.
- Q9 assumes DOCX is an accepted document format without citations (not re-verified); the question only needs that citations accept txt/pdf only.
- Q10: DataFreshness units documented as hours and days only; file-level rules (FileFreshness) also exist per the chapter but are not offered as options, so no ambiguity.

## Chapter issues (13-data-pipelines.en.md)
- Missing facts the quiz uses (worth adding to "Formatting requests"): only Amazon Nova models accept an S3 URI for image and video blocks, other models need bytes (Q5, Q7); with citations enabled a document must be txt or pdf and can't use s3Location (Q9).
- Missing Glue DQ details: ColumnLength treats NULL as zero length (so `<= n` passes NULL rows), DataFreshness fails NULL rows, and S3 file freshness can be checked through `_metadata.file_modification_time` (Q6, Q10).
- Comprehend: dominant-language scores are independent confidence values, not shares of the text (Q8); the chapter mentions language detection only in one table row.
- The chapter's DQDL example `DataFreshness "updated_at" <= 24 hours` matches the doc. No error found.
- Mock questions: none found wrong.
