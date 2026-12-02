# Q-gcp-paa-1b — questions 1.2.1 and 1.2.2 (gcp-paa, lowcode)

Files: `content/gcp-paa/questions/lowcode/gcppaa-1b-*.yaml`, 40 questions (1.2.1: 20, 1.2.2: 20), single 36 / multi 4, difficulty 8 easy / 20 medium / 12 hard. English only.
Check: `CERT=gcp-paa npx tsx factory/validate.ts --prefix gcppaa-1b-` → 40 files, 0 problem(s).
No earlier gcp-paa questions existed (`content/gcp-paa/questions/` was empty), so there was nothing to de-duplicate against.

## Pages fetched (2026-12-01), used as references
- Introduction to connectors and data stores (Gemini Enterprise): ingestion vs federation, sync types and frequencies, incremental pause rule, CMEK keys for Google vs third-party sources, federated query privacy note.
- Configure identity provider (Gemini Enterprise): Google Identity recommended and required for Workspace sources; Entra ID + Workforce Identity Federation required for Microsoft 365 **ingestion** only; one IdP type per location; workforce pools in global; access control fixed at creation; 3,000 readers per document; `google.subject` = lowercase email (object ID causes 403).
- Configure access controls for custom data sources: `acl_info` / readers / principals, "This data store contains access control information", BigQuery predefined schema.
- Parse and chunk documents, Prepare data for ingesting (Agent Search): parsers, OCR 500-page limit, layout parser needs chunking, chunk size 100–500, ancestor headings, parser changes apply only to new imports, JSONL metadata, supported unstructured formats (no image/audio/video).
- Video understanding, Audio understanding (speech only) (Agent Platform models): ~45 min video with audio / ~1 h without, 1 FPS default and custom `fps`, start/end offsets, one video per prompt and video before text, size limits (inline 256 MB, Cloud Storage 2 GiB − 500 KiB, public URL 15 MiB), `audioTimestamp`, `mimeType` with `fileUri`, Cloud Storage objects public or in the same project.
- Get multimodal embeddings: text and image vectors in the same semantic space (model names and stages deliberately not used).

## Doubts
- **audio-bucket-same-project**: rests on the sentence "Cloud Storage objects must be publicly readable or in the same project as the request" (audio page). Granting a service agent cross-project IAM read was deliberately not offered as an option, because it may work in practice despite the wording.
- **ocr-500-pages**: the layout parser's page limit was not verified, so it is not offered as an option; the answer is splitting PDFs to ≤ 500 pages.
- **parser-override-pdf**: relative cost of layout vs OCR parser taken from the page's wording ("lower-cost option for scanned PDFs"); exact prices not checked.
- **media-pipeline-two-steps**: Cloud Run function on a Cloud Storage object-finalized event is standard knowledge, not re-fetched.
- **workspace-needs-google-identity**: combines "Google Identity required for Workspace sources", "one IdP type per location" and the recreation rule; the exact migration path from WIF to Google Identity was not checked step by step.
- `Discovery Engine Viewer` role name (distractor in google-subject-email) not re-fetched.
- Model limits (45 min, 8.4 h audio, sizes) are those the pages give for current Gemini 2.5/3.x models; no model ID is named in the questions.
