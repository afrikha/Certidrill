# Q-gcp-pcd-2c — report

20 questions `gcppcd-2c-*` in `content/gcp-pcd/questions/build/`, objective 2.3.2: single 16, multi 4; difficulty 4 easy, 10 medium, 6 hard. Validator: `0 problem(s)` (factory/validate.ts and content:validate). No other gcp-pcd questions existed when the batch was written, so there were no existing stems to check for overlap.

## Sources fetched (2026-12-01)
Cloud Build: build config schema, step order (`waitFor`), substitutions, secrets, user-managed service accounts, triggers, private pools, artifacts in Cloud Storage, build containers, Python build page. Also: Cloud SQL "Connect from Cloud Build", Cloud Run rollouts/tags and service-to-service auth, and the Pub/Sub, Spanner and Firestore emulator pages.

## Doubts and choices
- **WebFetch budget**: the shared proxy budget ran out at the start. After that, pages were fetched one at a time with pauses. Every reference was fetched, but through a summarizer, so I did not read the exact page wording.
- **`images` push timing** (gcppcd-2c-push-after-integration-tests): the docs say only that images are pushed "after your build completes". The question assumes that a failed step means nothing gets pushed. That is standard behavior, but no fetched page says it in so many words.
- **`artifacts` upload only on success** (gcppcd-2c-reports-on-failed-tests): the schema page says this ("upon successful completion of all build steps"). The workaround (save the exit code, upload with `gcloud storage cp`, then fail) is a common pattern, not a documented Google recipe.
- **`${DB_PASSWORD}` without `$$`** (gcppcd-2c-secret-test-db-password): I wrote the explanation in general terms ("read as a Cloud Build substitution"). I did not claim a specific error message, because triggers use `ALLOW_LOOSE`.
- **Logging requirement with a user-managed service account** (gcppcd-2c-test-project-build-identity): the docs state it for builds that specify their own service account. It is used here for trigger builds as well.
- **Tag URL audience** (gcppcd-2c-tag-url-audience): from the Cloud Run docs, the audience stays the service URL even for traffic-tag URLs. I assumed the `X-Serverless-Authorization` header checks the same audience.
- **Pub/Sub emulator image**: I deliberately left out the container image name used to run the Pub/Sub emulator (gcppcd-2c-pubsub-emulator-host-port). I did not check it.
