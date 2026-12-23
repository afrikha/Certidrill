# C-wlcor-3 — course chapters 23, 24, 31 and 32 (350-101 WLCOR v1.0), English only

Date: 2026-12-23. Files in `content/wlcor/course/chapters/`:

| Chapter | Objectives | Words (`wc -w`) |
|---|---|---|
| `23-channel-width-rrm.en.md` | 2.2.3, 2.3.2 | 2,150 |
| `24-topologies-frame-types.en.md` | 2.3.4, 2.3.5 | 2,120 |
| `31-wireless-architectures.en.md` | 3.1.1, 3.1.2, 3.1.3, 3.1.4 | 2,110 |
| `32-physical-connections.en.md` | 3.2.1 | 2,057 |

Check: `npx tsx factory/check-cert.ts wlcor` with the four ids → referential OK, 0 problem in these chapters.

## Sources read (2026-12-23)

`www.cisco.com` was read with WebFetch, which returns extracts and paraphrases: **check the wording before quoting**. `CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/`; `TD/` = `https://www.cisco.com/c/en/us/td/docs/`; `MW/` = `https://documentation.meraki.com/Wireless/`.

- **23:** `CG/m_rrm_c9800.html`, `CG/m_chd_ewlc.html`, `CG/m_cisco_ap_tri-radio.html` (FRA); `TD/wireless/controller/9800/technical-reference/c9800-best-practices.html` (four overlapping parts); `TD/wireless/controller/technotes/8-8/b_C9800_rrm_dg.html`; RRM white paper, TPC chapter (`TD/wireless/controller/technotes/8-3/b_RRM_White_Paper/b_RRM_White_Paper_chapter_0101.html`, 2016); `https://www.cisco.com/c/en/us/products/collateral/networking/wireless/wifi7-future-of-wireless-dg.html`; `MW/` RRM (Auto RF), RF Profiles, Channel Bonding, Channel Planning, Wi-Fi 7 technical guide.
- **24:** `SD/wireless-mobility/80211/200527-Fundamentals-of-802-11-Wireless-Sniffing.html`; `SD/wireless/catalyst-9800-series-wireless-controllers/220712-configure-and-verify-wi-fi-6e-wlan-layer.html`; `CG/m_wpa3.html`; RFC 5416, RFC 8110; `MW/` 802.11 Association Process, 802.11w, Multi-SSID; Microsoft [MS-PSDP] glossary (BSS, IBSS). Type/subtype values and To DS / From DS: Wireshark source files `packet-ieee80211.h` and `.c` (gitlab.com, read for checking; not an accepted reference host).
- **31:** `CG/m_software_defined_access_wireless.html`, `CG/m_mesh_ewlc.html`; `TD/solutions/CVD/Campus/cisco-sda-design-guide.html` (first 200,000 characters); FlexConnect branch deployment guide (`TD/wireless/controller/9800/technical-reference/cat-9800-flexconnect-branch-deployment-guide-og.html`); `SD/…/213945-understand-flexconnect-on-9800-wireless.html`; RFC 5416 (split MAC table); `MW/` Campus Gateway design and deployment guides, Migration of a 9800 deployment, Mesh Deployment Guide, Wireless Mesh Networking, SSID Modes, Cloud Monitoring; Meraki "Behavior during Connection Loss".
- **32:** `CG/m_lacp_pagp.html`, `CG/m_vewlc_high_availability.html`, best practices; AP power reference (`SD/wireless/catalyst-9100-access-points/215467-…`); Catalyst 9300 hardware guide (`TD/switches/lan/catalyst9300/hardware/install/b_c9300_hig/b_c9300_hig_chapter_01001.html`); `MW/` VLAN Tagging, Management VLANs, Low Power Mode, Power Settings, Link Aggregation.

Long pages were read in part. Seen only in a search extract: the ESS and distribution system definitions of a Cisco e-learning page.

## Doubts (question writers: don't rest a question on these)

1. **Recommended width in 5 GHz.** 9800 best practices: 40 MHz is a safe choice, 20 MHz in high density. Meraki RRM page: 40 MHz default in the US. Meraki RF Profiles page: 20 MHz for most enterprise deployments. A question must give the number of access points and channels, never "the recommended width".
2. **Number of 5 GHz channels in the US.** The chapter counts 36 to 165 (25 channels). The Meraki RRM page says 28, without a list. State the channels in the stem.
3. **TPC formula.** It comes from the 2016 white paper (AireOS controllers). The 9800 uses TPCv1 with the same −70 dBm default, but no 9800 page read gives the formula. The white paper also has a hysteresis (6 dB to lower, 3 dB to raise), left out of the chapter: the real level can stay above the computed one. A question must give the formula and ask for the *ideal* power, not the final level.
4. **RRM CLI.** The 17.18 page prints `WIDTH_200MHz` for 6 GHz, probably a typing error for 20: don't use it. DCA sensitivity values (5, 15, 30 dB) are taken from the page without a band table; the chapter labels them "5 GHz".
5. **U-NII-2C in the DCA list.** The best practices guide says that these channels are off by default. Not stated in the chapter.
6. **Function of the RF group leader for DBS and FRA.** DBS is described as part of DCA. No 9800 page read says in detail what a redundant radio becomes in each model: no question on it.
7. **Event-driven RRM** is "not on by default" (best practices). The CG page only gives its sensitivity default (medium).
8. **RP link.** Best practices: back to back or through a switch. HA chapter 17.18, in the extract: "using switches". The chapter doesn't prefer one.
9. **802.3bt and UPOE.** Meraki says up to 100 W for 802.3bt; Cisco's AP power note says 90 W, and calls 90 W "UPoE+ / PoE++". The chapter gives types 3 and 4 (60 and 90 W). No question on the difference between names. What a model turns off at 30 W varies: the stem must say it.
10. **LACP on the 9800 and `on` mode.** The 17.18 page says to configure LACP on the uplink switch with LAG `on` mode: contradictory. The chapter keeps the standard rule (`on` only with `on`).
11. **Campus Gateway limits.** Two Meraki pages disagree (5,000 or 12,000 access points; tunneling across dashboard networks allowed or not). No figure in the chapter, except the "about 300 access points" advice.
12. **Loss of the Meraki cloud.** Wi-Fi 6 and later access points reboot after 8 hours without contact (MR 28.1 and later). The chapter says "for an hour". Don't write "never affected".
13. **Mesh on the 9800.** The guide's "link SNR 25 dBm" is a unit error. A MAP that is joined by cable: the effect of the wrong role wasn't checked.
14. **FlexConnect in standalone mode.** The 17.18 chapter wasn't found (404). Details per security type belong to chapter 44.
15. **Noise +3 dB for each doubling** is physics, recomputed; no Cisco page was cited for it.

Exhibits: the frame list (24) and the `show power inline` summary (32) are invented values in Cisco's layout. No `show ap dot11 5ghz summary` output is shown: its columns change with the release. Channel counts, SNR, TPC, BSSID, mesh and PoE figures were recomputed.

## Access

- **Two slips:** two `www.cisco.com` WebFetches went out with a local shell command in the same message (the RRM white paper, with a command that listed and converted saved Meraki pages; and `CG/m_chd_ewlc.html`, with a local read of a saved Meraki page). All the others were alone. No `curl` on that site.
- 404: two guessed URLs (WPA3 deployment guide, 17.18 FlexConnect chapter). Three older guide URLs (17.1, 17.3, 17.7) return only the index of guides.
- No refusal, and no instruction addressed to an AI was seen. No git, no sub-agent, no page saved in the repository. `course.yaml` not edited.

## Chapter to complete / correct

None known.
