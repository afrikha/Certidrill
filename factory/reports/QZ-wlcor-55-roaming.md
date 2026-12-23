# QZ-wlcor-55-roaming — end-of-chapter quiz (350-101 WLCOR v1.0), 2026-12-23

## Result

- 10 questions in `content/wlcor/quizzes/55-roaming.yaml`, all on 5.4.1.
- Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. The correct answer is the longest option in 0 of 7 singles. Positions of the right answers: b, a, d, c, b, d, c.
- `npx tsx factory/check-quiz.ts wlcor 55-roaming` → 0 problem(s), 0 warning(s).

## Sources (read 2026-12-23)

- `www.cisco.com` with WebFetch (extracts, one call per message): 17.18 configuration guide (mobility, 802.11r, OKC), roaming primer, best practices (characters 100,000 to 200,000 of 324,861).
- `documentation.meraki.com` with `curl`: Roaming Technologies, 802.11k and 802.11r Overview, Seamless Roaming, Wireless Layer 3 Roaming Best Practices, PMK and OKC.

## Doubts and choices

- **10**: no page read describes three controllers in a row. The exhibit therefore shows the entry and the role on each controller, and the question only asks to read them (primer: a layer 2 roam moves the entry; after a layer 3 roam, the controller that the client left is Anchor and the new one is Foreign). The table is a summary, not device output.
- **07**: the order of the OKC frames (open system authentication, reassociation request with PMKID, response, 4-way handshake, data) comes from the chapters 24 and 55. The extract of the OKC page confirms only that new keys are derived at each reassociation.
- **05**: Meraki says that access points that act independently repeat the whole process at each roam. No page compares a controller and a dashboard network side by side.
- **04**: the stem says that the handheld doesn't support the adaptive mode; the recommendation of mixed mode comes from the best practices.
- **09**: the stem says that no command extends roaming between policy profiles (`wireless client vlan-persistent` would change the answer).
- **08**: the question uses distributed layer 3 roaming and NAT mode only, because the pages disagree for 802.11r with a concentrator.
- Not used: default of FT over the DS, OKC with distributed layer 3 roaming, mobility keepalive ranges.
- Closest questions of the mock exam: `wlcor-5d-flex-one-corridor-slow` and `wlcor-5d-assistant-site-tag-claim` (one rule each) for 09, `wlcor-5d-order-layer-3-roam` and `wlcor-5d-read-mobility-history` for 10, `wlcor-5d-dashboard-no-80211r` for 08. The decisions differ.

## Access

- One 404 on `documentation.meraki.com` (a guessed address, then replaced by the right one). No refusal, no instruction addressed to an AI. The message with the 17.18 page on 802.11r also contained a `curl` call to `documentation.meraki.com` and a local `grep`; the messages with the pages on mobility, OKC and the primer also contained local shell commands: this breaks the rule of one WebFetch of `www.cisco.com` alone per message. No `curl` on that site.
- No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

Chapter `55-roaming`. The points of `Q-wlcor-5d.md` remain open. Two more:

- "Roaming anchors and guest anchors use the same tunnels but not for the same reason. Here, the anchor is the first controller of the client." To make precise: the anchor is the controller that held the client's entry when it made the layer 3 roam. After a layer 2 roam, the entry has moved, and the first controller has none. Source: https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/cat9800-ser-primer-enterprise-wlan-guide.html
- "Give all access points of a roaming area the same policy profile for that SSID." The best practices add that seamless roaming isn't supported between policy profiles with different anchor points. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
