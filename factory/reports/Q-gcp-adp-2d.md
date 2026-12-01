# Report — Q-gcp-adp-2d (GCP-ADP, objective 2.3.6, prefix gcpadp-2d-)

14 questions (single 11, multi 3; difficulty 4 easy / 7 medium / 3 hard). Validator: 0 problem(s).

## Doubts and notes

- **Deleting the default version.** The "Delete a model" page says to set another version as default before deleting the default-alias version (console "Set and delete"); the "How to use model version aliases" page says the default alias is automatically reassigned to the next most recent version when the default version is deleted. `gcpadp-2d-delete-default-version` follows the delete page, and the stem asks for version 3 explicitly as the default, so the answer holds either way; the "remove the default alias" distractor is wrong under both pages.
- **Remote models.** The CREATE MODEL reference says of `MODEL_REGISTRY` "All model types are supported", while "Manage BigQuery ML models in Gemini Enterprise Agent Platform" lists "Remote models can't be registered". Questions follow the latter (also the course chapter).
- **Console registration of an existing BigQuery ML model** (Registry tab > Register) is Preview: never used as an option. `bq update --model --vertex_ai_model_id` is valid, so it was kept out of the distractors of `gcpadp-2d-reg-existing-alter` (stem requires the SQL editor).
- Not verified, so left out: the registry ID used when `VERTEX_AI_MODEL_ID` is omitted; alias count limits per version; label limits (only the reserved prefixes `vertex-ai-` and `goog-` are documented).
- The Model Registry introduction was fetched at the legacy URL `docs.cloud.google.com/vertex-ai/docs/model-registry/introduction` (title "Introduction to Model Registry | Gemini Enterprise Agent Platform | ..."); other Agent Platform references use the new `gemini-enterprise-agent-platform/machine-learning/model-registry/` paths. The labels page failed at its legacy URL and was fetched at the new one.
