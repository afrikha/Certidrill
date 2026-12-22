# Report Q-enna-1b

46 questions in `content/enna/questions/platforms/`, prefix `enna-1b-`: 1.3.1 (15), 1.4.1 (12), 1.5.1 (19). Types: 33 single, 8 multi, 3 dragdrop, 2 ordering. Difficulty: 12 easy, 24 medium, 10 hard. 18 questions have an exhibit. The correct answer is the longest option in 8 of the 33 `single` questions.
Check: `CERT=enna npx tsx factory/validate.ts --prefix enna-1b-` → `0 problem(s)`.

## Sources read on 2026-12-22

- RFC 7276, 7799, 5357, 8762 (rfc-editor.org), read by section. RFC 4656: section 3.1 only (connection setup, Server greeting).
- `docs.thousandeyes.com/product-documentation/` (curl): the `wan-insights` overview, technical, enabling, activation, tasks and recommendation pages (not the three tour pages, the terminology page nor the capacity screens); integration guides for Catalyst Center, Meraki data enrichment, Webex Control Hub and cloud-managed wireless; agents on Meraki MX, Cisco switches and routers; SD-WAN Manager feature template and workflow; Secure Client module; RoomOS; Windows installation reference.
- `documentation.meraki.com`: MX ThousandEyes Configuration Guide, MI Internet Outages. `help.webex.com`: nymfj2d, gg3kd3.
- `www.cisco.com` (WebFetch, one per message, nothing beside it; answers are paraphrases): service VPN or VPN 0; Catalyst Center ThousandEyes integration; Monitor Application Health 3.2.x; Secure Client ThousandEyes module; SD-WAN Analytics (first 100,000 of 124,590 characters).

## Doubts

1. **x out of n rounds** (`site-quality-rounds`): the page defines n as "the overall amount of rounds you are considering". The question reads this as the last five rounds. The page has no worked example with a sliding window.
2. **STAMP and TWAMP figures, alert values, cards and tables** are invented and were recomputed. The recommendation card lists documented items; it is not a copy of a screen.
3. **Health score and agent test** (`cc-score-and-agent-test`): the exhibit gives the source, the traffic and the path of each result, because the release 3.2.x page also names other sources of the score than routers.
4. **Dynamic test for Webex**: Webex pages say "automated session test". The stems give the test as existing, and no answer depends on its name.
5. **Secure Client**: the Cisco page mentions a check for an "Enterprise version" of ThousandEyes at installation, without a definition. Not used.
6. BFD and NetFlow aren't classified as active or passive in any question (doubt 3 of C-enna-1).

## Overlaps checked

Two drafts repeated decisions of `enna-3c-` (path loss against audio loss; Webex Calling call without a path) and were replaced by `ch-grey-interval` and `meraki-region-link`. The batch `enna-1c-` had no file yet at the last comparison.

## Access

No site refused access. The `docs.thousandeyes.com` pages contain a pointer to `llms.txt` and `.md` versions for AI tools: ignored. Pages were saved in the private scratch folder only.

## Chapter to complete / correct

- **14-cisco-platform-integrations**, section Catalyst Center: "Catalyst Center computes an application health score from loss, latency and jitter, and those values come from **routers**." The Cisco page also names Catalyst 9800 controllers (depending on SSID mode and release) and the Traffic Telemetry Appliance as sources of these metrics. Same remark for "The health score comes from **user traffic** measured by routers." and for the key point "the health score itself comes from user traffic measured by routers". Source: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-2-x/cisco-catalyst-assurance-user-guide-3-2-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_01000.html
- **14-cisco-platform-integrations**, section Catalyst SD-WAN Manager: "That is a separate function, based on flow records of the routers, not on agent tests." The path quality comes from the BFD and Cloud OnRamp probes; the traffic data serves the user counts and the bandwidth. Source: https://docs.thousandeyes.com/product-documentation/wan-insights/how-it-works/understanding-quality
- **14-cisco-platform-integrations**, section Meraki: "One Meraki organization links to one ThousandEyes account, of the matching region." To complete: an organization in Asia Pacific and Japan links to a ThousandEyes account in North America. Source: https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/Product_Information_and_Configuration/Meraki_MX_ThousandEyes_Configuration_Guide
- **13-wan-insights**: complete. Nothing to correct.

## Rule deviation

- One `git status --short` was run in the first command, before the rule "no git" had been read. Nothing was changed, and no other git command was run.
