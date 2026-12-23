# C-spcor-4 — COURSE, SPCOR (350-501 v1.1), English only (2026-12-23)

| File (`content/spcor/course/chapters/`) | Objectives | Words (`wc -w`) |
|---|---|---|
| `23-ospf-adjacencies-metrics.en.md` | 2.2.1, 2.2.4 | 2181 |
| `24-ospf-areas-routes.en.md` | 2.2.3, 2.2.2 | 2154 |
| `25-bgp-sessions-address-families.en.md` | 2.4.1, 2.4.3 | 2041 |
| `26-route-policies-route-maps.en.md` | 2.5.1, 2.5.2 | 1998 |

Check: `npx tsx factory/check-cert.ts spcor` with the four ids → 0 problem for these chapters.

## Calculations

- 23: reference 400000 Mbps: 1 Gbps = 400, 10 Gbps = 40, 100 Gbps = 4. R1 to R3: 400 direct, 4 + 40 = 44 through R2. R3 with the old reference: 1 direct, 1 + 4 = 5 through R2.
- 24: 10.10.32.0/24 to .47.0/24 → /20 (255.255.240.0); 2001:db8:a:20::/64 to :2f::/64 → /60. Summary: highest cost 81, plus 4 = 85. Type 2: 25 against 20 (R3 wins); type 1: 25 + 4 = 29 against 20 + 40 = 60 (R2 wins).
- 25: 30 x 29 / 2 = 435 sessions; 29 with one reflector.
- 26: the five routes were followed by hand; the prefix set accepts /24 to /26 in 203.0.113.0/24, and 198.51.100.0/25 only.

## Pages read on 2026-12-23 (WebFetch returns extracts: check a sentence before quoting it)

`XRR/` = https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/ ; `CR/` = https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/

- 23, 24: `XRR/implementing-ospf.html` (characters 0 to 200,000); `CR/ospf-commands.html` (cut before `network`); `CR/ospfv3-commands.html` (first part); https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/routing/b-ncs5500-routing-cli-reference/b-ncs5500-routing-cli-reference_chapter_010.html (`network`, `nssa`, `passive`, `priority`); https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r4-0/routing/command/reference/rr40xr12kbook_chapter4.html (old: `range`, `redistribute`, `router-id`, layout of the `show` outputs); https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/command/iro-cr-book/ospf-a1.html (IOS XE: `area …`, `auto-cost`, `default-information originate`).
- 23: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/system-security/configuration/guide/b-system-security-cg-asr9000-26xx/implementing-keychain-management.html
- 25: `XRR/implementing-bgp.html` (characters 0 to 285,000); `CR/bgp-commands.html` (`address-family`, `af-group`); https://www.cisco.com/c/en/us/td/docs/routers/crs/software/crs_r4-0/routing/command/reference/rr40crs1book_chapter1.html (old: `ebgp-multihop`, `keychain`, `neighbor`); https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/bgp/711x/configuration/guide/b-bgp-cg-ncs5500-711x/implementing-bgp.html; https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/16-6/configuration_guide/b_166_rtng_9300_cg/b_166_rtng_9300_cg_chapter_0100.html (IOS XE, IPv6 neighbors).
- 26: `XRR/implementing-routing-policy.html` (characters 0 to 185,000); https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-ip-prot-indep-0.html (IOS XE route maps, first part).
- RFC 2328, 3101, 4760 consulted; 4271, 4456, 5340 downloaded and searched in part. https://www.rfc-editor.org/

Not reopened, taken from earlier reports of this repository: IOS XE route map rules, `redistribute` defaults and IOS XE OSPF interface commands (C-enarsi-1, C-enarsi-2), IOS XE BGP activation (C-enarsi-3, C-encor-4), MTU difference of 14 bytes and the area cost rules (C-spri-1), `clear ip bgp … soft in` and the summary with `!` (SPRI chapter 15), RPL attach points (C-spri-6, C-spri-7).

## Doubts (no question may depend on them)

1. **`redistribute ospf` into IS-IS on IOS XE, types taken by default.** No page read states them. Chapter 26 writes `match route-type external type-1` in the route map, as Cisco's example does with `match route-type external`. Don't ask what happens without it.
2. **`set tag` at the IS-IS redistribution on IOS XR**: C-spri-6 didn't find it in the table of the guide, C-spri-7 lists it. Chapter 26 leaves it out. Use the tag at OSPF only.
3. **`set ospf-metric` or `set ospf cost`**: the guide's example shows the second, its text the first. The chapter uses `ospf-metric`; don't test the word.
4. **Route policies with OSPFv3 on IOS XR**: the guide says that they aren't supported for redistribution, the command reference shows the option. Every example is OSPFv2.
5. **Discard route of a range on IOS XR**, and **cost of a range on IOS XE** without `cost`: see C-spri-1. Chapter 24 gives the highest cost for IOS XR only.
6. **`mtu-ignore` on IOS XR**: the "Default" line of the OSPFv2 reference is ambiguous (it describes the command without a keyword). The usage text says that OSPF checks the MTU. Don't ask for the default.
7. **`max-metric` with NSR or graceful restart**: the reference says that the maximum metric isn't applied when they are configured. Not in the chapter: a question on `max-metric` must not show `nsr` or `nsf`.
8. **`auto-cost` default**: the reference prints both 100 Mbps and "108" (10 to the power of 8). It is the same value; use 100 Mbps.
9. **`ebgp-multihop` without a value on IOS XR**: 255 in an old reference only. Give the value in the stem. TTL security with multihop stays excluded.
10. **Router ID of BGP on IOS XR**: the exact order between loopbacks has several steps; the chapter says "a loopback with an IPv4 address". Don't ask which loopback wins.
11. **IPv6 routes over an IPv4 session**: no IOS XR page read describes the next hop. The chapter speaks only of IPv4 prefixes over an IPv6 session on IOS XE. Don't ask the IOS XR case.
12. **`nssa no-summary`**: the type 3 default route comes from RFC 3101, section 2.7. No Cisco sentence read says it.
13. **OSPF algorithms in a keychain**: the IOS XR guide lists HMAC-SHA-256 for OSPF. The support by OSPFv3 on IOS XR isn't stated on the page read; the chapter gives IPsec.
14. **BGP keychain algorithms on IOS XR** differ between the old and the current pages: chapter 16.
15. **Exhibits** are composed from the lines and headers seen in the references (old ones for `show ospf neighbor` and `show ospf interface`); values are invented and coherent. In `show bgp neighbors … configuration`, only an extract is shown.

## Judgement of the author

The decision tables ("requirement → area type"), the asymmetric case, the drained router and the order of `if` blocks are worked out from the documented rules.

## Chapter to complete / correct

None known. Chapter 210 should keep the list of matching parameters of chapter 23, and chapter 27 the policy `CUST-64500-IN` if it reuses the customer case. `references: []` in `course.yaml` (not edited): the first pages of each line above are the best candidates.

## Access and rules

- **One slip**: one WebFetch of `CR/ospf-commands.html` was sent in the same message as a shell command that read a local report. Every other www.cisco.com fetch was alone in its message. No `curl` on www.cisco.com.
- Two web searches limited to cisco.com. No refusal (401, 403, 429), and no instruction addressed to an AI in the extracts.
- No git command, no sub-agent, no page saved in the repository (RFC texts in the private folder).
