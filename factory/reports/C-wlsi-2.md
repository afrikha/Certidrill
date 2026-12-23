# C-wlsi-2 — course chapters 14, 15, 21 and 22 (300-120 WLSI v1.2), English only

Date: 2026-12-23. Files in `content/wlsi/course/chapters/`:

| Chapter | Objective | Words (`wc -w`) |
|---|---|---|
| `14-officeextend.en.md` | 1.3.1 | 2089 |
| `15-vlan-central-switching-flex-acl.en.md` | 1.2.3 | 2150 |
| `21-qos-wired-wireless-mapping.en.md` | 2.1.1 | 2151 |
| `22-client-qos.en.md` | 2.2.1 | 2031 |

Check: `check-cert.ts wlsi` with the four ids → referential OK, 0 problems in these chapters.

## Sources read (2026-12-23)

`www.cisco.com` was read with WebFetch, which returns extracts and paraphrases: **check the wording and the tables on the page before quoting**. `CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; `TR/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/`.

- `CG/m-sniffer-cg.html` (FlexConnect, VLAN-based central switching, OfficeExtend). The tool cut the end of the page: the last steps of OfficeExtend split tunneling were read in the 17.9 guide, `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-9/config-guide/b_wl_17_9_cg/m_cisco-oeap-split-tunnel.html`.
- `CG/m_wireless_qos_cg_vewlc1_from_17_3_1_onwards.html` (three questions), `CG/m_wireless_autoqos_cg_vewlc.html`, `CG/m_dACL.html`, `CG/m_conf_ipv4_acl_ewlc.html`
- `TR/cat-9800-flexconnect-branch-deployment-guide-og.html` (first 100,000 characters), `TR/c9800-best-practices.html` (from character 100,000 to the end)
- `SD/215967-…` (OfficeExtend with split tunneling), `SD/213945-…` (FlexConnect), `SD/221906-…` and `SD/222241-…` (wireless QoS), `SD/215441-…` (rate limits)
- `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/26-1/configuration-guide/wl-26-1-cg/g_wireless_qos/information-bdrl.html` (26.x, comparison only)
- RFC 8325 (Figures 1 and 2 read in the text), RFC 9956 (section 7.3 searched).

## Doubts (no question may depend on them without the fact in the stem)

1. **Which DSCP to UP map does the 9800 use by default?** The best practices guide prints an RFC 8325 table. The 17.18 QoS chapter prints blocks of eight (Table 4) with exceptions (Table 5), beside the custom map commands that "apply only to Hotspot 2.0". They differ for AF1x and AF41. Chapter 21 shows both. **Always put the table in the exhibit.** Exceptions in the extract of Table 5: 0→0; 2, 4, 6→1; 10, 12, 14→2; 18, 20, 22→3; 26→4; 34→5; 46→6; 48, 56→7. So 36 and 38 follow their block (UP 4): recomputed, not printed on the page.
2. **The best practices table isn't exactly RFC 8325**, in the extract: CS4 → UP 5 (RFC: 4), CS6 and CS7 → UP 0 only (RFC: 7 or 0). Chapter 21 uses the RFC values and doesn't give CS4. No question on CS4, CS6 or CS7.
3. **Upstream trust by default.** The 17.18 guide, the best practices and note 222241 say that DSCP is trusted since 17.4 (17.4.1); note 221906 says that UP is trusted by default. The chapter follows the first three. State the setting in the stem.
4. **Note "the DSCP value is 18"** beside `trust-dscp-upstream` in the QoS chapter: not understandable, left out.
5. **Ceiling of Silver**: 0 in note 222241, 22 in search extracts of the older guides (not opened: the 17.6 address returned an index). The 17.18 chapter and the best practices give no figure in the extracts. Safe: Platinum 46, Gold 34, Bronze 8. No question on the Silver number.
6. **What happens to a packet above the ceiling**: lowered to the ceiling (notes) or put in the default class and marked best effort (best practices). No question on the resulting value.
7. **Auto QoS `fastlane`**: the 17.18 table gives no client policy and no SSID policy; the best practices guide speaks of a client policy set to Platinum. No question on the policy that it places; EDCA is certain. The name of the `guest` input policy also differs between the guide and note 222241.
8. **`match access-group` for wireless targets**: refused by the 17.18 guide, used in notes 215441 and 222241 (local mode). Certain: not supported by FlexConnect access points for locally switched traffic.
9. **Per-client limit with local switching**: 17.18 says both "per flow, not per client" (general rule) and "per client with the default class only", through AAA override from 17.5; note 215441 gives 17.6 for Wave 2 and 11ax access points. Safe: default class alone = per client, another class = per flow. No question on the release.
10. **Unit of `police`**: bits per second in the guide; note 222241 comments a CLI value as kbps. Follow the guide.
11. **Link encryption of OfficeExtend**: a `no oeap link-encryption` form exists in the guide; note 215967 (17.3.1) says that it can't be disabled. No question on disabling it.
12. **Entries in an OfficeExtend split ACL**: 128 in the OfficeExtend section, 64 for local switching in the ACL chapter. The first figure isn't in chapter 14. No question on the number for a split ACL.
13. **Central association**: the OfficeExtend split tunnel procedure has `no central association` with a centrally switched WLAN; chapter 11 says that both settings go together. Chapter 14 gives the line as part of the procedure. No question on it. (The 17.9 page also prints these two commands under a flex profile prompt; the 17.18 guide shows `flex split-mac-acl` in the policy profile, and the chapter follows it.)
14. **VLAN returned but missing on the access point, without VLAN-based central switching**: "the client passes no traffic" (17.18) or "excluded" (branch guide). The chapter says "no service".
15. **dACL**: "only with local mode access points" (17.18) or "supported for central switching" (branch guide). Certain: not with FlexConnect local switching.
16. **Order between a client ACL, a WLAN ACL and a VLAN ACL** on an access point: not documented in the pages read. No question combining them.

## Exhibits

`show split-tunnel …`, `show wireless client … detail` and `show policy-map` (access point) follow the layout of Cisco's pages with invented values. The capture tables of chapter 21 are invented, consistent with RFC 8325 and with both maps of doubt 1 (DSCP 8 → UP 1).

## Access and rules

- **Rule slips, twice**: a `www.cisco.com` WebFetch went in the same message as a local shell command (`sleep 0`, third read of `m-sniffer-cg.html`), and another (`m_dACL.html`) in the same message as a WebSearch. Every other one was alone. No `curl` on that site.
- One fetch (note 222241) was interrupted with the session and sent again.
- No refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, `course.yaml` not edited. The RFC texts are in the private scratch folder only.

## Chapter to complete / correct

None in these chapters. For the profile `factory/profiles/wlsi.md`: "9800 map vs RFC 8325" is only partly true, since the best practices guide presents the RFC 8325 table as the one used (doubt 1).
