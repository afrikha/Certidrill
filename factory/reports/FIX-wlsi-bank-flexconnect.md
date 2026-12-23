# FIX-wlsi-bank-flexconnect — correction pass, WLSI question bank, domain `flexconnect`

Date: 2026-12-23. Scope: `content/wlsi/questions/flexconnect/` (102 files, reports Q-wlsi-1a and Q-wlsi-1b). 80 files changed: 13 in their content, 67 in a reference title only. None created or deleted. Ids, objectives, types, difficulty and the letter of every answer are unchanged, and every question stays `draft`.

Checks: `CERT=wlsi npx tsx factory/validate.ts --prefix wlsi-1` → 102 files, 0 problem(s). `npm run -s content:validate -- --cert wlsi` → 681 question files, 0 problem(s), 0 warning(s); the 18 quiz problems that it lists are quizzes of other chapters, not written yet. The right answer is the only longest option in 17 of 74 `single` questions.

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; `TR/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/`; N+1 = `https://www.cisco.com/c/dam/en/us/td/docs/wireless/controller/9800/17-4/deployment-guide/c9800-n-plus-1-high-availability-wp.pdf`; RW = `https://www.cisco.com/c/dam/en/us/td/docs/wireless/controller/9800/17-3/deployment-guide/remote-workforce-solution-wireless.pdf`.

## Changed files

Content changed:

- `wlsi-1a-access-points-stay-on-backup`: the form `no capwap fallback` isn't on a page read, so the exhibit now shows the setting *Enable Fallback*. The stem says that the controllers are named on each access point (role of the join profile in fallback disputed). `capwap fallback` is in the paper. N+1
- `wlsi-1a-third-radius-server-in-group`: the stem now says that the standalone access points use the server group of the flex profile. The limit of two servers is confirmed. `TR/cat-9800-flexconnect-branch-deployment-guide-og.html`
- `wlsi-1a-identical-shops-ip-theft`: the explanation now gives the documented rule (one site tag per site with overlapping addresses); reference replaced. `TR/cat-9800-flexconnect-branch-deployment-guide-og.html`
- `wlsi-1a-dhcp-status-central`: the four `FlexConnect` lines of the exhibit were found on the page now cited, instead of note 213921, which doesn't show them. `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/config-guide/newconfigmodel/b_catalyst-9800-configuration-model/m_validating_configuration.html`
- `wlsi-1b-finish-wired-phone`: wrong syntax in the exhibit, now `ap remote-lan-policy policy-name HOME-WIRED-POL`. `CG/m_configuring_remote_lans.html`
- `wlsi-1b-bench-works-home-fails`: `public-ip` wasn't found on a page read; the exhibit now says "NAT address". RW
- `wlsi-1b-requirements-out-of-limits`: the limit is ten URLs in a list that contains wildcard URLs, not ten wildcard URLs. The answer doesn't change. `CG/m-sniffer-cg.html`, `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-9/config-guide/b_wl_17_9_cg/m_cisco-oeap-split-tunnel.html`
- `wlsi-1b-window-size-not-active`: explanation corrected (3 to 20, up to 10 advised, back to 1 after the upgrade). `SD/223125-understand-access-point-image-upgrades.html`
- `wlsi-1b-one-tag-two-buildings`: the stem now says that the other access points copy the image from the one in East, which was a deduction. "Physically co-located" is confirmed. `CG/m_eff_image_upgrade_ewlc.html`
- `wlsi-1b-three-policy-settings`: the exhibit had central switching with central association disabled, a pair that Cisco excludes; the stem now says that a colleague has started the change. `SD/213921-flexconnect-configuration-with-central-a.html`
- `wlsi-1b-acl-too-long-after-local`: 256 is now "the maximum of the guide" (some controllers are listed at 128); 64 and 96 are confirmed. `CG/m_conf_ipv4_acl_ewlc.html`
- `wlsi-1b-https-download-falls-back`: the explanation of option d no longer rests on an undocumented effect of `ip http secure-server`. `CG/m_eff_image_upgrade_ewlc.html`
- `wlsi-1b-unused-vlan-carries-acl`: the answer rested on a scenario deduced from two facts and repeated the result of `wlsi-1b-missing-acl-two-sites` (site A). The symptom is now in the stem, and the question asks for the correction (`acl-policy`). `TR/cat-9800-flexconnect-branch-deployment-guide-og.html`, `CG/m-sniffer-cg.html`

Full page title only (the 13 files above were completed too, where needed); the URLs are those of the corrected titles:

