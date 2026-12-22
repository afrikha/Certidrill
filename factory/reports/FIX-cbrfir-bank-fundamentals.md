# FIX-cbrfir-bank-fundamentals — correction pass, `content/cbrfir/questions/fundamentals/` (2026-12-22)

137 files read (1.1.1 to 1.7.1), compared with the near-duplicates found in the four other domains (search by subject and reports) and with the stems of quizzes 11 to 17. 17 files changed in content, 60 only in reference titles. Ids, objectives, types, difficulty and `status: draft` are unchanged; no file created or deleted.

- `npm run -s content:validate -- --cert cbrfir`: 0 problem(s), 0 warning(s) on these files (the remaining lines concern quizzes not written yet). `CERT=cbrfir npx tsx factory/validate.ts --prefix cbrfir-1`: 137 files, 0 problem(s).
- Correct answer is the longest option (single questions): 1a 8/36 (22 %, was 25 %), 1b 3/30 (10 %, was 13 %), 1c 6/34 (17 %, was 35 %).

## Rewritten: the decision was already tested

| File | Neighbor | New decision | Source |
|---|---|---|---|
| `1a-rca-corrective-action` | `3a-vec-local-admin-reuse` (same answer, unique local administrator passwords) | mailbox intrusion that came back: turn off the mail protocol that accepts a password without MFA | https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-legacy-authentication |
| `1a-rca-underlying-cause` | `3b-pia-unlisted-server` (unpatched server missing from the inventory) | password published in a code repository: the root cause is the way projects store passwords and publish code | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf |
| `1a-rca-normalize-timezones` | `3a-cor-clock-order`, `4a-wl-order-timezones` (order events from several time zones) | log without a time zone: derive the offset from an event common to two logs. Calculated: 5:31:40, so 16:33:30 UTC | https://www.rfc-editor.org/rfc/rfc3227.html |
| `1a-net-volatile-items` | `1a-net-no-reload` (what a reload destroys, same domain) | measures that accompany the show commands: clock difference, record of the commands, hash | https://www.rfc-editor.org/rfc/rfc3227.html |
| `1a-anti-encrypted-channel` | `4b-net-tls-without-keys` (what stays visible in TLS) | where the contents can still be found: memory and disk of the workstation | https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf |
| `1c-mem-content-on-disk` | `2a-loc-memory-files-off` (hibernation and dump files) | what a memory image provides that a disk image does not | https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf |
| `1c-cloud-object-reads-not-logged` | `2b-log-object-reads` (default trail, no GetObject) | settings for the next investigation: S3 data events and log file integrity validation | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html |

## Corrected

- `1a-anti-sdelete-remains`: explanation. SDelete renames a file 26 times, so the names come from other records; the documented limit concerns the cleaning of free space. Key unchanged. https://learn.microsoft.com/en-us/sysinternals/downloads/sdelete
- `1c-dbg-path-not-taken`: the condition is now an Active Directory domain, not a date (`4b-bin-time-check` uses a date). Key unchanged. https://book.rada.re/debugger/intro.html
- Length of the correct option only, same meaning (no new source): `1a-net-config-log-scope`, `1b-filesize-process-scan`, `1c-vm-memory-file-metadata`, `1c-hex-saved-by-mistake`, `1c-cloud-flow-log-metadata-gap`, `1c-xor-tool-against-aes`, `1c-dis-xor-loop`, `1c-dbg-decrypted-string`.

## Reference titles only

Full title of the live page (ATT&CK, AWS, Google Cloud, Microsoft Learn, Volatility 3, YARA, Cisco configuration guide). The YARA and Volatility titles contain the documentation version (4.4.0, 2.29.0) and will change with it.

