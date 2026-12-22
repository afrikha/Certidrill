# FIX-cbrfir-bank-techniques — correction pass, domain `techniques` (2026-12-22)

137 questions read. `CERT=cbrfir npx tsx factory/validate.ts --prefix cbrfir-2`: 137 files, 0 problem(s). `content:validate -- --cert cbrfir`: no problem and no warning on a question; the problems listed are the quizzes not yet written. Ids, objectives, types, difficulties and `status: draft` unchanged.

Correct answer longest option (single): 2a 1/36, 2b 4/32, 2c 9/32 (28 %). No batch was above 30 %, so no rebalancing.

## Near-duplicates rewritten (same decision as a question of another domain, or same objective)

- `cbrfir-2a-pr-trace-order`: same steps as `cbrfir-3a-cor-order-flow-to-scope`. Now: from a 4688 event to the parent process, its logon session and the source computer, with process IDs used again. https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4688
- `cbrfir-2b-log-object-reads`: same decision as `cbrfir-1c-cloud-object-reads-not-logged`. Now: event 4656 (access requested) against event 4663 (access right used). https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4663
- `cbrfir-2a-loc-memory-files-off`: same decision as `cbrfir-1c-mem-content-on-disk`. Now: which dump files can contain the memory of a user program (a kernel dump cannot). https://learn.microsoft.com/en-us/troubleshoot/windows-server/performance/memory-dump-file-options and https://learn.microsoft.com/en-us/windows/win32/wer/collecting-user-mode-dumps
- `cbrfir-2b-log-forwarded-for`: same decision as `cbrfir-4a-wl-forwarded-chain`. Now: header mode `preserve`, so the address is in `client:port` of the access log. https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-access-logs.html
- `cbrfir-2b-net-resolver-source`: same decision as `cbrfir-3c-resolver-as-source`. Now: an open resolver used for reflection amplification (RFC 5358). https://www.rfc-editor.org/rfc/rfc5358.html

## Facts and wording

- `cbrfir-2a-fl-malfind-priority`: doubt settled. Microsoft states that most modern browsers compile JavaScript into native code; reference added in place of T1055. https://learn.microsoft.com/en-us/defender-endpoint/exploit-protection-reference
- `cbrfir-2a-loc-amcache-hash`: the explanation now says only what the plugin shows (path and SHA-1 columns); the general statement on entries that remain after a deletion is removed; plugin source page added. https://volatility3.readthedocs.io/en/latest/_modules/volatility3/plugins/windows/registry/amcache.html
- `cbrfir-2a-loc-hidden-task`: the value `Id`, not on the cited page, removed from the exhibit. https://attack.mitre.org/techniques/T1053/005/
- `cbrfir-2a-fl-match-evidence`: the explanation spoke of a "script block"; the observation is a command line. https://attack.mitre.org/techniques/T1027/011/
- `cbrfir-2c-autoruns-offline-system`: the option no longer describes the arguments of `-z`, which the page does not show. https://learn.microsoft.com/en-us/sysinternals/downloads/autoruns

## Reference titles (full page title) or address only

- 2b: `code-bash-downloader`, `code-memory-loader`, `code-python-bytecode`, `code-python-dropper`, `code-safe-review`, `log-gcp-always-written`, `net-ssh-on-443`. The two RFC addresses now end in `.html`, because the short form leads to the information page without the text.
- 2c, learn.microsoft.com: `autoruns-offline-system`, `procdump-large-region`, `procmon-filter-and-save`, `ps-csv-bytes-text`, `ps-filter-saved-log`, `ps-oldest-first`, `ps-select-string-defaults`, `psloggedon-own-logon`, `sigcheck-no-upload`, `streams-without-deleting`, `sys-match-tools`, `sysmon-default-install`, `vol-dumped-hash`.
- 2c, docs.python.org: `join-epoch-units`, `py-distinct-accounts`, `py-json-lines`, `py-match-start`, `regex-invalid-user`.
- 2c, www.tcpdump.org: `tcpdump-both-directions`, `tcpdump-kernel-drops`, `tcpdump-port-states`, `tcpdump-ring-buffer`, `tcpdump-truncated-file`.
- 2c, www.sans.org: `sift-suitable-tasks`, `sift-super-timeline`, `tools-for-dead-system`.
- 2c, developer.cisco.com: `join-epoch-units`, `match-cisco-sources`, `pxgrid-session-too-late`, `se-follow-pages`, `sna-poll-flow-job`, `umbrella-period-required`.