- `wlsi-1a-assistant-default-site-tag`: `CG/m-sniffer-cg.html`, `TR/c9800-best-practices.html`
- `wlsi-1a-cable-cut-radio-still-on`: `CG/m-sniffer-cg.html`
- `wlsi-1a-change-during-the-outage`: `CG/m-sniffer-cg.html`
- `wlsi-1a-client-limit-ignored`: `CG/m-sniffer-cg.html`
- `wlsi-1a-count-tags-and-flex-profiles`: `TR/c9800-best-practices.html`, `SD/213945-understand-flexconnect-on-9800-wireless.html`
- `wlsi-1a-dd-outage-clients`: `CG/m-sniffer-cg.html`
- `wlsi-1a-dd-roam-fast-or-full`: `https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/cat9800-ser-primer-enterprise-wlan-guide.html`, `TR/c9800-best-practices.html`
- `wlsi-1a-dd-split-acl-paths`: `CG/m-sniffer-cg.html`, `SD/215967-9800-with-flexconnect-oeap-with-split-tu.html`
- `wlsi-1a-dd-wlan-to-combination`: `CG/m-sniffer-cg.html`
- `wlsi-1a-devices-without-split-tunnel`: `CG/m-sniffer-cg.html`, `TR/c9800-best-practices.html`
- `wlsi-1a-find-the-odd-access-point`: `TR/c9800-best-practices.html`, `https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/cat9800-ser-primer-enterprise-wlan-guide.html`
- `wlsi-1a-high-scale-mode-which-site`: `CG/m-sniffer-cg.html`
- `wlsi-1a-kiosks-one-address-per-ap`: `CG/m-sniffer-cg.html`
- `wlsi-1a-name-of-the-state`: `CG/m-sniffer-cg.html`
- `wlsi-1a-needs-that-exclude-local-auth`: `CG/m-sniffer-cg.html`
- `wlsi-1a-object-that-replaces-group`: `https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/cat9800-ser-primer-enterprise-wlan-guide.html`, `TR/c9800-best-practices.html`
- `wlsi-1a-one-tag-for-three-branches`: `TR/c9800-best-practices.html`, `CG/m-sniffer-cg.html`
- `wlsi-1a-one-vlan-name-three-numbers`: `SD/213945-understand-flexconnect-on-9800-wireless.html`, `TR/c9800-best-practices.html`
- `wlsi-1a-order-standalone-recovery`: `CG/m-sniffer-cg.html`
- `wlsi-1a-policy-profile-for-split-tunnel`: `CG/m-sniffer-cg.html`
- `wlsi-1a-port-left-in-access-mode`: `SD/213945-understand-flexconnect-on-9800-wireless.html`
- `wlsi-1a-printer-sees-ap-address`: `SD/215967-9800-with-flexconnect-oeap-with-split-tu.html`, `CG/m-sniffer-cg.html`
- `wlsi-1a-printing-during-wan-failure`: `CG/m-sniffer-cg.html`
- `wlsi-1a-quarantine-without-effect`: `CG/m-sniffer-cg.html`
- `wlsi-1a-relay-ignored-local-switching`: `SD/213945-understand-flexconnect-on-9800-wireless.html`
- `wlsi-1a-roaming-lost-after-conversion`: `TR/c9800-best-practices.html`, `https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/cat9800-ser-primer-enterprise-wlan-guide.html`
- `wlsi-1a-role-of-native-vlan`: `TR/c9800-best-practices.html`
- `wlsi-1a-same-ssid-two-paths-by-site`: `TR/c9800-best-practices.html`
- `wlsi-1a-silent-after-fast-roam`: `SD/213945-understand-flexconnect-on-9800-wireless.html`, `TR/c9800-best-practices.html`
- `wlsi-1a-split-acl-not-on-ap`: `CG/m-sniffer-cg.html`, `SD/215967-9800-with-flexconnect-oeap-with-split-tu.html`
- `wlsi-1a-split-acl-wildcard`: `CG/m-sniffer-cg.html`, `SD/215967-9800-with-flexconnect-oeap-with-split-tu.html`
- `wlsi-1a-staff-id-central-files-local`: `CG/m-sniffer-cg.html`
- `wlsi-1a-standalone-during-backup`: `CG/m-sniffer-cg.html`
- `wlsi-1a-three-settings-to-local`: `TR/c9800-best-practices.html`
- `wlsi-1a-warehouse-240-access-points`: `CG/m-sniffer-cg.html`, `https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/cat9800-ser-primer-enterprise-wlan-guide.html`
- `wlsi-1a-what-crosses-the-wan`: `CG/m-sniffer-cg.html`
- `wlsi-1a-wrong-mac-in-tag`: `CG/m-sniffer-cg.html`
- `wlsi-1b-activate-now-or-wait`: `CG/m_predwnld_image_ap_ewlc.html`
- `wlsi-1b-changes-on-the-local-page`: `CG/m-sniffer-cg.html`
- `wlsi-1b-command-without-site-tag`: `CG/m_eff_image_upgrade_ewlc.html`
- `wlsi-1b-count-wan-downloads`: `CG/m_eff_image_upgrade_ewlc.html`
- `wlsi-1b-counters-show-all-local`: `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-9/config-guide/b_wl_17_9_cg/m_cisco-oeap-split-tunnel.html`
- `wlsi-1b-dd-acl-where-applied`: `CG/m-sniffer-cg.html`
- `wlsi-1b-dd-image-method-for-site`: `CG/m_predwnld_image_ap_ewlc.html`
- `wlsi-1b-dns-answers-dropped`: `SD/213945-understand-flexconnect-on-9800-wireless.html`, `CG/m_conf_ipv4_acl_ewlc.html`
- `wlsi-1b-dns-through-the-company`: `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-9/config-guide/b_wl_17_9_cg/m_cisco-oeap-split-tunnel.html`
- `wlsi-1b-effects-of-no-local-access`: `CG/m-sniffer-cg.html`
- `wlsi-1b-erase-only-personal-ssid`: `CG/m-sniffer-cg.html`
- `wlsi-1b-filter-reused-as-split-list`: `CG/m-sniffer-cg.html`
- `wlsi-1b-from-dacl-to-named-acl`: `CG/m_dACL.html`
- `wlsi-1b-internet-line-or-wifi`: `CG/m-sniffer-cg.html`
- `wlsi-1b-joined-but-not-oeap`: `SD/215967-9800-with-flexconnect-oeap-with-split-tu.html`, `CG/m-sniffer-cg.html`
- `wlsi-1b-new-wlan-makes-vlan-local`: `CG/m-sniffer-cg.html`
- `wlsi-1b-one-url-must-be-central`: `CG/m-sniffer-cg.html`, `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-9/config-guide/b_wl_17_9_cg/m_cisco-oeap-split-tunnel.html`
- `wlsi-1b-order-efficient-upgrade`: `CG/m_predwnld_image_ap_ewlc.html`
- `wlsi-1b-order-prepare-home-aps`: `CG/m-sniffer-cg.html`
- `wlsi-1b-predownload-with-default-tag`: `CG/m_eff_image_upgrade_ewlc.html`
- `wlsi-1b-rogue-detection-some-homes`: `CG/m-sniffer-cg.html`
- `wlsi-1b-same-ssid-visitors-to-head-office`: `CG/m-sniffer-cg.html`
- `wlsi-1b-three-conditions-efficient`: `CG/m_eff_image_upgrade_ewlc.html`
- `wlsi-1b-two-defaults-on`: `CG/m-sniffer-cg.html`
- `wlsi-1b-url-list-name`: `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-9/config-guide/b_wl_17_9_cg/m_cisco-oeap-split-tunnel.html`, `CG/m-sniffer-cg.html`
- `wlsi-1b-vlan-on-both-made-central`: `CG/m-sniffer-cg.html`
- `wlsi-1b-where-to-enable`: `CG/m-sniffer-cg.html`
- `wlsi-1b-where-to-prove-acl-arrived`: `SD/213945-understand-flexconnect-on-9800-wireless.html`
- `wlsi-1b-which-place-needs-oeap`: `CG/m-sniffer-cg.html`
- `wlsi-1b-which-wlan-can-use-vlan-central`: `CG/m-sniffer-cg.html`