`1b-b64-recognize-config`, `1b-base64-modifier-conflicts`, `1b-base64-three-alignments`, `1b-command-obfuscation-forms`, `1b-custom-base64-alphabet`, `1b-decode-without-contamination`, `1b-detect-changing-encryption`, `1b-evaluate-of-expression`, `1b-filter-by-tag`, `1b-global-rule-blocks`, `1b-hash-case-condition`, `1b-hex-text-executable`, `1b-hex-wildcard-jump`, `1b-layered-hex-then-base64`, `1b-match-condition-syntax`, `1b-match-is-not-verdict`, `1b-match-transformations`, `1b-meta-documentation`, `1b-missing-condition`, `1b-mz-check-byte-order`, `1b-nocase-variants`, `1b-packed-section-table`, `1b-powershell-null-bytes`, `1b-purpose-family-rule`, `1b-read-scan-output`, `1b-reduce-false-positives`, `1b-rewritten-code-body`, `1b-same-code-new-encryption`, `1b-undefined-module-value`, `1b-wide-ascii-string`, `1b-write-rule-steps`, `1b-xor-modifier`, `1b-xor-null-padding`, `1c-cloud-autoscaling-replacement`, `1c-cloud-azure-evidence-integrity`, `1c-cloud-event-identity`, `1c-cloud-instance-collection-order`, `1c-cloud-match-default-logs`, `1c-cloud-snapshot-default-key`, `1c-cloud-snapshot-lock-mode`, `1c-cloud-snapshots-without-memory`, `1c-cloud-stop-instance-store`, `1c-cloud-tracked-connection`, `1c-cloud-trail-stopped-history`, `1c-dbg-read-buffer-steps`, `1c-dbg-safe-environment`, `1c-dbg-sample-detects-debugger`, `1c-deobfuscation-match-layer`, `1c-hex-timestamp-byte-order`, `1c-mem-acquisition-first`, `1c-mem-linux-exact-kernel`, `1c-mem-process-dump-limit`, `1c-mem-scan-only-ended-process`, `1c-mem-symbols-offline-lab`, `1c-mem-yara-disk-vs-memory`, `1c-upx-modified-data`, `1c-upx-restore-original`, `1c-xor-key-from-known-header`, `1c-xortool-key-length`, `1c-xortool-wrong-frequent-byte`

## Doubts of the Q reports, settled without a change

- `1a-net-shell-history`: `platform shell`, then `request platform software system shell`, are in the command reference (https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/fundamentals/command/cf_command_ref/R_through_setup.html); the `CMD:` lines and `service internal` are on the integrity page (https://sec.cloudapps.cisco.com/security/center/resources/ios_xe_integrity_assurance.html).
- `1a-net-config-log-scope`: `show archive log config all` is in the hardening guide, with "Command accounting is not supported with RADIUS" (`1a-net-tacacs-accounting`). https://sec.cloudapps.cisco.com/security/center/resources/IOS_XE_hardening
- `1a-net-iosxe-sequence`: the order is the six steps of the forensic procedure, core file last. The Integrity Assurance page still says that no core dump method is recommended; the question names the procedure it follows. https://sec.cloudapps.cisco.com/security/center/resources/forensic_guides/iosxe_forensic_guide.html
- `1a-net-asa-rommon-set`, `1a-net-asa-crash-precautions`: default ROMMON values, immediate reload and maintenance window confirmed. https://sec.cloudapps.cisco.com/security/center/resources/forensic_guides/asa_forensic_investigation.html
- Confirmed on their pages: YARA modifiers, `filesize`, options and lowercase hashes; Auto Scaling, instance store, connection tracking, snapshot sharing and lock, flow log limits, event history; 90 and 400 days of the Azure and Google Cloud logs; PSReadLine file; exact banner for Linux symbol tables.
- Recalculated: XOR keys, PE time stamp and its distractors, four of the encoded strings.

## Not confirmed / left as is

- Forensic measures of `1a-net-volatile-items`: from RFC 3227. The IOS XE procedure only asks to record the output and to hash the copied image and text section.
- `1c-vm-memory-file-metadata`: the module page says that a separate metadata layer is required; it does not name `.vmsn` or `.vmss`. The message in the exhibit, obtained by running the tool, names them.
- HxD, Hiew, Ghidra, edb-debugger, xortool, XORBruteForcer: no accepted page; the questions use only their general role.
- Polymorphic and metamorphic: only the withdrawn 2005 edition of SP 800-83 separates them; the options describe the mechanism.
- `1a-net-flow-self-tamper`: the stem states that R3 normally exports its own traffic. The telemetry page was not read again.
- Neighbors kept, because the decision differs: `1c-mem-scan-only-ended-process` / `2a-pr-hidden-process`, `1c-mem-linux-exact-kernel` / `2c-vol-linux-symbol-table`, `1c-dis-imports-are-capabilities` / `2b-code-keylogger`, `1a-anti-audit-policy-gap` / `4a-af-evade-silent-sensor`, `1a-anti-sysmon-filetime` / `4a-af-hinder-installer-times`, `1a-anti-sandbox-inconclusive` / `5b-rep-low-score-doubt`, `1a-anti-environmental-keying` / `4a-af-match-sandbox-checks`.
- If the agent of another domain also rewrote the other question of a pair, nothing is lost: both are new.

## Chapter to complete / correct

- `13-antiforensic-ttps`, section "Deletion, wiping and hiding places", sentence "Rarely the content; often the name, the times, the tool that did it": SDelete also replaces the name of the file it deletes, so the original name comes from another record. https://learn.microsoft.com/en-us/sysinternals/downloads/sdelete (also in the report of quiz 13)
- `11-root-cause-evidence`, on clocks and time zones: add "If a log does not state its time zone, derive its offset from an event that also appears in a source with a known time, and say so in the report." Deduction from https://www.rfc-editor.org/rfc/rfc3227.html; used by `1a-rca-normalize-timezones`.
