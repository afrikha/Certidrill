# C-dcit-6 — course chapters 34, 41, 42, 43 (300-615 DCIT v1.2), English only

Date: 2026-12-23. Files in `content/dcit/course/chapters/`:

| File | Objectives | Words (`wc -w`) |
|---|---|---|
| `34-zoning-device-alias-cfs.en.md` | 3.2.2, 3.2.3, 3.2.4 | 2,169 |
| `41-eem-scheduler-shells.en.md` | 4.1.1, 4.1.2, 4.2.1 | 2,159 |
| `42-rest-json-xml-python.en.md` | 4.2.2, 4.2.3, 4.2.4 | 2,145 |
| `43-ansible-terraform.en.md` | 4.2.5, 4.2.6 | about 2,030 |

Check: `npx tsx factory/check-cert.ts dcit 34-… 41-… 42-… 43-…` → referential OK, 0 course problems in these chapters. The remaining problems belonged to chapters that other agents had not written yet.

## Sources read

- MDS 9.x: zones, device alias (Fabric guide), CFS (System Management guide). MDS troubleshooting guide 3.x, zones chapter (old: used for the method, the isolation reason and the `session:` field).
- Nexus 9000 10.6(x): EEM and scheduler (System Management guide); Bash, Guest Shell, NX-API CLI, NX-API REST, Python API (Programmability guide); NX-API and Python API (Troubleshooting guide).
- APIC: "Using the REST API" (REST API Configuration Guide, 4.2(x) and later); note 217879 "Troubleshoot a Slow APIC GUI" (throttling, `access.log`).
- docs.ansible.com: network debug guide, NX-OS platform options, check mode, error handling, `nxos_config`; ACI guide **2.9** (APIC errors 122, 400, 801: the current address answers 404).
- developer.hashicorp.com: debugging, plan, apply, init, validate, state locking, force-unlock, state rm, dependency lock file.

www.cisco.com pages were read with WebFetch, one per message. It returns extracts: quotes are short and not checked character by character.

## What was run

- Terraform 1.17.3 in the scratch folder: "Saved plan is stale", the state lock message, exit codes 0 and 2, "Inconsistent dependency lock file" (the plain `init` fails, `init -upgrade` works), "Required plugins are not installed", the refused connection with `CiscoDevNet/nxos`. In the lock exhibit, `Who` is changed and some lines are removed.
- ansible-core 2.22.1, `cisco.nxos` 14.1.0, `cisco.aci` 3.0.0 against closed ports and a small local HTTP server: the connection messages, and `Authentication failed: 401 …` (the text after 401 is my stand-in's, not that of a real APIC).
- The Python script of chapter 42 with a stand-in `cli` module: `TypeError` at line 7. A recent Python adds `, not 'str'` to the message; the chapter shows the shorter form of older versions.
- **Nothing was run on a switch, an MDS or an APIC.** The plan with `mtu` in chapter 43 is written in the format of a real plan, not produced by one.

## Doubts (question writers: do not rest an answer on these)

1. **Asterisk in `show zoneset active`**: no page read defines it. Chapter 34 shows it, as the guide does, and does not interpret it.
2. **Maximum size of the zone database**: 4096 KB per VSAN in one passage of the 9.x guide, 2097152 bytes in its `show zone status` examples, 2048 KB in the 3.x guide. No number in the chapter.
3. **Zoning session owner**: the 9.x examples all show `session: none`. The form with an owner (`cli [admin]`, or a remote domain) comes from the 3.x guide; the chapter describes it in prose.
4. **`show cfs merge status name device-alias`** is on the device alias page, not on the CFS page. To clear a session, only `clear dpvm session` (CFS page) and `clear device-alias session` were seen; chapter 34 names the second one. Do not ask for the command of another application, such as NTP.
5. **CFS IPv6 multicast address**: written in two ways on the same page. Not used.
6. **EEM keywords**: the guide says that keywords must be fully expanded in `event cli match`, and its own example matches `conf t`. Chapter 41 states the rule. No question on an abbreviated expression.
7. **EEM blocked command**: the guide says that the command does not run without `event-default`; it does not say what the user sees. The exhibit of chapter 41 shows the same prompt again, without a message: this is my reading. A question must state that the command has no effect.
8. **`terminal event-manager bypass`**: its scope (session or switch) is not stated on the page read.
9. **Remote user and scheduler**: the page says that remote users must authenticate before they create jobs. The exact message is not given.
10. **Scheduler exhibits**: layout from my knowledge of the guide's sample, with the fields and the message confirmed today; spacing not checked.
11. **Guest Shell**: the sample of `show guestshell detail` in the guide is for version 3.0(0.0). The page does not name the VRF of a command run without `chvrf`. "NX-OS 10.6(2) → 4.x by default" comes from the line "10.5(1) and later".
12. **NX-API workers**: the troubleshooting guide says one single-threaded worker, the programmability guide 4 workers (2 on small platforms). Chapter 42 only says that fast commands can wait behind a slow one.
13. **NX-API command timeout**: "fixed" at 300 seconds, but changed by `system server session cmd-timeout`, from 10.2(1)F or 10.2(3)F according to the passage. No question on the release.
14. **JSON-RPC -32602**: taken from the work of wave 12 (Developer Sandbox page), not read again. -32004 (bad credentials) was read today.
15. **PUT on NX-API REST**: the guide lists the full config replace for the N9K-92348GC-X. A question on PUT must say that the platform supports it.
16. **APIC session errors**: the guide does not print the message of an expired token. The text "Token was invalid (Error: Token timeout)" (code 403) was seen only in search extracts of a community page. Chapter 42 says "refused". No question on the code or the text.
17. **Single `ROW_` returned as an object**: seen in DevNet examples by an earlier agent, not stated by the guide. A question must show it in the exhibit.
18. **NX-OS Python**: the API page now carries a sentence that limits the 10.6(2)F support to two switches; it seems to concern new hardware. Not used.
19. **Ansible, unreachable or failed**: network modules reported `FAILED` for refused connections in my test, while the documentation says that `ignore_errors` does not cover connection failures. A question must show the recap.

## Access

- No site refused access. No page contained an instruction addressed to an AI.
- `references` of `course.yaml` stay empty (not in this task). No git command, no sub-agent.
