# Q-enauto-5a — question report (2026-12-22)

52 standalone questions in `content/enauto/questions/ai/enauto-5a-*.yaml`, English only, draft: 26 on 5.1.1 and 26 on 5.2.1.
Types: single 37, multi 9, dragdrop 4, ordering 2. Difficulty: 13 easy, 26 medium, 13 hard. 20 questions have one or two exhibits.
`CERT=enauto npx tsx factory/validate.ts --prefix enauto-5a-` and `content:validate`: 0 problem(s).

## Checks

- **Run in the scratch folder**: `mk-invented-argument` (`meraki` 4.7.0 against a local HTTP server: the unknown argument is left out, the PUT body is `{}`, no exception), `mock-accepts-invented-method`, `inventory-test-page-limit` and `mk-empty-offline-report` (tests and wrong options, with mocks), `check-mode-skipped` (ansible-core 2.22.1: two `uri` tasks skipped).
- **Not run**: the other code exhibits. Nothing was run on a controller or a device. The assistant answers, investigation results and device outputs are written for the questions; they are not captures.
- **Read in full text**: Meraki pages (AI features, AI Assistant, Deep Reasoning Mode, AI-RRM, AI Optimizations, smart thresholds), OWASP, Ansible, RFC.
- **Read with WebFetch only** (extracts, `curl` gets 403): all www.cisco.com pages. The quotes were not compared with the original pages.

## Doubts

1. **AI functions change quickly.** The answers depend on figures documented today: 12 weeks of data for a forecast, 95% of clients for the WPA3 recommendation, 6 weeks for smart thresholds, up to 5 hours of delay for AI-driven issues, about one week for the RRM insights. Check them again before publication.
2. **`cc-ai-issues-short-window`**: Cisco documents the delay, but not whether the API window selects issues by time of occurrence. The stem states it as a fact.
3. **`cc-mre-loop-not-found`**: the restriction on unmanaged devices is in the 3.1.x and 2.3.7.x guides. The 3.3.x page that was read does not repeat it.
4. **`sdwan-assistant-contradiction`**: the router output follows the format of the Cisco guides, but was not captured.
5. **DevNet pages**: "Update Device Switch Port" (`mk-invented-argument`) and Catalyst Center "Issues" (`cc-ai-driven-issues-call`, `cc-ai-issues-short-window`) never loaded in WebFetch, which returned the DevNet home page or a timeout. Their title and content were read in search extracts and compared with the docstrings of the `meraki` and `catalystcentersdk` packages.

## Avoided

The approval step of the Meraki AI Assistant, the Meraki AI-RRM license, beta functions as an answer, `cisco.catalystcenter` options, the response fields of SD-WAN Manager jobs, YANG Patch.

## Beyond chapter 51

Smart thresholds, AI channel planning by name, the low/medium/high sensitivity of AI-Enhanced RRM, `create_autospec`, the instruction files of coding assistants, the 95% (WPA3) and 5-hour (AI-driven issues) figures, and the limit of the Machine Reasoning Engine on unmanaged devices. A line on each would help the chapter.
