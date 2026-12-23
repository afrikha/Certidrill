# C-wlcor-4 — course chapters 33, 41, 42 and 43 (350-101 WLCOR v1.0), English only

Date: 2026-12-23. Files in `content/wlcor/course/chapters/`:

| Chapter | Objectives | Words (`wc -w`) |
|---|---|---|
| `33-management-access.en.md` | 3.3.1, 3.3.2, 3.3.3 | 2,184 |
| `41-initial-setup-controller.en.md` | 4.1.1 | 2,153 |
| `42-initial-setup-dashboard.en.md` | 4.1.1 | 2,176 |
| `43-ap-discovery-join.en.md` | 4.2.1 | 2,122 |

All are under the 2,200 limit, but 33, 41 and 42 are above the 2,150 target: a correction pass must cut before it adds.

Checks: `check-cert.ts wlcor` with the four ids → referential OK, 0 problems in these chapters (61 in the others, not written yet). `content:validate --course --chapters …` → 0 problems.

## Sources read (2026-12-23)

`www.cisco.com` was read with WebFetch, which returns extracts and paraphrases, not the raw page: **check the wording before quoting**. `CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/`; `TD/` = `https://www.cisco.com/c/en/us/td/docs/wireless/`.

- `CG/m_config-wmi.html`, `CG/m_config_model.html` (two parts), `CG/m_countries_and_regulations.html`, `CG/m_web_admin_settings.html`
- `TD/controller/9800/technical-reference/c9800-best-practices.html` (first 198,000 characters of 324,861), `…/c9800-cl-dg.html` (first 100,000)
- `TD/controller/9800/9800-m/installation-guide/b-wlc-ig-9800-m/power-up-and-initial-configuration.html` (setup wizard)
- `TD/controller/9800/config-guide/newconfigmodel/b_catalyst-9800-configuration-model/m_configuring-profiles.html` (`mgmtuser`, `ssh`)
- `TD/controller/9800/config-guide/trustpoints/b-configuring-trustpoints-on-cisco-catalyst-9800-series-controllers/m-troubleshoot-common-issues-for-certificate-configuration.html`
- `TD/access_point/technical-reference/global-use-ap-dg.html`
- `SD/catalyst-9800-series-wireless-controllers/`: `214490-…` (RADIUS and TACACS+ for GUI and CLI), `213911-…` (configuration model), `213916-…` (AP authorization list), `217734-connect-and-join-a-row-domain-access-po.html`, `218396-…` (join troubleshooting)
- `SD/catalyst-9120axe-access-point/221056-…` (join process), `SD/catalyst-9800-wireless-controllers-cloud/226085-…` (CW917x join)
- `https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wireless-lan-wlan/97066-dhcp-option-43-00.html`
- `documentation.meraki.com` (downloaded with `curl`, text read directly, some long pages only in part): administrators and permissions, login options, SAML, two-factor authentication, organization settings, local status page (three pages), alternate management interface, account and organization, organizational structure, networks, combined networks, templates, tags, inventory, adding and moving devices, static address, upstream firewall rules, regulatory domains, 916X management mode checklist, CW9176I installation guide.

Seen only in search extracts, page not opened:
- `show wireless stats ap join summary` columns and the values "Not Joined / Join / AP Auth Failure" (17.3 and 17.4 guides; both URLs now return the index of guides). Chapter 43 names the reason and shows no output.
- `transport input ssh` on a 9800 (17.9 SSH guide).

## Doubts (question writers: don't rest a question on these)

1. **Clock and AP join.** Partly settled.
   - Cisco now says it in one place: the CW9800M installation guide configures the date and NTP "to allow access points to join the controller". The Meraki 916X checklist also lists a missing time source among the reasons why APs can't join after the migration.
   - No page read describes the exact failure or its log. Safe: "the time must be right before the APs join". Not safe: "the symptom of a wrong clock is X".
2. **Expired AP certificate.** Settled: the trustpoint troubleshooting page links an expired AP certificate to a refused join (`%PKI-3-CERTIFICATE_INVALID_EXPIRED`) and gives the `allow expired-certificate` workaround.
3. **CW917x wait for the cloud.** 420 seconds or "about 7 minutes" (note 226085), 8 minutes (global-use guide). The chapter says "several minutes".
4. **`capwap-discovery onboarding` default.** "Unicast only" (global-use guide), "disabled by default" (226085). Both mean that broadcast isn't answered by default. Don't ask for the default keyword.
5. **Country and join.** Depends on the AP: a fixed domain needs one country of its domain; `-ROW` joins anyway (17.6.2 and later); a global-use AP without a country keeps its radios down. Always state the type of AP.
6. **Country in the AP join profile.** The CLI line in the extract of the 17.18 guide was unclear: chapters 41 and 43 give it in prose only. `wireless country US` comes from the 9800-CL guide.
7. **HTTPS port of the web interface.** The extract gives 1025 as the default, with 443 allowed. Doubtful, left out.
8. **Default policy tag.** Note 213911 says it can't be modified; the 17.18 guide shows `wireless tag policy default-policy-tag` with a `wlan` line. Not stated in the chapter.
9. **Tag source names.** Third source: "PnP" in the text of the guide, "AP" in `show ap tag sources`. The chapter uses "AP". Location is described as a source "similar to static"; its exact rank against static wasn't found.
10. **Local status page account.** `admin` + serial number from MR 31.7.1 (two pages) or MR 32 (one page); the static address page still gives the older account. The chapter says "MR 32 and later". No question on the exact firmware.
11. **Cloud tunnel port.** UDP 7351 or TCP 443, depending on model and firmware: a question must say which one is used, or refer to the firewall info page.
12. **`group X local` and `local group X`.** The note uses both. Only "`group … local` falls back when the server doesn't respond" is documented there.
13. **Service port protocols** since 17.6.1: list from the 17.18 guide. No question on the release.

Exhibits: `show ap tag summary` (chapter 41) and the shortened `show wireless management trustpoint` follow Cisco's layout with invented values. In chapter 41, `F866.F267.7DFB` is the example address of Cisco's guide. Option 43 strings were recomputed with a script (`0a0a140a` = 10.10.20.10; `0a0a0a14` = 10.10.10.20).

## Access

- Every `www.cisco.com` WebFetch was alone in its message; no `curl` on that site.
- Not found (404): three URLs that I guessed (one for note 217734, whose real address was then found by search).
- No refusal, and no page instruction addressed to an AI was seen.
- No git, no sub-agent, no page saved in the repository. `course.yaml` not edited.

## Chapter to complete / correct

None in these chapters. For the orchestrator: the first review note of `factory/cisco14-pipeline.md` (clock or certificate) can be narrowed with doubts 1 and 2.
