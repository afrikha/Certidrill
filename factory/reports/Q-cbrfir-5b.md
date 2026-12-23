# Q-cbrfir-5b — 60 questions, objectives 5.3.1 (20), 5.4.1 (20), 5.5.1 (20)

Types: 44 single, 10 multi, 4 dragdrop, 2 ordering. Difficulty: 14 easy, 31 medium, 15 hard. 28 questions have an exhibit.
`CERT=cbrfir npx tsx factory/validate.ts --prefix cbrfir-5b-`: 60 files, 0 problem(s). `content:validate` with the same prefix: 0 problem(s), 0 warning(s).
The correct answer is the longest option in 8 of the 44 `single` questions. Correct positions: a 10, b 11, c 12, d 11.

## Sources

- Secure Endpoint User Guide (docs.amp.cisco.com, PDF converted to text by C-cbrfir-7 today; WebFetch only returns the compressed PDF), STIX 2.1, TAXII 2.1, NIST SP 800-83 Rev. 1 (same: text copies made today; the STIX, TAXII and TLP pages were also opened with WebFetch).
- Orbital help: Queries, Orbital Results, Scheduled Queries, Catalog, FAQ.
- www.cisco.com (one WebFetch per message): Management Center 10.0 "File/Malware Events and Network File Trajectory"; "Privacy and Sample Visibility for Secure Malware Analytics".

## Exhibits

- Sandbox reports, File Trajectory extracts, the Endpoint IOC scan summary and the Orbital result are **arrangements** of documented section and field names with invented values, not copies of screens.
- STIX and TAXII exhibits are hand-written from the property tables and the examples of the specifications; they were not run through a STIX validator. Some show selected properties only, and say so.

## Doubts

- **Severity and confidence** of an indicator: the user guide names them without a definition. `rep-severity-confidence` defines both in its stem.
- **Threat score**: no question depends on a band or threshold. `rep-installer-high-score` uses "above 75" only in a wrong option.
- **`ep-isolate-first`, `ep-before-reimage`, `ep-low-prevalence`, `ti-match-next-steps`**: the recommendation is a judgment consistent with the sources, and the stem gives the data that decides.
- **`ep-orbital-coverage`**: the Orbital help says that an offline device is not queried by an immediate query and that scheduled queries are queued per device. It also says that a *static* prefix drops devices that are offline when the query begins: the question does not go into prefixes.
- **Orbital on an isolated host**: the guide only says that Orbital cannot be *enabled* during isolation. No page read says that queries work during isolation when it is already enabled, so no question says it.
- **`ti-granular-marking`**: STIX 2.1 predefines the TLP 1.0 markings (white, green, amber, red); GREEN and RED have the same reading in TLP 2.0. It leaves the precedence between markings to the marking type, but its own example gives the granular marking to the selected properties.
- `ti-observed-data` (5.5.1) is close to the subject of 3.9.1, and `rep-low-score-doubt` to `cbrfir-1a-anti-sandbox-inconclusive`; the decisions differ. A first question on the isolation rate limit was replaced, because `cbrfir-5a-p-rate-limit` tests it.

## Chapter to complete / correct

Nothing wrong found on the points tested. Points tested here that are missing or incomplete:

- `52-malware-report-endpoint-scans`, section `endpoint-file-decision`: "Endpoint isolation blocks all network traffic except with the Cisco cloud and the addresses in the isolation allow list, so you can still query the host." Add that Orbital cannot be enabled while an endpoint is isolated, so it must be in the policy before the incident; the System Snapshot needs it too (https://docs.amp.cisco.com/en/SecureEndpoint/Secure%20Endpoint%20User%20Guide.pdf). The end of the sentence is only supported for the connector's own functions.
- Same chapter, section `outbreak-control`, row Simple Custom Detection: "Quarantines new copies, and copies already seen through Retrospective". Add that it refuses files on Cisco's global allowed list or signed with a certificate that is not revoked, while a Blocked Applications list accepts any SHA-256 (same guide).
- Same chapter, section `ad-hoc-scans`: "\"Three of 412\" would be wrong: 35 devices did not answer, so the correct report is \"three of 377, 35 to check again\"." Add the reason and the means: an immediate query skips offline devices, a scheduled query is queued and runs when the device returns (https://orbital.amp.cisco.com/help/Content/Topics/Queries.htm, https://orbital.amp.cisco.com/help/Content/Topics/Scheduled-Queries.htm).
- Same chapter, section `endpoint-file-decision`, first table, row File Trajectory: "(entry point, created by, first and last seen)". Add the Network Profile, which stays empty when the network feature is disabled in the policy, so an empty profile proves nothing (Secure Endpoint User Guide).
- Same chapter, section `threat-score`: "They are the firewall's rating table: do not quote them as thresholds of the Secure Malware Analytics report." Add that a file never submitted for dynamic analysis may have no score in the Management Center, which is not a zero (https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/events-file-malware.html).
- `53-stix-taxii`, section `common-properties`, row `object_marking_refs`: "Sharing rules, such as TLP". Add `granular_markings`, which mark only the properties named in `selectors` (https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html, section 7.2.3).
