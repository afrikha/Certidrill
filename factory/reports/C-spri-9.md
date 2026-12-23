# C-spri-9 — course chapters 46, 47, 48, 49 (2026-12-23)

Files, in `content/spri/course/chapters/` (words with `wc -w`): `46-sr-policies-steering.en.md` (4.3.1, 4.3.2; 2,171), `47-pce-srlg-tree-sid.en.md` (4.3.3, 4.3.4, 4.3.5; 2,179), `48-srv6-control-data-plane.en.md` (4.4.1, 4.4.2; 2,031), `49-micro-sid-flex-algo-gateway.en.md` (4.4.3, 4.4.4; about 2,070). `check-cert.ts`: 0 problem for the four chapters.

## Sources read

`XRS/`, `XRM/` and `XES/` are the prefixes of R-cisco-33 §3.4. The www.cisco.com pages were read with a tool that returns extracts, in parts: check a sentence before quoting it.

- 46: `XRS/configure-sr-te-policies.html` (characters 0 to 300,000 of 385,189; the last 85,189 not read), `XES/m_sr-te-on-demand-next-hop.html`, `XES/m-pce-delegated-asr-sr.html`, RFC 9256, RFC 9830.
- 47: `XRS/configure-sr-pce.html`, `XRS/configure-sr-te-policies.html` (PCC, disjoint use case), `XRS/configure-sr-tree-sid.html` (first 100,000 of 156,480), `XRS/configure-ti-lfa.html`, `XRM/implementing-mpls-te.html` (first 200,000 of 253,968; SRLG), `XES/m-sr-te-dynamic-pcc.html`, RFC 5440, 8231, 8800, 9524, 9552.
- 48: `XRS/configure-srv6-micro-sid.html` (0 to 200,000), `XES/m_srv6.html` (first 100,000), RFC 8754, 8986, 9252, 9352.
- 49: `XRS/configure-srv6-micro-sid.html` (0 to 200,000 and 260,000 to 370,000), `XRS/enabling-sr-flexible-algorithm.html`, `XES/m_srv6.html`, RFC 9350, 9352, 9800.

## Doubts (no question may depend on them)

1. **Several colors on IOS XR.** RFC 9256 §8.4.1: highest color first, then the next one if its policy is down. The IOS XR parts read don't describe it. The IOS XE per-flow page says that BGP uses the highest color and otherwise the interface, and `XES/m_srv6.html` says that the fallback to a lower color isn't supported. Name RFC 9256 or IOS XE in the stem, never IOS XR alone.
2. **CO flag `10`**: not described on the page. Not taught.
3. **Affinity syntax.** The IOS XR page shows `name RED` in some examples and the bare name in others, under `affinity` and `affinity-map`. The chapter uses `name`. No question may turn on this word.
4. **`binding-sid explicit fallback-dynamic` and `enforce-srlb`**: their configuration level wasn't in the extract. Test the effect only.
5. **Strict disjointness.** `strict` belongs to the `disjoint-path` group on the SR-PCE; the page also names `fallback disable` for SR-TE policies, whose exact place wasn't seen. Say "strict" in the stem, without asking for the command.
6. **SRLG in the SR-PCE topology.** Flooding by OSPF and IS-IS comes from the MPLS-TE chapter, the BGP-LS TLV from RFC 9552. The IOS XR command that makes IS-IS advertise SRLG for SR-TE wasn't found (only the `lfa` and `flex-algo` applications). Don't ask for it.
7. **SRLG limits per interface**: the MPLS-TE chapter gives 30 in one place and 250 to 500 in another. Not taught.
8. **TI-LFA tiebreaker priority**: contradictory between IS-IS and OSPF on the page. Not taught.
9. **Tree SID**: the last third of the page wasn't read. The show excerpt is an adapted and shortened copy of the page's output (addresses, label). The page shows no output for the static tree. The symptom table is deduced from the required configuration (every node a PCC, `static-group`, `static sr-policy`): give the evidence in the stem.
10. **SRv6 symptom table (chapter 48)**: also deduced from the required configuration. The MTU line follows from the overhead; no Cisco page was read for it.
11. **Hop limit of the outer header**: the default differs (255 on the IOS XR page, 64 on the IOS XE page). The chapter gives no number.
12. **H.Insert.Red**: seen on IOS XR in the TI-LFA output; IOS XE supports only H.Encaps.Red. RFC 8986 doesn't define H.Insert, so don't call it a standard behavior.
13. **Gateway example**: the page exports `22222:1 stitching` and imports `2222:1`, probably a typing error. The chapter uses 64500:1 and 64500:2. The page has no verification output for the gateway: don't invent one.
14. **Definition election** (priority, then system ID): from RFC 9350; the IOS XR page doesn't give the tie-break or the default priority.
15. **`show bgp` and policy outputs**: the policy output of chapter 46 is assembled from fields seen in several outputs of the page. The `show bgp` lines were seen for a VRF route.

## Calculations

- 46: R1 to R4: IGP 20 against 40, delay 18,000 against 6,000 µs. Segment list 16003, 16004 checked: the shortest path from R1 to R3 is direct (20 against 40), and so is R3 to R4 (20 against 40).
- 47: pairs 20 + 30 = 50 (link, node) and 20 + 40 = 60 (SRLG); SRLG sets {100, 300}, {100, 200}, {400}. Label 15200 is in the default SRLB, 30001 in the configured range.
- 48: H.Encaps 40 + 8 + 48 = 96; reduced 40 + 8 + 32 = 80.
- 49: (128 − 32) / 16 = 6 uSIDs; two carriers 40 + 8 + 16 = 64; `2001:db8:80::/44` covers `2001:db8:84::/48`.

## Chapter to complete / correct

None known. Chapters 46 and 47 have about 20 to 30 words of room under the limit.

## Access and rules

- **One slip**: one WebFetch of www.cisco.com (`XRM/implementing-mpls-te.html`) was sent in the same message as a local shell command. Every other www.cisco.com WebFetch was alone in its message. No `curl` to www.cisco.com. RFCs were read with `curl` from rfc-editor.org.
- One WebSearch limited to cisco.com, to find an IOS XE page.
- No refusal, no instruction addressed to an AI noticed, no git command, no sub-agent, no page saved in the repository. `course.yaml` not edited.
