# FIX-spcor-bank-mplssr — correction pass, SPCOR bank, domain `mplssr` (2026-12-23)

221 questions reread (lots 3a, 3b, 3c, 3d). 9 questions corrected in their text or exhibit (one of them rewritten); 23 others changed only in their references. `CERT=spcor npx tsx factory/validate.ts --prefix spcor-3a-` (58 files), `3b-` (59), `3c-` (49), `3d-` (55): 0 problem. `content:validate -- --cert spcor`: 0 problem, 0 warning. No retired product as a correct answer.

Short forms: `XR-CR` = https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/ ; `XR-CG` = https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/ ; `XE` = https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/ ; `SR` = https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/

## Changed files

Error, or deciding fact that the docs don't confirm:

- `spcor-3a-sync-xe-default-route-trap`: the stem asked for a command "on the interface", but `mpls ldp igp sync holddown` is a global command. The stem says "on R1", the explanation says that it's global, and the command reference is added. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/mpls/command/mp-cr-book/mp-m2.html
- `spcor-3b-oam-sweep-and-vpn-size`: the IOS XE page defines the size as that of the packet "with the label stack imposed", the opposite of our reading. The stem now gives the size of the IP packet, label not counted; 1496 + 4 - 8 = 1492 no longer depends on the definition. `XE`m_mp-em-lsp-ping-atom.html
- `spcor-3b-oam-reply-lost-in-hardware`: two options aren't described on the IOS XE page. The router is now IOS XR, whose command reference has the four options; `destination` has its documented form (start, end, increment). `XR-CR`mpls-oam-commands.html
- `spcor-3a-nbr-xr-router-id-source`: the reference speaks of the address of "the highest numbered configured loopback", which isn't clearly the highest address. The options' explanations and the main one no longer say "highest loopback address" as the rule. The answer (global router ID) is confirmed. `XR-CR`mpls-label-distribution-protocol-commands.html
- `spcor-3d-fa-definer-outside-the-algorithm`: RFC 9350 makes the removal of the routers that don't take part depend on the data plane; the stem now says SR-MPLS. https://www.rfc-editor.org/rfc/rfc9350

Close pair:

- `spcor-3d-tilfa-neighbor-without-segment`: same decision as `spcor-3b-frr-lfa-which-neighbor` (inequality of RFC 5286). Rewritten: all the neighbors are loop-free, and TI-LFA takes the one on the post-convergence path, with an empty repair list. Costs 62, 35 and 58. https://www.rfc-editor.org/rfc/rfc9855 (section 5.1) and `SR`configure-ti-lfa.html

Exhibits and explanations:

- `spcor-3a-nbr-labels-in-and-out`: the output now has the layout of the Cisco sample (`local binding`, `lsr:…, label:…`). `XR-CR`mpls-label-distribution-protocol-commands.html
- `spcor-3a-nbr-backoff-table`: title "Extract of" (the sample also has a line with the number of entries); the explanation gives the documented cause (incompatible configuration); reference replaced by the page that shows it. https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/mpls/command/reference/b-mpls-cr-8k/b-mpls-ldp-commands.html
- `spcor-3c-te-voice-and-backup`: the rule of the highest color is attributed to RFC 9256. https://www.rfc-editor.org/rfc/rfc9256.html (section 8.4.1)

References only:

- `spcor-3b-oam-penultimate-break`: the IOS XE page doesn't describe `force-explicit-null`; reference removed, the IOS XR one stays. `XR-CR`mpls-oam-commands.html
- `spcor-3a-prot-state-protecting`, `spcor-3a-sync-deferred-status`: reference replaced by the page where the states were read (`Incomplete`, `Ready`, `Protecting`; `Deferred`). https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/mpls/command/reference/b-mpls-cr-8k/b-mpls-ldp-commands.html ; the title of the LDP guide completed too.
- Title completed only, `XR-CG`implementing-mpls-ldp.html or `XR-CR`mpls-label-distribution-protocol-commands.html (one line for each file):
  - `spcor-3a-nbr-discovered-no-session`
  - `spcor-3a-nbr-hello-hold-negotiated`
  - `spcor-3a-nbr-interface-forgotten`
  - `spcor-3a-nbr-marking-lost-at-last-hop`
  - `spcor-3a-nbr-two-parallel-links`
  - `spcor-3a-nbr-wrong-loopback-in-igp`
  - `spcor-3a-nbr-xmit-only-link`
  - `spcor-3a-prot-dd-availability-functions`
  - `spcor-3a-prot-duration-timeline`
  - `spcor-3a-prot-faster-sync`
  - `spcor-3a-prot-short-failures`
  - `spcor-3a-prot-what-r1-keeps`
  - `spcor-3a-prot-which-neighbor-survives`
  - `spcor-3a-sync-isis-place-xr`
  - `spcor-3a-sync-lan-one-session-enough`
  - `spcor-3a-sync-metric-looks-wrong`
  - `spcor-3a-sync-order-link-return`
  - `spcor-3a-sync-path-around-link`
  - `spcor-3a-sync-restart-many-sessions`
  - `spcor-3a-uni-broken-local-lsp`

