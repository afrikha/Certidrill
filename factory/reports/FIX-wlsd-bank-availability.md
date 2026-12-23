# FIX-wlsd-bank-availability — correction pass (2026-12-23)

Scope: `content/wlsd/questions/availability/` (137 questions: 4a 50, 4b 37, 4c 50), all reread with their calculations. 10 questions changed in content, of which 4 rewritten; reference titles completed in 61 files. No id, objective, type, difficulty or status changed. Check: `factory/validate.ts` 0 problem for the three prefixes; `content:validate -- --cert wlsd` 0 problem, 0 warning. The correct option is strictly the longest in 21 of 101 `single`.

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`
`BP` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
`WP` = https://www.cisco.com/c/dam/en/us/td/docs/wireless/controller/9800/17-4/deployment-guide/c9800-n-plus-1-high-availability-wp.pdf

## Changed files

| File | Change | Source |
|---|---|---|
| 4a-sso-calls-lose-their-priority | "Calls started after the switchover are marked" (deduced) removed; the stem now says that the QoS policy is present and unchanged on the new active controller. The guide confirms the lost flow states in local mode | `CG/m_vewlc_high_availability.html` |
| 4a-lag-one-direction-is-uneven | Error corrected: source MAC is the default of the standard Catalyst 9500 only (High Performance models: `src-dst-mixed-ip-port`). One standard switch in place of the virtual pair, which prefers its local links | https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-13/configuration_guide/lyr2/b_1713_lyr2_9500_cg/configuring_etherchannels.html and `.../ha/b_1713_ha_9500_cg/configuring_cisco_stackwise_virtual.html` |
| 4b-an-healthy-anchor-no-internet | Stem adds the observation "None of them was sent to ANCHOR-B"; the answer no longer needs an undocumented behavior | https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/226071-understand-traffic-flow-in-foreign.html (levels) |
| 4b-np-licence-quote-to-review | Stem says online reporting to CSSM, no offline reservation: with an offline reservation (SLR), the FAQ speaks of a second set. Current reference added | https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/impl-catalyst-9800-wrls-lan-ctrlr-licens-faq.html (updated 2026-01-08), `WP` |
| 4b-np-prepare-outside-the-controllers | Same condition added (online reporting), because option b is about a second set of licences | same |
| 4c-pr-offices-lost-later | Rewritten. The removal of a lower level from a full controller is now a rule of the stem; the question asks which change protects the help desk (210 + 8 = 218 of 300 places) | `WP`, `CG/m_set_ap_priority.html` |
| 4c-fb-subsidiary-after-power-cut | Confirmed: during the primed join timeout, only the three own controllers are tried and the other answers are ignored. Range 120 to 43,200 s added to the explanation | `BP`, `WP` |
| 4c-fb-hotel-unexpected-controllers | Rewritten (pair with 3b-random-join-after-power-cut): five buildings, which two have no planned destination | `BP` |
| 4c-fb-floors-mixed-after-a-failure | Rewritten (pair with 3a-grp-alternate-aps-for-availability): cause of a mix after a failure, a full secondary controller (170 + 130 = 300; 460 - 300 = 160) | `BP`, `CG/m_set_ap_priority.html` |
| 4c-fb-which-site-detects-faster | Rewritten (pair with 4c-fb-branches-leave-all-day): what the fast heartbeat can gain. Totals 60 / 70 / 290 / 85 s become 35 / 45 / 265 / 60 s, for limits of 75 / 50 / 120 / 45 s | `BP`, `WP` |

Titles: full page title for the 9800 chapters High Availability, Link Aggregation Group and Mesh Access Points, the N+1 page of the configuration model guide, the two Catalyst 9500 chapters and the best practices guide, checked on the pages.

## Notes settled without a change

- `4b-an-first-seconds-of-a-failure`: confirmed. If the highest anchor goes down before the keepalive timeout, the export request of a new client fails, and the foreign controller takes the next anchor (`CG/m_pol_guest_foreign_vewlc.html`).
- `4c-fb-old-controller-in-the-lab`: confirmed. An access point tries to join its primary as soon as this one is reachable; fallback applies to the primary only (`BP`).
- `4c-fb-all-back-at-the-same-moment`: confirmed, several waves; the scale counts access points once joined (`CG/m_set_ap_priority.html`).
- `4a-sso-three-controllers-in-stock` / `4b-np-dd-pair-and-third-controller`: choice of devices against effect of each failure. `4b-np-headquarters-backs-up-plants` / `4c-pr-*`: capacity without levels against levels. Both kept.
- Reference warnings: none concerned this domain, before or after.

## Not confirmed / left as is

- Removal of low-priority access points: read only in `WP` (17.4). The 17.10 and 17.18 guides don't describe it, and the 16.10 page now leads to a list of guides. The question gives the rule.
- EWC white paper, FlexConnect branch guide, SD-Access profile, EWC FAQ, end-of-sale notice and SSO deployment guide 17.6: not read again in this pass; facts and titles are those of the Q- reports.
- Neighbors in other certifications (WLCOR, WLSI) weren't compared.

## Priority for the human review

- `4c-pr-offices-lost-later`, `4c-fb-hotel-unexpected-controllers`, `4c-fb-floors-mixed-after-a-failure`, `4c-fb-which-site-detects-faster`: new texts.
- `4a-sso-calls-lose-their-priority`: that a call in progress loses its marking is an observation of the stem; Cisco documents the lost recognition state, not this symptom word for word.
- `4b-an-healthy-anchor-no-internet`: no Cisco page describes the case; the stem gives all the facts.

## Chapter to complete / correct

- `43-n-plus-1`, section `licences`, sentence "The network needs as many licences as it has **access points**, wherever they are joined.": add "when the controllers report online to CSSM. With an offline reservation (SLR), Cisco's FAQ describes a second set for the backup, unless the backup serves for failover only." Also qualify the key point "No second set". Source: https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/impl-catalyst-9800-wrls-lan-ctrlr-licens-faq.html
- `41-link-aggregation`: nothing to correct ("Some Catalyst switches use only the source MAC address by default" is right).

## Access and rules

- **Rule slip, once**: the WebFetch of the Catalyst 9500 EtherChannel chapter (www.cisco.com) went out in the same message as a local command (`sleep 1`). Each other www.cisco.com WebFetch was alone in its message.
- No `curl`, no git command, no sub-agent. No refusal. No instruction addressed to an AI seen in the pages. The text of the N+1 PDF was extracted locally from the copy that WebFetch stored; it is in the private scratch folder only.
