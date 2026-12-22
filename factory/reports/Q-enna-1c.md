# Q-enna-1c — questions ENNA, domain `platforms`, objectives 1.6.1, 1.7.1, 1.8.1

50 files `content/enna/questions/platforms/enna-1c-*.yaml`, all `draft`, English only. Validator: `50 files, 0 problem(s). Types: single=37 dragdrop=3 multi=8 ordering=2`.

- Per objective: 1.6.1 = 14 (`bl-`), 1.7.1 = 19 (`int-`), 1.8.1 = 17 (`plat-`).
- Difficulty: 13 easy (26 %), 25 medium (50 %), 12 hard (24 %).
- Single answers spread: a 9, b 11, c 8, d 9. The right option is strictly the longest in 8 of 37 singles.
- Exhibits: 18 files, 15 lines at most.

## Sources

- ThousandEyes documentation, ThousandEyes API v7 pages (developer.cisco.com), Meraki Insight, help.webex.com and help.splunk.com: read with plain curl. developer.cisco.com answered 404 and 503 once; the same addresses answered 200 a few minutes later. Guessed addresses that returned 404 are not cited.
- www.cisco.com: three pages with WebFetch, each one alone in its message (AI Network Analytics; Client Health score; SD-WAN Analytics, first 100,000 of 124,590 characters). WebFetch returns extracts, not the full page.
- Pointers to `llms.txt` on `docs.thousandeyes.com` and developer.cisco.com: ignored.

## Rule deviation

- One `git status --short` was run in the first message, before the rule "no git" had been read. It is read-only and changed nothing. No git command afterwards.

## Doubts (review)

- **bl-deviation-two-windows**, **bl-three-classic-conditions**: the mean over 24 hours and the standard deviation over 3 hours come from the Dynamic Baselines page. Chapter 12 gives only the 24 hours; chapter 41 owns the detail. Both stems use one agent or one mean, because no page says whether the baseline is per agent.
- **bl-quantile-factor-change**: the formula is quoted from the page, but the factors 1.5 and 2.5 are invented, since ThousandEyes doesn't publish the value of each sensitivity.
- **bl-sunday-measurement**, **bl-new-provider-old-limit**: the page cited says to set thresholds from test results and to check regularly that baselines are still accurate. The need for busy and quiet hours is general practice, not a quoted sentence.
- **int-hole-after-collector-outage**: the 30 seconds of retries and the drop are documented. The use of the API to fill the hole follows from its documented ability to retrieve test results; no page describes this procedure.
- **int-event-detection-to-oncall**: "e-mail and custom webhooks only" is on the Event Detection page. It is a limit that may change.
- **plat-next-after-clean-network**, **plat-agents-on-saas-servers**: the same kind of data (long server wait) with opposite answers, because the company controls the servers only in the first one. This is intended.
- **plat-sites-outside-fabric**: that sites outside the fabric are missing in SD-WAN Analytics follows from its data source (SD-WAN Manager).

## Overlap with other batches

Five first drafts asked the same decision as enna-4a (noisy standard deviation, metrics without dynamic baseline) or enna-2c (Smart Threshold, flows tracked by Insight), and were replaced. Close neighbors that remain, with a different decision: plat-alert-on-provider-outage and enna-4a-shared-by-others; plat-shops-two-products and enna-1b-night-failure-no-users. The batches written after this one were not compared.

## Chapter to complete / correct

No sentence was found wrong. To complete:

- Chapter 15, section `alert-notifications`, after "that integration covers only Cloud and Enterprise Agent alerts and BGP alerts, not Endpoint Agent alerts.": add that Event Detection notifications support e-mail and custom webhooks only. Source: https://docs.thousandeyes.com/product-documentation/event-detection
- Chapter 15, section `api`, after "use an API key with only the permissions it needs": add one key for each integration. Source: https://docs.thousandeyes.com/product-documentation/user-management/authorization/api-keys
- Chapter 12, section `static-dynamic`, "ThousandEyes dynamic baselines look back over a **24-hour window** with at least 24 data points": add that the standard deviation uses the last three hours. Source: https://docs.thousandeyes.com/product-documentation/alerts/creating-and-editing-alert-rules/dynamic-baselines
- Chapter 16, section `platforms`: VoIP Health of Meraki Insight (active probes to VoIP servers, MOS for each uplink) is missing. Source: https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/User_Guides/MI_VoIP_Health_Overview
