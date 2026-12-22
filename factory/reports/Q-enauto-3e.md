# Q-enauto-3e — question report (2026-12-22)

34 questions in `content/enauto/questions/controller/` (prefix `enauto-3e-`), objective 3.5.1, English only, draft.
Types: single 25, multi 6, dragdrop 2, ordering 1. Difficulty: 8 easy, 17 medium, 9 hard. 16 questions have an exhibit. Correct answers of the single questions: a 6, b 7, c 6, d 6.
`CERT=enauto npx tsx factory/validate.ts --prefix enauto-3e-`: 0 problem(s). `content:validate` with the same prefix: 0 problem(s), 0 warning(s).

## Sources and checks

- Pages downloaded and read as text: ISE 3.5 administrator guide (Segmentation, Maintain and Monitor, Basic Setup), TrustSec guide IOS XE 17.18.x for Catalyst 9300 (SGACL), Catalyst Center 3.3.x user guide (compliance, group-based access control), ISE API pages on DevNet (create, update, bulk), Catalyst Center "Run Compliance", Meraki API and adaptive policy pages, `cisco.ise`, `cisco.dnac` and `cisco.meraki` module pages.
- Paths and parameter names were also compared with the published Python SDK packages (catalystcentersdk, meraki, ciscoisesdk).
- Python exhibits compile, JSON exhibits parse. `drift-one-way-compare` and `unknown-is-not-compliant` were run: the output is the one that the answer uses. The other code was not run. **No question was tested on a controller, ISE or a switch**; replies, logs and `show` outputs were written by hand from the documentation.

## To correct in the course (chapter 35, not modified)

- The chapter says that both ISE API services are disabled by default. The ISE 3.5 guide says that OpenAPI is enabled by default from release 3.4; ERS is still disabled. No question depends on it.

## Doubts for the reviewer

- **`policy-not-pushed`**: the guide says that a push sends the CoA. It does not say how long a switch keeps the old policy without a push (periodic refresh), so the stem says "a few minutes later".
- **`return-traffic-cell`**: deduced from stateless, one-way SGACLs; no Cisco page shows this exact example.
- **`cell-then-default-policy`** and **`sgacl-order-in-cell`**: the default policy placed after the cell is documented; the result for the packet is deduced from it.
- **`bulk-mappings`**: the limits (500 resources, one operation at a time, 503) come from the general bulk page. The mapping resource has a bulk operation in the SDK, but no page gives a limit of its own.
- **`one-contract-per-policy`**: the guide describes the choice offered at synchronization; merging the SGACLs before is our recommendation.
- **`multi-remediation-limits`**: the exclusions come from the user guide and the SDK documentation; the DevNet page of this call could not be downloaded.
- **`multi-quarantine-guards`**: good practice, not a Cisco statement. The ISE pages cited support the ANC facts only.
- **`meraki-block-client`**: the documentation of `clients/{clientId}/policy` accepts a MAC address on some networks. The stem therefore says that the laptops have never connected, which is the documented case for `provision`.

## Overlap with the other batches

- Three drafts were replaced because 3b or 3d already tests the decision (IDs in a matrix cell, `sync_device_config`, following a task).
- Close topics kept, with different decisions: `meraki-change-log` (which field shows the author) and `enauto-3b-mk-manual-changes` (which call); `meraki-last-entry` and `cell-then-default-policy` (Meraki and ISE).
- Batch 3f (34 files, read after writing this batch) shares two topics with different decisions: `bulk-mappings` (planning the batches) and `enauto-3f-ise-bulk-results` (completing an import after a 503 and failed items); `csrf-integration` (the check must stay disabled when Catalyst Center is integrated) and `enauto-3f-ise-csrf-enabled` (a script must send the token).
