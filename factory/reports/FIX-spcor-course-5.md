# FIX-spcor-course-5 — correction pass, SPCOR course, chapters 51 to 55 and their quizzes (2026-12-23)

5 chapters and 1 quiz file changed. No bank question changed: no correction makes one wrong. Each chapter stays within the 2,200 words of `course.yaml`; a few sentences were shortened to make room. `check-cert.ts spcor`: 0 problem. `check-quiz.ts spcor`: 0 problem, 0 warning. `content:validate -- --cert spcor`: 0 problem, 0 warning.

Base addresses: XE = https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/26x/26x-programmability-cg/

## Changed files

Errors and imprecise sentences:

- `54-grpc-gnmi.en.md`, `gnmi-xe`: the client does **not** always send a user name and a password; password, certificate or both, according to the configuration. XE `gnmi.html`
- `55-netflow-ipfix-snmp.en.md`, `snmp-config`: "no write view, so read only" is now limited to IOS XE. For IOS XR, the chapter says that Cisco's pages disagree and gives the check (`show snmp group`). https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5xx/system-management/26xx/configuration/guide/b-system-management-cg-26xx-ncs540/implementing-snmp.html (v1default) against https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/system-management/b-system-management/m-snmp-server-commands.html (nothing defined)
- `51-apis-rest-scripts.en.md`: `quote` encodes the slash only with `safe=''` (https://docs.python.org/3/library/urllib.parse.html); 401 can also mean an operation that isn't authorized in RESTCONF (https://www.rfc-editor.org/rfc/rfc8040.txt, sections 7 and 12); gNMI also exists on IOS XE, as chapter 54 says (XE `gnmi.html`).
- `52-yang-netconf-restconf.en.md`, last table: 401 also covers the rights of the user (RFC 8040); exam trap on RESTCONF and the candidate made exact (RFC 8040, section 1.4).

Additions, each one used by a bank or quiz question:

- `52-yang-netconf-restconf.en.md`: inheritance of `config false`, `mandatory`, `leafref`, key with several leaves, safe revision, `deviation` (https://www.rfc-editor.org/rfc/rfc7950.txt); module prefix in JSON (RFC 7951, section 4); end of a confirmed commit with its session, owner of a lock, lock refused, changes discarded, owner 0 (https://www.rfc-editor.org/rfc/rfc6241.txt, sections 7.5, 7.6, 8.3.5 and 8.4); default values on IOS XR (https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/programmability/configuration/guide/b-programmability-cg-asr9000-26xx/use-netconf-protocol-to-define-network-operation-with-data-models.html); session limit and idle timeout (https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/24xx/system-management/configuration/guide/b-system-management-cg-asr9000-24xx/configuring-netconf.html); `cisco-ia:save-config` (XE `netconf_protocol.html`); GET parameters, several keys, `operations`, `If-Match`, `PUT` on the datastore (RFC 8040).
- `53-nso-ansible-terraform-ztp.en.md`: CLI and generic NED (https://nso-docs.cisco.com/guides/administration/management/ned-administration); `sync-from` doesn't import services (https://nso-docs.cisco.com/guides/operation-and-usage/operations/managing-network-services); order of the tasks, batches, failures and check mode of Ansible (`playbooks_strategies`, `playbooks_error_handling`, `playbooks_checkmode` under https://docs.ansible.com/projects/ansible/latest/playbook_guide/); `init`, no rollback, import, lock, sensitive values, objects outside the state (https://developer.hashicorp.com/terraform/cli/commands/apply , `/cli/commands/init`, `/language/import`, `/language/state/locking`, `/language/manage-sensitive-data`, `/language/resources`); untrusted server, progress reports, encryption, expiry of the voucher (https://www.rfc-editor.org/rfc/rfc8572.txt); boot file name ignored in secure mode (NCS 540 Secure ZTP chapter, read by FIX-spcor-bank-automation, not reopened).
- `54-grpc-gnmi.en.md`: heartbeat (https://datatracker.ietf.org/doc/html/draft-openconfig-rtgwg-gnmi-spec-00); PROTO for Subscribe only, Set saved (XE `gnmi.html`); UDP always active, source interface in the VRF of the destination, gNMI dial-out in a tunnel (https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/telemetry/26xx/configuration/guide/b-telemetry-cg-ncs5500-26xx.pdf); new short section `dial-out-xe` (5.7.1) (XE `model-driven-telemetry.html`).
- `55-netflow-ipfix-snmp.en.md`: sequence number (https://www.rfc-editor.org/rfc/rfc7011.txt, section 3.1); version of an exporter map in use, `bgp attribute-download`, `force-export` (ASR 9000 NetFlow guide); `Status: Disabled` (NetFlow command reference, from the bank correction); `match transport destination-port`; engine ID, time window (https://www.rfc-editor.org/rfc/rfc3414.txt); `ifHighSpeed` (RFC 2863); `ifindex persist` and default for link notifications (Cisco 8000 SNMP reference above); standard access list on IOS XE (from the bank correction).

Quiz:

- `quizzes/54-grpc-gnmi.yaml`: question 04, the stem now says that the gRPC server listens only in the VRF of the exhibit (the refusal was a deduction), and the explanation follows; question 03, second source added (XE `gnmi.html`), because the first one is an expired draft.
- `quizzes/52-…`, question 10: no change. The doubt is settled: the page says that NETCONF restarts and that the sessions in progress end when the candidate is enabled, and also when it is disabled.
- Quizzes 51, 53 and 55: no change. The deciding facts of the questions listed as doubts are in the stem or in the RFC that they cite.

## Not confirmed / left as is

- `gnxi secure-password-auth`: the XE page lists this command also for the case "mutual TLS" alone, which looks like a misprint, and gives no default. The chapter gives the three possibilities, not the exact lines for each.
- Quiz 54, question 06: Cisco describes a lost connection, not a restart of an IOS XR router. The stem says that the configuration comes back unchanged; left as is.
- The gNMI page of IOS XE shows the models, the encodings and the version only in a sample answer to Capabilities, not in a sentence.
- The PDF of the NCS 5500 telemetry guide, the ASR 9000 NetFlow PDF, the RFCs and the NSO pages were read in the texts saved by earlier tasks on the same day.
- Not added, for lack of room: order of the mutual TLS handshake (the stem of quiz 54, question 07, gives the rule); interface subsets of SNMP on IOS XR (used by `spcor-5c-snmp-subset-of-links`, whose exhibit shows the lines).
- `18-management-plane-ddos` (other agent): its row on 403 is right for HTTP in general; chapter 51 now adds the RESTCONF case.

## Priority for the human review

- `54-grpc-gnmi`, sections `gnmi-xe` and `dial-out-xe`.
- `55-netflow-ipfix-snmp`, `snmp-config`: default write view of IOS XR, two official pages that disagree.
- `spcor-qz-54-03`, `54-04`, `54-06` and `54-07`.

## Access

**Rule slip, four times**: a www.cisco.com WebFetch went out in the same message as local shell commands (reads of the repository and of saved texts): XE `netconf_protocol.html`, the ASR 9000 26.x NETCONF chapter, the second read of XE `gnmi.html`, and the ASR 9000 24.x `configuring-netconf.html`. The five others were alone. Never two WebFetch calls in one message, and no `curl` on that site. One WebSearch limited to www.cisco.com, sent with a shell command.

WebFetch returns extracts, and the end of XE `model-driven-telemetry.html` wasn't read. No refusal. No git, no sub-agent, no page saved in the repository. No instruction addressed to an AI was followed.
