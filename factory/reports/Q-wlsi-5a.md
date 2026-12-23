# Q-wlsi-5a — questions, WLSI domain `advlocation`, objectives 5.1.1 to 5.1.5 and 5.2.1 (English only)

Date: 2026-12-23. **37 questions** in `content/wlsi/questions/advlocation/`, prefix `wlsi-5a-`.

| Objective | Questions | Types |
|---|---|---|
| 5.1.1 | 6 | 4 single, 1 multi, 1 dragdrop |
| 5.1.2 | 4 | 4 single |
| 5.1.3 | 4 | 3 single, 1 multi |
| 5.1.4 | 6 | 4 single, 1 multi, 1 dragdrop |
| 5.1.5 | 8 | 5 single, 1 multi, 1 dragdrop, 1 ordering |
| 5.2.1 | 9 | 7 single, 2 multi |

Difficulty: 10 easy, 18 medium, 9 hard. Exhibits: 12.

Check: `CERT=wlsi npx tsx factory/validate.ts --prefix wlsi-5a-` → 37 files, 0 problem(s). Right answers of the 27 `single` questions: a 7, b 8, c 6, d 6. The right answer is the longest option in 4 of 27.

## Sources read (2026-12-23)

www.cisco.com was read with WebFetch, which returns extracts and paraphrases, not the full text. `SPC/`, `DL/`, `CN/`, `CG/`, `CMX/` as in C-wlsi-4 and C-wlsi-5.

- `SPC/`: `m_captive-portals.html` (whole page, in parts), `m_proximity-engine.html`, `m_rightnow.html`, `m-cisco-spaces_apps.html`, `m-location-analytics-app.html`, `m_wlc-config.html` (from character 60,000), `m-defining-the-location-hierarchy.html`; captive portal app guide, `m-captive-portal-rule.html`; note 215423
- `DL/`: `m-data.html`, `m_devicetracking.html`, `dashboard-article.html`, `a-global-search.html`, `a-details-history.html`, `m-faq.html`, `m_datasource.html`
- CMX 11.1.1: the Detect and Locate chapter and the Analytics chapter
- `CN/`: `m_ewlc_9800.html`, `m-vip-paired.html`, `m_dnaspacesconnector_30.html`, `m-troubleshooting.html`, `m_ova_30.html`, `m_location-services.html`
- `CG/m_dns_based_acls.html`

Page titles come from search results. The title of the CMX 11.1.1 Analytics chapter follows the pattern of the other chapters (only the 11.1.0 title was seen), and the title of `a-global-search.html` comes from the table of contents of the guide.

## Points to check in the correction pass

1. `wlsi-5a-exec-list-for-connector`: appending `local` is what the connector guide says. With a TACACS+ server that answers, a purely local account isn't consulted (note 214490). The stem therefore gives the two requirements and doesn't say that the login of the connector succeeds.
2. `wlsi-5a-error-503-from-portal` and `wlsi-5a-internal-page-for-some-phones` rest on note 215423 ("usually", "can be sent").
3. `wlsi-5a-facebook-redirect-region`: the host per region comes from the guide. That Facebook refuses an undeclared address is given in the stem as an error about the redirect address.
4. `wlsi-5a-parameter-that-carries-place`: the guide says that the appended values identify the device, the access point and the network. No symptom of a missing line is tested.
5. `wlsi-5a-fourth-rule-for-one-visitor`: the page doesn't say if the present visit is counted. The answer is the same in both cases.
6. `wlsi-5a-absence-message-facts`: 15 minutes for the notification, 10 minutes for the removal from the map, on two pages of the same guide.
7. `wlsi-5a-stolen-laptop-search`: the history search of the global search depends on the subscription. The stem says that every function is included, without naming a tier.
8. `wlsi-5a-locked-room-on-cmx-map` names Prime Infrastructure as the source of the maps, as the CMX 11.1.1 guide does.
9. The rule table, interface table, notification summary and checklists are summaries, not product screens.

## Doubts avoided

- No question on probing devices in Live Occupancy, on which rule wins when several match (not documented on the pages read), on the choice between high-availability modes for two subnets, on a port between the controller and the connector, or on Detect and Locate with Direct Connect.
- The name of the action without a portal differs in the guide ("Direct Internet Access" in the overview, "Seamlessly Provision Internet" in the procedure): not tested.
- Batches 4a and 4b already test sticky clients, the colors of the history, the devices that have a history, access points under Unconfigured and CMX notification types: left out here. WLCOR 4f tests saved rules, RADIUS and onboarding status: left out too. Batch 5b had no file yet when this batch was finished: compare its connector questions with `wlsi-5a-second-instance-token`.

## Chapter to complete / correct

| Chapter | Sentence | Change | Source |
|---|---|---|---|
| 54, connector-ha | Heading "Two ways to double the connector" and its table | The page now describes a third mode, **Cross-DC** pairing: one ACTIVE and one BACKUP, routed links allowed, no shared VLAN, no virtual address, HA peer link and gRPC, set with Configure HA | https://www.cisco.com/c/en/us/td/docs/wireless/spaces/connector/config/b_connector_30/m-vip-paired.html |
| 54, connector-ha | "\"The two machines can't share a VLAN\": not VIP-paired. The guide sets no such condition for active-active." | Add Cross-DC as the documented answer for two data centers | same |
| 54, compare | "Different subnets: No" for the connector | True for VIP-paired only: name the mode, or add Cross-DC | same |
| 54, connector-role | To add | "With two interfaces, PRIMARY carries the traffic to Cisco Spaces and SECONDARY the traffic with controllers, access points and switches. SSH and web access on SECONDARY are disabled by default." | https://www.cisco.com/c/en/us/td/docs/wireless/spaces/connector/config/b_connector_30/m_ova_30.html |
| 53, presence | "A visitor is *active* when the device was present during the **last 10 minutes**." | Add "and is connected to the network". To add: "Excluding an SSID also removes its clients from the density rules" and "a change of the hierarchy resets the presence chart of the day" | https://www.cisco.com/c/en/us/td/docs/wireless/spaces/config-guide/ciscospaces-configuration-guide/m_rightnow.html |
| 53, portal-parts | To add | "With link verification, the phone number is asked again until the link is clicked. The form returns when a field becomes mandatory or when the choices of a field change." and "The variables `firstName` and `lastName` need a Data Capture form with these fields." | https://www.cisco.com/c/en/us/td/docs/wireless/spaces/config-guide/ciscospaces-configuration-guide/m_captive-portals.html |
| 51, detect-locate-use | To add | "Northbound notifications have four types: Association, Absence (undetected for more than 15 minutes, clients and RFID tags), Location Update and In/Out. The receiver must use HTTP or HTTPS." | https://www.cisco.com/c/en/us/td/docs/wireless/spaces/detect-and-locate/b-cisco-cle/m-data.html |

## Access and rules

- **Rule slip, once**: two www.cisco.com WebFetches (`a-global-search.html` and `a-details-history.html`) went in the same message. Every other one was alone. No `curl` on that site.
- No page refused access. No extract contained an instruction to an AI. No git, no sub-agent, no page saved.
