# C-enna-8 — COURSE, ENNA (300-445 v1.0), English only

Files: `content/enna/course/chapters/45-dashboards-audiences.en.md` (4.3.1), `46-validate-alerts.en.md` (4.4.1), `47-capacity-planning-qos.en.md` (4.5.1). `course.yaml` was not edited: the references below are for the orchestrator to copy.

## Sources (read 2026-12-22; `www.cisco.com` with WebFetch, one per message, the others with `curl`)

`P` = https://docs.thousandeyes.com/product-documentation

- **45**: `P/dashboards` ; `P/dashboards/dashboard-widgets` ; `…/dashboard-templates` ; `…/dashboard-filters` ; `…/dashboard-shares-snapshots` ; `…/embedding-dashboard-widgets-in-external-web-sites` ; `…/excluding-periods-of-data-from-a-dashboard-sharelink` ; `…/troubleshooting-with-drill-down` ; `…/using-the-dashboard` ; `P/tests/thousandeyes-metrics-what-do-your-results-mean` ; `P/alerts/creating-and-editing-alert-rules/alert-severity`
- **46**: `P/alerts` ; `P/alerts/creating-and-editing-alert-rules` ; `…/global-and-location-alert-conditions` ; `P/alerts/default-alert-rules` ; `P/alerts/viewing-alerts` ; `P/alerts/alert-clearing` ; `P/alerts/alert-clearing/alert-suppression-windows` ; `P/alerts/alert-optimizations` ; `P/alerts/alert-notifications` ; `P/alerts/standard-notification-methods/classic-webhooks-for-alert-notifs` ; `P/integration-guides/custom-webhooks` ; `P/getting-started/getting-started-with-alerts`
- **47**: `P/wan-insights/how-it-works/capacity-planning` ; `…/estimating-bandwidth` ; `…/understanding-recommendations` ; `…/wani-and-thousandeyes-alerts` ; `P/wan-insights/user-interface/capacity-screen` ; `…/capacity-detail-modal` ; `P/device-layer/using-the-device-layer-view` ; `P/traffic-insights` ; `P/tests/network-tests` ; `P/tests/thousandeyes-metrics-what-do-your-results-mean`
- **47, Cisco** (WebFetch summaries, not raw text): https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-scheduling.html (first 100,000 of 113,653 characters) ; https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/qos_mqc/configuration/xe-17/qos-mqc-xe-17-book/qos-hierar-sched.pdf ; https://www.cisco.com/c/en/us/support/docs/quality-of-service-qos/qos-policing/19645-policevsshape.html ; https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/nat/nat-configuration-guide/nat-fundamentals-and-dia-sd-wan/info-nat-dia.html ; https://www.cisco.com/en/US/technologies/tk543/tk759/technologies_white_paper0900aecd80295aa1.pdf

## Doubts (no question may depend on them)

1. **When an alert clears.** The alerts overview says that a 3-agent rule clears as soon as 2 or fewer agents fail. The alert clearing, conditions and getting-started pages say that it clears only when **no** agent meets the location condition. Chapter 46 gives the second version, mentions the disagreement and calls only the "no agent" case certain. Don't ask about 1 or 2 agents still failing.
2. **Clear notification.** The alerts overview says "By default, you will receive two notifications". The notifications and getting-started pages say that the message at the end is optional. Chapter 46 follows the latter for e-mail. A stem must give the setting.
3. **Metrics per audience.** No page read assigns metrics to executives, operations or application teams; only the template descriptions name a team (help desk). The tables of chapter 45 are our design reasoning. A question must state the need of the audience, so that the answer follows from the stem.
4. **"The same" agents.** The pages don't say how sets that overlap only partly are evaluated. The table of chapter 46 avoids that case; exhibits must too.
5. **WAN Insights alerts in dashboards.** One page says both that they can be added to custom dashboards and that the Alerts Widget doesn't support them. Not in the course.
6. **Default severity.** Info for a new custom rule, Minor for the default rules. State the severity in the stem.
7. **Traffic Insights dashboard refresh.** Its page speaks of a refresh every 24 hours, where the dashboard page gives 2 minutes. It seems to confuse refresh and time range. Not in the course.
8. **WAN Insights thresholds** (80 % and 85 %) are adjustable defaults: give the values in the stem.
9. **Discards.** The alert metrics reference defines device discards as late UDP packets, which is the RTP definition. Chapter 47 uses the Device Layer page (output: saturation; input: device resources; "typically").
10. **`show policy-map interface` extract** (chapter 47): shortened. Field names follow the output quoted from the IOS XE guides and the ENCOR chapter 14; the values are ours. A complete output has more lines.
11. **Planning targets for voice** come from an old Cisco white paper. Say "planning targets", not limits of a product.
12. **Branch-7, trend and savings** are worked examples. The linear growth is an assumption, stated in the chapter.
13. **Webhook test.** The status `Failing` doesn't prevent an operation from being attached to a rule or sent. The chapter doesn't say so.

14. **Dashboard filters and snapshots.** The page says that snapshots and downloads do not retain the selected dashboard filter values. The workaround of chapter 45 (filter in the widgets) is our deduction.

## Access notes

- No access was refused. Two guessed ThousandEyes addresses returned 404. Two `www.cisco.com` pages had no usable content on the subject (queue drops tech note, now an index; control plane policing chapter) and are not cited.
- `docs.thousandeyes.com` pages carry a pointer to an `llms.txt` index and `.md` versions, meant for AI tools. Ignored.
