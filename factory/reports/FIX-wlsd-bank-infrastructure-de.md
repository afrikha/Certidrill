# FIX-wlsd-bank-infrastructure-de — questions wlsd-2d-* and wlsd-2e-* (2026-12-23)

86 questions read (54 + 32), 5 changed. `factory/validate.ts --prefix wlsd-2d-` and `--prefix wlsd-2e-`: 0 problem. `content:validate -- --cert wlsd`: 0 problem; none of the 35 reference warnings is on these two batches, before or after. Ids, objectives, types and difficulties are unchanged.

`CG/` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/

## Changed files

- `wlsd-2e-depot-shift-change-outage`: **new question, new answer**. The old answer (a new client can't associate during a WAN failure) isn't confirmed. The 17.18 guide says "No new or disconnected clients can associate with a Mesh AP in flex+bridge mode" without naming the loss of the controller, and the mesh deployment guide 17.1 (revised in February 2025) says the opposite: without the controller, new clients can join the locally switched WLANs with local authentication. The question now rests on a point where both agree: a mesh access point that loses its parent can't connect to a new one before it reaches the controller again. Sources: `CG/m_mesh_ewlc.html` and https://www.cisco.com/c/dam/en/us/td/docs/wireless/controller/9800/17-1/deployment-guide/c9800-mesh-rel-17-1.pdf
- `wlsd-2d-loc-first-site-for-uwb`: the exhibit now says whether the model is on Cisco's list, as it did for the country. Only the density has to be known. Models, countries (Brazil absent; France, Switzerland and Japan present) and density checked: `CG/m_ss-location-anylocate-capabilities.html`
- `wlsd-2d-vv-thirteenth-call`: the explanation now says what the note says: the TSPEC negotiation determines whether the call can be established, and the controller accepts it if there is enough bandwidth. Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/214863-voice-deployment-on-catalyst-9800-wirele.html
- `wlsd-2d-loc-site-tag-against-calls`: rule confirmed ("key caching and key distribution only happens within a single Flex site-tag") and added to the explanations; full title of the Cisco Spaces page. "A site tag must be configured for each floor" is confirmed too. Sources: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html and https://www.cisco.com/c/en/us/td/docs/wireless/spaces/config-guide/ciscospaces-configuration-guide/m-device-placement.html
- `wlsd-2d-loc-tools-without-a-server`: second reference added, because the UWB page doesn't mention Direct Connect: https://www.cisco.com/c/en/us/td/docs/wireless/spaces/config-guide/ciscospaces-configuration-guide/m_wlc-config.html

## Doubts settled without a change

- `2e-calls-refused-on-the-mesh`: the mesh chapter lists both unsupported cases (different site tags in a tree, default site tag).
- `2e-island-microwave-uplink`: "enables rapid detection of root AP uplink failures", for "unreliable uplinks, such as wireless microwave links".
- `2e-chained-ap-at-the-weighbridge`, `2e-crane-hides-the-parent`, `2e-golf-course-old-aps`: conditions of the chain, detection times and leaf node confirmed on the same page.
- `2e-mobile-clinic-client-count`, `2e-airport-stand-two-devices`, `2e-cart-camera-and-safety`: 20 clients wired and wireless, one wired client in universal mode, inherited QoS and AAA override (`CG/m_ewlc_wgb.html`).
- `2d-hd-exhibitors-bring-access-points`: "Rogue containment is often forbidden by regulatory rules" is in the design guide for large public networks. This also settles the doubt of QZ-wlsd-28. The guide also confirms mDNS, no rate limit, about 10 % in Web Auth Pending, /16 subnet, DHCP pool x 3, N+1 for tests, ACL beside peer-to-peer blocking.
- `2d-vv-review-with-phone-guide`, `2d-vv-power-of-three-bands`, `2d-vv-calls-cut-at-10-02`: compared with the text of the 9821 guide.
- Titles of the mesh chapter and of the best practices page: checked on the pages.
- Arithmetic redone: radios, subnets, airtime, beam areas, link levels, UWB density, lighthouse shares, tram distances. No error.

## Pairs compared

- Kept, different decisions: `hd-two-halls-one-channel-list` / 1a ballroom (reuse between two halls); `hd-basketball-or-congress` / 1a stadium-share-of-seats; `vv-visitor-template-for-phones` / 1b badges-peer-blocking (DHCP Required is added); `vv-calls-cut-at-10-02` / 1a headsets-near-a-radar; `vv-picture-for-four-viewers` / 1b overflow-room-live-picture (opposite answers, justified by 4 viewers per radio and the need for retransmission against 90 viewers); `2e-camera-lost-after-failover`, `2e-container-port-two-roots` / WLCOR 3a.
- Across the two halves, not changed: `hd-every-channel-is-used` / 2c `unused-six-ghz-radios`; `hd-two-halls-one-channel-list` / 2b `rrm-width-for-one-hall`. In my reading, the decisions are different enough to keep both.

## Not confirmed / left as is

- `vv-thirteenth-call`: no 9800 page read describes the refused voice call word for word. The note describes only the acceptance, under a condition.
- `lighthouse-airtime-share`, `tram-threshold-and-period`, `hd-longest-distance-to-seats`: rule or estimates given in the stem or the exhibit, not Cisco formulas.

## Priority for the human review

- `wlsd-2e-depot-shift-change-outage`: rewritten; two Cisco guides disagree on new clients without the controller, and the question no longer depends on it.
- `wlsd-2d-vv-thirteenth-call`: the refusal follows from the documented condition of acceptance.

## Chapter to complete / correct

- `29-mesh-ethernet-bridging`, roles-modes: do **not** add the sentence proposed by Q-wlsd-2e ("a new client can't associate with a mesh access point"). Add instead: "In Flex+Bridge mode without the controller, a MAP keeps its parent, but if it loses it, it can't connect to a new one until it reaches the controller again." Source: `CG/m_mesh_ewlc.html`

## Access and rules

- **Rule slip, once**: the WebFetch of the workgroup bridge page (www.cisco.com) went out in the same message as a local command (a search in the text of the phone guide). The other www.cisco.com calls were alone in their message.
- Two dead ends: the first address tried for the 17.18 QoS chapter answered 404 (the right address was then read); the 17.3 mesh and 16.12 QoS addresses returned an index page.
- The mesh deployment guide (PDF) was stored by WebFetch outside the repository, and its text was extracted into the private scratch folder.
- No refusal, no git command, no sub-agent, no instruction addressed to an AI in what was read.
