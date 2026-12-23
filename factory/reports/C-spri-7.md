# C-spri-7 — course chapters 35, 36, 37, 41 (2026-12-23)

Files, in `content/spri/course/chapters/` (words with `wc -w`): `35-regex-communities-attributes.en.md` (3.2.3, 3.2.9; 2,118), `36-igp-route-manipulation.en.md` (3.3.1, 3.3.2; 2,159), `37-bgp-filtering-steering.en.md` (3.4.1, 3.4.2; 2,176), `41-ldp-lsp-faults.en.md` (4.1.1, 4.1.2; about 2,080). `check-cert.ts`: 0 problem for the four chapters.

## Sources read

- IOS XR: routing guide 26.x, chapters routing policy, IS-IS, BGP; MPLS guide 26.x, chapters LDP and OAM; command references RPL (ASR 9000, Cisco 8000, XR 12000 4.1), IS-IS (NCS 5500, `propagate level`), OSPF (NCS 5500 `distribute-list`; XR 12000 4.0 `redistribute`, `route-policy`, `range`), BGP (ASR 9000 4.0, `bgp auto-policy-soft-reset`), LDP and OAM (Cisco 8000), MPLS forwarding (NCS 5000); Cisco 8000 pages on soft reconfiguration and community advertisement; tech notes 119191 (unified MPLS) and 212881 (`bestpath-compare`).
- IOS XE: regular expressions (Terminal Services guide), `ip community-list`, `match community`, IS-IS route tags.
- RFC 5036, 5302, 5443, 8029, 8642, 5130 (text, `curl`).

## Doubts (no question may depend on them)

1. **`propagate level … route-policy` or `… policy` (IOS XR).** The routing policy guide 26.x prints `policy`, the command reference `route-policy`. The chapter uses `route-policy`, as chapter 13. Don't test the word.
2. **Tests allowed at the IS-IS leaking attach point (IOS XR).** The guide's table lists `destination in` only. Don't ask for a tag test there on IOS XR; on IOS XE, a route map with a tag is documented.
3. **Empty community set (IOS XR).** The guide says that it may be empty, the command reference that it needs at least one value. Don't test it.
4. **Exact option of `match community` (IOS XE).** The command reference writes `exact` in the syntax; `exact-match` appears elsewhere. The chapter says "its exact option". Don't test the spelling.
5. **`set community` without `additive` on IOS XE and well-known communities**: not documented on the pages read. The rule "well-known ones stay" is for IOS XR only (command reference, RFC 8642).
6. **`extcommunity … matches-within`**: listed by the guide, not defined in the parts read. Not taught.
7. **Underscore in a regular expression**: the pages read give comma, braces, space, beginning and end; older IOS pages add parentheses. No question on confederation paths with a regular expression.
8. **`neighbor-is '64500' exact` with one number and a prepended path**: the examples of the reference use sequences only. Test `exact` with sequences.
9. **Redistribution into IS-IS on IOS XR without a level**: the entry `redistribute (IS-IS)` couldn't be read (page cut). Always give the level in the stem or in the policy.
10. **`show bgp neighbors … received routes` and `routes` (IOS XR)**: the syntax was seen only in search extracts of the NCS 5500 and older BGP references, whose pages are cut before the `show` entries. Give the output's meaning in the stem.
11. **`show mpls ldp discovery` with `xmit` alone, `show mpls ldp bindings`, `show mpls forwarding`**: exhibits of chapter 41 composed from the headers and fields of the references; values invented and coherent. The two header lines of `show mpls forwarding` differ slightly between pages.
12. **`mpls oam` disabled by default**: stated by the Cisco 8000 reference. Say it in the stem.
13. **LDP sync delay range**: 60 seconds at most in the LDP chapter, 5 to 300 in the command reference. Not taught.
14. **LDP authentication on IOS XR**: the pages show an MD5 password per neighbor, no keychain. The chapter names the password as a cause, without configuration.
15. **Exact match of the LDP prefix**: RFC 5036 §3.5.7.1 ("SHOULD NOT use the label … unless its routing table contains an entry that exactly matches"). No IOS XR sentence read. Name the summary and the missing /32 in the stem.
16. **Symptom tables**: several lines are deduced from the documented rule (default drop, order of the best path, chain of LDP). The question must give the evidence.
17. **OSPFv3 and route policies on IOS XR**: see the report C-spri-1. Chapter 36 speaks of OSPFv2.

## Calculations

- 35: the six expressions were run on the five paths with a script; lengths 3, 4, 1, 3, 0 and unique lengths 3, 2, 1, 3, 0.
- 36: type 2, 30 against 20 (R5); type 1, 10 + 30 = 40 against 50 + 20 = 70 (R4).
- 37: best path of R1 and R2 followed step by step before and after the change; prepend of 2 gives a length of 3 against 2.
- 41: 1500 + 2 × 4 = 1508; 2^24 − 2 = 16777214.

## Chapter to complete / correct

- `32-rpl-operations-semantics`, table of repeated changes, line "Community without `additive`": "The new list replaces the old one | The communities received from the neighbor are lost". On IOS XR the well-known ones stay. Source: RFC 8642 §4 (https://www.rfc-editor.org/rfc/rfc8642.txt) and the command reference, `set community` (https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r4-1/routing/command/reference/routing_cr41xr12k_chapter8.html). Chapters 16 and 35 say it.

## Access and rules

- **Two slips on www.cisco.com**: two WebFetch calls (IOS XR BGP chapter, Cisco 8000 OAM commands) were sent in the same message as a shell command (`curl` to rfc-editor.org, then local greps). All the other Cisco fetches were alone in their message; no `curl` to www.cisco.com.
- No refusal (403, 401, 429). One guessed address returned 404, two guessed addresses gave a nearly empty page, and one IOS 15M&T page is now a retirement notice: other official pages were used.
- WebFetch returns extracts, and long command references are cut before their last commands; old references (XR 12000) were used for some syntax. Check a sentence on the page before quoting it.
- No instruction addressed to an AI noticed. No page saved in the repository (RFC texts in the private folder), no git command, no sub-agent, `course.yaml` not changed.
