# FIX-ccna-cyber-bank-concepts — correction pass, CCNA Cybersecurity bank, domain `concepts`

Scope: 221 files in `content/ccna-cyber/questions/concepts/`, all read. Ids, objectives, types, difficulty and `status: draft` are unchanged, and no file was created or deleted. `npm run -s content:validate -- --cert ccna-cyber` reports 1104 files, 0 problem(s), 0 warning(s). `CERT=ccna-cyber npx tsx factory/validate.ts --prefix ccnacyber-1` reports 221 files, 0 problem(s).

Settled rules checked:
- Every CVSS stem names v3.1. No content depends on CVSS 4.0, SP 800-61 Rev. 2 or 3, or the 8 vs 15 password minimum.
- No question uses PSI, the number of ATT&CK tactics or "Defense Evasion". Technique IDs appear only in reference titles.
- Retired product names appear only in Cisco page titles of references.

## Changed files

### Content fixes

**`ccnacyber-1a-terms-sliding-lowslow`**
- Stem fix: as written, the rule would have alerted on day 1 (a window of zero exfiltration days has a standard deviation of 0). The stem now gives a pre-upload range of 150–250 MB a day. The exhibit values were recomputed and are consistent (population standard deviation of the rounded daily values).
- Explanation fix: removed the false claim that a longer window would have caught the growth. A recomputed 14- or 21-day window gives a threshold of about 520–540 MB, which is above 479 MB.
- New reference: SP 800-94 (dynamic profiles can learn activity that increases slowly). Source: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf

**`ccnacyber-1a-terms-sliding-detect`**
- Re-cited to SP 800-94 (dynamic profile adjusted constantly), and the explanation now names it. The exhibit arithmetic was rechecked: 58.4, 57.7 and 58.7 are correct. Source: same PDF as above.

**`ccnacyber-1a-terms-reverse-dga`**
- The weak SP 800-83 reference was replaced by the ATT&CK DGA page, which says researchers can reverse engineer DGA malware to determine future domains, at a high time and resource cost. The explanation now says so. Source: https://attack.mitre.org/techniques/T1568/002/

**`ccnacyber-1b-did-open-port`**
- The 802.1X claim now uses RFC 3580's wording ("network port authentication"), and RFC 3580 was added as a reference. Source: https://www.rfc-editor.org/rfc/rfc3580

**`ccnacyber-1c-vis-east-west-vm`**
- Re-cited from SP 800-190 (about containers) to SP 800-125B. That document says the virtual switch forwards traffic between VMs on the same host, and monitoring uses port mirroring on the virtual switch.
- The explanation's unsourced "flow export" was replaced by port mirroring. Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-125B.pdf

**`ccnacyber-1c-vis-gap-source-match`**
- The item "Flow export from the virtual switch" became "Port mirroring on the virtual switch", and the explanation was updated to match.
- Reference SP 800-144 was replaced by SP 800-125B. Source: same PDF as above.

**`ccnacyber-1c-dl-host-ratio-backup`** (near-duplicate, same objective)
- Rewritten because it tested the same decision as `ccnacyber-1c-dl-direction-decides`: a workstation sending much more than it receives at night.
- New decision: one of two backup servers fits its role in volume, direction and time, but sends to an address that is not the contracted provider.

**`ccnacyber-1d-tuple-ioc-first-step`** (near-duplicate, same objective)
- Rewritten because its decision ("filter on the C2 address first") is the first step of `ccnacyber-1d-tuple-order-isolate`.
- New decision: behind an explicit web proxy, the firewall 5-tuples show only the proxy as source, so the proxy log links the C2 address to the client hosts.

**`ccnacyber-1d-det-sig-advantages`**
- Correct option e, "usually raises fewer false positives", is not stated on SP 800-94. It was replaced by SP 800-94's statement that signature-based detection is the simplest detection method (string comparison against a list of signatures). Source: SP 800-94 §2.3.1.

**`ccnacyber-1d-tuple-handshake-flags`**
- The stem now says "(TCP options are not shown)", because real SYN and SYN-ACK lines would print `options [...]`. The flags and seq/ack values were checked against the tcpdump format.

**`ccnacyber-1d-tuple-ws-conversations`**
- The explanations of options a and b now follow the Wireshark guide's wording: an IPv4 conversation is all traffic between two addresses, and a TCP/UDP endpoint is an address plus a port.
- Added the reference "8.6. Endpoints". The Follow Stream menu path (Analyze → Follow) was confirmed on 7.2.
- Sources: https://www.wireshark.org/docs/wsug_html_chunked/ChStatConversations.html, https://www.wireshark.org/docs/wsug_html_chunked/ChStatEndpoints.html, https://www.wireshark.org/docs/wsug_html_chunked/ChAdvFollowStreamSection.html

