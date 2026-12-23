# C-spcor-6 — course chapters 211, 212, 213 and 31 (2026-12-23)

English only, in `content/spcor/course/chapters/`:

| File | Objectives |
|---|---|
| `211-route-advertisement-faults.en.md` | 2.6.2 |
| `212-ipv6-transition.en.md` | 2.7.1, 2.7.2, 2.7.3 |
| `213-high-availability.en.md` | 2.8.1, 2.8.2, 2.8.3, 2.8.4 |
| `31-ldp.en.md` | 3.1.1, 3.1.2, 3.1.3 |

`wc -w`, in this order: 2144, 2143, 2158, 2158.
Check: `npx tsx factory/check-cert.ts spcor` with the four chapter ids → 0 problem for these chapters.

No command was run on a device. The exhibits keep the layout of a Cisco sample, shortened, with new addresses and coherent figures.

## Sources read

www.cisco.com was read with WebFetch, which returns extracts: check a sentence before quoting it. `R-rt`, `R-mpls`, `R-if`, `R-cgn`, `X-rt`, `X-mpls`, `X17`: prefixes of R-cisco-32 §3.6.

- **211**: `R-rt` `implementing-bgp.html` (from character 100,000), `implementing-is-is.html` (first 100,000), `implementing-ospf.html` (first 200,000); no best path and `(inaccessible)` on IOS XR: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/217744-deploy-bgp-soft-next-hop-in-cisco-ios-xr.html ; `show route`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/rib-commands.html ; redistribution, overload bit, leaking: https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5000/routing/b-ncs5000-routing-cli-reference/b-ncs5000-routing-cli-reference_chapter_01.html ; IS-IS route codes and `suppressed`: https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r4-1/routing/command/reference/routing_cr41xr12k_chapter3.html (old) ; RFC 2328 §16.4.
- **212**: `R-cgn` `cgipv6-over-vsm.html` (first 100,000 characters); `X17` `ip-addressing/b-ip-addressing/m_iadnat-cgn.html`; RFC 6888, 6598, 7422, 6052, 6146, 6147, 7915, 6333, 7599.
- **213**: `R-rt` `implementing-bfd.html`, `implementing-is-is.html`, `implementing-ospf.html`, `implementing-bgp.html`; `R-if` `configuring-link-bundling.html`; graceful restart: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/bgp-commands.html ; `show bundle`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/interfaces/command/reference/b-interfaces-hardware-component-cr-asr9000/link-bundling-commands.html ; IOS XE: `X-rt` `m_irg-nsr-sso-0.html`, `m_irb-bi-fwd-det-0.html`, and https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/application-services/b-application-services/m_ce-ieee-link-bndl-xe.html ; RFC 3623, 4724, 5880, 5882, 7130.
- **31**: `R-mpls` `implementing-mpls-ldp.html` (whole page); https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-label-distribution-protocol-commands.html ; https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/mpls/command/reference/b-mpls-cr-8k/b-mpls-ldp-commands.html (`igp sync`, `neighbor`, `neighbor detail`); `X-mpls` `m_mp-ldp-igp-synch.html`, `m_mp-ldp-sessn-prot.html`, `m_mp-ldp-overview.html`; RFC 5036, 5443.

**Taken from other reports, not reopened**: narrow against wide metrics, exact match of a prefix set entry, automatic soft reset on IOS XR (C-spri-1, 2, 6, 7); IOS XE `nsr` under `router ospf`, `nsf ietf` against `nsf cisco` (C-spri-4). Default distances, `passive` and the LACP mode pairs with `on`: CCNA, ENARSI and SPRI chapters.

## Doubts (no question may depend on them)

**211**
- `Not advertised to any peer` has several causes: never the only evidence.
- Next hop resolved only by a default route on IOS XR: the tech note calls it inaccessible, and a command that allows it exists (C-spri-2). Not in the chapter; no question.
- Default level of `redistribute` under IS-IS (Level 2): read in the NCS 5000 reference, for redistribution between IS-IS instances. C-spri-7 couldn't read the entry for the ASR 9000. The chapter says it for IOS XR in general: give the level or the evidence in the stem.
- The symptom tables are partly deduced from documented rules. A question must show the evidence that decides.

**212**
- Bulk port allocation: the sizes and the "session logging unavailable" note come from search extracts of the CGv6 guides. The chapter states the principle only.
- The pages read of the CGv6 guide configure DS-Lite and MAP-T without defining them: definitions come from RFC 6333 and 7599. IOS XE support of DS-Lite was not checked: no question on platform support.
- The 1,008 ports per home are an example, not a Cisco value.
- PCP on Cisco translators was not checked; the chapter names it from RFC 6888.

**213**
- BFD default interval by protocol: not found. Give the timers in the stem.
- **LDP NSR on IOS XR**: the 26.x guide says that it is on by default, except for AToM, and also shows the command `nsr`. The chapter gives the command only. No question on the default.
- BGP and OSPF NSR on by default: said by the 26.x guide; older guides ask for `nsr` in OSPF. Show the configuration in the stem.
- BGP NSR and a process failure: one sentence of the guide says that sessions survive process restarts, others that `nsr process-failures switchover` is needed and that it doesn't help if BGP or TCP is *restarted*. Test the purpose of the line only.
- Minimum of active links on IOS XE: `lacp min-bundle` in the router guide, `port-channel min-links` on Catalyst switches. Don't test the spelling.
- What a remaining member shows when the bundle is under its minimum (Standby or Configured) was not read: no question.

**31**
- **Default duration of session protection on IOS XR**: "unlimited" in the guide, 24 hours in the command reference, and the reference contradicts itself. IOS XE: infinite. Give `duration` in the stem for IOS XR.
- **Targeted hello timers on IOS XR**: 90 and 10 seconds in the text, 45 and 15 in the sample output. Not in the chapter.
- Sync delay: 60 seconds at most in the guide, 5 to 300 in the reference. Not in the chapter.
- Exact match of the prefix: RFC 5036 §3.5.7.1; no Cisco sentence read.
- The need for a route to the transport address follows from RFC 5036 (TCP between transport addresses), and the IOS XE synchronization page speaks of a reachable peer. No IOS XR sentence states it. A question must say that the loopback is missing from the routing table.
- The link hello column of the `Incomplete` state is my reading: the reference says only that the targeted discovery is requested and not up.
- IOS XE synchronization for IS-IS: the page says that a holddown timer is mandatory. Not in the chapter; use OSPF in a question about the holddown.

## Calculations

- 212: 64,512 / 1,008 = 64; 60,000 / 64 = 937.5; 198.51.100.25 = c633:6419; 1,500 + 40 = 1,540; 2^6 = 64.
- 213: P1 5 × max(150, 100) = 750 ms; P2 3 × max(100, 150) = 450 ms; 18 − 10 = 8 Gbps.
- 31: 10 + 10 = 20; 20 + 20 = 40; 2^24 − 2 = 16,777,214. TCP roles: 10.0.0.2 is higher than 10.0.0.1, so R2 opens the connection to R1's port 646.

## Chapter to complete / correct

None known. `references` stay empty in `course.yaml` (not edited): use the list above.

## Access and rules

- **One slip**: the WebFetch of the ASR 9000 LDP tech note (`222219-troubleshoot-ldp-neighborship-issue-on-a.html`) was sent in the same message as a local shell command that read files of the repository. Every other www.cisco.com WebFetch was alone in its message. No `curl` on www.cisco.com.
- RFCs read with `curl` from www.rfc-editor.org. Web searches limited to cisco.com found addresses.
- No refusal, no instruction addressed to an AI noticed. No git, no sub-agent, no page saved in the repository.
