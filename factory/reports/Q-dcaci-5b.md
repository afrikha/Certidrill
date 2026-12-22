# Q-dcaci-5b — questions report (2026-12-22)

43 questions, domain `management`, prefix `dcaci-5b-`: 18 on 5.2.2 (`nd-*`) and 25 on 5.3.1 (`backup-*`, `rollback-*`, `import-*`, `aes-*`).

- Types: 32 single, 7 multi, 3 dragdrop, 1 ordering. Difficulty: 11 easy, 21 medium, 11 hard. 12 questions have an exhibit, in the `exhibits:` field only.
- `CERT=dcaci npx tsx factory/validate.ts --prefix dcaci-5b-`: 0 problem(s). `content:validate`: 0 problem(s), 0 warning(s).

## Sources

- APIC Basic Configuration Guide 6.2(x) (two backup sub-pages), ACI Fundamentals 6.2(x) "Management Tools", the import/export KB article (last updated in 2019), the ACI System Messages guide (F0053), the ACI telemetry white paper, and four Nexus Dashboard 4.3.1 articles. Read with WebFetch, which returns extracts and paraphrases, not the raw pages.

## Exhibits

- The two JSON payloads (`configExportP`, `configImportP`) use the classes and attributes of the Cisco XML examples. They were not posted to an APIC.
- The `text` exhibits are lists of settings or values written for the question, not device output.

## Doubts and points for review

1. **`nd-prechange-logical-only`**: the documentation says that TCAM checks are not performed. The full TCAM on the leaf is an invented symptom.
2. **`nd-policy-cam-hit-counts`**: the meaning of 0 and of the hyphen is documented; the values are invented.
3. **`nd-root-cause-order`**: Controller Unreachable leading to Node Inactive is a documented correlation; the confidence values are invented, within the documented range.
4. **`nd-oob-telemetry-release`**: the options name release 6.2, so the answer does not depend on 6.1(2) or 6.1(2f) (doubt 8 of C-dcaci-5).
5. **`import-best-effort-children`**: the rule on children without a parent comes from the KB article only, not from the 6.2(x) extracts.
6. **`aes-missing-credentials`**: the vCenter and RADIUS symptoms are deduced from the absence of secure properties.
7. **Compliance questions**: they name no fabric release, because the 4.3.1 page lists APIC 3.2(x) to 6.0(x) only (doubt 9 of C-dcaci-5).
8. **Avoided**: menu path of the AES setting, result of an error in an atomic import (pages differ), secure properties in partial exports (GUI and REST differ), the shared data and in-band subnet (not confirmed in the extracts), APIC CLI configuration mode, Nexus Dashboard MCP server.
