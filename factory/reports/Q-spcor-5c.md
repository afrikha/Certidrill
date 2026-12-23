# Q-spcor-5c — questions, SPCOR, domain `automation` (NetFlow and IPFIX, NETCONF, RESTCONF, SNMP)

Date: 2026-12-23. 57 questions in `content/spcor/questions/automation/`, prefix `spcor-5c-`, English only, all `draft`.

| Objective | 5.8.1 | 5.9.1 | 5.9.2 | 5.10.1 |
|---|---|---|---|---|
| Questions | 18 | 12 | 12 | 15 |

- Types: single 41, multi 10, dragdrop 4, ordering 2. Difficulty: 14 easy, 29 medium, 14 hard. 25 questions have an exhibit (15 lines at most).
- Right answers of the `single` questions: a 10, b 10, c 12, d 9. The right answer has the longest length in 9 of 41, ties included.
- Check: `CERT=spcor npx tsx factory/validate.ts --prefix spcor-5c-` → `57 files, 0 problem(s)`. `content:validate`: 0 warnings.

## Rule slips

**Twice**, a www.cisco.com WebFetch was not alone in its message:

1. the IPFIX page of the ASR 9000 NetFlow guide went out with a shell command (download of RFC texts from www.rfc-editor.org);
2. the second read of the ASR 9000 NetFlow command reference went out with a shell command (local `sed` on the RFC texts).

All the other www.cisco.com fetches were alone. No `curl` on that site, no git, no sub-agent.

## Sources (read 2026-12-23)

