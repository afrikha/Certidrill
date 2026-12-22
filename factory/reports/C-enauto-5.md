# C-enauto-5 — course report (2026-12-22)

Chapters written (English only): `41-validation-simulation` (4.1.1, 4.2.1), `42-software-image-management` (4.3.1), `43-network-health-monitoring` (4.4.1), `44-model-driven-telemetry` (4.5.1). `check-cert.ts`: 0 problem in the four chapters. Length: 1,745 to 2,070 words, code included.

## Checked by running
- All Python blocks parse; the JSON block parses.
- The Catalyst Center functions of chapters 41, 42 and 43 were run with `catalystcentersdk` (API 3.1.6 version) against a simulated HTTP layer: method names, arguments, paths and bodies are those of the SDK. Nothing was run on a real controller or device.
- Not run: Meraki, SD-WAN Manager and ThousandEyes functions (names and parameters compared with the SDK docstrings and the API pages), telemetry configurations.

## Doubts to review
1. **RESTCONF body for telemetry (44).** The JSON samples in Cisco's 17.18.x guide are malformed (missing commas, receiver without brackets, key `"dampening period"`). The chapter uses a corrected body: qualified top container, `mdt-receivers` as a list, numbers unquoted; for on-change, `no-synch-on-start-v2` = false as in the guide's NETCONF sample. The YANG file itself could not be read (GitHub not available). To test on a lab before writing questions on the exact JSON.
2. **`PUT` replaces all subscriptions, `DELETE .../mdt-subscription=101` (44).** Deduced from RFC 8040 and the list key, not from a Cisco example.
3. **Dampening (44).** The 17.18.x text says that only 0 is accepted for on-change, while its feature table announces a dampening period since 17.11.1. The chapter only teaches the value 0. Avoid questions on dampening.
4. **"Golden" or "standard" (42).** The Catalyst Center 3.3.x user guide says "standard" image; the API still says golden. The chapter teaches golden and mentions the other word.
5. **Two generations of SWIM calls (42).** The older calls (`/image/distribution`, `/image/activation/device`, `/image/importation/golden`) carry a "Sunset" banner in the 3.1.6 reference, without being marked deprecated. The chapter teaches the newer ones and gives the older ones in a table.
6. **SD-WAN Manager action bodies (42).** Taken from the examples of the 26.2 reference (`deviceType: "vedge"` with a `c8000v` image). The format of the reply of `/device/action/status/{id}` was not verified and is not described.
7. **Limits of simulation (41).** The 250 kbit/s limit of the Catalyst 9000v, the absence of AP and wireless client images and link conditioning come from the CML documentation. The points on the physical layer, ASIC limits and external services are general reasoning.
8. **Diagnosis tables (41, 43).** The interpretation of ThousandEyes results is engineering reasoning based on the metric definitions, not a Cisco table. The thresholds in the code are examples.

## Deviations
- `cisco.catalystcenter`, `catalystwan` and pyang were neither fetched nor cited as sources; `cisco.catalystcenter` is only named as the successor of `cisco.dnac`.
- The functions reuse the names of chapter 32 (`api`, `manager`, `dashboard`); the chapters say so.
- The misspelled API key `healthDistirubution` is intentional: the reference spells it that way.

## Sources (read December 2026)
- Cisco, Programmability Configuration Guide, IOS XE 17.18.x, Model-Driven Telemetry; the same chapter for 17.12.x and 17.15.x (dynamic subscriptions, on-change capabilities); tech note 217427.
- developer.cisco.com: Catalyst Center API 3.1.6, Catalyst SD-WAN Manager API 26.2, Meraki Dashboard API v1, ThousandEyes API v7, Cisco Modeling Labs 2.11 (link conditioning, reference platforms, CAT 9000v, Catalyst 9800-CL). The site answered irregularly (404, time-outs), so some operations were read in the SDK docstrings instead.
- Cisco Catalyst Center User Guide 3.3.x, Manage Software Images; Cisco Catalyst Assurance User Guide 3.3.x, health scores.
- documentation.meraki.com: Managing Firmware Upgrades, Best Practices for Meraki Firmware.
- docs.thousandeyes.com: metrics, getting started with the API, instant tests.
- docs.ansible.com: `cisco.dnac.swim_workflow_manager`, `cisco.meraki.networks_firmware_upgrades`.
- PyPI packages `catalystcentersdk` and `meraki` (docstrings); `virl2_client` documentation.
- Already verified in the repository: ENSDWI chapter 62 (SD-WAN upgrade rules, queries), AUTOCOR chapters 24 (CML) and 31 (telemetry).
