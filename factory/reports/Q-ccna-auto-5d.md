# Q-ccna-auto-5d — report (questions, CCNA Automation, domain automation)

77 standalone questions, English only, `status: draft`, prefix `ccnaauto-5d-`, in `content/ccna-auto/questions/automation/`.

| Objective | Count | Types |
| --- | --- | --- |
| 5.10.1 RESTCONF/NETCONF results | 16 | 12 single, 3 multi, 1 dragdrop |
| 5.11.1 YANG models | 16 | 12 single, 3 multi, 1 dragdrop |
| 5.12.1 Unified diff | 15 | 12 single, 2 multi (one "Choose three."), 1 dragdrop |
| 5.13.1 Code review | 15 | 10 single, 3 multi, 1 dragdrop, 1 ordering |
| 5.14.1 Sequence diagrams | 15 | 10 single, 2 multi, 1 dragdrop, 2 ordering |

- Total: single 56, multi 13, dragdrop 5, ordering 3. Difficulty 23 / 39 / 15 (30 / 51 / 19 %). Correct positions of single: a 14, b 14, c 15, d 13.
- 55 questions have a `text` exhibit (NETCONF rpc/rpc-reply, RESTCONF requests and responses, YANG modules and tree diagrams, unified diffs, text sequence diagrams). The exhibits are mostly inline in the stem.
- Checks: `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-5d-` gives 0 problems. `npm run content:validate -- --cert ccna-auto --prefix ccnaauto-5d-` gives 0 problems and 0 warnings.

## Sources fetched (2026-12-08)

- RFC 8040: content/depth/fields/with-defaults, PATCH 200/204, DELETE 204, error-tag to status table, HEAD, list key encoding.
- RFC 6241: `ok`, `rpc-error` children, get vs get-config, edit-config operations (create/delete/remove/replace, default merge), empty `data` for a filter with no match, Appendix A error tags (lock-denied with session-id, in-use, data-missing...), capability URNs, commit.
- RFC 7950: key required on config lists, unique leaf-list values, `default` not allowed with `mandatory true`, config false inheritance, presence containers, choice/case, grouping/uses, leafref require-instance default true, range syntax with `|`, `empty` type.
- RFC 7951: qualified member names, lists and leaf-lists as arrays, 64-bit types as strings, `[null]`, identityref prefix.
- RFC 8340: tree symbols. RFC 8343: full `ietf-interfaces` tree, `type` mandatory, `enabled` default true, counter64/counter32.
- git-scm `git-diff`: extended headers, `-U` default 3, `--stat`. Pro Git "GitHub - Contributing to a Project": line comments on the unified diff, PR updated by pushing to the branch, no force-push over an open PR, description of the change.
- OWASP Secure Code Review Cheat Sheet: manual review and SAST complement each other, diff-based vs baseline reviews, checklists, no hard-coded secrets.
- requests API page: `Response.ok` (< 400), `raise_for_status`, `timeout`, `verify` with a CA bundle path.
- docs.ansible.com `cisco.ios.ios_config`: `lines`, `save_when` (choices, default never), no `when` option.
- Cisco tech note "Use Catalyst Center APIs with Python": token POST with Basic auth, `Token`, `X-Auth-Token`, 1 hour, `network-device` with `serialNumber`, device fields such as `softwareVersion`.
- documentation.meraki.com "How to Use the Cisco Meraki Dashboard API": Bearer key, 10 calls per second per organization, 429, redirects with 307/308 and libraries that switch to GET, `GET /organizations`. "How to Set Up Webhooks": HTTPS receiver reachable from the internet, Meraki source ranges, no self-signed certificates, 2xx expected, disabled after more than 100 failed attempts in 24 hours, plus an email.
- RFC 9110 (202, Location for 3xx, 302 POST to GET, 307, 308) and RFC 6585 (429, Retry-After).

All unified diffs in the exhibits come from real `diff -u` runs on files in the scratch folder. Hunk headers and line numbers are checked. No git command was run.

## Doubts and choices

1. **GNU diffutils reference refused.** I fetched "Detailed Unified (Comparing and Merging Files)" on www.gnu.org, but `lib/vendors.ts` allows only `/software/bash/` on that host. I replaced it with the git-diff page. Suggestion for the orchestrator: allow `/software/diffutils/`.
2. **No accepted source defines UML sequence-diagram notation** (solid vs dashed arrows, `loop`/`alt`/`par`/`opt` frames). The 5.14.1 questions follow chapter 56 and general UML usage. Their references point to the protocol pages behind each flow (RFC 9110, RFC 8040, RFC 6241, Meraki, Catalyst Center). The notation dragdrop cites RFC 9110 only for request and response semantics.
3. **RESTCONF 409 on POST of an existing resource.** The first part of RFC 8040 that I read gave the error tag as `resource-denied` (§4.4.1). The §7 example uses `data-exists`, and so does chapter 55. No question depends on this tag. `rc-400-error-tags-multi` only says that `data-exists` maps to 409, which the §7 table states.
4. **`ietf-ip` augment** (`ietf-ip:ipv4`, `address` list with key `ip` and leaf `prefix-length`) is used in `rc-augment-ipv4-path` and `sd-ipam-value`. I did not fetch RFC 8344. The JSON rules the question tests come from RFC 7951, which I did fetch.
5. **Meraki endpoints not on a fetched page:** `POST /organizations/{organizationId}/networks` (in `sd-redirect-post-get`, also used by batch 2a) and `POST /organizations` (a distractor in `sd-meraki-missing-org`). `Retry-After` is documented by Meraki only for the claim endpoints, so `sd-assistant-429` says "when the response includes it".
6. **NETCONF lock-denied exhibit**: I wrote the `error-message` text and the `error-type` `protocol` from memory of the RFC 6241 §7.5 example. The fetched Appendix A confirms the tag and the session-id in `error-info`.
7. **developer.webex.com** renders with JavaScript and WebFetch got nothing from it. `cr-hardcoded-token` therefore uses a fictional chat API (`chat.example.com`), not Webex paths.
8. **Code review (5.13.1)** has no Cisco source. The questions rest on OWASP and Pro Git, plus general practice as chapter 56 teaches it (small pull requests, linters in CI, respectful comments). I left out review "forms" such as pair programming and formal inspection because no fetched page covers them.
9. **Overlap avoided** with the other batches: 201 + Location, 409 on POST, PUT 201/204, PUT replace, 204 success, error-path, module-qualified top-level key, 404 on unconfigured leaf, port 830, message-id, `fields`, %2F in URIs, candidate datastore on IOS XE, yang-library, Catalyst Center token order and header, async 202 meaning, the VLAN-rename diff and `git diff --staged` / three-dot. My questions on the same areas test other decisions: `in-use`, `access-denied`, identityref values, counter64 strings, augment paths, remove vs delete, empty `data`, lock-denied, hello capabilities, query parameters.
10. **Secrets in exhibits**: the two diffs that add a credential show a placeholder (`<working API key>`, `<working bot token>`), and the stem says that the real change contains a working secret. No key-like string is in the repository.