- WebFetch, which returns extracts and not the full text:
  - NetFlow, IOS XR: ASR 9000 26.x guide, chapters Configuring NetFlow (first 100,000 of 109,793 characters) and IPFIX; ASR 9000 NetFlow command reference (first 100,000 of 131,391).
  - NetFlow, IOS XE: Flexible NetFlow overview (17.x); Troubleshoot NetFlow on IOS XE (read, not cited).
  - NETCONF: ASR 9000 26.x programmability guide; ASR 9000 24.x system management guide; IOS XE 26 guide. RESTCONF: IOS XE 26 guide.
  - SNMP: NCS 540 26.x guide; Cisco 8000 SNMP command reference (the sections on `user`, `view` and `trap-source` weren't reached); IOS XE 17 SNMP guide (first 100,000 of 142,396) and command reference (first 100,000 of 116,731).
- Two WebSearch calls limited to www.cisco.com, to find the command references.
- RFC 2863, 3411, 3414, 3416, 6241, 7011, 8040, 9110, downloaded with `curl` from www.rfc-editor.org and read in part.

## Figures recomputed

- `nf-rate-from-sample`: 1,080,000 × 2,000 × 8 / 60 = 288 Mb/s. `snmp-counter-restarted`: 4,967,296 + 5,032,704 = 10,000,000 bytes in 80 s = 1 Mb/s.
- `nf-nothing-exported`: 48,210 - 46,900 = 1,310. `nf-flows-not-added`: 8,401,220 - 8,391,224 = 9,996.
- `nf-sequence-gap`: 5020 + 20 = 5040, received 5064, 24 missing. `nf-how-many-entries`: 4 different keys.

## Doubts and choices

1. **Exhibits.** They are composed. The layouts of `show flow exporter`, of the cache summary and of `show snmp view` are those of the Cisco pages, shortened, with our values. `snmp-cloned-router`, `snmp-no-packet-counted` and `nf-sequence-gap` are tables of facts.
2. `nf-exporter-disabled`: the guide says that an exporter without an address on its source interface is inactive. The link with the word `Disabled` comes from the command reference ("configuration incomplete").
3. `nf-addresses-under-labels`: the page says that the record decides which packets are sampled. That the IPv4 monitor doesn't see the labeled packets is given in the stem by the content of the cache.
4. `snmp-cloned-router`: rests on the uniqueness of the engine ID (RFC 3411) and the time window (RFC 3414). The errors on both routers are given in the exhibit. No Cisco page describes this case.
5. `snmp-graphs-mixed`: the stem says that the indexes changed. The explanation says that they *can* change.
6. `nc-confirmed-session-ends`, `nc-candidate-already-changed`, `nc-session-zero`, `rc-shared-candidate`, `rc-avoid-overwriting`, `rc-empty-path`, `rc-rename-with-put`: they rest on RFC 6241 or RFC 8040 only, and each stem names the RFC or says what the router does.
7. `rc-avoid-overwriting`: RFC 8040 describes `ETag` and `If-Match`. The IOS XE page doesn't, so the stem gives no system.
8. `rc-call-an-rpc`: the operation is on the IOS XE NETCONF page, the form of the address in RFC 8040, section 3.6. The page read shows no RESTCONF example of this call.
9. **Page titles.** Those of the two IOS XR NETCONF chapters, of the NCS 540 SNMP chapter and of the Cisco 8000 reference were rebuilt from the page and search results: check them in the FIX pass.
10. Not tested, as asked: TLS of gRPC, writing running on IOS XR, YANG Patch, informs and default notification port on IOS XR, egress IPFIX, the keyword `priv` or `privacy`.
11. Close subjects in other certifications (ENCOR `4a`, `4b`, ENARSI `4a`, `4c`): active timeout, output monitor, missing `ip http secure-server`, `snmp-server enable traps`. The situations and the evidence differ. In this domain, `rc-which-keys-to-encode` is near `spcor-5a-scr-encode-name`, and `rc-two-keys-address` near `spcor-5a-yang-two-key-list`: other decisions. `nc-xe-lost-after-power-cut` is near `spcor-5b-gnmi-xe-set-after-reload` (configuration saved or not on IOS XE): here the question is which NETCONF operation saves. For the `spcor-5b-` files, only the gNMI and telemetry stems were compared, the others by name.

## Chapter to complete / correct

To check:

- `55-netflow-ipfix-snmp`, section `snmp-config`: "The group has no write view, so the manager can only read." True for IOS XE (https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/snmp/command/nm-snmp-cr-book/nm-snmp-cr-s5.html). For IOS XR, the sources disagree: the Cisco 8000 command reference says that nothing is defined for the write view (https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/system-management/b-system-management/m-snmp-server-commands.html), the NCS 540 guide says that a view that isn't specified takes `v1default` (https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5xx/system-management/26xx/configuration/guide/b-system-management-cg-26xx-ncs540/implementing-snmp.html). Limit the sentence to IOS XE, or advise an explicit check with `show snmp group`. The question on this point names IOS XE.

Optional additions, tested by the bank:

- `55-…`, sections `netflow-xr` and `netflow-xr-verify`: the version of an exporter map can't change while it is applied to an interface (`ipfix.html` of the 26.x guide); `bgp attribute-download`, otherwise the BGP fields are 0; `clear flow monitor … cache force-export`; `Status: Normal` or `Disabled` (`netflow-commands.html`).
- `55-…`, section `flows`: the IPFIX sequence number counts the data records and shows the losses (https://www.rfc-editor.org/rfc/rfc7011.txt, section 3.1).
- `55-…`, section `snmpv3-model`: discovery of the engine ID and of the time, window of 150 seconds, error counters (https://www.rfc-editor.org/rfc/rfc3414.txt, sections 2.2.3, 3.2 and 4); the engine ID must be unique (RFC 3411, section 3.1.1.1).
- `55-…`, section `snmp-verify`: `snmp-server ifindex persist`, interface subsets for linkUp and linkDown (NCS 540 guide); `ifHighSpeed` instead of `ifSpeed` above 4.29 Gb/s (RFC 2863); standard access lists only on IOS XE (IOS XE SNMP guide).
- `52-…`, section `netconf-protocol`: a confirmed commit without `persist` ends with its session; a lock on a modified candidate is refused; owner 0 of a lock (https://www.rfc-editor.org/rfc/rfc6241.txt, sections 7.5 and 8.4).
- `52-…`, sections `netconf-xr` and `netconf-xe`: default values reported only if a client set them, session limit and idle timeout (IOS XR pages); `cisco-ia:save-config` (IOS XE page).
- `52-…`, section `restconf-xe`: query parameters `content`, `fields`, `depth`; list with several keys; module name in front of a node from another module; `operations` branch; `If-Match`; `PUT` on `/restconf/data`; immediate commit of a shared candidate (https://www.rfc-editor.org/rfc/rfc8040.txt).

## Access

No refusal, and no instruction addressed to an AI noticed in the extracts. No page saved in the repository: RFC texts and generator scripts are in the private scratch folder.
