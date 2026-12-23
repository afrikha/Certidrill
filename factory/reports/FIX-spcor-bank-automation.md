# FIX-spcor-bank-automation — correction pass, SPCOR bank, domain `automation` (2026-12-23)

165 questions reread (lots 5a, 5b, 5c). 16 questions corrected in their text, exhibit or sources; 14 others changed only in the title of a reference. `CERT=spcor npx tsx factory/validate.ts --prefix spcor-5`: 165 files, 0 problem. `content:validate -- --cert spcor`: 0 problem, 0 warning. No retired product as a correct answer.

## Changed files

Answer that wasn't unique, or deciding fact that was only deduced:

- `spcor-5c-nc-dd-operations`: `copy-config` also gives the candidate the content of running, so two items fitted one target. The distractor is now `validate`. https://www.rfc-editor.org/rfc/rfc6241.txt
- `spcor-5c-nf-exporter-disabled`: the guide says "inactive" for a source interface without an address, and "disabled state" for an exporter without a source interface. The exhibit now shows the second case, which matches `Status: Disabled`; the answer is `source Loopback0`. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/netflow/configuration/guide/b-netflow-cg-asr9k-26xx/configuring-netflow.html and https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/netflow/command/reference/b-netflow-cr-asr9k/netflow-commands.html
- `spcor-5c-nf-exporter-is-normal`: explanation of option d, same fact, same guide.
- `spcor-5c-nc-xr-two-lines`: the explanation named the two lines in the wrong order, and `ssh server netconf port 830` was close to a valid answer; replaced by `ssh server netconf vrf MGMT`. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/24xx/system-management/configuration/guide/b-system-management-cg-asr9000-24xx/configuring-netconf.html
- `spcor-5a-yang-module-for-state`: the Cisco page doesn't define `cfg`, `oper` and `act`; their meaning is now in the stem. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/programmability/configuration/guide/b-programmability-cg-asr9000-26xx/drive-network-automation-using-programmable-yang-data-models.html
- `spcor-5a-scr-three-results`: RESTCONF also answers 409 for a locked or used resource; the stem now says that nobody else works on the routers. https://www.rfc-editor.org/rfc/rfc8040.txt (section 7)
- `spcor-5a-scr-post-to-item`: the stem says that the router follows RFC 8040, because the IOS XE page doesn't say what `PATCH` does on a missing resource. RFC 8040, section 4.6
- `spcor-5c-rc-call-an-rpc`: the stem names RFC 8040; the IOS XE page shows no `/restconf/operations` example. RFC 8040, section 3.6
- `spcor-5c-rc-empty-path`: the body now has the name and the type too; a body with the description only lacks the mandatory `type`. RFC 8040, section 4.5
- `spcor-5b-gnmi-dial-out-tunnel`: option b depended on a limit of the release (only Subscribe in the tunnel); it now tests the roles in gNMI. https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/telemetry/26xx/configuration/guide/b-telemetry-cg-ncs5500-26xx.pdf
- `spcor-5b-gnmi-change-plus-proof-of-life`: "according to the gNMI specification" added, as in the two other questions with this source. https://datatracker.ietf.org/doc/html/draft-openconfig-rtgwg-gnmi-spec-00

Sources and explanations:

- `spcor-5c-snmp-refuse-unencrypted`: no Cisco page read says that the level of the group is a minimum; RFC 3415 does (`vacmAccessSecurityLevel`) and replaces the SNMP guide. The exhibit is now presented as commands entered. https://www.rfc-editor.org/rfc/rfc3415.txt
- `spcor-5b-tf-workflow-new-project`: the old address redirects; replaced by the page that says that `init` comes first after writing. https://developer.hashicorp.com/terraform/cli/commands/init
- `spcor-5c-nc-xe-lost-after-power-cut`: explanation and second source, to separate it from `spcor-5b-gnmi-xe-set-after-reload` (opposite result: gNMI Set is saved). https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/26x/26x-programmability-cg/gnmi.html
- `spcor-5c-snmp-subset-of-links`: explanation, linkUp and linkDown are disabled by default on the subinterfaces of IOS XR; the title of its reference too. https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/system-management/b-system-management/m-snmp-server-commands.html
- `spcor-5c-nf-flows-not-added`: explanation, in line with the documented definition ("not added to the cache"). NetFlow command reference above.

