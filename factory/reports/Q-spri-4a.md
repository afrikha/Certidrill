# Q-spri-4a — 57 questions, domain `mplssr` (2026-12-23)

## Result
- 57 files `content/spri/questions/mplssr/spri-4a-*.yaml`: 4.1.1 (11), 4.1.2 (10), 4.1.3 (8), 4.1.4 (6), 4.1.5 (11), 4.2.1 (11).
- 41 single, 10 multi, 4 dragdrop, 2 ordering. Difficulty 15 / 28 / 14. 33 questions have exhibits.
- `CERT=spri npx tsx factory/validate.ts --prefix spri-4a-`: `0 problem(s)`.
- Correct options of the 41 singles: a 10, b 11, c 10, d 10. The correct option has the longest length (ties included) in 13 of 41.
- `spri-4b-` and `spri-4c-` files were in the folder when I finished. I compared with the stems and answers of 4b: no duplicate found. No 4c file covers a 4.1 or 4.2 objective, so I did not compare with them in detail. Closest pairs: `sr-xe-missing-sid-map` / 4b `prefer-sr-on-xe`, and `sr-bgp-peer-node-label` / 4b `valid-sid-values`; the decisions differ.

## Pages read
- IOS XR, ASR 9000 26.x: MPLS guide (LDP, OAM, TE, RSVP), segment routing guide (IS-IS, OSPF, BGP); command references MPLS LDP, forwarding and TE (ASR 9000), LDP 4.3 (XR 12000, for the outputs).
- IOS XE: segment routing (OSPF node SID, IS-IS node SID, BGP prefix SID), MPLS (TE enhancements, forwarding adjacency, path protection, SRLG, labels with IPv4 routes); BGP command reference (the entries I wanted weren't in the parts read).
- Tech notes 119191 and 118846. The NCS 5500 MPLS-TE chapter was opened but gave no output.
- RFC text with `curl`, searched for the relevant sections: 3032, 3209, 4090, 4364, 5036, 5443, 8277, 8665, 8667, 8669.
- WebFetch returns extracts made by a small model, often partial, so the wording of the Cisco pages wasn't seen in full.

## Doubts
1. **Exhibits.** Outputs follow the formats of the references and of chapters 41 and 43; the values are invented and coherent. Many exhibits are tables of facts, because the full output wasn't seen (LSP traceroute with `B`, `show rsvp session` on several routers, BGP labels).
2. `te-path-not-valid-causes`: the IOS XE output has the form of chapter 43. The page was read again today, but the tool only described the output.
3. `ldp-sync-one-direction`: that each router advertises only its own side is link-state behavior; the exhibit shows both metrics.
4. `ubgp-xe-one-side`: the page says that both routers need `send-label`. That the session comes up without labels when one side lacks it is given in the stem.
5. `lsp-half-of-the-flows`: load sharing per flow is given by the symptom ("always the same ones"). No page was read on it.
6. `lsp-mtu-during-protection`: the stem says what the MPLS MTU counts and how many labels are pushed.
7. `sr-manual-adj-sid-lan`: the restriction to point-to-point interfaces is on the IOS XR page. The `point-to-point` command named in the explanation wasn't looked up.
8. **Session protection, default duration**: the guide says unlimited, the command reference says 24 hours. The question shows the configured value.
9. **`next-hop-self all` on IOS XE** was seen in a search extract only, again. No question uses it.
10. **Affinity `exclude` with several names**: the wording of the command reference is unclear. The question uses one name.
11. The BGP-free core questions use the loss of traffic only, as the notes ask, and don't say how the router without a label treats the packet.

## Chapter to complete / correct
Additions, no error found. `XRM/`, `XRS/`, `XEM/` are the prefixes of R-cisco-33 §3.4.
- `41-ldp-lsp-faults`, after the table of label filters: "If the acceptance filter is changed to allow a prefix that it refused before, reset the session with `clear mpls ldp neighbor`." Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-label-distribution-protocol-commands.html
- `41-ldp-lsp-faults`, section on sessions: "LDP on a `tunnel-te` interface uses targeted hellos, which IOS XR refuses by default: configure `discovery targeted-hello accept` on the tail." Same source, also for "LDP can't be enabled on a loopback interface" and for `label local advertise disable`.
- `41-ldp-lsp-faults`, paragraph "**Session protection** answers another need.": add that a `duration` can limit the protection. Same source.
- `43-rsvp-te-tunnels`, line "The forwarding adjacency is configured on R1 and no router uses it.": add "On IOS XE, don't configure `autoroute announce` on the same tunnel." Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_mp-te-fwd-adjacency.html. The IOS XR guide says that forwarding adjacency is supported with IS-IS only: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-te.html
- `44-sr-extensions-srgb-srlb`, three facts tested here and absent from the chapter:
  - "Manual adjacency SIDs are supported on point-to-point interfaces only." Source: `XRS/configure-sr-for-is-is-protocol.html`
  - "With `egress-engineering` on an eBGP neighbor, BGP gives a peer SID; a manual one, `peer-node-sid index`, is taken from the SRLB." Source: `XRS/configure-sr-for-bgp.html`
  - "For an inter-area prefix that isn't attached to it, the ABR sets the NP flag, so the router before it doesn't pop the label." Source: https://www.rfc-editor.org/rfc/rfc8665.html (section 5)

## Access and rules
- **One slip**: the second fetch of the IOS XR MPLS-TE chapter (`implementing-mpls-te.html`, from character 100,000) was sent in the same message as a shell command (local greps). The other www.cisco.com fetches were alone in their message.
- No `curl` to www.cisco.com, no refusal, no instruction addressed to an AI noticed. No git, no sub-agent, no page saved in the repository (RFC texts are in the private folder).
