# Q-gcp-pcd-2a — questions 2.1.1 / 2.1.2 / 2.1.3 (gcp-pcd, domain build)

## Output
63 files in `content/gcp-pcd/questions/build/`, prefix `gcppcd-2a-`, English only, status draft.
- 2.1.1: 21, 2.1.2: 21, 2.1.3: 21.
- Types: single 50, multi 13 ("Choose two.", 5 options, no scoring NOTE because `blueprint.scoring.multi` is all_or_nothing).
- Difficulty: 13 easy / 31 medium / 19 hard.
- Single answer positions: a 10, b 13, c 15, d 12.
- Check: `CERT=gcp-pcd npx tsx factory/validate.ts --prefix gcppcd-2a-` → 63 files, 0 problem(s); `npm run content:validate -- --cert gcp-pcd --prefix gcppcd-2a-` → 0 problem(s), 0 warning(s).
- `content/gcp-pcd/questions/` did not exist before this batch, so there were no existing stems to grep for duplicates.

## Pages fetched (2026-12-01), used as references
Pub/Sub emulator page and `gcloud beta emulators pubsub start` reference; Firestore emulator page and `gcloud emulators firestore start` reference; Datastore emulator (legacy); Spanner emulator; Bigtable emulator; How Cloud Shell works; Configure Cloud Shell; Cloud Workstations overview, Customize container images, Create a workstation configuration, Access control with IAM, `gcloud workstations start-tcp-tunnel`; ADC pages (set up ADC, local dev, how ADC works); Managing gcloud CLI configurations; Cloud Code for VS Code overview; Exclude files from Gemini Code Assist use; MCP overview, Control MCP use with IAM, Enable supported products.

## Doubts / facts not fully confirmed on a fetched page
- **Cloud Shell gcloud properties** (`cloud-shell-gcloud-properties`, hard): based on the Configure Cloud Shell page, which says gcloud CLI preferences are kept in a temporary folder and persist only through `.bashrc` or `CLOUDSDK_CONFIG`. This contradicts common experience that named configurations persist; main doubt of the batch — review or drop if the page changes.
- **Cloud Shell inactivity** (`cloud-shell-long-script`): assumes an unattended running script doesn't count as activity for the 40-minute timeout (page says "inactivity" without detail).
- **Firestore emulator in Datastore mode + `DATASTORE_EMULATOR_HOST`** (`datastore-mode-emulator`): the variable is documented on the legacy Datastore emulator page and in the course; the Firestore emulator pages fetched don't name it for Datastore mode.
- **`gcloud config set auth/impersonate_service_account` affects gcloud only, not ADC** (`adc-impersonate-app-sa`, `adc-cloud-shell-editor` distractors): from knowledge, not on a fetched page.
- **`gcloud auth application-default set-quota-project`** (`adc-quota-project`): command from knowledge; the fetched page only mentions the quota-project error.
- **Java Pub/Sub emulator setup** (`pubsub-java-client-code`): the page confirms Java needs code changes; the plaintext channel + no-credentials provider wording is from the samples' known pattern, not re-read.
- **Workstations custom image pull**: the page says the configuration's service account needs pull permission without naming a role; the question uses Artifact Registry Reader.
- **MCP Tool User**: the MCP overview has a confusing sentence ("Google remote MCP servers don't require roles/mcp.toolUser"); the IAM page confirms the role is required for Google Cloud remote MCP servers, which is what the questions use.
- Gemini Code Assist: Cloud Code overview says individual tiers stopped serving on 2026-06-18; Standard/Enterprise end of sale per profile. Questions use it only with "existing subscription" (`.aiexclude` behavior); Gemini Cloud Assist (Preview) and Gemini CLI appear only as wrong options.
- The WebFetch budget ran out once mid-task (shared hourly limit); later fetches succeeded, but some planned pages (Cloud Workstations idle/running timeout defaults, Gemini Cloud Assist status) were not fetched, so no question depends on them.
