# Q-enauto-1b — question report (2026-12-22)

40 questions, prefix `enauto-1b-`, folder `foundation`: 1.3.1 ×14, 1.4.1 ×13, 1.5.1 ×13. Types: single 29, multi 7, dragdrop 3, ordering 1. Difficulty: 10 easy, 20 medium, 10 hard. `factory/validate.ts` and `content:validate`: 0 problem.

## Checked by running

- **pyang 2.7.1** (PyPI): the trees are its output on the IETF modules bundled with the package (`ietf-system`, `ietf-interfaces`, `ietf-ip`, `ietf-routing`, `ietf-ipv4-unicast-routing`, `ietf-vrrp`, `ietf-key-chain`, `ietf-alarms`, `ietf-snmp`, `ietf-network-instance`), shortened by removing lines. Exceptions: the `mp` tree is the RFC 8340 figure, because pyang prints `rw` for that node. `example-monitor` and the deviation module of R1 are fictional modules written for this batch.
- The skeletons, the `json2xml` error and the clean conversion of an invalid payload are real results.
- The main payloads and URIs (valid and invalid) were tested with `yangson`, which applies RFC 7951, choices and `ro` nodes. It doesn't check the order of keys in XML: that rule comes from RFC 7950 section 7.8.5.
- Nothing was sent to a device or run in YANG Suite.

## Doubts

- **No accepted page documents the options of pyang and `json2xml`** (`-f jtox`, `-f sample-xml-skeleton`, `-F`, `--deviation-module`): they come from the help and man pages of the package. The questions `json-jtox-command`, `xml-skeleton-command` and `xml-dd-pyang-options` cite the encoding RFCs instead; RFC 8340 names only the tree options. If the host list changes, add the pyang project page.
- **YANG Suite**: the DevNet page "Defining a YANG module set" didn't answer (time-out); the module set facts come from the Catalyst white paper and the other DevNet pages, read with WebFetch, which summarizes. Button and column names are worth one look in the tool. The value `delete` in the **Operation** column is confirmed by the DevNet page.
- **`show running-config | format netconf-xml`**: the 17.18.x guide shows the wrapper `config xmlns="http://tail-f.com/ns/config/1.0"`. `xml-show-run-config-element` applies RFC 6241 to it; whether IOS XE tolerates that wrapper in an `edit-config` wasn't tested, and the stem asks about the RFC.
- **IETF modules on IOS XE**: `ietf-vrrp`, `ietf-alarms`, `ietf-key-chain`, `ietf-network-instance` are used as published models. The stems say that the device implements them; no statement is made about their support on IOS XE.
- Points avoided, from the course reports: YANG Patch on IOS XE, status code of PATCH on a missing resource, an unqualified top-level name as the only error of an option for a Cisco device.
