# FIX-cbrfir-bank-processes — correction pass, CBRFIR question bank, domain `processes` (2026-12-22)

102 questions read; 54 files changed: 5 rewritten, 2 with changed options, 47 with reference titles only. Ids, objectives, types, difficulty and `status: draft` unchanged.
`npm run -s content:validate -- --cert cbrfir --prefix cbrfir-4` → 102 files, 0 problem(s), 0 warning(s).
Correct option strictly the longest: 4a 9 of 31 (29 %), 4b 12 of 44 (27 %). Both batches were already under 30 %, so no length was rebalanced.

## Changed files: content

- `4a-af-hinder-1102-session`: rewritten. Same decision as `cbrfir-2b-log-task-logon-session` (link by logon ID). New decision: a full log with retention false overwrites its oldest events, which is not a clearing (event 1102). https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/wevtutil
- `4a-wl-forwarded-chain`: rewritten. Same decision as `cbrfir-2b-log-forwarded-for` (last value of X-Forwarded-For). New decision: `set_real_ip_from 0.0.0.0/0` lets any client choose the logged address. https://nginx.org/en/docs/http/ngx_http_realip_module.html
- `4a-wl-order-timezones`: rewritten. Same decision as `cbrfir-1a-rca-normalize-timezones` (convert to UTC and order). New decision: start of a request = `$msec` minus `$request_time`. https://nginx.org/en/docs/http/ngx_http_log_module.html
- `4b-net-tls-without-keys`: rewritten. Same decision as `cbrfir-1a-anti-encrypted-channel` (what stays visible in TLS). New decision: which Client Hello values find the same program elsewhere. https://www.rfc-editor.org/rfc/rfc5246.html
- `4b-file-encrypted-archive`: rewritten. Too close to `cbrfir-5b-rep-password-archive` (extract with the password). New decision: search for the member name, which is readable in this archive. https://docs.python.org/3/library/zipfile.html
- `4a-wl-line-establishes`: options a and d changed: the size field is already tested by `cbrfir-4a-wl-size-field`. https://httpd.apache.org/docs/2.4/logs.html
- `4a-wl-count-401`: option b changed: `uniq -c` without `sort` is already tested by `cbrfir-2c-bash-uniq-unsorted`. https://man7.org/linux/man-pages/man1/awk.1p.html

## Changed files: reference titles only

Titles compared by script with the live page titles.

- `4a-af-destroy-content-sources`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `4a-af-destroy-structure-wipe`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `4a-af-geo-gateway-exit`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `4a-af-geo-last-relay`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `4a-af-geo-no-probe`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `4a-af-geo-spoof-reliability`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `4a-af-hinder-selective-lines`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `4a-af-obf-stego-lead`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `4a-wl-id-enumeration`: https://top10.owasp.org/2025/A01_2025-Broken_Access_Control
- `4a-wl-preserve-logs`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `4b-bin-od-word-order`: https://learn.microsoft.com/en-us/windows/win32/debug/pe-format
- `4b-bin-pe-header-facts`: https://learn.microsoft.com/en-us/windows/win32/debug/pe-format
- `4b-bin-pe-offset-python`: https://docs.python.org/3/library/struct.html ; https://learn.microsoft.com/en-us/windows/win32/debug/pe-format
- `4b-bin-time-check`: https://attack.mitre.org/techniques/T1480/
- `4b-bin-xor-decode-python`: https://docs.python.org/3/library/stdtypes.html ; https://attack.mitre.org/techniques/T1027/013/
- `4b-file-dll-not-started`: https://learn.microsoft.com/en-us/windows/win32/debug/pe-format ; https://attack.mitre.org/techniques/T1218/011/
- `4b-file-encrypted-output`: https://attack.mitre.org/techniques/T1486/
- `4b-file-exe-as-spreadsheet`: https://attack.mitre.org/techniques/T1036/008/
- `4b-file-iso-attachment`: https://attack.mitre.org/techniques/T1553/005/
- `4b-file-java-archive`: https://docs.python.org/3/library/zipfile.html
- `4b-file-known-bad-hash`: https://csrc.nist.gov/pubs/sp/800/83/r1/final
- `4b-file-padded-executable`: https://attack.mitre.org/techniques/T1027/001/ ; https://learn.microsoft.com/en-us/windows/win32/debug/pe-format
- `4b-file-priority-queue`: https://attack.mitre.org/techniques/T1036/008/ ; https://attack.mitre.org/techniques/T1553/002/
- `4b-file-remote-template`: https://attack.mitre.org/techniques/T1221/ ; https://docs.python.org/3/library/zipfile.html
- `4b-file-renamed-system-tool`: https://attack.mitre.org/techniques/T1036/003/
- `4b-file-reversed-name`: https://attack.mitre.org/techniques/T1036/002/
- `4b-file-shortcut-arguments`: https://learn.microsoft.com/en-us/windows/win32/shell/links ; https://attack.mitre.org/techniques/T1036/007/
- `4b-file-signature-hash-mismatch`: https://attack.mitre.org/techniques/T1036/001/ ; https://attack.mitre.org/techniques/T1553/002/
- `4b-file-triage-steps`: https://csrc.nist.gov/pubs/sp/800/83/r1/final
- `4b-file-two-mismatches`: https://attack.mitre.org/techniques/T1036/008/
- `4b-file-unknown-hash`: https://csrc.nist.gov/pubs/sp/800/83/r1/final
- `4b-file-valid-signature-meaning`: https://attack.mitre.org/techniques/T1553/002/ ; https://learn.microsoft.com/en-us/sysinternals/downloads/sigcheck
- `4b-net-capture-syntax-rejected`: https://www.wireshark.org/docs/wsug_html_chunked/ChWorkBuildDisplayFilterSection.html ; https://www.tcpdump.org/manpages/pcap-filter.7.html
- `4b-net-conversation-filters`: https://www.wireshark.org/docs/wsug_html_chunked/ChWorkBuildDisplayFilterSection.html
- `4b-net-exclude-host-versions`: https://www.wireshark.org/docs/wsug_html_chunked/ChWorkBuildDisplayFilterSection.html
- `4b-net-export-http-object`: https://www.wireshark.org/docs/wsug_html_chunked/ChIOExportSection.html ; https://attack.mitre.org/techniques/T1036/008/
- `4b-net-filter-precedence`: https://www.wireshark.org/docs/wsug_html_chunked/ChWorkBuildDisplayFilterSection.html
- `4b-net-icmp-payload`: https://attack.mitre.org/techniques/T1095/
- `4b-net-long-session-records`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ntw-servs/b-network-services/m_fnf-fnetflow.html
- `4b-net-match-wireshark-functions`: https://www.wireshark.org/docs/wsug_html_chunked/ChStatConversations.html ; https://www.wireshark.org/docs/wsug_html_chunked/ChAdvFollowStreamSection.html
- `4b-net-nxdomain-then-answer`: https://attack.mitre.org/techniques/T1568/002/
- `4b-net-one-direction-only`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ntw-servs/b-network-services/m_fnf-fnetflow.html
- `4b-net-sampled-no-record`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ntw-servs/b-network-services/m_fnf-fnetflow.html
- `4b-net-select-one-connection`: https://www.wireshark.org/docs/wsug_html_chunked/ChAdvFollowStreamSection.html
- `4b-net-session-start-earlier`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ntw-servs/b-network-services/m_fnf-fnetflow.html
- `4b-net-two-exporters-volume`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ntw-servs/b-network-services/m_fnf-fnetflow.html
- `4b-net-upload-conclusions`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ntw-servs/b-network-services/m_fnf-fnetflow.html

