# Q-spcor-5b — 50 questions, SPCOR domain `automation`, objectives 5.5.1, 5.6.1, 5.7.1, 5.7.2 (2026-12-23)

Files: `content/spcor/questions/automation/spcor-5b-*.yaml`, English only, `status: draft`.
Check: `CERT=spcor npx tsx factory/validate.ts --prefix spcor-5b-` → 50 files, 0 problem(s).

| Objective | Count | Ids |
|---|---|---|
| 5.5.1 Ansible, Terraform | 13 | `cm-*`, `tf-*` |
| 5.6.1 Secure ZTP | 12 | `ztp-*` |
| 5.7.1 gRPC, dial-in and dial-out | 13 | `grpc-*`, `mdt-*`, `xe-dialout-*` |
| 5.7.2 gNMI | 12 | `gnmi-*` |

Types: single 37, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 26 medium, 12 hard. Exhibits: 20.
Right answers of the `single` questions: a 9, b 9, c 9, d 10. The right answer is the longest option in 9 of 37. One question has `shuffle: false`: `gnmi-interval-nanoseconds`.

## Sources read

- www.cisco.com, one WebFetch per message, never `curl`: gRPC on IOS XR (ASR 9000 26.x, both parts), Secure ZTP (NCS 540 24.x), gNMI on IOS XE 26 (twice), model-driven telemetry on IOS XE 26 (twice, first 100,000 of 126,424 characters), telemetry introduction (NCS 540 24.x), dial-out page of the Cisco 8000 24.x guide (an introduction only, not cited).
- Telemetry guide NCS 5500 26.x (PDF): WebFetch returned only its outline, so I read the text that C-spcor-11 had extracted from the same PDF.
- RFC 8572 and the gNMI drafts -00 and -01 (datatracker.ietf.org, expired): also the text copies of C-spcor-11.
- docs.ansible.com, developer.hashicorp.com, grpc.io: read with `curl` today.

WebFetch returns extracts. Outputs keep the field names of the Cisco samples, with our addresses and names. No command was run on a device.

## Calculations

- `mdt-interval-unit`: 30 s × 1000 = 30000 ms (IOS XR `sample-interval`).
- `gnmi-interval-nanoseconds`: 30 × 1,000,000,000 = 30,000,000,000 ns; 30000 ns = 30 µs; 30,000,000 ns = 30 ms.

## Points for the human review

- `gnmi-replace-omits-mtu`, `gnmi-delete-before-update`, `gnmi-change-plus-proof-of-life`: they rest on the gNMI draft -00 (complete text, expired), because the current specification on github.com was refused (403) in earlier tasks and wasn't tried again. The first two stems say "according to the gNMI specification"; the third doesn't.
- `mdt-udp-always-active`: the sentence on the state `Active` with UDP is Cisco's. The line `Transport: udp` in the exhibit follows the format of the samples with `tcp` and `grpc`; no sample with `udp` was seen.
- `mdt-source-in-wrong-vrf`: Cisco gives the rule (same VRF). The session that doesn't open is the consequence that we give; no page describes the symptom.
- `mdt-resolved-not-active`: asks only which half to examine first, as the doubt 4 of C-spcor-11 allows.
- `grpc-cn-is-the-user`: the user name taken from the Common Name is on the page. The refusal of an unknown user is given in the stem.
- `xe-dialout-mtls-profile`: the facts are in a table, because the exact keywords of the two trustpoints weren't in the extract.
- `gnmi-xe-require-client-cert`: `ip http secure-client-auth` is a distractor from general knowledge of IOS XE; its page wasn't opened today.
- `gnmi-dial-out-tunnel`: IOS XR supports only Subscribe over the tunnel in the guide 26.x. The stem names IOS XR. Read again if the guide changes.
- `ztp-expired-voucher`: the stem says that the clock is correct, because RFC 8572 asks for the date check only in this case.
- `ztp-boot-file-ignored`: one sentence of the Cisco page (secure mode ignores the boot file name). The number of the DHCP option isn't in the question.
- Titles: the Secure ZTP reference uses the chapter title, the browser title wasn't returned. The two Terraform pages on the state have the same title, "State". The browser title of the telemetry introduction is rebuilt from the search result.

