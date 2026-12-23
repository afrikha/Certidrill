# C-wlsi-1 — COURSE, WLSI (300-120 v1.2), English only (2026-12-23)

Files written in `content/wlsi/course/chapters/`: `00-getting-started.en.md`, `11-switching-operating-modes.en.md` (1.1.1), `12-site-tags-roaming-image-upgrade.en.md` (1.2.1, 1.2.4), `13-fault-tolerance-split-tunneling.en.md` (1.2.2). Each is under 2,200 words (`wc -w`). `npx tsx factory/check-cert.ts wlsi` with the four chapter ids: 0 problem.

## Rule slip and access

- **Once**, a www.cisco.com fetch (`m-sniffer-cg.html`, third part) went in the same message as a local shell command (`ls`). Every other www.cisco.com fetch was alone in its message. No git command, no sub-agent, no `curl`.
- No page refused access. No instruction addressed to an AI was seen in the extracts.
- The N+1 white paper is a PDF: WebFetch could not read it but saved it outside the repository; its text was extracted with `pdftotext` in the scratch folder.

## Sources (read 2026-12-23)

WebFetch returns extracts, not full pages: check a quote before copying it. `CG/` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/ ; `TR/` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/ ; `SD/` = https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/

| Subject | Page |
|---|---|
| Modes, five WLAN states, standalone, 16 VLANs, split tunnel configuration, `fallback-radio-shut`, `ip overlap`, `pmk propagate` | `CG/m-sniffer-cg.html` |
| Same subjects in 17.9, with the VLAN-based central switching commands (`no central dhcp`) and the `Efficient Image Upgrade` line of `show wireless profile flex detailed` | https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-9/config-guide/b_wl_17_9_cg/m_vewlc_flex_connect.html |
| WAN figures, key distribution, fault tolerance, choice of the primary access point, two RADIUS servers in standalone mode | `TR/cat-9800-flexconnect-branch-deployment-guide-og.html` |
| VLAN name or number, native VLAN, central association, site tag rules, DHCP required, static addresses with split tunneling | `TR/c9800-best-practices.html` (characters 0–100,000 and from 225,000; the middle was not read) |
| Flex profile VLANs, DHCP relay without effect in local switching | `SD/213945-understand-flexconnect-on-9800-wireless.html` |
| Local authentication, no CoA, association and switching paired | `SD/213921-flexconnect-configuration-with-central-a.html` |
| Split tunnel with translation, `show ip access-lists` on the access point, `no central association` | `SD/215967-9800-with-flexconnect-oeap-with-split-tu.html` |
| Efficient image upgrade, out-of-band download | `CG/m_eff_image_upgrade_ewlc.html` |
| 802.11r with FlexConnect, `show wireless pmk-cache`, mobility history | `CG/m_dot11r.html` |
| Table of roaming methods | https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/cat9800-ser-primer-enterprise-wlan-guide.html |
| Tags, DTLS reset | `CG/m_config_model.html`; 17.9 page of the same name (join profile controllers and fallback) |
| Four `FlexConnect` lines of the client detail (sample of a remote LAN) | https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/config-guide/newconfigmodel/b_catalyst-9800-configuration-model/m_validating_configuration.html |
| Tags kept on a backup controller, `write tag-config`, `capwap fallback`, `capwap backup` | https://www.cisco.com/c/dam/en/us/td/docs/wireless/controller/9800/17-4/deployment-guide/c9800-n-plus-1-high-availability-wp.pdf |

- Chapter 00 rests on R-cisco-29 and A-wlsi (not reread), and on the architect's facts for the pairs that belong to other chapters.
- `install add`, `install activate` and `install commit`: seen in search extracts of Cisco upgrade pages and in WLCOR chapter 61; no upgrade page was opened for this task.
- Addresses, names, the 80 MB image size and the exhibit values are invented. `show ap tag summary` is shortened: the real output has more columns.

## Doubts (no question may depend on them)

1. **Local mode to FlexConnect: reboot or not?** `CG/m-sniffer-cg.html` and the best practices guide say no reboot (the latter: a CAPWAP restart of less than 30 seconds). Note 213945 says that the access point reboots. The chapters say only that it leaves and joins again.
2. **VLAN given by number in the policy profile**: the best practices guide says that the number is pushed to the access points, and also that a VLAN of the policy profile must be in the flex profile or the WLAN isn't broadcast. Note 213921 gives another symptom for a missing name (clients can't connect). Safe: declare the VLAN in the flex profile. Don't ask for the symptom.
3. **Fallback and the join profile**: the 17.9 guide says that the primary and secondary controllers of the AP join profile aren't used for fallback; the N+1 white paper presents them together with *Enable Fallback*. Safe: primary named on the access point, fallback enabled.
4. **Key distribution**: the branch guide requires the same site tag **and** policy tag; the other pages mention the site tag only. A question must give access points the same policy tag.
5. **CCKM in standalone mode**: the primer's table says no, its text says that roaming with a cached key works. No question.
6. **802.11r with local authentication**: a line of `CG/m_dot11r.html` says "This is supported only when clients join the standalone mode AP"; the primer says yes in connected mode too. The chapter follows the primer; no question on this point.
7. **`predownload` in the flex profile**: the guide gives it as a configuration step; the best practices guide says that efficient upgrade is on by default in the flex profile. No question on the default.
8. **Port 8443**: the extract of the efficient upgrade page links it to the controller-to-primary transfer and to the separate out-of-band function. The chapter gives it for out-of-band only.
9. **Lowest MAC address = primary access point**: branch guide only; the 17.18 chapter gives no criterion.
10. **Split tunneling when the controller is lost**: the chapter applies the general rule (centrally switched WLAN goes down). The restriction "no standalone mode" is written for OfficeExtend split tunneling only.
11. **`local-auth radius-server-group` as a backup only** (central authentication kept): the branch guide describes the behavior, and the 17.18 guide the command under local authentication. No page read shows both in one configuration.
12. **Minimum MTU**: 500 bytes in the branch guide, 576 in the 17.18 guide. Not in the chapter.
13. **Default state of the four "central" settings** of a policy profile: no page read states it. A question must show them.
14. **Web authentication in standalone mode**: no statement found in the extracts. No question.
15. **`fallback-radio-shut`**: the delay timer has no value in the extract.

## Notes for the other chapters

- 14: note 215967 has a complete OfficeExtend configuration with split tunneling; its policy profile also uses `flex vlan-central-switching`.
- 15: in standalone mode, a VLAN returned by RADIUS and missing on the access point gives the default VLAN; when the access point is connected again, the client is de-authenticated and switched centrally (branch guide).
- 83: `ip http access-class` must permit the access point subnets for the out-of-band download.