### Reference titles corrected to the fetched `<title>`

These changes were made in 41 files:
- FIRST CVSS pages:
  - "CVSS v3.1 Specification Document" (17 references), https://www.first.org/cvss/v3.1/specification-document
  - "CVSS v3.1 User Guide" (8 references), https://www.first.org/cvss/v3.1/user-guide
- RFC 2865, 8446 and 8907: added the " | RFC Editor" suffix.
- RFC 3954: the URL `.../rfc3954.html` (legacy page without a title) became https://www.rfc-editor.org/rfc/rfc3954, with the title "RFC 3954: Cisco Systems NetFlow Services Export Version 9 | RFC Editor".
- CSRC publication pages: removed the "NIST " prefix from the titles of SP 800-190, SP 800-204C and SP 800-83 Rev. 1. Example: "SP 800-190, Application Container Security Guide | CSRC".
- man7: "sshd_config(5) - Linux manual page" (hyphen, not an em dash).

Files concerned:
- 1a: `cia-tls-properties`, `dep-usb-endpoint`, `terms-devsecops-statements`, `virt-ephemeral-visibility`, `virt-shared-kernel`
- 1b: `aaa-*` (5 files), `vuln-sshd-config`
- 1c: every `cvss-*` file
- 1d: every file citing RFC 3954

## Checked and left as is (confirmed)

- **ABAC environment condition** (`1b-ac-abac-environment`): SP 800-162 says environment conditions "may include the current time, day of the week, location of a user, or the current threat level". Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-162.pdf, plus the CSRC glossary "environment conditions".
- **SP 800-94 statements:**
  - flow data arrives in batches, "every 15 minutes, every 30 minutes"
  - the Telnet "root" signature example
  - tuning trade-off between false positives and false negatives
  - NBA less accurate for small-scale attacks on common ports
  - anomaly alerts are hard to validate
- **CVSS arithmetic** (v3.1 formulas): 9.8, 8.8, 9.4 (= 9.8 × 0.95, rounded up), 9.6, 5.3, 6.5 and 6.1 are all correct.
- **Other arithmetic and table checks:**
  - SP 800-30 Table I-2 matrix
  - weighted risk scores 30/15/32/36
  - FIPS 199 high-water mark
  - beacon intervals
  - 144 × 1,048,576 bytes ≈ 151 MB
  - DHCP lease timeline
  - ASA 302013 real vs mapped sockets
- **Exhibit formats** written from knowledge and judged correct, not refetched:
  - Windows events 4672, 7036, 7040 and 1102
  - `sha256sum -c` FAILED/WARNING lines
  - `file` and `strings` output
  - `schtasks /create` syntax
  - the tcpdump ICMP line format
- **Page titles confirmed by fetch:** CSRC glossary and FIPS 199/SP 800-162 pages, ATT&CK, OWASP cheat sheet, tcpdump man pages, and RFC 792.

## Not confirmed / left as is

- **Cisco and CISA page titles** (14 cisco.com pages, 2 cisa.gov pages) could not be checked: both hosts answer "Access Denied" to direct fetches, and WebFetch does not show the raw `<title>`. The visible title of the Secure Network Analytics At-a-Glance page matches its reference. The others are left as the batch agents recorded them.
- **Asymmetric routing** (`1c-vis-asymmetric-routing`), **edge profiles missing USB and printing** (`1c-dl-edge-profile-blind`), and **DHCP attribution**: these are reasoning from the stem, with no fetched page stating them. The answers do not depend on a document fact.
- **ICMP as an exfiltration channel** (`1c-dl-icmp-payload`): ATT&CK T1048 does not list ICMP. The answer rests on RFC 792 (the echo data field is returned as is) and on the stem's pattern. The reference was kept.
- **NIST PDF reference titles** (SP 800-94, 800-30 Rev. 1, 800-39, 800-144, 800-190, 800-125B) use the document title. SP 800-125B was checked with `pdfinfo`.
- **Cross-objective near-twins** were kept because the decision is the same but the objective differs (task item 4 covers only the same objective):
  - `1a-agent-iot-cameras` (1.2.2) and `1c-vis-iot-agentless` (1.8.1): closed-firmware cameras → network monitoring
  - `1c-vis-flow-no-payload` (1.8.1) and `1d-tuple-flow-no-payload` (1.10.1): NetFlow has no file names
  - `1a-terms-sliding-lowslow` (1.3.1) and option d of `1d-det-false-negatives` (1.11.1): a slow increase is absorbed by a dynamic profile

  A reviewer may still want one of each pair rewritten.
- **Sliding window anomaly detection** as a term has no definition on an accepted source. The two questions now rest on SP 800-94's dynamic-profile text and on the exhibit's stated rule.
