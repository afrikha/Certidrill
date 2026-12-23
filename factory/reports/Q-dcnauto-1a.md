# Q-dcnauto-1a — question report (2026-12-22)

45 questions in `content/dcnauto/questions/foundation/`, prefix `dcnauto-1a-`: 1.1.1 = 23 (`ym-*`), 1.2.1 = 22 (`nc-*`). Types: single 32, multi 8, dragdrop 3, ordering 2 (one single fewer than the approximate mix, to reach 45). Difficulty: 11 easy, 23 medium, 11 hard. The correct option is the longest in 9 of 32 `single` questions.

## Checked by running

- pyang 2.7.1 on the modules published for NX-OS 10.6(4): trees, deviation output, keys, `rw` / `ro` marks. Exhibits are excerpts with some leaves removed and spacing tightened. The `hello` lines come from Cisco's published `netconf-capabilities.xml`.
- The two Python exhibits (bridge domains, EPGs) were run. Nothing was run on a switch or on an APIC. JSON objects "read from the APIC" are built from the class and attribute names of the `CiscoDevNet/aci` provider pages.

## Doubts

- `www.cisco.com` pages were read with WebFetch, which summarizes and quotes only short passages.
- `nc-fault-static-path`: the message is the one of "Troubleshoot ACI Access Policies", with the VLAN and the EPG names changed. Cisco's example goes through `invalid-vlan` first when the EPG has no domain; the question asks for the two sides of the chain, so both answers hold.
- `nc-silent-host-proxy`: the drop on the spine and the flooding recommendation are Cisco's; the backup server scenario is reasoning.
- `ym-order-release-change`: Cisco asks to review the models before an upgrade; the four detailed steps follow from the constraints in the stem.
- `ym-trunk-default-range`: Cisco states the overlap rule and the removal of `1..4094`, but the page gives no error text, so the stem gives none.
- No question says that NX-OS "does not support" IETF models: `ym-hello-no-ietf` relies on the announced capabilities.
- Provider pages: the default branch is now `develop`; the links use it. The browser title of `application_epg.md` is inferred from the three other pages of the same folder.

## Chapter to complete / correct

- `12-aci-network-centric`, section `bridge-domain-settings`, table row "ARP flooding | `arpFlood` | `no` | `yes` | `yes`": the Design Guide says of this option, "This option applies only if unicast routing is enabled on the bridge domain." Add this sentence, because the Layer 2 phase of the table has unicast routing off. Source: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-application-centric-infrastructure-design-guide.html
- `11-yang-models`: nothing to correct.
