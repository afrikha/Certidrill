# Q-spcor-1c — QUESTIONS, SPCOR (350-501 v1.1), domain `architecture` (2026-12-23)

55 questions in `content/spcor/questions/architecture/`, prefix `spcor-1c-`. `CERT=spcor npx tsx factory/validate.ts --prefix spcor-1c-`: 0 problem(s).

| Objective | Count |
|---|---|
| 1.5.6 | 8 |
| 1.6.1 | 2 |
| 1.6.2 | 6 |
| 1.6.3 | 5 |
| 1.6.4 | 6 |
| 1.7.1 | 8 |
| 1.7.2 | 6 |
| 1.7.3 | 8 |
| 1.7.4 | 6 |

Types: single 40, multi 9, dragdrop 4, ordering 2. Difficulty: 14 easy, 27 medium, 14 hard. Exhibits: 28 (more than the third asked). Right answer of the `single` questions: a 10, b 10, c 8, d 12. It is the longest option in 11 of 40 (6 of them tied with another option).

## Rule slip

**Once**, a www.cisco.com WebFetch wasn't alone: the IOS XE 17.18 RESTCONF chapter was requested in the same message as a WebFetch of the OWASP API Security Top 10 (`api-security.owasp.org`). Neither page is used as a reference. All the other fetches of www.cisco.com were alone, and there was no `curl` on that site. No git, no sub-agent, no page saved in the repository.

## Access

- 404 on one guessed address (IOS XE 26 RESTCONF chapter). `owasp.org` redirects its API pages to `api-security.owasp.org`; not used.
- No refusal (401, 403, 429). No instruction addressed to an AI noticed.
- WebFetch returns extracts. Page titles were rebuilt from these extracts and from the titles already used in the bank: check them in the FIX pass, first those of the IOS XE uRPF command reference (`ir-i1.html`) and of the Cisco 8000 RTBH page.

## Doubts

1. `spcor-1c-mac-zero-peers`: the guide says that a `Secured` session with zero peers is secured on the local side only, because no MKA packet arrives. The table is composed from the column names of the guide, not from a captured output.
2. `spcor-1c-mac-fallback-log`: the name of the message comes from the guide. The causes given (different key, key not active) are the usual ones; the page extract doesn't list them.
3. `spcor-1c-mac-tag-in-clear`: the page says that the tag in the clear lets the carrier multiplex its services. The loss of frames is given in the stem.
4. `spcor-1c-acl-ipv6-neighbor-discovery`: the implicit neighbor discovery permits are now confirmed on the ASR 9000 26.x guide. That an explicit deny placed above them matches first follows from the order of the entries. The options are in words, because the exact keywords weren't read on a current page.
5. `spcor-1c-rtbh-default-route`: that an IOS XE edge router without the Null0 route uses its default route comes from the IPv6 RTBH paper (its variant by next hop works only without a default route). The stem shows every route that matches.
6. `spcor-1c-urpf-weight-backup-link`: RFC 3704 describes the method (a weight that stays inside the router). No IOS XR page shows it with uRPF.
7. `spcor-1c-urpf-rpf-drops`: the counter names come from the ASR 9000 RTBH note. The two readings are shown as a table, with invented values.
8. `spcor-1c-aaa-tacacs-tls` names RFC 9887. No question on the port or on the TLS version that IOS XR accepts.
9. The status codes 403 and 429 follow RFC 9110 and RFC 6585, and the stem of the 403 question says that the controller follows the HTTP standard. RESTCONF is different, see below.

Near neighbors in SPRI: `spri-1c-fs-validation-feasible` (mine asks what happens after a change of the unicast routes), `spri-1c-fs-dd-actions` (mine matches conditions, not actions), `spri-1c-comm-blackhole-conditions` (mine is based on RFC 5635, not on the BLACKHOLE community).

## Figures recomputed

Flow records (100 + 5,900 = 6,000; 20 + 5,880 = 5,900), amplification (2 × 25 = 50 Mbps; 10,000 / 50 = 200), policer counters (60,000 + 840,000 = 900,000 packets of 1,200 bytes), ACL wildcards (0.0.0.127 stops at .127).

## Chapter to complete / correct

- **18, section `rest-api-security`**, line "`403` | Known, but not allowed | Change the role": right for HTTP in general (RFC 9110, section 15.5.4). For RESTCONF, RFC 8040, section 12, says that an operation that isn't properly authorized gets `401 Unauthorized`. Add one sentence. https://www.rfc-editor.org/rfc/rfc8040.txt
- **17, section `flowspec-configuration`**, after "no more specific route may come from another AS": add that the check is repeated when the unicast routes change (RFC 8955, section 6). https://www.rfc-editor.org/rfc/rfc8955.txt
- **19** (optional additions, tested by the bank):
  - `urpf-modes`, after "A **default route** doesn't count unless you add `allow-default`.": in strict mode, the packet must also arrive on the interface of the default route. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/Implementing-cisco-express-forwarding.html
  - `acls`: an entry typed without a number goes to the end of the list; `fragments` can't be combined with a port. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/Implementing-access-lists-and-prefix-lists.html
  - `rtbh-destination`: one community for each group of routers, and the black hole started by a customer with its two precautions. https://www.rfc-editor.org/rfc/rfc5635.txt
  - `macsec`: `Secured` with zero peers; the VLAN tag in the clear for a carrier service. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/system-security/configuration/guide/b-system-security-cg-asr9000-26xx/implementing-macsec-encryption.html and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/macsec/configuration/xe-17/macsec-xe-17-book/m_wan_macsec_MKA_support_enhancements.html
