# Q-enauto-4b — question report (2026-12-22)

46 standalone questions in `content/enauto/questions/operations/enauto-4b-*.yaml`, English only, draft: 23 on 4.3.1, 23 on 4.4.1.
Types: single 33, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 22 medium, 12 hard. 20 questions have an exhibit.
`CERT=enauto npx tsx factory/validate.ts --prefix enauto-4b-` and `content:validate`: 0 problem(s).

## Checks

- Catalyst Center 3.1.6, SD-WAN Manager 26.2, Meraki v1 and ThousandEyes v7: paths, parameters, enumerations and limits read in the operation pages of developer.cisco.com. SDK method and argument names read in the docstrings of `catalystcentersdk` and `meraki`.
- User guides (Catalyst Center images and compliance, Assurance health scores, SD-WAN software upgrade, Meraki firmware and status icons): read with WebFetch, which extracts passages.
- JSON, YAML and Python exhibits parse. Nothing was run on a controller; the replies in the exhibits are written from the documented fields, they are not captures.

## Doubts

- **`cc-issues-filter-conflict`**: the page says to use `priority` "only when macAddress and deviceId are not provided". It doesn't say what the API does otherwise, so the question asks for the request that respects the documentation.
- **`cc-empty-time-window`**: the milliseconds are documented; the empty result with seconds is the behaviour described in chapter 43, not observed.
- **`sdwan-identifiers-in-body`, `sdwan-install-without-reboot`**: the bodies come from the examples of the API reference. The reference doesn't describe each field in words.
- **`sdwan-state-right-now`**: the page describes some BFD requests "on vEdge routers only", an old wording. The question depends only on real-time against synchronized or stored data, and on the system IP address as `deviceId`.
- **`te-one-agent-with-loss`, `te-slow-first-byte`**: the interpretation follows from the metric definitions, not from a Cisco table (doubt 8 of C-enauto-5). The options are worded accordingly ("first place to examine").
- **Golden or standard**: the 3.3.x user guide says "standard" image. The questions say golden, like the API.

## Avoided

- Fields of the SD-WAN Manager job status; the number of image distribution servers (two in the API page, three in the user guide); the in-progress value of an image update (`IN_PROGRESS` as a parameter, `IN-PROGRESS` in the reply); older SWIM calls; option names of `cisco.catalystcenter`; loss at one intermediate hop.

## For other batches

- The ThousandEyes v7 pages read today name the time parameters `startDate` and `endDate`. `enauto-3f-te-time-range-400` uses `from` and `to`: to compare with its source.
