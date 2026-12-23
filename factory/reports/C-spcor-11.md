# C-spcor-11 — COURSE, SPCOR (350-501 v1.1), English only (2026-12-23)

Files written in `content/spcor/course/chapters/`: `52-yang-netconf-restconf.en.md` (5.4.1, 5.9.1, 5.9.2), `53-nso-ansible-terraform-ztp.en.md` (5.3.1, 5.5.1, 5.6.1), `54-grpc-gnmi.en.md` (5.7.1, 5.7.2), `55-netflow-ipfix-snmp.en.md` (5.8.1, 5.10.1). `wc -w`: 1993, 2053, 1979, 2066. `npx tsx factory/check-cert.ts spcor` on the four chapters: 0 problem.

## Rule slip

**Once**, a www.cisco.com WebFetch was not alone in its message: the second read of the NCS 540 Secure ZTP page went with a WebSearch. All the others were alone. No `curl` on www.cisco.com, no git, no sub-agent.

## Sources (read 2026-12-23)

HTML pages of www.cisco.com were read through WebFetch, which returns extracts: check a quote before copying it. Three PDFs (telemetry, NetFlow, SNMP commands) were saved outside the repository and read as text.

- **52**: https://www.rfc-editor.org/info/rfc7950/ , RFC 6241, 6242, 8040, 8343; YANG models on IOS XR https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/programmability/configuration/guide/b-programmability-cg-asr9000-26xx/drive-network-automation-using-programmable-yang-data-models.html ; NETCONF on IOS XR, same book, `use-netconf-protocol-to-define-network-operation-with-data-models.html`, and https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/24xx/system-management/configuration/guide/b-system-management-cg-asr9000-24xx/configuring-netconf.html ; IOS XE https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/26x/26x-programmability-cg/netconf_protocol.html and `restconf_protocol.html` of the same book; the module `Cisco-IOS-XR-um-hostname-cfg` (YangModels repository on GitHub).
- **53**: https://nso-docs.cisco.com/nso-basics/nso-at-a-glance and the NSO pages on the device manager, services and NED administration; Ansible https://docs.ansible.com/projects/ansible/latest/getting_started/introduction.html , `network/user_guide/platform_iosxr.html`, `network_resource_modules.html`, `playbook_guide/playbooks_checkmode.html`, `collections/cisco/iosxr/iosxr_interfaces_module.html`; Terraform https://developer.hashicorp.com/terraform/intro , `language/state`, `language/resources/behavior`, `cli/commands/plan`, provider https://registry.terraform.io/providers/CiscoDevNet/iosxr/latest ; ZTP https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/710x/system-setup/configuration/guide/b-system-setup-cg-asr9000-710x/provision-ztp.html ; Secure ZTP https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5xx/system-setup/24xx/b-system-setup-cg-24xx-ncs540/configure-secure-ztp.html ; RFC 8572.
- **54**: gRPC on IOS XR https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/programmability/configuration/guide/b-programmability-cg-asr9000-26xx/use-grpc-protocol-to-define-network-operation-with-data-models.html and https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/programmability/24xx/configuration/guide/b-programmability-cg-ncs5500-24xx/use-grpc-protocol-to-define-network-operations-with-data-models.html ; gNMI drafts https://datatracker.ietf.org/doc/html/draft-openconfig-rtgwg-gnmi-spec-01 (and -00; expired); telemetry https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/telemetry/26xx/configuration/guide/b-telemetry-cg-ncs5500-26xx.pdf ; IOS XE https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/26x/26x-programmability-cg/gnmi.html ; grpc.io (introduction, core concepts, authentication); RFC 9846 (TLS 1.3).
- **55**: NetFlow on IOS XR https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/25xx/netflow/configuration/guide/b-netflow-cg-asr9k-25xx.pdf ; IOS XE https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ntw-servs/b-network-services/m_fnf-fnetflow.html and `m_fnf-ipfix-export.html`; RFC 3954, 7011, 2863; SNMP on IOS XR https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5xx/system-management/26xx/configuration/guide/b-system-management-cg-26xx-ncs540/implementing-snmp.html and the ASR 9000 SNMP command reference (6.3.x PDF, `chapter_010001.pdf`); IOS XE https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/snmp/configuration/xe-17-x/snmp-xe-17-book/nm-snmp-cfg-snmp-support.html and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/snmp/command/nm-snmp-cr-book/nm-snmp-cr-s5.html ; RFC 3411, 3414, 3416.

## Doubts (no question may depend on these)

