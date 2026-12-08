# Q-ccna-cyber-4b — questions 4.4.1, 4.5.1, 4.6.1 (2026-12-08)

## Output
- 66 standalone questions in `content/ccna-cyber/questions/intrusion/`, prefix `ccnacyber-4b-`:
  `inl-*` (4.4.1, 22), `nf-*` (4.5.1, 22), `x-*` (4.6.1, 22). English only, `status: draft`.
- Types: single 48, multi 11, dragdrop 5, ordering 2. Difficulty: 20 easy, 33 medium, 13 hard. 24 questions with exhibits.
- Checks: `CERT=ccna-cyber npx tsx factory/validate.ts --prefix ccnacyber-4b-` → 0 problem(s);
  `npm run content:validate -- --cert ccna-cyber --prefix ccnacyber-4b-` → 0 problem(s), 0 warning(s).
- No CVSS, NIST SP 800-61, PSI or ATT&CK content in this batch.

## Overlap avoided
Existing stems were checked (1c-vis-*, 1d-det-replace-ips, 2a-ds-netflow-*, 2b-fpc-*, 2e-evade-ids-blinding, 2b-tunnel-ipsec-sensor...).
Decisions already tested there (SPAN overload → tap, no payload in NetFlow, file names need FPC, active timeout, template loss,
flow lifecycle, capture → export → hash order, snaplen) are not repeated as answers. New angles: session sniping limits,
load-balancer split, stealth mode, fail open/closed, SPAN oversubscription and one-direction SPAN, unidirectional records,
cumulative TCP_FLAGS, sampling (miss and scaling), INPUT_SNMP, export sequence gaps, ICMP_TYPE encoding, asymmetric routing,
ARP invisible to NetFlow, FTP data connection and PASV port, Raw vs ASCII, direction selector, header stripping,
Packet column, Decode As, IMF/MIME, tshark --export-objects, key log files, evidence handling.

## Sources fetched this run
- NIST SP 800-94 (PDF, sections 4.2, 4.3.3, 4.3.4, 4.4, 6.1, 6.2.3.4; stealth mode).
- RFC 3954 (flow definition, export triggers, header Sequence Number, field types incl. ICMP_TYPE, SAMPLING_*, DIRECTION).
- Wireshark User's Guide: 5.7 Exporting Data, 7.2 Following Protocol Streams, 7.8 Packet Reassembly, 3.5 The "File" Menu; tshark(1).
- RFC 959 (data connection, PASV, STOR/RETR), RFC 8446 (handshake encryption after ServerHello), NIST SP 800-86 (message digests, working copy), Microsoft Learn PE Format.

## Doubts (not verified on a fetched page; kept because standard or worded cautiously)
- `tshark -z follow,tcp,ascii,0` (distractor): mode keyword `ascii` from memory; the man page fetch confirmed only the `follow,prot,mode,filter` syntax.
- Fetched Reassembly page says "Reassemble out-of-order segments" is off by default; not used in any answer.
- Export Objects Size column display format unknown: the exhibit omits it. Byte offsets in the xxd exhibits were generated programmatically (xxd layout emulated; `xxd` itself is not installed here).
- "MZ" is not written on the PE Format page (it describes the MS-DOS stub and the PE signature at the offset stored at 0x3c); the exhibits rely on that page plus the well-known MZ bytes. "%PDF" / "PK" appear only in explanations of wrong options.
- Wireshark's ASCII save altering binary bytes is inferred from "Save as writes in the selected format; Raw writes a binary file without separators".
- RFC 3954 Sequence Number: the fetched text gave its definition (counter of all export packets); "lets the collector detect missed packets" is the usual reading.
- Collector displays (column layouts, statistics block) and the IPS event timeline are generic, product-neutral exhibits.
- Cisco documentation was not used: no Cisco product appears in these objectives' answers (profile: product configuration out of scope).
