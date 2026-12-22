# C-enauto-1 — course report (2026-12-22)

Chapters written (English only): `00-getting-started`, `11-yang-models-netconf-restconf` (1.1.1, 1.2.1, 1.5.1), `12-json-xml-payloads` (1.3.1, 1.4.1), `21-netmiko` (2.1.1). `check-cert.ts` and `content:validate`: 0 problem in the four chapters.

## Checked by running

- **pyang 2.7.1** (PyPI): the tree of chapter 11 is its output, character for character, on two teaching modules written for this course (`example-site`, `example-site-poe`). They are fictional, not Cisco or IETF modules. All pyang options quoted come from its help and man page.
- **Payloads of chapter 12**: both JSON bodies converted with `jtox` + `json2xml` and compared with the XML written in the chapter (same elements and values; only the canonical form of a decimal and the identity prefix differ). The error messages of the last table are real outputs. No payload was sent to a device.
- `json2xml` 2.7.1 crashes with Python 3.13 when it writes to standard output: the chapter always uses `-o`.
- **Netmiko 4.8.0** (PyPI, compared with `ktbyers.github.io/netmiko/docs/`): defaults, exceptions and scripts were run against a local SSH server that imitates an IOS prompt, not a real IOS XE device. `file_transfer`, `SSHDetect` and `difflib` were read or compiled, not run.

## Sources read

IOS XE 17.18.x Programmability Configuration Guide (NETCONF, RESTCONF), Catalyst Programmability and Automation white paper, YANG Suite pages on developer.cisco.com and tech note 224944 on www.cisco.com, openconfig.net schema documentation, RFC 6241, 6242, 7950, 7951, 8040, 8340, 8343, 8344.

## Doubts

- **YANG Patch on IOS XE**: the 17.18.x RESTCONF page lists it both as a restriction and as supported (RFC 8072). The chapter doesn't take a side; no question should depend on it.
- **Candidate datastore and RESTCONF**: the interaction (409 `in-use`, automatic commit) is quoted from RFC 8040. The IOS XE guide doesn't describe it.
- **Top-level names**: some Cisco examples send unqualified JSON (`{"severity": "alerts"}`). The course follows RFC 7951 (qualified top-level member). Questions should not use an unqualified body as the wrong option when it is the only difference.
- **ietf-interfaces revision on IOS XE** not verified: the chapter only says that revisions differ between releases.
- **Native `description` path** (chapter 11) comes from general knowledge of `Cisco-IOS-XE-native`; the module itself couldn't be read (no GitHub access). The rest of the native payload follows the `show running-config | format` sample of the guide.
- **Chapter 00**: the lines on later chapters (ZTP and PnP, Catalyst Center tasks, ISE ERS and OpenAPI, MCP, Jinja and Velocity, base paths) are short reminders not re-verified here; align them if chapters 24 to 53 say otherwise.
- `cisco.com` refused `curl` for the RESTCONF page (HTTP 403); it was read with WebFetch, which summarizes, so quotes from it were not compared with the original text.
- `references` in `course.yaml` stay empty: not in this task.
