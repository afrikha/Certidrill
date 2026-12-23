# C-spri-8 — course chapters 42 to 45 (2026-12-23)

Certification SPRI (300-510 v1.1), English only. Four chapters written in `content/spri/course/chapters/`:

| Chapter | Objectives | Words |
| --- | --- | --- |
| `42-unified-mpls-bgp-free-core.en.md` | 4.1.3, 4.1.4 | 2149 |
| `43-rsvp-te-tunnels.en.md` | 4.1.5 | 2130 |
| `44-sr-extensions-srgb-srlb.en.md` | 4.2.1, 4.2.2 | 2024 |
| `45-ti-lfa-ldp-migration.en.md` | 4.2.3, 4.2.4 | 2140 |

Check: `npx tsx factory/check-cert.ts spri 42-… 43-… 44-… 45-…` → 0 problem for these chapters.

## Sources read

Cisco (WebFetch, each alone in its message; the tool returns extracts, sometimes a paraphrase):

- Unified MPLS: https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/multiprotocol-label-switching-mpls/119191-config-unified-mpls-00.html (IOS XR configuration and outputs) and https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/mpls/118846-config-mpls-00.html
- `neighbor send-label`: `XEM/m_mp-vpn-connect-ipv4.html`
- MPLS-TE and RSVP on IOS XR: `XRM/implementing-mpls-te.html`, `XRM/implementing-rsvp.html`, the ASR 9000 MPLS-TE command reference, and https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/mpls/711x/configuration/guide/b-mpls-cg-ncs5500-711x/implementing-mpls-te.html (tunnel output). On IOS XE: `XEM/m_mp-te-enhance-xe.html`, `XEM/m_mp-te-path-prot-0.html`, `XEM/m_mp-te-shared-risk.html` (output of a tunnel that is down)
- IS-IS on IOS XR (`mpls traffic-eng level-2-only`, `mpls traffic-eng router-id`): `XRR/implementing-is-is.html`, first 100,000 characters
- Segment routing on IOS XR: `XRS/configure-srgb-srlb.html`, `XRS/configure-sr-for-is-is-protocol.html`, `XRS/configure-sr-for-ospf-protocol.html`, `XRS/configure-sr-for-bgp.html`, `XRS/configure-sr-mapping-server.html`, `XRS/configure-ti-lfa.html`
- Segment routing on IOS XE: `XES/m_intro-seg-routing.html`, `XES/m_seg-routing-isis.html`, `XES/m_sr-ospf.html`, `XES/m_isis-tilfa-frr.html`, `XES/m_ospfv2-link-protection-ti-lfa-frr.html`; `XEI/m_iri-ip-lfa-frr.html`

RFCs read as text (rfc-editor.org): 3032, 3209, 3630, 4364, 5286, 7490, 8277, 8660, 8661, 8665, 8667, 8669, 9855. The abbreviations are those of R-cisco-33 §3.4.

Seen only in a search result, not on the opened page:

- `next-hop-self all` on IOS XE. The command reference page opened (`irg-cr-book/bgp-m1.html`, `bgp-n1.html`) stopped before this command; the search extract of the same reference confirms the meaning, and the ENARSI course uses it.
- Forwarding adjacency needed in both directions: extracts of `XEM/m_mp-te-fwd-adjacency.html` and of the OSPF page `m_iro-sup-for-adj-0.html` (IOS XE).
- Meaning of the unlabeled outgoing label on IOS XR (`show mpls forwarding` command reference).

## Outputs

The outputs follow the format of Cisco pages, with our addresses and labels, and are shortened. The chapter says "shortened" where lines were removed. The label numbers are coherent along each path; P-space, Q-space, bandwidth and SRGB examples were recalculated.

## Doubts (no question may depend on them)

- **Unified MPLS, name**: the exam says "Unified BGP". No Cisco page uses this name; it is read here as BGP labeled unicast in unified MPLS.
- **BGP-free core**: no Cisco page names it. The section is built from RFC 4364, RFC 3032 and the meaning of the unlabeled entry. The case "second link without LDP" is a construction, not a documented case. The exact treatment of the packet by the router that has no outgoing label (sent as IP or dropped) isn't stated: only the loss of the traffic is.
- **RSVP and policing**: no current official page says that the tunnel bandwidth doesn't limit the traffic. The chapter says only that the pool counts reservations, not the measured load.
- **LFA and TI-LFA index**: the IOS XR page gives opposite reading directions for IS-IS and OSPF tiebreakers. The value 100 in chapter 45 is only an example; never ask about it.
- **`show route ipv4 … detail` with `Backup (TI-LFA)`**: the page shows the IPv6 form of the output. The IPv4 form in chapter 45 is the same command for the other family. An IPv4 form of `show isis fast-reroute` wasn't found, so it isn't cited.
- **TI-LFA for LDP traffic**: stated by the IOS XE OSPF page; the IOS XR page doesn't treat it. Name IOS XE and OSPF if you ask.
- **Two prefixes with the same index**: RFC 8660 and the IOS XE OSPF guide don't use the same rule to choose the winner. Ask only about the effect (one prefix loses its SID).
- **MaxFlow of RSVP**: the limit per flow is documented; whether the path computation ignores it isn't. Don't ask at which stage the tunnel fails.
- **`explicit-null`**: the IOS XR page says that it sets the E flag and disables the pop. The P flag is explained from RFC 8667.
- **SRMS**: "outside the path" comes from RFC 8661 and the IOS XR page; the server needs an IGP adjacency.
- IOS XE `global-block`: the page read shows `segment-routing global-block 45000 55000` under `segment-routing mpls`, which looks like a typing error. Chapter 44 names the keyword only, without a full line.
- IOS XE configuration of the map on a mapping server wasn't found: chapter 45 gives the IOS XR form only.
- Default priorities 7 and 7: seen in the outputs and in the IOS XR guide.

## Chapter to complete / correct

None known.

## Access and rules

- No refusal and no instruction addressed to an AI noticed. No page saved in the repository; RFC texts are in the private scratch folder.
- No git command, no sub-agent, no edit of `course.yaml`.
