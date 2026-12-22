# RENAME-autocor-ids — ids that no longer described their question

Date: 2026-12-22. 33 of the 1,104 AUTOCOR questions renamed (`id:` and file name). All are `status: draft` and were never published. No other line of the files changed. No other file in `content/`, `tests/` or `lib/` mentions an old id; the earlier reports in `factory/` keep the old ids, so use this table to read them.

Check: `npm run -s content:validate -- --cert autocor` → 1104 files, 0 problem(s), 0 warning(s).

| Old id | New id | Reason (what the question is about now) |
|---|---|---|
| `autocor-1a-precedence-host-vars` | `autocor-1a-precedence-native-vlan` | parent group against child group, no host variable applies |
| `autocor-1c-secure-client-multi` | `autocor-1c-request-headers-multi` | JSON sent, XML error wanted; nothing about security |
| `autocor-1d-cc-pagination-fix` | `autocor-1d-cc-asset-rows` | rows lost in an asset report, not pagination |
| `autocor-1d-mk-acl-replace` | `autocor-1d-mk-phone-port` | Meraki port for a PC and an IP phone, not an ACL |
| `autocor-1d-rc-acl-uri` | `autocor-1d-rc-delete-rerun` | 404 on a repeated DELETE, not the URI of an ACL |
| `autocor-1d-rc-device-prereq` | `autocor-1d-py-vlan-compare` | configured VLANs against the intent file, not device prerequisites |
| `autocor-1d-rc-format-json` | `autocor-1d-py-ospf-wildcard` | wildcard leaf with `ipaddress`, not `format restconf-json` |
| `autocor-1d-rc-headers` | `autocor-1d-py-intent-indexing` | reading a value in loaded YAML, not HTTP headers |
| `autocor-1d-rc-json-types` | `autocor-1d-nc-switch-loop` | ncclient loop over 80 switches, not JSON types |
| `autocor-1d-rc-list-array` | `autocor-1d-rc-description-quotes` | description that contains double quotes, not a list encoded as an array |
| `autocor-1d-rc-method-facts` | `autocor-1d-rc-vlan-sync-result` | result of a VLAN synchronization function, not HTTP methods in general |
| `autocor-1d-rc-post-conflict` | `autocor-1d-py-run-duration` | shorter run over 240 switches, not a 409 on POST |
| `autocor-1d-rc-put-lost-leaves` | `autocor-1d-rc-error-body-log` | logging the RESTCONF error body, not a PUT |
| `autocor-1d-rc-quote-slash` | `autocor-1d-nc-parse-interface-names` | parsing a NETCONF reply, not URL encoding |
| `autocor-1d-rc-vlan-native` | `autocor-1d-rc-csv-vlan-create` | VLANs created from a CSV file, not the native model URI |
| `autocor-1f-tight-loop-429` | `autocor-1f-retry-loop-400` | 400 response in a retry loop, not 429 |
| `autocor-2c-artifacts-when-always` | `autocor-2c-artifacts-diag-bundle` | diagnostic bundle not wanted after a success, so not `when: always` |
| `autocor-2c-manual-job-level` | `autocor-2c-manual-rollback-blocked` | `when: manual` inside a rule, not at job level |
| `autocor-2c-rules-no-match` | `autocor-2c-rules-two-conditions` | two conditions for one job, not a job without a matching rule |
| `autocor-2d-after-script-shell` | `autocor-2d-teardown-lab-id` | finding the lab from its ID, not the shell of `after_script` |
| `autocor-2f-vlans-rendered` | `autocor-2f-offline-review-commands` | access ports (`ios_l2_interfaces`), not VLANs; the old id also gave the answer |
| `autocor-3c-cc-task-iserror` | `autocor-3c-cc-discovery-missing` | task `status`; `isError` is no longer used |
| `autocor-3c-cc-task-no-endtime` | `autocor-3c-cc-false-success` | task `status` PENDING; `endTime` is no longer the point |
| `autocor-3c-lock-denied-concurrency` | `autocor-3c-409-backup-window` | the error-tag is now `in-use`, not `lock-denied` |
| `autocor-3c-trap-level-alert` | `autocor-3c-event-job-not-started` | syslog event ignored by the platform, not the trap level |
| `autocor-3d-ci-artifacts-always` | `autocor-3d-ci-learn-invalid-choice` | `pyats learn` missing in the CI job, not artifacts |
| `autocor-3e-csr-sent-to-ca` | `autocor-3e-csr-inspect` | reading a CSR before it is sent, not what is sent to the CA |
| `autocor-3e-session-verify-line` | `autocor-3e-stdlib-https-client` | standard library client, no Requests session |
| `autocor-3f-sm-pyats-env` | `autocor-3f-sm-password-in-log` | password written to a log, not the choice of `%ENV{}` |
| `autocor-4b-jwt-audience` | `autocor-4b-valid-token-claim` | claim that a valid token prevents unwanted changes, not the audience check |
| `autocor-4b-ping-shell` | `autocor-4b-ping-second-review` | the shell is already removed from the tool |
| `autocor-4c-local-http-hardening` | `autocor-4c-stdio-to-http` | consequences of moving from stdio to HTTP on the network, not local hardening |
| `autocor-4c-schema-sources` | `autocor-4c-state-values-multi` | allowed values of one parameter, not where the schema comes from |

## Rewritten questions whose id was kept

The subject named by the id is still the subject of the question, or the id is only vague: `autocor-1d-rc-ietf-ip-augment`, `autocor-1d-rc-patch-description`, `autocor-1f-dnacentersdk-handling`, `autocor-2c-tfplan-artifacts`, `autocor-2c-multi-after-script`, `autocor-2d-after-script-exit`, `autocor-2d-client-version`, `autocor-2d-node-def-iosxe`, `autocor-3f-au-practices`, `autocor-3f-sm-pyats-enc`, `autocor-4c-raise-on-error`, `autocor-4e-genie-baseline`, `autocor-4e-rerun-test-set`.
