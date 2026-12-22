# Q-enauto-4c — question report (2026-12-22)

45 questions in `content/enauto/questions/operations/` (prefix `enauto-4c-`), English only, draft: 23 on 4.5.1 (`mdt-…`), 22 on 4.6.1 (`wh-…`).
Types: single 32, multi 8, dragdrop 3, ordering 2 (the plan's 33 + 8 + 3 + 2 makes 46, so one single fewer). Difficulty: 11 easy, 23 medium, 11 hard. 27 questions have an exhibit. Correct options of the singles: 8 each on a, b, c, d; the correct option is the longest in 4 of 32.
`CERT=enauto npx tsx factory/validate.ts --prefix enauto-4c-`: 0 problem(s). `content:validate` with the same prefix: 0 problem(s), 0 warning(s).

## Main doubt

**`mdt-receivers` is deprecated in the 17.18.1 model.** In `Cisco-IOS-XE-mdt-cfg` as published for 17.18.1, the list `mdt-receivers` has `status deprecated` ("Use mdt-receiver-names instead"), and chapter 11 says that 17.18.1 disables deprecated model elements by default. The 17.18.x telemetry guide and chapter 44 still show payloads with `mdt-receivers`. It isn't known what a 17.18.1 device answers. The three questions with a payload that uses or needs this list (`mdt-netconf-on-change`, `mdt-restconf-body-xpath`, `mdt-restconf-missing-destination`) therefore name IOS XE 17.15. `mdt-dd-cli-to-yang` names no release: it matches the CLI command to its element. Chapter 44 may need a note.

## Sources and checks

- Telemetry: the 17.18.x guide was read in full, the capabilities section in the 17.16.x guide. RFC 6241: the `operation="delete"` examples were read.
- Catalyst Center, Meraki, ThousandEyes and SD-WAN Manager: the cited pages were read, some with a tool that summarizes, some from the saved page. developer.cisco.com often timed out or returned a generic page; those requests were repeated.
- Python SDKs: signatures read in the installed packages (`catalystcentersdk` 3.2.3.0.5, `meraki` 4.7.0). The case of `wh-cc-sdk-two-headers` was run against a local test server: with `headers`, the key goes out as a header of the API request and isn't in the body; with `webhook_headers`, it is in the body.
- JSON and Python exhibits were parsed without error. The other code (receivers, Meraki calls) was not run. No question was tested on a device, a controller or a cloud account.
- The YANG models of 17.18.1 were read only to verify names, from the copy already present in the scratch folder of Q-autocor-1c. They are not cited. Nothing was fetched from the repositories excluded by the task.
- Exhibits were written by hand from the documented formats, with invented identifiers. The module `example-site` is a teaching module.

## Points for the reviewer

- **`mdt-dd-receiver-symptoms`**: the guide links "never leaves resolving" to parameters that can't be resolved. The missing source VRF is my example of it.
- **`mdt-tls-name-mismatch`**: based on the documentation only (the configured host must match the certificate).
- **`mdt-restconf-body-xpath`** and **`mdt-one-interface-events`**: the guide says that such filters aren't supported. The way the device reports it (`Invalid`) wasn't seen on a device.
- **`mdt-on-change-capability`**: the exhibit is a summary written for the question, not a real reply.
- **`wh-cc-subscription-body`**: the array is documented. The code 400 for a single object is a premise of the stem.
- **`wh-cc-duplicate-key`**: the stem states that the message ending an issue keeps the same `instanceId`, because the event page doesn't say so.
- **`wh-sdwan-custom-channel`**: these fields appear only when the tenant manages its webhook notification services, so the stem says that the form offers all the parameters.
- **`wh-te-clear-fails`**: the behaviour of the template is deduced from the documented values of `type.id` and from Handlebars.

## Points avoided

Body format of the SD-WAN Manager webhooks and its notification rule API; `trustCert` and retries of Catalyst Center; meaning of its severity numbers; dampening other than 0; exact results of `PUT` or `DELETE` with RESTCONF on subscriptions; sample output of `show telemetry ietf subscription … receiver`, which the guide doesn't show.