## Checked, no change needed

- Umbrella: `from`, `to` and `limit` required, time stamps in milliseconds. Secure Endpoint API: at most 500 results, no retirement notice for v1. Secure Network Analytics: status `COMPLETED`, then the results. pxGrid: field names.
- Text of the notes of `hollowprocesses`, `malfind` and columns of `psxview` (plugin source pages). Options of Sysmon, ProcDump, Sigcheck, Streams, tcpdump and Volatility 3.
- Computed again: 0x1a2c = 6700, 134 days (activity log), UTC conversion of the NAT question, epoch values, sequence numbers of the captures.

## Not confirmed / left as is

- Microsoft is moving the pages on security events. The addresses of events 4697, 4726 and 4732 (`2a-pr-remote-service`, `2b-log-match-event-ids`, `2b-log-member-sid`) gave a 404 page to a command-line client, but opened with WebFetch, with the expected title and content. Event 4624 gave the same 404 once, then opened. Addresses kept; check them again before publication (other domains cite the same pages).
- `2c-bash-compressed-log`: the gzip manual on www.gnu.org refused access and man7.org has no such page. The command was run here: `gzip -cd` keeps the original. Only grep(1) is cited.
- `2a-loc-prefetch-deleted`: Defender page only, as noted by the writer.
- `2c-sift-super-timeline`: the roles of bulk_extractor, ClamAV and RegRipper are general knowledge.
- `2b` language clues (.NET, PHP, VBA) and `2c-vol-dumped-hash` (hash of an extracted image): no page states them in words.
- Umbrella stays a correct answer in `2c-match-cisco-sources`, and `2c-umbrella-period-required` tests its API: topic 2.5 names the product.
- Close pairs kept, different decision: `2c-vol-linux-symbol-table` / `1c-mem-linux-exact-kernel`, `2c-bash-uniq-unsorted` / `4a-wl-count-401`, `2b-net-dga-names` / `3d-feed-unknown-domains` and `4b-net-nxdomain-then-answer`, `2b-log-activity-retention` and `2b-log-gcp-always-written` / `1c-cloud-match-default-logs`, `2a-pr-office-child` / `3a-vec-office-child`.

## Chapter to complete / correct

The proposals of the reports Q-cbrfir-2a, 2b and 2c remain valid, except where a rewritten question is named there. New points:

- `25-parsing-scripts`, section `cisco-sources`, "By default a query returns 1,000 records (10,000 at most), so narrow the period rather than trusting a full page.": the page read gives an optional `maxRecords` and no limit. Remove the two numbers. (https://developer.cisco.com/docs/stealthwatch/enterprise/use-case/)
- `22-host-files-artifacts`, row "Hibernation and dump files": add "A kernel memory dump leaves out the memory of user programs. Windows Error Reporting can write a full dump of a program in `%LOCALAPPDATA%\CrashDumps`." (https://learn.microsoft.com/en-us/windows/win32/wer/collecting-user-mode-dumps)
- `23-process-log-network-iocs`, section `host-logs`: add "Event 4656 shows that an access was requested, event 4663 that the access right was used." (https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4663)
- `23-process-log-network-iocs`, section `cloud-logs`: add "In the mode `preserve`, an Application Load Balancer does not change `X-Forwarded-For`: read `client:port` in its access log." (https://docs.aws.amazon.com/elasticloadbalancing/latest/application/x-forwarded-headers.html)
- `23-process-log-network-iocs`, section `network-anomalies`: add "Large DNS answers to a host that sent no query show an open resolver used for reflection amplification." (https://www.rfc-editor.org/rfc/rfc5358.html)