## Doubts of the reports, settled without a change

- `1a-order-standalone-recovery`: gateway checked with ARP, five discovery attempts, three DHCP attempts, static address and reboot: confirmed on `CG/m-sniffer-cg.html`.
- `1a-client-limit-ignored`, `1a-session-timer-during-outage`, `1a-difference-that-breaks-survival`: the three sentences are in the branch guide.
- `1a-devices-without-split-tunnel`: static addresses (best practices), remote LAN and option 6 (17.18 guide) confirmed.
- `1a-method-for-handhelds-local-auth`, `1a-sticky-key-caching-terminals`, `1a-new-phone-slow-in-standalone`: the table of the roaming primer was reread and agrees.
- `1a-ft-over-ds-during-outage`: over the DS enabled by default, `no security ft over-the-ds` and the recommendation for FlexConnect confirmed.
- `1b-url-list-name`, `1b-one-url-must-be-central`: same name for the list and the ACL, one action for the whole list, IP ACL as the default action: confirmed.
- `1b-join-refused-both-policies`, `1b-reused-ap-ignores-pnp`, `1b-dns-through-the-company`: reread in the text of the 17.3 guide: confirmed.
- `1b-new-wlan-makes-vlan-local`, `1b-which-wlan-can-use-vlan-central`: restrictions confirmed in the 17.18 guide.
- Close pairs compared, different decisions, kept: `1a-one-tag-for-three-branches` and `1b-one-tag-two-buildings`; `1a-dd-split-acl-paths`, `1a-split-acl-wildcard`, `1b-filter-reused-as-split-list` and `1b-dns-through-the-company`; `1b-command-without-site-tag` and `1b-predownload-with-default-tag`; `1b-https-download-falls-back` and `wlsi-8b-subnets-for-the-web-list`; the WLCOR pairs named in Q-wlsi-1a.
- Site tag counts, split ACL wildcards, WAN downloads (2 + 1 + 3 = 6 of 35) and session end times were recomputed: no error.

