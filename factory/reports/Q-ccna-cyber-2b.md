# Q-ccna-cyber-2b — CCNA Cybersecurity questions, domain `monitoring` (2.3.1, 2.4.1–2.4.6)

## Result
- 51 files in `content/ccna-cyber/questions/monitoring/`, prefix `ccnacyber-2b-`, English only, all `status: draft`.
- Per objective: 2.3.1 = 25; 2.4.1 = 5; 2.4.2 = 5; 2.4.3 = 4; 2.4.4 = 4; 2.4.5 = 4; 2.4.6 = 4.
- Types: single 36, multi 9 (one "Choose three."), dragdrop 4, ordering 2. Difficulty: 15 easy / 26 medium / 10 hard. 17 questions have a `text` exhibit. Correct single answers: a 8, b 10, c 10, d 8 (one fixed-order numeric question, `shuffle: false`).
- `CERT=ccna-cyber npx tsx factory/validate.ts --prefix ccnacyber-2b-`: 51 files, 0 problem(s). `npm run content:validate -- --cert ccna-cyber --prefix ccnacyber-2b-`: 0 problem(s), 0 warning(s).
- Coverage of 2.3.1: ACL (2), NAT/PAT (4: port matching, clock offset, attribution order, one public address), tunneling (3), encapsulation (2), Tor (3), encryption (4), P2P (3), load balancing (3), plus one technology-to-symptom matching item. No CVSS or SP 800-61 content; nothing on PSI, ATT&CK tactic counts or tactic names.

## Sources fetched (2026-12-08) and used as references
- RFC 3022 (NAT/NAPT), RFC 7239 (Forwarded header; X-Forwarded-For named as the non-standard predecessor; header cannot be relied on unless added by trusted proxies), RFC 2784 (GRE, IPv4 protocol 47), RFC 7011 (IPFIX flow definition), RFC 9846 (TLS 1.3, July 2026; it obsoletes RFC 8446 and RFC 5246).
- NIST SP 800-41 Rev. 1, SP 800-94, SP 800-92 (PDFs from nvlpubs.nist.gov, text extracted locally); CSRC glossary "metadata".
- MITRE ATT&CK T1572 (Protocol Tunneling), T1090.003 (Multi-hop Proxy), T1568.002 (Domain Generation Algorithms).
- tcpdump(1) man page; Wireshark User's Guide 5.7 (Exporting Data), 8.4 (Protocol Hierarchy), 8.5 (Conversations).
- Reference titles of the NIST PDFs are the document titles (a PDF has no HTML page title).

## Doubts and points for review
1. **The six data types of 2.4** have no authoritative definition on an accepted host (same note as `C-ccna-cyber-2.md`). The questions follow course chapter 22 and test only clear-cut cases: content → full packet capture; one summary per conversation → session; requests and responses → transaction; aggregates and baselines → statistical; descriptive attributes and enrichment → metadata; rule match → alert.
2. **Cisco ACL logging**: the Cisco page "Understanding Access Control List Logging" now redirects to sec.cloudapps.cisco.com, which `lib/vendors.ts` does not accept, so it was not used. No ACL log exhibit or log syntax appears in the questions; the two ACL questions rest on SP 800-41 (packet filtering, router ACLs).
3. **SNI in clear**: RFC 9846 (fetched) lists server_name in the ClientHello and says that all handshake messages after the ServerHello are encrypted. It does not say in so many words that the ClientHello is in clear, and Encrypted Client Hello (RFC 9849) was not fetched. The TLS question states "no Encrypted Client Hello" so that the answer does not depend on ECH. Course chapter 25 may still cite RFC 8446, which is now obsolete.
4. **Tor**: ATT&CK T1090.003 supports multi-hop forwarding, "defender sees the last proxy" and blocking known anonymity networks. Two points come from general knowledge and were not checked on an accepted host (torproject.org is not accepted): that relay addresses are public (tor-detection, tor-corporate-risk) and, in one distractor explanation (p2p-flows), that a Tor client keeps only a few connections to relays.
5. **tcpdump exhibit** (encap-gre-filter): the "N packets captured" lines are tcpdump's end-of-run statistics, shortened (the "received by filter" and "dropped by kernel" lines are left out), and the exhibit is labelled as an output extract. The `ip proto 47` filter uses pcap-filter syntax; the pcap-filter man page was not fetched separately.
6. **Generic exhibits**: the translation logs, flow and session records, resolver logs, TLS metadata record, EDR events and IDS alerts use generic column layouts and are labelled as extracts. None of them imitates a vendor format. Byte and packet counts were checked for consistency (bytes per packet ≥ 40, percentages add up to 100).
7. **DNS amplification, DGA and DNS tunneling** appear only as interpretations of transaction data (2.4.3) or of visibility loss (2.3.1). They may overlap with the attack items of other batches (2.5, 2.9).
