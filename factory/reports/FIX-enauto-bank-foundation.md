# FIX-enauto-bank-foundation — questions `enauto-1a-*` and `enauto-1b-*` (68 files)

Date: 2026-12-22. All 68 questions read against chapters 11 and 12, the RFC texts and the Cisco pages below. 14 files changed; everything stays `status: draft`; ids, objectives, types, difficulty and answers unchanged. `content:validate -- --cert enauto`: 0 problem(s), 0 warning(s).

Re-run with pyang 2.7.1 (PyPI): the IETF trees quoted in the exhibits, the two skeletons, the `json2xml` list error, the clean conversion of the invalid payload, the `ietf-key-chain` and `ietf-vrrp` payloads. The IOS XE 17.18.1 modules were read from the YangModels copy already present in the scratch folder. No device and no YANG Suite instance was used.

## Changed files

- enauto-1a-dd-module-role, enauto-1a-interfaces-state-rev, enauto-1a-library-conformance: reference RFC 7895 (obsoleted) replaced by RFC 8525; it still defines `modules-state`, as deprecated, and `conformance-type`. https://www.rfc-editor.org/rfc/rfc8525.html
- enauto-1a-native-augment-eem: the exhibit put `container manager` directly in the `augment`; the 17.18.1 module uses a grouping. Exhibit and explanation follow the module; the white paper (says nothing about augmentation) replaced by the NETCONF guide, whose sample output shows augmented nodes with their own namespace. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/netconf_protocol.html
- enauto-1a-native-path-key: reference replaced by the NETCONF guide, which shows `<GigabitEthernet><name>2</name>` (the white paper doesn't show the key). Same URL.
- enauto-1a-netconf-only-multi: the stem now limits the choice to NETCONF and RESTCONF, since gNMI also offers dial-in telemetry. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/model-driven-telemetry.html
- enauto-1a-oper-cpu: added the telemetry guide, which names `Cisco-IOS-XE-process-cpu-oper` and its `five-minutes` leaf. Same URL as above.
- enauto-1b-json-data-wrapper-resource: the stem gave the same address to two routers; the second one now replaces R1. https://www.rfc-editor.org/rfc/rfc8040.html
- enauto-1b-json-jtox-command: with only the two modules named, `json2xml` refuses `iana-if-type:ethernetCsmacd` (tested). The stem now says that the payload has no `type`, and the explanation gives the rule; pyang also refuses two modules with `-f yin` (tested). https://www.rfc-editor.org/rfc/rfc7951.html
- enauto-1b-json-passes-json2xml: same cause. The stem now says that the driver file includes `iana-if-type`; with it, the conversion succeeds as the question states (tested). https://www.rfc-editor.org/rfc/rfc7951.html
- enauto-1b-json-yangsuite-missing-augment: reference replaced by the YANG Suite page on module sets, which has an "Augmenting modules" section. https://pubhub.devnetcloud.com/media/yang-suite/docs/user/yangsuite-filemanager/define_yangset.html
- enauto-1b-xml-escape-ampersand: RFC 7950 replaced by the XML recommendation, section 2.4. https://www.w3.org/TR/xml/
- enauto-1b-xml-replace-address-only: explanation of option c: `type` is mandatory in the model, so its loss is an error, not only a lost value. https://www.rfc-editor.org/rfc/rfc8343.html
- enauto-1b-xml-show-run-config-element: prompt `R1#` instead of `Device#`, and the stem names R1. NETCONF guide, URL above.

## Doubts of the Q reports, settled without a change

- deviation-mtu: among the 17.18.1 capability files, only the Catalyst 9K one lists `cisco-xe-switching-openconfig-interfaces-deviation`; the router files (C8000V, C8500, ISR 1000, ASR 1000) do not, nor does the Catalyst 9200 one. It is the only 17.18.1 module that deviates this `mtu` leaf. The Catalyst 9300 of the stem falls under the Catalyst 9K file.
- interfaces-state-rev: `ietf-interfaces` 2014-05-08 in the YANG library files of both platforms.
- hello-yang11: `Cisco-IOS-XE-native` is absent from the 17.18.1 Catalyst 9000 capability file; the guide says that Cisco models are in YANG 1.1 from 17.10.1 and recommends `ietf-yang-library`.
- deprecated-1718: default change and command confirmed in the guide; the `pruning` leaf is deprecated in the 17.18.1 module and `pruning-config` is current.
- candidate-effects-multi, lock-kill-session: warning text, lost sessions, running not writable, release of locks by `kill-session` confirmed in the NETCONF guide.
- netconf-only-multi: the telemetry guide lists NETCONF, gRPC and gNMI as transports, not RESTCONF; the RESTCONF page lists "Notifications and event streams" as a restriction; "RESTCONF does not support confirmed commit" is in the NETCONF guide.
- ports-firewall: 830 is stated in the NETCONF guide; the RESTCONF page uses `:443` in its example URI but has no sentence on the default.
- YANG Suite: menus (**Setup > YANG module sets**, **Explore > YANG**, **Protocols > NETCONF**), columns, default `merge`, `delete` on the leaf, **Clear Values**, **Build RPC**, **Run RPC**, **Generate APIs** confirmed on the pages under https://pubhub.devnetcloud.com/media/yang-suite/docs/user/

## Not confirmed / left as is

- The reply of a real device to a payload with the unsupported `mtu` leaf, and to a disabled deprecated element, isn't documented. The stems only say "reject" and "no longer works".
- Whether IOS XE accepts the `http://tail-f.com/ns/config/1.0` wrapper in an `edit-config`: not documented; the stem asks about RFC 6241.
- YANG Patch: the 17.18.x RESTCONF page still lists it both as a restriction and as a feature. No question depends on it.
- No accepted page documents the options of pyang and `json2xml`; they were checked with the program's help and by running it. The three questions concerned keep the encoding RFCs as references.
- Near-duplicates: none with the same objective and the same decision. Closest pairs, kept: json-data-wrapper-resource and json-put-leaf-resource (list entry, leaf); xml-dd-pyang-options and xml-skeleton-command (role of the options, complete command). No contradictory answers.

## For the course task (chapters not edited)

- Chapter 11, `model-families`: the table and the bullet on revisions cite RFC 8343 only. Add that IOS XE 17.18.1 implements `ietf-interfaces` revision 2014-05-08 (RFC 7223), so operational data is under `/interfaces-state` on these devices.
- Chapter 11, `deviations` and `restconf`: `modules-state` is still what the Cisco guide shows, but RFC 8525 deprecates it in favour of `/yang-library`. One sentence is enough.
- Chapter 12, `pyang`: add that every module used by the payload, including `iana-if-type` for `"type": "iana-if-type:ethernetCsmacd"`, must be on the `pyang -f jtox` command line. Otherwise `json2xml` stops with `is not a valid value of "identityref" type`. This applies to the interface payload of the same chapter.
- Chapter 12, `yang-suite`: optional addition: the module set page has an "Augmenting modules" section that suggests modules such as `ietf-ip`.
