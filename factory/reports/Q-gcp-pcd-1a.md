# Q-gcp-pcd-1a — report

55 questions in `content/gcp-pcd/questions/design/`, prefix `gcppcd-1a-`, English only.

- Per objective: 1.1.1–1.1.6 = 8 each, 1.1.7 = 7.
- Types: single 44, multi 11 (all "Choose two.", 5 options, no scoring NOTE: the blueprint scores `multi` all or nothing).
- Difficulty: 12 easy / 27 medium / 16 hard (22 / 49 / 29 %).
- Check: `CERT=gcp-pcd npx tsx factory/validate.ts --prefix gcppcd-1a-` → 55 files, 0 problem(s).
  `npm run content:validate -- --cert gcp-pcd --prefix gcppcd-1a-` → 0 problem(s), 5 warnings (see below).
- No other gcp-pcd questions existed when the batch was written, so there was nothing to check for overlapping stems.

## Doubts and deviations

1. **API design references (1.1.7), 5 warnings.** The Google API design guide pages (`cloud.google.com/apis/design/...` and `docs.cloud.google.com/apis/design/...`) now redirect (302) to the AIPs on `google.aip.dev`. Five questions therefore cite AIP-151, AIP-155, AIP-158 and AIP-180 (fetched). `content:validate` warns that `google.aip.dev` isn't in its list of Google documentation hosts. If you accept this source, add `google.aip.dev` to the host list. If you don't, replace these references.
2. **WebFetch budget ran out while I was checking facts.** The shared budget was exhausted, so some pages could not be fetched. The following facts are well established but were not re-fetched this session:
   - Cloud Run's maximum request timeout is 60 minutes (`platform-nightly-batch`).
   - `PORT` is a reserved environment variable (`deploy-vendor-port`).
   - Memorystore for Redis has no public IP (`cache-redis-direct-vpc`).
   - Cloud Run services keep running through a zone outage because they are regional (`geo-zone-outage-designs`).
   - Regional managed instance groups span zones (`geo-zone-outage-designs`).
   - The StatefulSet behavior (`platform-statefulset-gke`).
3. **Reference titles not confirmed from a `<title>` tag:**
   - `Is my app a good fit for a Cloud Run service? | Cloud Run | Google Cloud Documentation`. WebFetch returned only the H1, so I added the suffix.
   - `Configure message storage policies | Pub/Sub | Google Cloud Documentation`. Suffix added the same way.
   - `Memorystore for Redis overview | Google Cloud Documentation`. This is the title as WebFetch reported it.
4. **Memorystore product choice.** Memorystore for Memcached is labeled Deprecated, so no question uses it as a correct answer. The questions use Memorystore for Redis, the tier the fetched docs describe. Memorystore for Valkey is not tested.
5. **Cloud Run worker pools.** The fetched page shows no Preview label for worker pools as a whole, but I could not confirm that they are GA. No question uses them as an answer.
6. **8 vCPU / 32 GiB limit per Cloud Run instance** (`platform-not-cloud-run`). I took this figure from the "good fit" page. Recheck it if Cloud Run raises its limits.
