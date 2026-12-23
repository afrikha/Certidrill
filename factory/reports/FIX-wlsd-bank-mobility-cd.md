# FIX-wlsd-bank-mobility, half 3c and 3d — correction report (2026-12-23)

Scope: `wlsd-3c-*` (40) and `wlsd-3d-*` (34), all reread. 15 files changed, no answer key changed. `factory/validate.ts --prefix wlsd-3c` and `wlsd-3d`: 0 problem(s). `content:validate -- --cert wlsd`: 0 problem(s), 0 warning(s) on these files (none had a reference warning at the start; the 2 left in the bank are on `wlsd-3b-*`, the other half).

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; `BP` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html`; `PRI` = `https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/cat9800-ser-primer-enterprise-wlan-guide.html`. WebFetch returns extracts: check the wording before quoting.

## Changed files

| File | Change | Source |
|---|---|---|
| `wlsd-3c-address-for-the-firewall-team` | **Orchestrator note settled.** The 17.18 guide says that the wireless management interface carries the access point traffic and the mobility messages and tunnels between controllers, and that only one is allowed. Explanation and reference changed | `CG/m_config-wmi.html` |
| `wlsd-3d-affinity-table-after-rf-method` | **Orchestrator note settled.** Column names copied from the real output (`Tag`, `Tag type`, `No of AP's Joined`, `Load Config`, `Wncd Instance`), "columns shortened" removed, reference added. The answer is confirmed: this output can't be used with RF-based balancing | `SD/221965-troubleshoot-wireless-lan-controller-cpu.html`, `CG/m_auto-wncd-lb.html` |
| `wlsd-3c-slow-pages-at-one-site` | **Error corrected.** The right option said that a segment accepts only small packets. Note 226071 gives another usual cause for a PMTU that drops to 576: path MTU keepalives missed between the peers. Right option and explanation rewritten, same letter | `SD/226071-understand-traffic-flow-in-foreign.html` (second part) |
| `wlsd-3c-encryption-half-changed` | The sentence "the data path is disabled" is written for a 9800 with an AireOS controller. The explanation now uses the general one: a mismatch is a common cause of failure. Reference changed | `SD/213913-building-mobility-tunnels-on-catalyst-98.html` |
| `wlsd-3c-sheet-with-two-faults` | Same correction, reference changed | `SD/213913-building-mobility-tunnels-on-catalyst-98.html` |
| `wlsd-3c-entries-to-encrypt` | Same correction, in the explanation of option a | `SD/213913-building-mobility-tunnels-on-catalyst-98.html`, `BP` |
| `wlsd-3c-dd-observation-to-conclusion` | Reference to the roaming primer, which gives the roles after a roam (Local, or Anchor and Foreign) | `PRI` |
| `wlsd-3c-wrong-device-in-the-test` | Same reference change | `PRI` |
| `wlsd-3d-old-advice-one-tag` | Wrong option a: load value 1,000 instead of 1,400 (the command accepts 1 to 1000) | `BP` |
| `wlsd-3d-arena-equal-tags`, `-equal-tags-unequal-work`, `-small-areas-of-the-stadium`, `-tags-after-automatic-balancing`, `-ten-schools-own-accounts`, `-vendor-access-to-laboratory` | Full title of the reference ("… Large Public Networks - Cisco") | `SD/222000-design-guide-cx-wireless-for-large-pub.html` |

## Doubts of the Q- reports settled without a change

- `compare-two-sheets`: same keepalive interval on both sides, default values advised (`CG/m_vewlc_mobility.html`).
- `handshake-refused`, `dd-evidence-to-cause`: failed DTLS handshake, "Data path is UP but Control path remains DOWN", check of the certificate and trustpoint (`SD/213913-…`).
- `certificate-for-three-controllers`, `entries-with-a-hash`: RSA only; hash for a 9800-CL, not for an appliance (`CG/m_vewlc_mobility.html`).
- NAT questions: static one-to-one, no PAT, no IPv6 translation, unique private and public addresses (`SD/221707-configure-9800-wireless-lan-controller-m.html`).
- `unbalanced-but-quiet`, `three-separate-buildings`, `campus-and-many-branches`, `thirty-shops-one-tag`: rules found again in `BP`.
- `average-that-hides-a-problem`: protection levels at 80, 85 and 89 % (`SD/221965-…`).
- `clinic-changes-to-flexconnect`, `six-sites-to-review`: 300 access points and 3,000 clients with PMK propagation, off by default; no key sent with the default site tag (`CG/m-sniffer-cg.html`).
- `hall-cut-between-two-tags`: only inside one named site tag (`CG/m_client_load_balance_ewlc.html`).

