# FIX-enauto-bank-device — report (batches 2a, 2b, 2c, 2d; 171 questions, domain `device`)

Date: 2026-12-22. All 171 questions were read against the Cisco 17.18.x guides, the EEM command reference, the YANG 17.18.1 modules, the RFCs, and the Ansible, Netmiko, ncclient, Requests and Python documentation. 8 files changed: 5 for content, 3 for form. Ids, objectives, types, difficulty and `status: draft` are unchanged; no question file created or deleted.

Check: `npm run -s content:validate -- --cert enauto` → 0 problem(s), 0 warning(s).

`PCG` = https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg

## Changed files

- `2a-nc-save-config-handler`: the `RPCError` with the default handler was deduced, not documented. Now asks how to send the documented `cisco-ia` `save-config` RPC with ncclient (`dispatch()`) — PCG/netconf_protocol.html, https://ncclient.readthedocs.io/en/latest/operations.html. That `m.save_config()` of the `iosxe` handler sends the same RPC was read in the ncclient 0.7.2 source, not in its documentation.
- `2d-ob-configure-result`: the exhibit showed `ConfigResult(success=False)`, which the guide never shows (its help text raises an exception). Rewritten on the documented return value: a list of named tuples, one per line — PCG/python_api.html
- `2d-ob-confirm-pattern`: `delete flash:` can ask more than one question. Now uses the example of the command reference, `clear counters` with `pattern "confirm"` then `y` — https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/eem/command/eem-cr-book/eem-cr-a1.html
- `2d-ts-process-list`: `vtyserverutild` and `opdatamgrd` added to the output; explanations corrected (nginx runs when `ip http server` or `ip http secure-server` is configured, not at every boot) — PCG/netconf_protocol.html
- `2d-ob-order-register-policy`: the stem now says that the Guest Shell network is configured, because the guide requires an interface for Guest Shell — PCG/guest_shell.html
- `2b-enable-interface`: the tree line moved from the stem to an exhibit (form only).
- `2d-ts-restconf-locked`: exhibit reduced from 16 to 15 lines (blank line removed).
- `2c-sztp-voucher-serial`: the stem now mentions its exhibits.

## Doubts of the Q reports settled, no change needed

- Token-based RESTCONF authentication (2b): "Token-based RESTCONF authentication is not supported" is in the **NETCONF** page, not the RESTCONF page — PCG/netconf_protocol.html
- `2b-content-config-snapshot`, `2d-ts-depth-on-patch`, `2d-ts-dd-http-status`: `content`, `depth` and the status codes agree with RFC 8040, sections 4.8 and 7 — https://www.rfc-editor.org/rfc/rfc8040.html
- `2a-nc-in-use-session-zero`: `in-use` with session ID 0 for a CLI lock is documented — PCG/netconf_protocol.html
- `2d-ts-new-interface-type`, `2d-ts-device-refused`, `2d-ts-dmi-config-log`: tags and messages are those of tech note 200933 — https://www.cisco.com/c/en/us/support/docs/storage-networking/management/200933-YANG-NETCONF-Configuration-Validation.html
- `2c-ztp-guestshell-storage`: 1100 MB confirmed for Catalyst 9300 and 9500 — PCG/guest_shell.html
- Retired products: none used as a correct answer.
- Near-duplicates: no pair with the same objective and the same decision, and no pair with opposite answers. Closest pair: `2d-ts-process-list` (process output) and `2d-ts-refused-830` (activation delay).
- Reference titles: all equal to the page titles. RFC pages have no HTML title; the RFC names are used.

## Not confirmed / left as is

- Nothing was run on a device.
- `2a-nc-operation-prefix`: the reaction of IOS XE to an unprefixed `operation` attribute is not documented. The stem gives only the symptom; the answer follows RFC 6241 and XML namespaces.
- Results of `edit-config` operations (2a) come from RFC 6241 only.
- `2d-ts-key-mismatch`: RFC 8040 requires equal keys; it does not name the status code for this case. The stem gives the code, and the answer does not depend on it.
- `2b-save-config`: Cisco documents the RPC for NETCONF; the RESTCONF form follows RFC 8040 and is not shown by Cisco.
- `2d-ob-policy-first-line`: the message for a missing event line is not documented; the stem says only that the command is rejected.
- `2d-ob-bounce-loop`: the log is built from the Cisco message formats, not captured.
- `2c-ztp-enable-mode`: the effect of console input comes from messages in Cisco's boot log, not from a rule in the text.
- Titles with a version number (ncclient 0.7.1.dev3, Python 3.15.3, Requests 2.34.2) will change with the pages.

## Chapter corrections for the course task

- **Chapter 26**, "Service and process state": "If only `nginx` runs, neither feature is configured: `nginx` starts at boot." The guide says that nginx runs if `ip http server` or `ip http secure-server` is configured, and that NETCONF does not need it. PCG/netconf_protocol.html
- **Chapter 25**, table of the `cli` module, `configure`: "raises an exception when a command fails", while **chapter 27** says to check `success` in each result. The guide documents both the list of `ConfigResult` and `CLISyntaxError` for a syntax error. Use one wording in both chapters: "returns one result per line; a syntax error raises an exception". PCG/python_api.html
- **Chapter 25**: add a short paragraph on iPXE (`boot ipxe forever`, `boot ipxe timeout`), or retire `2c-ztp-ipxe-forever`, which is outside the chapter. PCG/ipxe.html
- **Chapter 25** (optional): the guide says that Guest Shell remains enabled after classic ZTP and is shut down after Secure ZTP; its classic boot logs show it destroyed. PCG/zero-touch-provisioning.html
- **Chapter 27**, network table, AppGigabitEthernet "Catalyst 9300 and 9400": the guide also lists Catalyst 9200. PCG/guest_shell.html
- **Chapter 23**, token-based authentication: the sentence is right; its source is the NETCONF page (see above).
- **Chapter 23**, YANG Patch: the RESTCONF page documents the feature but still lists "YANG patch" among its restrictions. Keep the advice to check the advertised capability. PCG/restconf_protocol.html
- **Chapter 22**: no error found. The guide asks that outstanding candidate changes be discarded when the lock is released, which agrees with the chapter.
