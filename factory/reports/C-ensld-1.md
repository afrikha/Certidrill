# C-ensld-1 — COURSE, ENSLD (300-420 v1.1), English only

Files written in `content/ensld/course/chapters/`: `00-getting-started.en.md` (no objective), `11-addressing-plans.en.md` (1.1.1), `12-is-is-design.en.md` (1.2.1), `13-eigrp-design.en.md` (1.3.1). `check-cert.ts` and `content:validate` report 0 problems in these four chapters. Each is under 2,200 words (`wc -w`, tables and code included).

No question existed in `content/ensld/questions/` when the chapters were written.

## Access

- `www.cisco.com` answers `curl` from this environment with HTTP 403 ("Access Denied"). I did not try to get around it. I read Cisco pages with WebFetch, the tool the task names. Where a page had a PDF edition, I read the text of the PDF that WebFetch saved. RFCs were read with `curl` from `www.rfc-editor.org`.
- WebFetch answers for HTML pages are extracts made by a small model, not the page itself. Facts marked (HTML) below rest on such extracts. Facts marked (PDF) and RFC facts were read in the text.
- HTTP 404, not used: `irs-i1.html` and `irs-s1.html` (IS-IS command reference), an old multitopology URL. The 15M&T "EIGRP IWAN Simplification" page is now a retirement notice; the 17.x page replaced it.

## Sources (all read 2026-12-22)

- Exam facts: `factory/reports/R-cisco-16.md`, `content/ensld/blueprint.yaml`, `factory/sources/cisco/300-420-v1.1.txt` (not fetched again).
- Addressing: Cisco IPv6 Addressing White Paper, August 2013 (PDF); RFC 1918, 3021, 4193, 5375, 6164, 6177, 6296, 6598, 6724, 7381, 7421, 9099, 10076; SD-Access design guide (HTML) for the /32 RLOC rule.
- IS-IS: Catalyst 9300 17.9 IS-IS chapter (PDF); IS-IS command reference L–V (HTML: `metric-style wide`, `net`, `redistribute isis`, `set-attached-bit`, `set-overload-bit`, `partition avoidance`); IOS XE 17.x multitopology and IS-IS for IPv6 pages (HTML); tech notes 24509 (overload bit), 13796 (route leaking), 200472 (attached bit), 200293 (adjacencies and area types) (HTML); SD-Access secure networking deployment guide (HTML); RFC 1195, 3277, 3787, 5120, 5283, 5302, 5305, 5309, 5310.
- EIGRP: RFC 7868; IOS XE 17.x EIGRP, stub routing, IWAN Simplification and HMAC-SHA-256 chapters (PDF); EIGRP command reference 2011 (PDF); Catalyst 9500 17.13 wide metrics chapter (PDF); tech note 16406 and EIGRP FAQ (HTML); routed access design guide and system assurance guide, HA campus design guide (PDF); IWAN design guide, September 2017 (PDF, 20/60-second timers and stub-site).
- Confusing pairs in chapter 00: RFC 1633, 2475, 4271, 4364, 4456, 4607, 5015, 5065, 6241, 8040, 8641; Cisco pages on GET VPN, policing and shaping, NSF with SSO, StackWise and SD-Access design (HTML), OSPF NSR (PDF).

## Traps of the profile

Checked and confirmed for these chapters: summarizable plans, IPv6 prefix sizes, IS-IS levels, overload bit, wide metrics, EIGRP stub, query scope, feasible successors, and the pairs listed in chapter 00.

Corrections and additions:

1. **"6to4/ISATAP retired" is imprecise** (for chapter 17 and its questions). RFC 7526 deprecates only the 6to4 **anycast relay** (192.88.99.1) and says that basic unicast 6to4 and 2002::/16 "are not deprecated". RFC 5214 (ISATAP) is Informational, and the RFC index shows no replacement or historic status. Suggested wording: "legacy, not recommended for new designs". My chapters don't teach either one.
2. **ULA and address selection changed in November 2026.** RFC 10076 updates RFC 6724: ULA now ranks above IPv4, and known-local ULA above global addresses. The old statement "a dual-stack host prefers IPv4 to ULA" describes hosts that have not been updated. Chapter 11 gives both; avoid questions whose answer depends on it.
3. **A second EIGRP AS does not contain queries.** Tech note 16406 lists AS borders among the query limits, then shows that a new query starts in the other AS. The chapter teaches the second statement.

## Doubts

1. **EIGRP automatic summarization default.** The 17.x configuration guide says it is enabled by default; the command reference says the default changed to disabled (15.0(1)M, 12.2(33)SRE and others). The chapter says only that the default has changed and recommends `no auto-summary`. No question should rest on it.
2. **Cisco IPv6 white paper error.** It says two consecutive /52 give a region 64 facilities of 256 subnets. The arithmetic gives 32. Not reused.
3. **Cisco sources of 2008 to 2013 for some design rules** (routed access with summaries and stubs, link between distribution switches, under 200 ms, IPv6 link prefixes). No newer Cisco page with the same detail was found. The IWAN guide (2017) is used only for DMVPN timers and stub-site; the product is not presented as current.
4. **/48 as the longest IPv6 prefix most providers accept** comes from the 2013 white paper.
5. **Overloaded L1/L2 router and the attached bit.** No source read says whether Level 1 routers still use its default route. The chapter doesn't say.
6. **`metric-style` transition.** The migration order comes from RFC 3787; the exact IOS XE keywords for each step were not checked, so the chapter names only `metric-style wide`.
7. **HMAC-SHA for IS-IS.** The 9300 guide states support for SHA, but its procedure shows only `md5` and `text`. The chapter gives no SHA command.
8. **Inferences, not quotations**: IS-IS cannot run over a link that carries only IP and cannot be reached by a remote IP host (from RFC 1195, "transmitted directly over the underlying link layer"); rings and squares often lack a feasible successor (from the feasibility condition); a filter that passes a learned default is withdrawn when the hub loses the core (contrast with the floating summary in the 17.x guide). The worked examples and their numbers are mine.
9. `redistribute isis ip level-2 into level-1 route-map` is quoted from Cisco's attached-bit note; the route map itself is not shown in the chapter.
10. **Confusing pairs not re-read on a Cisco page in this task**: the SD-WAN Validator and Controller roles (from `R-cisco-16.md`), DMVPN's dynamic spoke-to-spoke tunnels, HSRP/VRRP. Chapters 21, 32 and 34 should confirm them.
11. **Process**: `git status --short` was run once by mistake, read-only, although the task excludes git. No other git command, and nothing in the repository state was changed.