## Doubts of Q-cbrfir-4a and 4b that are now settled

- `af-hinder-linux-ctime`: inode(7) lists write(2) among the operations that change mtime, and says that ctime changes when the file is written or inode information is set. No change needed.
- `wl-scan-error-log`, `wl-error-line`: the Apache page states that "File does not exist" is logged at level info since 2.4. No change needed.
- `net-filter-precedence`: wireshark-filter(4) lists the logical operators from highest to lowest precedence, `and` before `or`. `net-exclude-host-versions`: the guide confirms the change of `!=` in 3.6.
- `wl-upstream-list`: `$upstream_addr` and `$upstream_status` list several servers, as the question uses them.
- The Wireshark fields used in the filters exist in the current display filter reference (up to 5.0.1).
- Recomputed: flow durations, volumes and flag values, beacon intervals, partition and section offsets, addresses and port in the disassembly, time stamps and time zones. No error found.

## Not confirmed / left as is

- `af-hinder-clock-change`: the page of event 4616 does not say whether SystemTime follows the old or the new clock. The answer depends only on PreviousTime, NewTime and the record order.
- `net-long-session-records`, `net-session-start-earlier`: the Flexible NetFlow page shows 15 s and 1,800 s in an example, without calling them defaults. The stems give the timeout, and no question calls it a default.
- `af-destroy-structure-wipe`: the NTFS and FILE signatures and the partition layout still have no cited page; the readable records decide the answer.
- `file-dll-not-started`, `af-geo-language-check`, `af-evade-fast-clock`: simplified exhibits, titled or marked as extracts, kept.
- RFC pages have no HTML title: the usual form "RFC n: title" is kept. The Wireshark reference pages keep their heading without the site prefix "Wireshark • Go Deep |".
- Near neighbors kept, because the decision differs: `net-nxdomain-then-answer` (next step) with `cbrfir-2b-net-dga-names` (recognition), `cbrfir-3d-feed-unknown-domains` (choice of the IOC) and `cbrfir-3c-dga-host` (response); `af-hinder-installer-times` with `cbrfir-1a-anti-sysmon-filetime` and `cbrfir-1a-anti-double-timestomp`; `wl-webshell-next-step` with `cbrfir-1a-rca-isolate-live-host`; `wl-count-401` (choice of the fields) with `cbrfir-2c-bash-uniq-unsorted`.

## Chapter to complete / correct

The points listed in Q-cbrfir-4a.md and Q-cbrfir-4b.md stay valid, except the `$proxy_add_x_forwarded_for` sentence, which no question of this domain needs any more. In addition:

- `42-web-server-logs`, section `log-formats`, "NGINX writes its line at the **end**": add "`$msec` is the time of the log write, so the start of a request is `$msec` minus `$request_time`." (https://nginx.org/en/docs/http/ngx_http_log_module.html)
- `42-web-server-logs`, section `error-forensic-logs`, "must do so only for **trusted** proxies": add the example `set_real_ip_from 0.0.0.0/0`, which trusts everybody, and `$realip_remote_addr`, which keeps the original address. (https://nginx.org/en/docs/http/ngx_http_realip_module.html)
- `41-antiforensic-techniques`, section `hindering-forensics`, "Clearing the Windows Security log generates event 1102.": add "Without event 1102, old events can be missing because the log reached its maximum size and overwrote them." (https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/wevtutil)
- `43-netflow-wireshark`, section `reading-flow-records`, "IOS XE defaults are 15 seconds inactive and 1,800 seconds active": not confirmed by the page read here (https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ntw-servs/b-network-services/m_fnf-fnetflow.html, first 100,000 characters): confirm on the command reference, or write "for example".
- `44-file-triage-binaries`, section `next-step`, row "Archive, encrypted with a password … the content cannot be judged from outside": add that the member names can still be readable and can be searched for on the endpoints.
