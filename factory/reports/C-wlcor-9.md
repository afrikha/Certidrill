# C-wlcor-9 — course WLCOR, chapters 71, 72, 73, 74 (English only, 2026-12-23)

## Result

| Chapter | Objectives | Words (`wc -w`) |
|---|---|---|
| `71-python` | 7.1.1 | 1,919 |
| `72-netconf-yang` | 7.2.1 | 1,915 |
| `73-wireless-apis` | 7.3.1 | 1,885 |
| `74-ai-analytics-operations-rrm` | 7.4.1, 7.5.1, 7.6.1 | 2,140 |

`npx tsx factory/check-cert.ts wlcor 71-python 72-netconf-yang 73-wireless-apis 74-ai-analytics-operations-rrm`: 0 problem. `course.yaml` not edited.

Checks by script:
- 71: every script with an output was run, and the output compared with the chapter (the dashboard answer was simulated). The short `meraki` example wasn't run; the method name was checked in the `meraki` 4.7.0 package.
- 72: the XML is well formed. The `ncclient` script was compiled, **not run against a controller**.
- 73: the JSON was parsed, and `get_all()` was run with simulated answers (two pages and a 429).
- No configuration was tried on a real 9800.

## Pages read

`www.cisco.com` pages were read with WebFetch, which returns extracts: check the wording before quoting.

- **71**: `developer.cisco.com/meraki/api-v1/` pages `authorization`, `python`, `get-network-wireless-failed-connections`; `requests.readthedocs.io` (quickstart, advanced).
- **72**:
  - https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/catalyst-9800-programmability-telemetry-deployment-guide.html (commands, WLAN XML, models, level 1 user)
  - https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/programmability-guide/b_c9800_programmability_cg/cisco-catalyst-9800-series-wireless-controller-programmability-guide.html
  - https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/m_1718_prog_yang_netconf.html
  - https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1714/b_1714_programmability_cg/m_1714_prog_ietf_telemetry.html (the 17.18 address that I tried gives 404)
  - https://developer.cisco.com/docs/wireless-troubleshooting-tools/9800-telemetry-pipeline-sample-output/ (`traffic-stats` leaves), RFC 6241, ncclient manager page
- **73**:
  - `developer.cisco.com/meraki/api-v1/` pages `rate-limit`, `pagination`, `errors`, `action-batches-overview`, `get-network-wireless-ssids`, `update-network-wireless-ssid`, `get-network-wireless-connection-stats`
  - `developer.cisco.com/docs/catalyst-center/` pages `authentication-api`, `get-overall-client-health`, `get-client-detail`, `get-ssid-by-site`, `create-ssid`, `create-wireless-profile`, `wireless-controller-provision`, `get-tasks-by-id`, `get-task-details-by-id`, `issues-get-the-details-of-issues-for-given-set-of-filters`
  - https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/m_1718_prog_restconf.html, the DevNet sample above (`ap-tags`), RFC 8040
- **74** (`CA/` = `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/`):
  - https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/ai-enhanced-rrm-dg.html
  - https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_rrm_c9800.html (first 100,000 characters)
  - `CA/catalyst-center-assurance/3-1-x/b_cisco_catalyst_assurance_3_1_x_ug/`: `b_cisco_catalyst_assurance_3_1_x_ug_chapter_010.html` (overview) and `b_cisco_catalyst_assurance_2_3_6_ug_chapter_01101.html` (baselines, comparisons)
  - `CA/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/`: `b_cisco_catalyst_assurance_3_2_x_ug_chapter_01101.html`, `…_chapter_01001/g_assurance_issues.html`, `…_chapter_01001/t_view_open_issues.html`
  - `CA/catalyst-center-assurance/2-3-7/b_cisco_catalyst_assurance_2_3_7_ug/b_cisco_catalyst_assurance_2_3_6_ug_chapter_01001.html` (P1 to P4, five hours, automatic resolution; first 100,000 characters)
  - `CA/catalyst-center/3-1-x/user_guide/b_cisco_catalyst_center_user_guide_3_1_x/endpoint-analytics-1-0.html` (first 100,000 characters)
  - https://www.cisco.com/c/en/us/products/collateral/networking/catalyst-center-3-3-1-ds.html
  - https://documentation.meraki.com/Wireless/Operate_and_Maintain/User_Guides/Radio_Settings/AI_-_RRM

