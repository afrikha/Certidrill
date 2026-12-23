# C-spri-4 — course chapters 112, 113, 114 and 21

Date: 2026-12-23. English only, all in `content/spri/course/chapters/`.

| File | Objectives | Words (`wc -w`) |
|---|---|---|
| `112-bfd-timers-nsf-nsr.en.md` | 1.7.1, 1.7.2, 1.7.3, 1.7.4 | 2158 |
| `113-lfa-ip-fast-reroute.en.md` | 1.7.6 | 1999 |
| `114-bgp-pic-additional-paths.en.md` | 1.7.5, 1.7.7 | 2103 |
| `21-trees-igmp-mld.en.md` | 2.1.1, 2.2.1, 2.2.6 | 2169 |

Check: `npx tsx factory/check-cert.ts spri 112-bfd-timers-nsf-nsr 113-lfa-ip-fast-reroute 114-bgp-pic-additional-paths 21-trees-igmp-mld` → 0 problem for these chapters.

Recalculated by script: every distance and inequality of chapter 113 (network and ring), and the IPv4 MAC addresses of chapter 21. By hand: detection times, state count, IPv6 MAC addresses.

No command was run on a device. The outputs keep the format of a Cisco sample with new addresses and coherent figures: `show bfd session` (summary table of the IOS XR BFD command reference), `show isis fast-reroute … detail` (IS-IS command reference), `show igmp groups` (IGMP command reference). The BGP and CEF outputs of 114 are quoted as fragments only.

## Pages read (references for `course.yaml`, not edited here)

Prefixes: R-cisco-33 §3.4. `CR9/` = `https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/`. `CR12/` = `https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r4-3/routing/command/reference/b_routing_cr43xxr12k/`. `CR55/` = `https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/routing/b-ncs5500-routing-cli-reference/`.

| Chapter | Pages |
|---|---|
| 112 | `XRR/implementing-bfd.html`, `XRR/implementing-is-is.html`, `XRR/implementing-ospf.html`, `XRR/implementing-bgp.html` (NSR); `TN/ios-nx-os-software/ios-xr-software/IOS-XR-Best-Practices/IOSXR-Deployment-BestPractices.html`; `TN/ip/ip-routing/211432-Change-of-Default-OSPF-and-IS-IS-SPF-and.html`; `XEI/m_irb-bi-fwd-det-0.html`, `XEI/m_iro-nsr-ospf-0.html`, `XEI/m_irg-nsr-ibgp.html`, `XEI/m_irg-nsf-awareness.html`; `CR55/b-ncs5500-routing-cli-reference_chapter_0111.html` (BFD) and `…_chapter_01.html` (IS-IS); `CR12/b_routing_cr43xxr12k_chapter_010.html` (BFD output) and `…_chapter_0100.html` (`spf-interval`); `CR9/routing/command/reference/b-routing-cr-asr9000/bgp-commands.html` (graceful restart) and `ospf-commands.html`; RFC 3623, 4724, 5880, 5882, 8706 |
| 113 | `XRR/ipv4-ipv6-loop-free-alternate-fast-reroute.html`; `XEI/m_iro-lfa-frr-0.html`, `XEI/m_iri-ip-lfa-frr.html`; the two command references for `fast-reroute`; `CR12/…_chapter_0100.html` (output); RFC 5286, 6571, 7490 |
| 114 | `TN/ip/border-gateway-protocol-bgp/217097-bgp-path-selection-in-ios-xr.html`; `XRR/implementing-bgp.html`; `https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/bgp/79x/b-bgp-cg-ncs5500-79x/bgp-pic.html`; the Cisco 8000 page `c-bgp-prefix-independent-convergence.html`; `CR9/…/bgp-commands.html` (`additional-paths`, `advertise best-external`); `XEI/m_irg-bgp-mp-pic-0.html`, `XEI/m_irg-additional-paths.html`, `XEI/m_irg_diverse_path.html`, `XEI/m_irg-best-external-0.html`; RFC 7911, 6774; `draft-ietf-rtgwg-bgp-pic-22` |
| 21 | `CR9/multicast/command/reference/b-multicast-cr-asr9000/m-igmp.html` and `m-mcast-routing-fwding.html`; `XRC/Implementing-layer3-multicast.html`; `XEC/m_imc_tech_oview-0.html`, `XEC/m_imc_customizing_igmp-0.html`, `XEC/m_ipv6-mcast-mld-xe.html`; RFC 1112, 2236, 2464, 4291, 7761, 9776, 9777 |