## Pairs

- Across the halves, left as they are; the decisions differ: `dd-observation-to-conclusion` / `3a-role-read-two-client-roles`, `3b-acceptance-walk-foreign-role`; `move-the-busy-border` / `3a-grp-place-the-border`, `3b-hospital-areas-two-controllers` (closest group: capacity against crossings; here the VLAN rule also decides); `only-the-new-building` / `3a-grp-three-things-to-align`; `clinic-changes-to-flexconnect` / `3b-plant-of-240-access-points`; `calls-cut-at-the-bridge` / `3b-borders-on-the-courier-route`; `dd-observation-to-tag-flaw` / `3b-dd-symptom-to-origin` (one common pair).
- `3b-leased-line-tunnel-share` and `3b-every-second-access-point`, named in the notes, aren't in the bank.
- Inside this half, kept: `audit-of-controller-messages` / `readable-on-the-rented-line` (same default, one asks for the action and the other for the exposure); `warehouse-link-traffic` / `link-load-in-one-direction` (total, one direction); `capture-at-both-ends` / `data-keepalives-one-way-count` (control, data); `equal-tags-unequal-work` / `average-that-hides-a-problem` (correction, reading).
- No pair with batch 4c is named for these two batches.

## Not confirmed / left as is

- `new-management-address`: no page describes a renumbering. The answer follows from the peer entry, which holds the address of the peer.
- `link-load-in-one-direction`, `warehouse-link-traffic`, `facts-to-size-the-link`: sums on the documented path, with the loads in the stem.
- `guests-without-address`: the symptom is in the stem; the page confirms only that DHCP crosses the tunnel.
- `CG/m_config_model.html` and `CG/m_pol_guest_foreign_vewlc.html` weren't read again.
- Title of the primer: one extract gives it without " - Cisco", the search result with it. Left with it.

## Priority for the human review

- `wlsd-3c-slow-pages-at-one-site`: the right answer is new and rests on one Cisco note ("This usually happens when path mtu keepalive messages are missed").
- `wlsd-3d-equal-tags-unequal-work`: "divide the busy tag in three" applies Cisco's rule (similar roam events per process) to the table; it isn't a sentence of Cisco.

## Chapter to complete / correct

- **`36-mobility-data-path`**, section `half-up`, **Low PMTU**: "With a much lower value, a segment on the way accepts only smaller packets, while the tunnel can be `Up` all the same. Ask which link has the small MTU, and test with large packets." Replace the cause: when the PMTU between two peers drops to a low value such as 576, clients lose performance, usually because path MTU keepalives are missed between the peers; 1385 is the maximum, and larger packets are fragmented. This goes further than the addition asked for by Q-wlsd-3c. Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/226071-understand-traffic-flow-in-foreign.html
- **`36-mobility-data-path`**, same section, "On a mismatch, the data path is disabled", and **`35-mobility-control-path`**, section `encryption-choice`, "the data path stays down while the control path can be up": the guide writes this for a 9800 with an AireOS controller. For two 9800, the sources say "it has to be done on both sides" and name the mismatch as a common cause of failure. Sources: `CG/m_vewlc_mobility.html`, `SD/213913-…`, `BP`.
- **`35-mobility-control-path`**, "Both paths use the **wireless management interfaces** of the two controllers.": confirmed by `CG/m_config-wmi.html`.

## Access and rules

- **Rule slip, once**: two WebFetch calls on www.cisco.com (second reading of `CG/m_vewlc_mobility.html`, first part of note 226071) went out in the same message. Every other www.cisco.com WebFetch was alone. No curl on that site.
- No refusal. No instruction addressed to an AI seen. No git command, no sub-agent, no page saved in the repository. `lib/vendors.ts` not changed.