Titles of references only (complete title read on the page):

- `spcor-5b-ztp-boot-file-ignored`, `-dd-who-proves-what`, `-https-is-not-enough`, `-order-image-already-right`, `-replacement-unit`, `-request-to-manufacturer`, `-usb-unsigned-config`: https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5xx/system-setup/24xx/b-system-setup-cg-24xx-ncs540/configure-secure-ztp.html
- `spcor-5c-snmp-graphs-mixed`, `-readable-but-silent`, `-speed-of-100g`, `-which-object-answers`: https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5xx/system-management/26xx/configuration/guide/b-system-management-cg-26xx-ncs540/implementing-snmp.html
- `spcor-5c-nf-how-many-entries`, `-shorter-active-timeout`, `-upload-counted-twice`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ntw-servs/b-network-services/m_fnf-fnetflow.html

## Doubts settled without a change

- Titles of the IOS XR gRPC, NETCONF (two) and YANG chapters, of the Cisco 8000 SNMP reference and of the telemetry introduction: confirmed on the pages.
- 5a: the four gRPC operations, the `+` sign of the NSO comparison, the references counted with XML templates, out of sync after a refusal in the commit queue (saved copies of the nso-docs.cisco.com pages).
- 5b: needs of the client for each gRPC mode, user name taken from the Common Name, `Active` with UDP, data lost during a reconnection, same VRF for source and destination, `tls-hostname` and its default value; IOS XE: PROTO for Subscribe only, Set saved, `gnxi secure-client-auth`, failure without the identity trustpoint; `ip http secure-client-auth` exists and concerns the HTTPS server; secure mode ignores the boot file name. RFC 8572: unsigned data and progress reports with a trusted server only.
- 5c: monitor map without an exporter, version of an exporter map in use, `bgp attribute-download`, `record mpls ipv4-fields`, `force-export`, default values reported only if set by a client, `aaa authorization exec`, `cisco-ia:save-config`, standard access lists only (IOS XE), users to create again after a change of the engine ID, no write view by default (IOS XE), key of a `PUT`.
- Close pairs named by the reports, and those found between the lots: different decisions, or a reason in each stem. `spcor-5b-mdt-interval-unit` (milliseconds) and `spcor-5b-gnmi-interval-nanoseconds` (nanoseconds) each name their interface.
- The calculations listed in the reports were checked again by reading; no error. The right answer is the longest option (ties included) in 34 of 120 `single` questions.

## Not confirmed / left as is

- The current gNMI specification on github.com was refused in earlier tasks and wasn't opened again: `spcor-5b-gnmi-replace-omits-mtu`, `-delete-before-update` and `-change-plus-proof-of-life` keep the expired draft -00.
- `Transport: udp` in `spcor-5b-mdt-udp-always-active`: no sample with this value was seen.
- `spcor-5c-snmp-subset-of-links`: the keywords `linkup` and `linkdown` of `snmp-server traps snmp` were seen in a search result on www.cisco.com, not on the pages opened.
- Most WebFetch answers are extracts; the end of some long pages wasn't read (gRPC, telemetry of IOS XE, NetFlow guide).

## Priority for the human review

- `spcor-5b-gnmi-replace-omits-mtu`, `spcor-5b-gnmi-delete-before-update`, `spcor-5b-gnmi-change-plus-proof-of-life`: their only source is an expired draft.
- `spcor-5b-mdt-source-in-wrong-vrf`: Cisco gives the rule; the session that doesn't open is the consequence that we give.
- `spcor-5c-snmp-cloned-router`: the case is built from RFC 3411 and RFC 3414; no Cisco page describes it.
- `spcor-5c-nf-addresses-under-labels`: the guide says that the record decides the type of packets; that the IPv4 monitor misses labeled packets is shown by the cache in the stem, not by a sentence of the page.

## Chapter to complete / correct

Only what the Q- reports don't say:

- `55-netflow-ipfix-snmp`, section on SNMP for IOS XR (optional): linkUp and linkDown are enabled by default on the main interfaces and disabled on the subinterfaces. https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/system-management/b-system-management/m-snmp-server-commands.html

## Access

Every www.cisco.com WebFetch was alone in its message. No refusal, no git, no sub-agent, no page saved in the repository. No page read addressed an instruction to an AI.