The www.cisco.com pages were read through a tool that returns extracts. Check a sentence before you quote it.

## Doubts (no question may depend on them)

**112**
- **BFD default interval on IOS XR**: an old reference gives 50 ms for BGP, 150 for OSPF, 250 for IS-IS; the current pages give no value, and the accepted ranges differ between platforms. The interval must be in the stem. The multiplier 3 is stated everywhere.
- **Echo detection time**: interval × multiplier on a physical interface; another formula on bundles. Never ask it on a bundle.
- `strict-mode` and `strict-mode-negotiate` for BGP: read in the NCS 5500 command reference. Ask for the purpose only.
- `nsf lifetime`, `nsf interface-timer`, `nsf interface-expires` (defaults 60 s, 10 s, 3): the current guide and the reference don't describe `interface-expires` in the same words. Left out.
- OSPF NSR "on by default" on IOS XR is in the current guide; older guides ask for `nsr`. Fine for a statement, but put the configuration in the stem.
- BGP NSR on IOS XE: the page read covers iBGP peers in IPv4 unicast and labeled IPv4. Don't ask for the list of supported families.
- Which IS-IS command gives NSR on IOS XE wasn't looked up: the table says "Not covered here".
- IOS XR SPF defaults of 50, 200, 5000 ms: IS-IS from the command reference; OSPF from the tech note, which says that the new IOS values match IOS XR. The OSPFv2 example of the guide shows other figures, which are only an example.

**113**
- The IOS XR LFA page has a sentence saying that the calculation is on by default, and then a procedure that enables it. Both command references (IS-IS and OSPF) say "disabled". The chapter follows them.
- **Default order of the tiebreakers**: different between OSPF and IS-IS, and between systems. In the example, R3 is better than R5 on node protection and on total metric, and equal on the other rules shown. Any question must have such a clear winner or give the order. No priority value.
- The IOS XR keywords of the tiebreakers weren't seen on a page: the chapter gives names, not keywords.
- The 50 ms target isn't guaranteed (load balancing, eight interfaces at once). Never a deciding number.
- The IS-IS restrictions (point-to-point, no subinterface or tunnel) are on the IS-IS LFA pages. Don't extend them to OSPF.

**114**
- **PIC core on IOS XR**: no Cisco page read describes it as a separate feature or gives a command. The concept comes from the IETF draft and from the IOS XE page, where it is on by default. Ask about the behavior, or about IOS XE; never about an IOS XR command that enables PIC core.
- **Best external and unlabeled routes**: the IOS XR reference says only that it isn't supported because it may create a loop. The explanation (R3 sends the packet back to R2) is our reasoning from IP forwarding, not a Cisco sentence.
- Best external on an IOS XE route reflector: the page allows the command but also says that a reflector never announces best external paths to its clients. No question on it.
- Whether a border router whose best path is iBGP can send its own external path with add-path was not verified. The chapter says only that an option **on the reflector** can't help when a single path arrives there.
- The NCS 5500 page lists platform restrictions that the others don't have (for example with LDP or segment routing). Not used; no question on the platform support of PIC.
- `backup 1 advertise` without `install` is allowed by the syntax line but wasn't seen in an example. The chapter uses `all advertise` and `backup 1 advertise install`, both seen.

**21**
- **Default MLD version on IOS XR**: an old reference (CRS 4.0) gives version 1; no current page found. The version must be in the stem.
- **IOS XR query timeout**: described as twice the query interval (120 s), but the sample output shows 125 s. Not in the chapter, no question.
- The intervals of the RFC (125 s) and of Cisco (60 s) differ: name the system or put the value in the stem.
- `show igmp groups`: never shows the version or the sources without `detail`; the output with `detail` wasn't seen.
- The Group Membership Interval formula of RFC 9776 has 2 × the response interval: don't reuse an older figure.

## Chapter to complete / correct

Nothing known in these four chapters.

## Access and rules

- **One slip**: the first fetch of `XRR/implementing-ospf.html` was sent in the same message as a local `grep` on an RFC. All the other www.cisco.com fetches were alone in their message. Never curl on www.cisco.com.
- No refusal (401, 403, 429) and no robot check. RFCs and the draft read with `curl` from rfc-editor.org and ietf.org.
- No instruction addressed to an AI noticed in the pages. No git command, no sub-agent, no page saved in the repository, `course.yaml` not edited.