## Not tested, on purpose

Default state of TLS on IOS XR, certificate paths, named gRPC servers and default authorization of 26.4.1, `gnxi secure-password-auth` (the extract of the page is ambiguous), "which tool is declarative", NSO (batch 5a).

## Overlap

- `spcor-5a-api-grpc-can-remove` asks which gRPC operations of IOS XR can remove configuration; `gnmi-replace-omits-mtu` asks for the value after a gNMI `replace`.
- `spcor-5a-api-stop-polling` chooses a subscription instead of requests; `gnmi-two-triggers` and `gnmi-change-plus-proof-of-life` choose the trigger.
- No file of batch 5c existed when this batch was finished: compare them once it is written.

## Access

No refusal (401, 403, 429). One 404 on a guessed address of the ASR 9000 telemetry guide 26.x. No page addressed an instruction to an AI. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

Chapter `54-grpc-gnmi`:

- Section `gnmi-xe`, sentence "The client still sends a user name and a password with each call.": to check. The IOS XE 26 page lists password only, mutual TLS only, or both. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/26x/26x-programmability-cg/gnmi.html
- To add in the same section (tested): "PROTO is supported for Subscribe, but not for Get and Set. A successful Set is also saved, so it survives a restart." Same source.
- To add in `gnmi-operations` (tested): "A heartbeat interval makes the router send an ON_CHANGE value again once per interval, even if it hasn't changed." Source: https://datatracker.ietf.org/doc/html/draft-openconfig-rtgwg-gnmi-spec-00
- To add in `dial-modes` or `dial-out-xr` (tested):
  - "With UDP, the destination is shown as active whatever the state of the collector." Source: https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5xx/telemetry/24xx/b-telemetry-cg-24xx-ncs540/telemetry-introduction.html
  - "The source interface must be in the VRF of the destination group." and "gNMI can also dial out on IOS XR: the router opens a gRPC tunnel, and the collector sends its Subscribe in it. Only Subscribe is supported, and only with TLS." Source: https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/telemetry/26xx/configuration/guide/b-telemetry-cg-ncs5500-26xx.pdf
- To add, a short section on dial-out from IOS XE (tested twice): `telemetry ietf subscription`, `receiver ip address … protocol grpc-tcp` or `grpc-tls` with a profile; the profile holds the trustpoint of the authority and, for mutual TLS, the one of the router. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/26x/26x-programmability-cg/model-driven-telemetry.html

Chapter `53-nso-ansible-terraform-ztp` (optional, tested):

- Section `ansible`: "By default, a task runs on all the devices before the next one. A play can be divided into batches. When a task fails on a device, Ansible stops for this device only and undoes nothing. A module without support for check mode reports nothing." Sources: https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_strategies.html , https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_error_handling.html , https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_checkmode.html
- Section `terraform`: initialization between write and plan; no rollback after a failed apply; import of an existing object; a *sensitive* value stays readable in the state; locking of a shared state. Sources: https://developer.hashicorp.com/terraform/cli/commands/apply , https://developer.hashicorp.com/terraform/language/import , https://developer.hashicorp.com/terraform/language/manage-sensitive-data , https://developer.hashicorp.com/terraform/language/state/locking
- Section `secure-ztp-flow`: progress reports go only to a trusted server; the data can be encrypted with the public key of the router; the voucher can expire. Source: https://www.rfc-editor.org/rfc/rfc8572.html
- Section `classic-ztp`: "In secure mode, IOS XR ignores the boot file name of the DHCP answer." Source: https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5xx/system-setup/24xx/b-system-setup-cg-24xx-ncs540/configure-secure-ztp.html
