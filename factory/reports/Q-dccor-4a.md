# Q-dccor-4a — questions DCCOR, domain `automation`, objectives 4.1.1–4.1.5

55 files `content/dccor/questions/automation/dccor-4a-*.yaml`, all `draft`, English only. `CERT=dccor npx tsx factory/validate.ts --prefix dccor-4a-`: `55 files, 0 problem(s)`; `npm run content:validate -- --cert dccor --prefix dccor-4a-`: `0 problem(s), 0 warning(s)`.

- Per objective: 11 each for 4.1.1 EEM, 4.1.2 Scheduler, 4.1.3 Bash Shell and Guest Shell, 4.1.4 NX-API (CLI, JSON/XML, JSON-RPC, REST/DME, Sandbox), 4.1.5 on-box Python.
- Types: single 40, multi 9 ("Choose two.", 5 options, no per-selection scoring sentence), dragdrop 4, ordering 2.
- Difficulty: 15 easy, 27 medium, 13 hard. Exhibits: 17 questions (3 with two exhibits), all ```text, 15 lines or fewer.
- Single answers spread: a 11, b 9, c 11, d 9. Multi answers: b+d 2, a+d 2, b+e 2, a+b 1, a+c 1, c+d 1.
- `dccor-4a-sched-overlap-timing` uses `shuffle: false` (options are times in order).

## Sources fetched (2026-12-15, cisco.com, curl)

- Cisco Nexus 9000 Series NX-OS System Management Configuration Guide, Release 10.6(x): Configuring the Embedded Event Manager; Embedded Event Manager System Events and Configuration Examples; Scheduler.
- Cisco Nexus 9000 Series NX-OS Programmability Guide, Release 10.6(x): Shells and Scripting (Bash); Guest Shell; Python API; NX-API CLI; NX-API REST; NX-API Developer Sandbox; Telemetry (read for DN examples, not cited).
- Also read: the configuration-guides list page (to find the 106x sys-mgmt URL, since the /dcn/ guess returned 404), the 10.1(x) NX-API CLI page and the Tcl chapter (context only, not cited).

developer.cisco.com was not used. Every reference title is the fetched page title.

## Contradictory facts avoided (no correct answer depends on them)

- NX-API enabled by default (logged in cisco5-pipeline.md): no question depends on it; `nxapi-http-port` shows "nxapi enabled" in the exhibit.
- NX-API command timeout "fixed at 300 s" vs `system server session cmd-timeout`: not asked (the `show nxapi` exhibit keeps the guide's "NXAPI cmd timeout 300" line, but no option uses it).
- Chunked output "XML only" vs "JSON chunks concatenated": not used; chunking appears only as a distractor ("splits large show output").
- More than 10 show commands: "11th and later ignored" vs EXCEED_MAX_SHOW_ERR 413: not used.
- `event cli match` keywords "must be expanded" vs examples with `conf t`: exhibits use the expanded `configure terminal`.
- `__ethpm_link_flap` thresholds (appendix 30 flaps/420 s vs policy-state example): not used.
- Scheduler weekly example (March 24, 2013 said to give "every Friday", a Sunday): not used; the monthly example is used instead.
- Guest Shell memory and rootfs default sizes: not used; resize questions only use behaviour (applied at next enable/reboot, cleared by destroy and upgrade).
- `nxapi ssl-protocols` vs `ssl protocols` syntax: not used.
- EEM event archive path (logflash:event_archive_1 vs logflash:vdc_1/event_archive_1): not used; only `eem_archive_` for action output.
- Python guide example `event cli match "show clock"` without `event-default` (it would block the command): not reused; `py-auto-run` only quotes the action line.
- REST PUT example payload starting with bgpInst vs the rule "payload starts with the class of the URL": only the rule `sys/foo.json` → foo is used.
- `aaaLogin` for NX-OS: not on a fetched cisco.com page, not used.
- "A Convert (for Replace) payload must be sent with POST" is not written as a rule; explanations only say Cisco's procedure uses POST.

## Exhibit adaptations (review)

- dccor-4a-nxapi-http-port: `show nxapi` in the guide layout, HTTP listener line removed (the point of the question), certificate issuer made generic, expiry date changed.
- dccor-4a-sched-repeat-interval: `show scheduler schedule` in the Python API guide layout, names and dates changed (Dec 15 2026 is a Tuesday).
- dccor-4a-gs-disabled-reload: `show virtual-service list` in the Guest Shell guide layout.
- dccor-4a-nxapi-jsonrpc-split: request and error response copied from the Sandbox page.
- dccor-4a-py-nonprivileged: `show user-account` and the `os.system('whoami')` rejection copied from the Python API page (prompt changed to N9K-1#).
- dccor-4a-py-script-args: first lines of deltaCounters.py from the Python API page (excerpt).
- Other exhibits are configuration, requests, Python input or a shell prompt, not command output.

## Doubts

- dccor-4a-nxapi-dont-ask uses `system mode maintenance`, one of the guide's `terminal dont-ask` examples; the stem does not say in which mode it is entered, and the answer does not depend on it.
- dccor-4a-py-nonprivileged: the fix "assign the dev-ops role" follows the definition (network-admin or dev-ops users are privileged); the guide does not show a before/after for this change.
- dccor-4a-dd-py-cli-apis: the `py_syslog()` distractor is explained from the scheduler example only (the guide does not document its module or arguments).
- dccor-4a-py-source-pipe does not say where `sys/cgrep` is stored; only "bootflash:scripts is the default directory of `source`" is stated.
- dccor-4a-nxapi-sandbox-replace and dccor-4a-nxapi-rest-put-post rely on the Sandbox Step 7 example (mtu removed after a POST of a replace payload) and on the REST PUT note (leaf nodes set to default).
- Overlap with dccor-4b (4.2.2 off-box Python): a planned question on `nxapi client certificate authentication two-step` was dropped because dccor-4b-py-nxapi-two-step-password tests the same fact; dccor-4b-py-offbox-transports also mentions `/ins` and JSON-RPC, while the 4a questions stay on request content and switch-side behaviour.
- Switch names (N9K-1), user names, IP addresses (192.0.2.x), job and applet names are invented sample values.