1. **gRPC and TLS by default on IOS XR.** The 26.x guide says TLS is on by default, but its sample `show grpc` shows it disabled. Put `show grpc` or the configuration in the stem.
2. **gRPC certificates by release.** File paths changed with SSL profiles (25.4.1), and 26.4.1 has named servers with a default deny. No file path and no "minimal configuration" question.
3. **Dial-out with TLS.** Usable: the Common Name must match `tls-hostname`, or the destination address by default. Mutual TLS for dial-out isn't documented on the pages read, and the text on who presents `dialout.pem` is confusing.
4. **`State: NA` in the telemetry output.** The guide shows `Active` and `NA`, without a full list of causes. The output of chapter 54 is the guide's, with our names and `grpc` in place of `tcp`, abridged. A question may ask which half to examine (sensor path resolved, destination not active), not one exact cause.
5. **Writable running on IOS XR.** The hello printed in the guide lists `writable-running`, but its examples use the candidate and `commit`. No question on writing running directly on IOS XR.
6. **NETCONF rights on IOS XR.** The warning on `aaa authorization exec` is Cisco's. Don't build a question on the exact right of each group.
7. **RESTCONF and YANG Patch on IOS XE.** The page contradicts itself: no question.
8. **PUT on an interface.** The replacement comes from RFC 8040 and the Cisco page. The example of the lost IP address is a deduction: the stem must say that the body leaves the address out. A body without the mandatory `type` would be refused.
9. **NETCONF and RESTCONF symptoms** (last table of 52) and **certificate symptoms** (table of 54): deductions from the documented mechanisms, not Cisco lists. The stem must give the evidence.
10. **Classic ZTP over HTTP.** The IOS XR page describes the download over HTTP and says nothing on encryption: don't write that classic ZTP can't use HTTPS.
11. **Secure ZTP artifacts.** RFC 8572 accepts unsigned data from a trusted server; Cisco's page describes a flow with voucher and owner certificate, without saying whether they can be left out. The stem names the source (trusted or not, USB). The option numbers (143, 136) aren't in the course.
12. **NSO.** Reference counting of shared configuration, the commit queue and out of sync after a refusal are on the NSO pages. The time needed by a slow device isn't quantified: no figure.
13. **Ansible or Terraform.** Both can be declarative. A choice question needs a stem that decides (agentless tasks in order, or state file with plan and destruction), never "which is declarative".
14. **SNMP informs on IOS XR.** The NCS 540 page says both supported and not supported; the ASR 9000 command reference has the keyword. A question on trap against inform stays general or on IOS XE.
15. **Notification port on IOS XR.** The IOS XR page gives 161 as the default, the standard port is 162. The course writes `udp-port 162`: no question on the default.
16. **SNMP by release.** IOS XR 26.3.1 and 26.4.1 deprecate and restrict v1, v2c and older v3 modes; IOS XE has a secure mode that refuses v2c. No question on "works by default".
17. **IPFIX on IOS XR**: ingress only and UDP only are written for the ASR 9000. No question on egress. No default port of the collector as a deciding fact.
18. **`show flow monitor … cache` figures** in 55 are ours, consistent with the documented fields (added − expired = current, no loss). `Emergency aged` read as "cache full" follows the NetFlow vocabulary; the guide doesn't define the line.
19. **Keyword of the SNMPv3 user on IOS XE**: the syntax line says `privacy`, the examples of the same page say `priv`. The course uses `priv`; no question on the word.

## For the question writers

- 5.3, 5.4, 5.5, 5.6: "Describe". No playbook line, no HCL, no NSO command to remember. `sync-from` and `sync-to` are usable as names of actions.
- Good evidence for faults: `<ok/>` without a commit; candidate enabled on IOS XE; missing `ssh server netconf`; exporter without a source address; monitor map without an exporter; sampling rate not applied; `snmp-server host` without the traps line; user level under the group level.
- Units: `sample-interval` in milliseconds (IOS XR telemetry), `sample_interval` in nanoseconds (gNMI).

## Access

- 404: the gNMI specification page guessed on www.openconfig.net; the expired IETF drafts and the Cisco guides were used instead. No 401, 403 or 429, and no other client was used for a refused page.
- The NSO documentation points to an `llms.txt` index; it was opened once as data. No page read addressed an instruction to an AI. No page saved in the repository.

## Chapter to complete / correct

None known. `references: []` stays empty in `course.yaml` (not edited): the addresses above on accepted hosts can fill it.
