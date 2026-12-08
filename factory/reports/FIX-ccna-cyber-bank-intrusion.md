# FIX-ccna-cyber-bank-intrusion — report

Scope: `content/ccna-cyber/questions/intrusion/**` (221 files). Inputs: `factory/reports/Q-ccna-cyber-4a.md` to `4d` reports. Ids, objectives, types, difficulty, section markers and `status: draft` kept; no file created or deleted.

Check: `npm run -s content:validate -- --cert ccna-cyber` → 1104 files, 0 problem(s), 0 warning(s); course 0 problem(s); quizzes 0 problem(s), 0 warning(s).

Settled constraints applied: no answer depends on CVSS 3.1 vs 4.0, SP 800-61 Rev. 2 vs Rev. 3, password minimum 8 vs 15, the PSI expansion, the number of ATT&CK tactics, the name "Defense Evasion" or a technique ID (grep: none outside reference URLs/titles). No API, command or output kept that could not be verified; where a product-specific field layout could not be verified, the exhibit was made generic.

## Changed files (19)

All paths under `content/ccna-cyber/questions/intrusion/`.

- `ccnacyber-4a-fw-deny-ssh-inbound.yaml` — explanation no longer claims "tried again three seconds later" (the exhibit has no timestamps); the second identical message with the same source port is a retransmitted attempt. https://www.cisco.com/c/en/us/td/docs/security/asa/syslog/asa-syslog/syslog-messages-101001-to-199021.html
- `ccnacyber-4b-nf-icmp-port-unreachable.yaml` — exhibit "1,946 similar pairs" → "1,948" (ports 1003–2950 = 1,948). https://www.rfc-editor.org/rfc/rfc3954
- `ccnacyber-4b-inl-block-before-server.yaml` — rewritten (near-duplicate of `4b-inl-assistant-span-drop`, same 4.4.1 decision "blocking needs inline"): now a tap on the uplink of a layer 2 access switch cannot see workstation-to-workstation traffic switched locally. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf
- `ccnacyber-4b-x-ascii-save-hash.yaml` — distractor a ("order of the stream") was arguably true per the user's guide ("in the same sequence as it appeared on the network"); replaced by a file-name distractor; correct explanation states that the ASCII view replaces non-printable bytes with dots. https://www.wireshark.org/docs/wsug_html_chunked/ChAdvFollowStreamSection.html
- `ccnacyber-4b-x-export-protocols.yaml` — reference title → `3.5. The “File” Menu` (live page title); Export Objects list DICOM, FTP-DATA, HTTP, IMF, SMB, TFTP confirmed. https://www.wireshark.org/docs/wsug_html_chunked/ChUseFileMenuSection.html
- `ccnacyber-4b-x-tshark-export.yaml` — reference title → `tshark(1)`; `-z follow,…` and `--export-objects <protocol>,<destdir>` confirmed. https://www.wireshark.org/docs/man-pages/tshark.html
- `ccnacyber-4b-x-magic-vs-filename.yaml` — reference title → `PE Format - Win32 apps | Microsoft Learn`. https://learn.microsoft.com/en-us/windows/win32/debug/pe-format
- `ccnacyber-4b-x-strip-http-headers.yaml` — same title fix. https://learn.microsoft.com/en-us/windows/win32/debug/pe-format
- `ccnacyber-4c-dst-external-resolver.yaml` — "one millisecond later" → "about 2 ms later" (0.244018 → 0.246501). https://www.tcpdump.org/manpages/tcpdump.1.html
- `ccnacyber-4c-dport-scan-open-ports.yaml` — stem "every packet exchanged" → "the probes and every reply that 10.20.1.20 sent" (the exhibit omits the scanner's own RSTs). https://www.rfc-editor.org/rfc/rfc9293.html
- `ccnacyber-4c-hdr-pop3-spray.yaml` — option d explanation: cleartext "unless the client starts TLS with the STLS command". https://www.rfc-editor.org/rfc/rfc2595.html
- `ccnacyber-4c-hdr-icmp-admin-prohibited.yaml` — reference added "RFC 1812: Requirements for IP Version 4 Routers" (type 3 code 13). https://www.rfc-editor.org/rfc/rfc1812.html
- `ccnacyber-4c-hdr-eth-ethertype-ipv6.yaml` — reference added "RFC 2464: Transmission of IPv6 Packets over Ethernet Networks" (86DD, 33-33 multicast). https://www.rfc-editor.org/rfc/rfc2464.html
- `ccnacyber-4c-proto-ssh-over-443.yaml` — reference added "RFC 4253: The Secure Shell (SSH) Transport Layer Protocol" (SSH-2.0 identification string). https://www.rfc-editor.org/rfc/rfc4253.html
- `ccnacyber-4c-dport-rdp-target.yaml` — reference added "Change Remote Desktop listening port on Windows and Windows Server | Microsoft Learn" (3389 default). https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/clients/change-listening-port
- `ccnacyber-4d-rx-hex-case.yaml` — option d explanation: the first match is "2026 from the timestamp", not "a lone 5 from the hash" (re-run in Python). https://docs.python.org/3/library/re.html
- `ccnacyber-4d-proc-ifeo-debugger.yaml` — Sysmon Event ID 13 exhibit replaced by a generic EDR registry event (Sysmon page: Event 13 records value data only for DWORD/QWORD, so a REG_SZ debugger path would not appear); explanation says the debugger is prepended to the program name. https://attack.mitre.org/techniques/T1546/012/
- `ccnacyber-4d-proc-svchost-fields.yaml` — Sysmon field names (not on the Sysmon Learn page) removed: generic "EDR process creation event"; services.exe wording moved to the Service Control Manager; option a explanation reworded; Sysmon reference replaced by "Service host grouping in Windows 10 | Microsoft Learn". https://learn.microsoft.com/en-us/windows/application-management/svchost-service-refactoring
- `ccnacyber-4d-api-hollowing.yaml` — "instead of services.exe" → "instead of the Service Control Manager that starts services". https://attack.mitre.org/techniques/T1055/012/

## Sources checked (no change needed)

- Wireshark user's guide: Export Objects columns and "last packet of the chunk", Follow Stream colours/Back/Raw, Export Packet Dissections formats, TLS key log.
- Microsoft Learn: every Win32 API named in 4.9.4 questions exists (GetForegroundWindow, RegOpenKeyExW, RegSetValueExA/W, CreateFileW, WriteFile, OpenProcess, VirtualAllocEx, WriteProcessMemory, CreateRemoteThread, SetThreadContext, ResumeThread, CreateProcessW, MiniDumpWriteDump).
- ATT&CK T1546.012, T1546.008, T1547.004 support the IFEO, sethc/utilman and Userinit questions (no answer depends on an ID).
- RFC 5227 (ARP probe sender 0.0.0.0), RFC 8446 (TLS record 0x16 0x0301), RFC 1035 message sizes.
- All 22 regex answers in 4.10.1 re-run in Python. Arithmetic re-checked: FTP PASV port, NetFlow storage, sampling ×100, flow duration, fragment offsets/lengths, LSRR IHL, DNS sizes, xxd offsets.

## Not confirmed / left as is

- Cisco pages (cisco.com refuses scripted fetches): ASA 106015, 302013/302014 and 101001 message layouts, and Cisco reference titles, kept as the previous agent wrote them.
- SP 800-94 has no fail-open/fail-closed text: `4b-inl-bypass-webshell`, `4b-inl-fail-open-clinic`, `4b-inl-inline-effects`, `4b-inl-no-latency-tap`, `4b-inl-tuning-alert-first` are self-contained in their option wording; kept.
- Snort gid:sid:rev layout and classification names; NBAR names "ssh"/"ssl" in a generic exhibit; Wireshark Info strings ("Router Advertisement from …", "[Is gratuitous: True]"); traceroute base port 33434; EtherType 0x0806/0x8100; PNG/ZIP magic bytes; default Userinit data and svchost System32 path — standard values, not re-fetched; kept.
- Close pairs under different objectives (different decision asked), kept: `4b-x-decode-as-port` (4.6.1) / `4c-proto-decode-as` (4.7.5); `4b-x-magic-vs-filename` / `4c-payload-mz-disguised`; `4a-nf-retro-hunt-source` (4.1.6) / `4b-nf-search-c2-history` (4.5.1); `4a-proxy-connect-https-limits` / `4d-url-connect-tunnel`; `4a-appctl-ssh-on-443` / `4c-proto-ssh-over-443`; `4a-sf-udp-unsolicited-dns` / `4c-sport-53-bypass`.