## Doubts (no question may depend on them)

**72**
- **Saving**: the 17.18 page shows a `save-config` RPC, but doesn't say whether a NETCONF change reaches startup by itself. No question on what remains after a restart.
- **Deleting a WLAN**: the deployment guide puts `operation="delete"` on `wlan-cfg-entries`, with one entry inside. The chapter's trap follows RFC 6241 (the attribute concerns the element that holds it). No question on the guide's example.
- **Keys of the lists** `wlan-cfg-entry` and `traffic-stats`: not confirmed. No question on a RESTCONF URL that ends with a key of these lists.
- **Namespace of `wireless-client-oper`**: written on the pattern of the `wlan-cfg` one, not read on a page.
- The deployment guide shows a `get` with a `source` element, which RFC 6241 doesn't have. Not used.
- Periods, dial-in and dial-out come from the 17.14 guide.

**73**
- The DevNet sample sends the `PATCH` to the list `ap-tag/`. The chapter uses the container `ap-tags`, as RFC 8040 describes. The effect of `PUT` on the container is the RFC rule, not a test on a controller.
- The 17.18 RESTCONF page says that RESTCONF isn't supported with dual IOSd or software redundancy. I didn't check what this means for a pair of 9800 controllers: no question on RESTCONF with SSO.
- `client-detail`: the reference gives types and descriptions, no example. The values in the exhibit are invented, and the exact text of `connectionStatus` may differ.
- "The controller must be provisioned" after the creation of an SSID: from the separate provisioning call and chapter 48, not from the page of the SSID call.

**74**
- **Loss of the cloud or of Catalyst Center** with AI-Enhanced RRM: neither guide describes it. A search extract of a Cisco webinar speaks of a return to standard RRM. Not in the chapter, no question.
- **Coverage hole detection on the controller**: stated by the deployment guide; the 17.18 guide only says that the rest of the work stays there.
- **Reasoning engine**: the tabs and buttons are described for layer 2 loop and PoE issues. The guide says that the two AAA issues of wireless clients can also use it, without the same detail. Ask about the role, not the screens.
- "Up to five hours", priorities and automatic resolution come from the 2.3.7 guide.
- **AI Assistant**: status not stated (see R-cisco-28).
- **Release differences**: AI-Enhanced RRM keeps 14 days of visible history; the length of the history used for the calculation isn't given. The dashboard page gives 14 days for its own calculation.
- The hospital case (DHCP times), the stadium and office remarks and the infusion pumps are invented examples.
- "A slow site has a slow baseline" is reasoning from the definition of a baseline, not a sentence of the guide.

## Chapter to complete / correct

- `33-management-access` (not mine), table line "NETCONF over SSH (port 830) | With AAA, it uses only the **default** method list", and the key point "NETCONF uses the default list". The 17.18 guide says that named method lists are supported from IOS XE 17.9.1. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/m_1718_prog_yang_netconf.html. Chapter 72 follows this page, so the two chapters disagree today.

## Access

- **First slip**: I opened one file of `github.com/YangModels/yang` with WebFetch, although R-cisco-28 had noted that `github.com` answers 403 to `curl`. The extract didn't contain what I needed, nothing from it is in the chapters, and I didn't open the site again.
- **Second slip**: the WebFetch of the 17.18 telemetry address (`www.cisco.com`, 404) went out with a local shell command in the same message. Every other `www.cisco.com` WebFetch was alone, and there was no `curl` on that site.
- No git, no sub-agent. Pages were saved in the private scratch folder only.
- No page addressed an instruction to an AI.
