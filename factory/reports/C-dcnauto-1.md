# C-dcnauto-1 — course report (2026-12-22)

Chapters written (English only): `00-getting-started`, `11-yang-models` (1.1.1), `12-aci-network-centric` (1.2.1), `13-dpu-smart-switches` (1.3.1). `check-cert.ts` and `content:validate`: 0 problem in the four chapters.

## Checked by running

- **pyang 2.7.1** on the modules published for NX-OS 10.6(4) (`github.com/YangModels/yang`, `vendor/cisco/nx/10.6-4`). The `hold-time` tree with the deviation module is the real output. The native and OpenConfig trees are excerpts of real output (lines removed, column spacing tightened). Every element of the native XML payload was found in the module by a script. The `/System` nodes of chapter 13 were read in the tree.
- **ACI payload** (chapter 12): parsed as JSON; class and attribute names and defaults compared with the `CiscoDevNet/aci` provider documentation on GitHub and the DCACI chapters. Not sent to an APIC.
- No NX-OS command was run on a device.

## Facts for the question writers

- **IETF models on NX-OS**: the published 10.6(4) `hello` announces no `ietf-*` data model and the 10.6(x) guide describes only the device model and OpenConfig. `ietf-interfaces.yang` is in the directory because OpenConfig imports it. No Cisco sentence was found that says "not supported": word questions on what the device announces.
- **`feature openconfig`** is required in 10.6(x), in addition to the protocol feature. The guide's own example shows `feature netconf` at that step (documentation error).
- **DPU mode**: a VRF or VLAN listed under `service firewall` is dropped until the firewall is in service and a rule permits the traffic.

## Doubts

- `www.cisco.com` pages were read with WebFetch, which summarizes: outputs quoted in chapter 13 (`show service-acceleration status details`) come through it, with the loopback adapted to the example.
- **Pinning mode**: the guide writes `service dpu load-balance pinning` as command and `service dpu load-balance mode pinning` in the running configuration. The course gives no command; don't ask it.
- **Hypershield licence**: the data sheet still says "when available"; the FAQ and R-cisco-20 say it is sold. The course says "subscription, purchased separately".
- **`SvcInstance-list`** key value for Hypershield isn't documented, so the course gives no payload for it.
- **OpenConfig interface name** `eth1/5`: the gNMI chapter has no Ethernet example; same form as chapter 15.
- The 100G model has four DPUs (guide); two DPUs for the 48-port model come from the `show module` example of the guide.
- Chapter 00: the pairs that concern chapters 23 to 52 are short reminders, not re-verified here (sources: A-dcnauto and R-cisco-20).
- `references` in `course.yaml` stay empty: not in this task.

## Main sources

NX-OS 10.6(x) Programmability Guide (`m-yang`, `chapter-1`, `m-netconf-agent`, `chapter-2`, `m-gnmi`); Smart Switches Configuration Guide for DPU Security Mode 10.6(x); N9300 Series Smart Switches FAQ and data sheet; ACI Design Guide; ACI Contract Guide. The N9300 Hypershield troubleshooting page returned no usable text and was not used. No site refused access.
