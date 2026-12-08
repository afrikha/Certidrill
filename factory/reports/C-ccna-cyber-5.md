# C-ccna-cyber-5 — course chapters 42–45 (2026-12-08)

## Output
- `content/ccna-cyber/course/chapters/42-inspection-taps-netflow.en.md` (4.3.1, 4.4.1, 4.5.1; about 2,080 prose words)
- `content/ccna-cyber/course/chapters/43-pcap-analysis.en.md` (4.6.1, 4.7.1–4.7.6; about 1,880)
- `content/ccna-cyber/course/chapters/44-protocol-headers.en.md` (4.8.1, ten protocols in seven sections; about 2,030)
- `content/ccna-cyber/course/chapters/45-artifacts-regex.en.md` (4.9.1–4.9.6, 4.10.1; about 1,960)
- Checks: `npx tsx factory/check-cert.ts ccna-cyber 42-inspection-taps-netflow 43-pcap-analysis 44-protocol-headers 45-artifacts-regex` → 0 problems; `npm run content:validate -- --cert ccna-cyber --course --chapters ...` → 0 problem(s), 118/118 objectives covered.
- Word counts above exclude code blocks; `wc -w` (tables and code included) gives about 2,340 for chapter 42.

## Sources fetched
- NIST SP 800-41 Rev. 1, §2.1.1–2.1.3 (packet filtering, stateful inspection, "stateful protocol analysis ... referred to by some vendors as deep packet inspection"): quotes in chapter 42.
- NIST SP 800-94, §4.2 (inline vs passive sensors; spanning port, network tap, IDS load balancer; session sniping; "deploy sensors inline if prevention methods will be used"): quotes in chapter 42.
- RFC 3954 (NetFlow v9): flow is unidirectional, export triggers (FIN/RST, inactive timeout, long-lived flows, memory), UDP export, field names IN_BYTES, IN_PKTS, FIRST_SWITCHED, LAST_SWITCHED, TCP_FLAGS, sampling fields.
- Wireshark User's Guide: Export Objects (columns, Save/Save All, text filter), File menu (Export Objects protocols "DICOM, FTP-DATA, HTTP, IMF, SMB, or TFTP"), Follow Stream (Analyze → Follow, red/blue, Show data as formats, Raw save without separators, direction selector, HTTP/2 substream), display filter operators (`!=` meaning changed in 3.6, `in`, `matches` PCRE2).
- Python `re` documentation (regex syntax, greedy vs non-greedy example).
- MITRE ATT&CK T1055.001 (VirtualAllocEx, WriteProcessMemory, CreateRemoteThread, LoadLibrary) and T1547.001 (Run/RunOnce keys, Startup folders).

## Written from knowledge, not fetched (doubts)
- Standard header fields and values of RFC 791, 8200, 9293, 768, 792/4443, 1035, 826, 5321, 1939, 9051, 6409, 8314, 7858, 8484, 9113, 9114, 3986, 6335; IOS ACL `established` = ACK or RST bit set; tcpdump output formats (checked against tcpdump's flag letters from memory, `[FPU]` for FIN+PSH+URG); TShark `--export-objects http,dir`; `Get-FileHash` default SHA256; GNU `grep -E` lacking `\d` (tested locally, along with every regex example and the Punycode string).
- Typical initial TTLs (64 Linux/macOS, 128 Windows, 255 network devices) and Linux ephemeral range 32768–60999 are stated as "commonly"/"usually": widely documented but not checked on an official page.
- Windows API names other than the injection set (URLDownloadToFile, InternetOpenUrl, HttpSendRequest, SetWindowsHookEx, IsDebuggerPresent, CryptEncrypt, ReadProcessMemory on lsass) are well-known sandbox-report indicators, not verified on learn.microsoft.com in this run.
- No Cisco product named for inline/tap modes (Secure Firewall inline sets, tap mode, hardware bypass): not verified, left out. The Wireshark `matches` case-sensitivity was not clear from the fetched page, so the chapter uses explicit `(?i)`.
- No chapter references were added to `course.yaml` (not my file).
