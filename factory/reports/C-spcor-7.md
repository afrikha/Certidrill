# C-spcor-7 — COURSE, SPCOR (350-501 v1.1), chapters 32 to 35, English only (2026-12-23)

| Chapter | Objectives | Words (`wc -w`) |
| --- | --- | --- |
| `32-unified-mpls-oam.en.md` | 3.1.4, 3.1.5 | 2156 |
| `33-traffic-engineering-frr.en.md` | 3.2.1, 3.2.2, 3.2.3 | 2165 |
| `34-segment-routing.en.md` | 3.3.1, 3.3.2 | 2086 |
| `35-sr-policies-pce.en.md` | 3.3.3, 3.3.5 | 2003 |

Files in `content/spcor/course/chapters/`. Check: `npx tsx factory/check-cert.ts spcor 32-… 33-… 34-… 35-…` → 0 problem for these chapters.

## Sources

`R-mpls`, `R-rt`, `R-sr`, `X-mpls` are the bases of R-cisco-32, section 3.6. The www.cisco.com pages were read with WebFetch, which returns extracts and sometimes a paraphrase: check a sentence before quoting it.

- **32, unified MPLS**: https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/multiprotocol-label-switching-mpls/119191-config-unified-mpls-00.html (IOS XR, outputs) and https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/mpls/118846-config-mpls-00.html (inline route reflector, `propagate level 1 into level 2`, `send-label`). The exact `show bgp … labels` and `show cef` layout, and part of the IOS XR lines, come from SPRI chapter 42 and report C-spri-8, which read the first page; my own extract only summarized them. RFC 8277 was not reopened.
- **32, OAM**: `R-mpls` `implementing-mpls-oam.html`; https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-oam-commands.html (first 100,000 of 119,632 characters); `X-mpls` `m_mp-em-lsp-ping-atom.html`; RFC 8029.
- **33**: `R-mpls` `implementing-mpls-te.html` (first 100,000 of 253,968 characters), `R-mpls` `implementing-rsvp.html`, `X-mpls` `m_mp-te-frr-node-prot-0.html`, `R-rt` `ipv4-ipv6-loop-free-alternate-fast-reroute.html`; RFC 3209, 3630, 4090, 5286, 5305. The tunnel extract uses lines of SPRI chapter 43 (report C-spri-8).
- **34**: `R-sr` `about-segment-routing.html`, `configure-sr-for-is-is-protocol.html`, `configure-sr-for-bgp.html`; RFC 8402. Label block defaults and the TLV and LSA names (RFC 8665, 8667) were taken from SPRI chapter 44 and its report, not reopened.
- **35**: `R-sr` `configure-sr-te-policies.html` (first 100,000 of 385,189 characters), `configure-sr-pce.html`; RFC 9256, 5440, 8231, 8281, 4655. The return to the IGP path and the drop option come from SPRI chapter 46 and RFC 9256, section 8.

## Outputs

Layouts are those of Cisco pages, with our addresses and labels, shortened where the text says so. One line inside the ping output, "(three identical lines removed)", is an editor's note, not device output. The label tables, CSPF results, preemption, the loop-free inequality, SRGB sums, segment lists and delays were recomputed by hand.

## Doubts (no question may depend on these)

1. **`mpls oam` on the transit and egress routers.** The command reference says that OAM is disabled by default and that the command enables LSP verification. That the routers which answer need it too is my reading: no page says it in these words. Ask only about the router that runs the test.
2. **Character printed for the missing LDP link (P3–PE2).** `B` means "unlabeled output interface" in the IOS XR legend, and RFC 8029 has return code 9 for this case. No Cisco output of this exact fault was found. Give the character and its legend in the stem.
3. **LSP ping codes differ between systems**: the legend of the IOS XE page has `R` and `U`, that of IOS XR `L`, `B`, `F`. Name the system.
4. **`next-hop-self all` on IOS XE** was seen in a search extract of the BGP command reference, not on an opened page. The IOS configuration example of the Cisco note also shows `ibgp policy out enforce-modifications` on the pre-aggregation router. No question on which of the two IOS XE needs.
5. **Which RSVP message reserves.** The IOS XR guide says that Path messages reserve resources along the path; in RFC 3209 the reservation and the labels come back with the Resv message. The course follows the RFC. Ask about the labels (Resv) and the direction, not about "which message reserves".
6. **Reservation and real traffic.** No official Cisco page was found that says the tunnel bandwidth doesn't police the traffic; only community posts do. The course says that the reservation is an account kept at signaling time and that a limit needs a QoS policy. Put the fact in the stem if a question needs it.
7. **50 ms.** Cisco pages and RFC 4090 speak of 50 ms or tens of milliseconds. No question on the figure.
8. **LFA**: the per-prefix form is the one on the IOS XR page. "No signaling and no support needed on the neighbors" isn't stated there; the course says only that the computation is local.
9. **Two prefixes with the same index**: the winner isn't settled (see C-spri-8). The course says only that there is a conflict.
10. **PCE failure**: the waiting time and the second delegation come from RFC 8231. The IOS XR timers were not read.
11. **PCEP port 4189**: from RFC 5440; the IOS XR page gives no number.
12. **Priorities**: a setup priority better than the holding priority is discouraged by RFC 3209 ("SHOULD never"). Whether a Cisco router refuses it wasn't checked.

## Access and rules

- Every www.cisco.com WebFetch was alone in its message, and there was no `curl` on that site. Three web searches limited to cisco.com; one of them went in the same message as local commands (a search, not a page read).
- RFC texts by `curl` from www.rfc-editor.org, in the private scratch folder. No page saved in the repository.
- No refusal, no instruction addressed to an AI noticed. No git, no sub-agent, `course.yaml` not edited (`references: []` can be filled with the addresses above).

## Chapter to complete / correct

None known.