## Doubts settled without a change

- 3a: unit of the holddown timer (milliseconds); a default route counts as a route to the peer; graceful restart and synchronization on IOS XE; exact match and /32 mask; tag 1000, `distribute-list` and community of the note 118846.
- 3b: preference for next-next-hop backup tunnels, RSVP hellos, `ready` and `active`; both thresholds of automatic bandwidth; path protection and soft preemption; tail closest to the destination; metric migration in two ways; refresh reduction enabled by default on IOS XR; PathErr, flags and fallback to link protection (RFC 4090).
- 3c: peering segments; BGP labels from the dynamic range; propagation between levels; algorithm 1; per-flow steering; return to the IGP path when a policy is invalid; invalid lists (RFC 9256, section 5.1).
- 3d: two sets of route targets in the VRF of the gateway (`gw-one-customer-cut-off`); same constraints for the backup paths of an algorithm; two definers advised; revocation and delegation (RFC 8231, 8281); six micro-segments for each carrier with a 32-bit block.
- The calculations were done again by hand; no error. Other close pairs: different decisions. The nearest one left is `spcor-3d-tilfa-where-to-add-capacity` / `spcor-3d-tilfa-neighbor-without-segment`: both use the post-convergence path, one asks for the links to size, the other for the next hop and the repair list.
- Longest option among the 161 `single` questions: the right answer alone in 23; 61 with the ties, which are mostly short values and names. By lot, alone / with ties: 3a 7 / 19 of 42, 3b 0 / 10 of 43, 3c 8 / 17 of 36, 3d 8 / 15 of 40.

## Not confirmed / left as is

- `spcor-3c-seg-share-of-parallel-links`: the IOS XR chapter on IS-IS describes no weight on an adjacency segment for parallel links. The question names RFC 8402 and stays.
- `spcor-3d-fa-no-path-left`: the IOS XR page doesn't say what happens to the traffic; the rule comes from RFC 9350, section 14.1.
- `spcor-3b-oam-penultimate-break`: the keyword and its purpose are confirmed; that the basic ping succeeds is a fact of the stem.
- TI-LFA tiebreaker: the IOS XR page gives opposite meanings of the priority value for IS-IS and OSPF. No question depends on it.
- Complete titles: the tool shortened those of the chapters on MPLS-TE, SR-TE policies, SR-PCE and micro-SIDs, and of the IOS XE pages on LSP ping and fast reroute. The parts that it gave agree with ours. `about-segment-routing` wasn't opened again. The browser title of the note 119191 wasn't seen, only its heading.
- WebFetch gives extracts. Not read: MPLS-TE after character 200,000, SR-TE policies from 100,000 to 200,000 and after 300,000, micro-SIDs from 100,000 to 290,000, the end of the OAM command reference.

## Priority for the human review

1. `spcor-3a-sync-lan-one-session-enough`: applies to a LAN the sentence "at least one LDP session is up and running on the link"; no Cisco page describes this case.
2. `spcor-3d-tilfa-neighbor-without-segment`: new text.
3. `spcor-3b-oam-sweep-and-vpn-size` and `spcor-3b-oam-reply-lost-in-hardware`: stem changed. For the second one, the effect of the router alert option is described on the IOS XE page and the keyword on the IOS XR one.
4. Questions that rest on RFCs only: `spcor-3b-frr-next-hop-is-tail`, `-frr-headend-in-other-area`, `-frr-protection-flags`, the `spcor-3d-pce-*` questions on delegation.
5. All the exhibits are composed; none was captured on a router.

## Chapter to complete / correct

Only what the Q- reports don't say:

- `31-ldp`, section on the synchronization, sentence "`mpls ldp igp sync holddown` limits the wait.": add that it's a global command, with a value in milliseconds. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/mpls/command/mp-cr-book/mp-m2.html
- `31-ldp`: don't add as such the sentence proposed in Q-spcor-3a, "IOS XR takes the global router ID, then the highest loopback address". The reference says "the highest numbered configured loopback": write "then the address of a loopback". `XR-CR`mpls-label-distribution-protocol-commands.html
- `32-unified-mpls-oam`, section `lsp-ping`, sentence "On IOS XE, `ping mpls ipv4 10.0.0.16/32 sweep 1492 1500 1 repeat 1` finds the largest size that crosses the LSP": add that, on IOS XE, the size is documented as that of the packet with its label stack. `XE`m_mp-em-lsp-ping-atom.html

## Access and rules

- One slip: the WebFetch of the note 118846 was sent in the same message as a local command without effect (`echo`). All the other www.cisco.com WebFetch calls were alone in their message. No `curl` on that site; the RFCs were downloaded from www.rfc-editor.org into the private scratch folder.
- No refusal. No instruction addressed to an AI seen in the extracts. No git, no sub-agent, no page saved in the repository.
