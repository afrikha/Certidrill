# QZ-wlcor-32-physical-connections — end-of-chapter quiz (350-101 WLCOR v1.0), 2026-12-23

## Result

- 10 questions in `content/wlcor/quizzes/32-physical-connections.yaml`, all on 3.2.1 (the only objective of the chapter).
- Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. The correct answer is never the longest option of a single. Positions of the right answers: b, d, a, c, d, c.
- `npx tsx factory/check-quiz.ts wlcor 32-physical-connections` → 0 problem(s), 0 warning(s).

## Sources (read 2026-12-23)

- `www.cisco.com` with WebFetch (extracts): 9800 configuration best practices (characters 0 to 200,000), 17.18 guide `m_lacp_pagp.html`, Catalyst 9300 EtherChannel chapter (17.12), Catalyst 9300 hardware installation guide (multigigabit cables), access point power note 215467, FlexConnect note 213945, FlexConnect branch deployment guide (0 to 100,000).
- `documentation.meraki.com` with `curl`: link aggregation, low power mode (two pages), management VLANs.

## Doubts and choices

- **02**: what an access point turns off at 15.4 W depends on the model. The stem says that this one needs 802.3at for its radios. Note 215467 describes this state ("all radios are shut down") for the CW9164.
- **03**: the mode `on` isn't used, because the 17.18 page is contradictory about it (doubt 10 of C-wlcor-3).
- **04**: 940 Mbps for a link at 1 Gbps is the usual useful rate, not a value of a page. The question rests on the speed of the port.
- **07**: the page says that with `src-mac` the packets of one source use the same link, and that a router is a single MAC address. The load values of the exhibit are an illustration.
- **08**: for 5 Gbps on Cat5e, the guide accepts 45 m in a bundle at most, with the remaining 55 m unbundled. The run of the exhibit has 75 m in a bundle.
- **10**: a VLAN returned by RADIUS is switched locally if it exists on the access point (FlexConnect guide); the exhibit shows it in the flex profile.
- Overlap with the mock exam: the subjects (allowed VLANs, PoE budget, LLDP, link aggregation) also appear in the batch 3b, with another decision. No question on the redundancy link through a switch (pages disagree).

## Access

- **One slip**: the `www.cisco.com` WebFetch of note 213945 (also used here) went out with a local read of the question bank in the same message. The others were alone, and there was no `curl` on that site.
- No refusal, no instruction addressed to an AI. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

The points of `Q-wlcor-3b.md` on chapter `32-physical-connections` remain open; no question depends on them. Additions:

- **32**, "**Same load balancing** on the switch, with addresses and ports, so that the CAPWAP tunnels spread over the links." Add why: the default method of a Catalyst 9300 is `src-mac`, and access points behind a router all arrive with the router's MAC address, so they use one link. Sources: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/lyr2/b_1712_lyr2_9300_cg/configuring_etherchannels.html and https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- **32**, "With a power injector, turn off PoE on the switch port that feeds the injector". Add that the link is limited to 1 Gbps through an injector, according to the power note ("mGig speeds above 1000 Mbps are not possible", in the extract). Check it for current injectors before writing it. Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9100-access-points/215467-cisco-access-point-power-requirements-qu.html