## Not confirmed / left as is

- Return to connected mode: the 17.18 guide says in one passage that all clients are disassociated and a new configuration is applied; the branch guide keeps the locally switched clients when the configuration is identical. The stems always say whether it is.
- Titles: the ending "[Cisco Catalyst 9800 Series Wireless Controllers] - Cisco" was seen on the pages of fast transition, IPv4 ACLs, dACL and OfficeExtend split tunneling (17.9). For the other chapters of the guide, it follows the same model and the titles already corrected in WLCOR.
- *Tunnel* and *NAT* counters (`1b-counters-show-all-local`): not defined on the page; the stem defines them.
- The effect of different names for the URL list and the ACL isn't described; the stem of `1b-url-list-name` gives the symptom.
- `m_dot11r.html` and `m_config_model.html` weren't opened again.

## Priority for the human review

- `wlsi-1a-third-radius-server-in-group`: no page shows central authentication and `local-auth radius-server-group` in one configuration; the stem now gives the rule.
- `wlsi-1a-session-timer-during-outage`, `wlsi-1a-order-failover-and-return`, `wlsi-1a-change-during-the-outage`: they follow the branch guide, against one general sentence of the 17.18 guide (see above).
- `wlsi-1b-join-refused-both-policies`, `wlsi-1b-reused-ap-ignores-pnp`: the only source is the 17.3 guide (2020).
- `wlsi-1b-unused-vlan-carries-acl`: rewritten in this pass.

## Chapter to complete / correct

- Chapter 12, "Fast roaming inside a site tag", table line "802.11r over the air | Yes | Yes | Yes, until the session expires", and key point "Local authentication or standalone mode: 802.11r over the air only.": the 17.18 guide says "In Cisco Wave 2 APs, local switching local authentication with 802.11r is not supported." Add this restriction; the primer has no such limit in its table. Source: `CG/m_fast_transition_ewlc.html`
- Chapter 12, "HTTPS instead of CAPWAP": the page says that port 8443 is also used for client debug bundles and spectral recordings, and stays open when the efficient download is disabled. The copies between access points use TFTP, as the chapter says. Source: `CG/m_eff_image_upgrade_ewlc.html`
- Chapter 12, addition on `capwap window size` (requested in Q-wlsi-1b): add that Cisco advises up to 10 during the upgrade, then a return to 1. Source: `SD/223125-understand-access-point-image-upgrades.html`
- Chapter 13, "Naming the primary and the backup controller": `capwap fallback` and its default are confirmed. Source: N+1
- Chapter 14, table line "URLs with a wildcard | 10": the page says "If the URL-based ACL contains wildcard URLs, only ten URLs are supported." The 17.18 guide also refuses the wildcards `*` and `.` alone. Sources: the 17.9 page above, `CG/m-sniffer-cg.html`
- Chapter 14: the keyword `public-ip` wasn't found on a page read in this pass; check it on the command reference.
- Chapter 15, "Restrictions": VLAN-based central switching isn't supported in an auto-anchor deployment (confirmed). Source: `CG/m-sniffer-cg.html`

## Rules and access

- **Rule slip, once**: the fetch of `m_predwnld_image_ap_ewlc.html` went in the same message as a local file read. Every other www.cisco.com fetch was alone. No `curl` on that site.
- The two PDFs were not downloaded again: their text, extracted the same day for the quizzes of chapters 11 to 15, was read in the scratch folder.
- WebFetch returns extracts, not full pages. No refusal, no instruction addressed to an AI, no git, no sub-agent.
