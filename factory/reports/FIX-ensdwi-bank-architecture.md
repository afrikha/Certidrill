# FIX-ensdwi-bank-architecture — report

Scope: `content/ensdwi/questions/architecture/` (137 files). Ids, objectives, types, difficulty and `status: draft` are unchanged; no file was created or deleted. Check: `npm run -s content:validate -- --cert ensdwi` gives 683 files, 0 problem(s), 0 warning(s).

## Content changes (one line per file + source)

Colocation (1.3.3). The 20.10.1 Colocation Solution Guide is still the latest Cisco publishes. Every Colocation explanation now names it. Four questions were kept because their answer is a stable role, architecture or flow; seven were rewritten on such principles:
- `ensdwi-1c-colo-chain-monitoring`: rewritten (was: health-monitoring toggle, interval, transparent-firewall limit). Now: third-party VNFs and PNFs in service chains. https://www.cisco.com/c/en/us/td/docs/routers/sdwan-cloud-onramp-for-colocation/solution-user-guide/cisco-sdwan-cloud-onramp-colocation-solution-guide-20-10/about-cisco-sd-wan-Cloud-OnRamp-for-Colocation-solution.html
- `ensdwi-1c-colo-cluster-mix`: rewritten (was: no mixing of CSP-5444 and CSP-5456). Now: SD-WAN Manager is the orchestrator, with a component-role exhibit. Same URL as above.
- `ensdwi-1c-colo-order-cluster-states`: rewritten (was: five GUI cluster states). Now: create, then activate, then attach a service group (count 3). https://www.cisco.com/c/en/us/td/docs/routers/sdwan-cloud-onramp-for-colocation/solution-user-guide/cisco-sdwan-cloud-onramp-colocation-solution-guide-20-10/configure-cisco-sd-wan-Cloud-OnRamp-for-Colocation-devices-from-vmanage.html and https://www.cisco.com/c/en/us/td/docs/routers/sdwan-cloud-onramp-for-colocation/solution-user-guide/cisco-sdwan-cloud-onramp-colocation-solution-guide-20-10/get-started-with-cisco-sd-wan-Cloud-OnRamp-for-Colocation-solution.html
- `ensdwi-1c-colo-per-cluster-items`: the DHCP server is no longer an answer. The question now asks for the cluster hardware: at least two CSP devices and two Catalyst 9500 switches. Prerequisites page and the Information About page.
- `ensdwi-1c-colo-termination-mode`: rewritten (was: the Tunneled termination mode in the GUI). Now: purpose of Colocation (regionalized routing and security services near the branches). Information About page.
- `ensdwi-1c-colo-usb-bootstrap`: the file name `nfvis_config_<serial>.xml` is removed. Now: USB Day-0 bootstrap as the alternative to PnP on MPLS sites without internet. Get Started page.
- `ensdwi-1c-colo-vlan-pool-reserved`: rewritten (was: VLANs 1002-1005 reserved). Now: service group versus service chain definitions. Configure page.
- `ensdwi-1c-colo-colo-manager`, `-nfvis-base`, `-vepa-chaining`, `-vnf-ha`: kept; the explanations now name guide Release 20.10.1. Information About page and High Availability page.

Architecture (1.1.x):
- `ensdwi-1a-tloc-restrict-color`: the restrict question was in prose. It now gives the IOS XE keyword `color mpls restrict`, seen in an IOS XE 17.6.5 `show sdwan running-config sdwan` on tech note 221008 (`color custom2 restrict`). The interface-guide reference is replaced by that tech note: https://www.cisco.com/c/en/us/support/docs/routers/sd-wan/221008-configure-sd-wan-edge-router-for-inline.html. The qualified command reference only shows `color color`.
- `ensdwi-1a-bfd-detect-time`: the option c explanation no longer rests on the BFD defaults (dead-time contradiction). It takes 1000 ms × 7 from the exhibit.
- `ensdwi-1a-omp-gr-rekey-ratio`: distractor `replay-window 8192` changed to `4096`, a value valid in both the design guide (max 4096) and the command reference (max 8192). The rekey ≥ 2 × graceful restart rule is confirmed in the design guide: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html
- `ensdwi-1a-val-local-keyword`: the stem no longer says the Validator is built on an IOS XE Catalyst SD-WAN device. `vbond ... local` is confirmed: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/command/iosxe/qualified-cli-command-reference-guide/m-system-commands.html
- `ensdwi-1a-omp-advertise-bgp`: "routes learned from IGPs" is replaced by "connected, static, and OSPF intra-area and inter-area routes" (EIGRP and OSPF external are not automatic).
- `ensdwi-1a-mrf-subregion-replacement`: the stem now presents subregions as a phased-out feature of an earlier release. The unverified claim "replaced by a management VRF" is removed from an explanation. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/mrf/mrf-configuration-guide/end-support-three-region-types.html

Platforms (1.2.1):
- `ensdwi-1b-svi-features`: distractor d now reads "DNS security with Cisco Umbrella or Cisco Secure Access" (both names, as decided); its explanation is neutral.
- `ensdwi-1b-vpn0-global`: the service VRF range (1 to 65525) is removed from an explanation; it disagreed with the chapter (65527).

## Reference titles (task item 5)

All reference titles were compared with the HTML `<title>` of each page (fetched 2026-12-22). 101 files were corrected:
- " - Cisco" was added where it was missing.
- "Releases 26.x and Later" became "Release 26.x and Later" (MRF, Cloud OnRamp and Integrations guides).

Files: every `ensdwi-1a-mrf-*`, `ensdwi-1a-multi-gre-ipsec-tloc`, `ensdwi-1a-multi-mrf-*`, every `ensdwi-1b-*` and every `ensdwi-1c-*`.

## Points settled

- Umbrella / Secure Access: no answer depends on the name. The `saas-dns-resolver` question keeps "Umbrella Connector DNS resolver" as the 26.x guide names it.
- Subregions: only `mrf-subregion-replacement` mentions them, as a phased-out feature (20.15.1 / 17.15.1a; 17.15.x last release), replaced by tunnel groups (IDs 0 to 61). This is confirmed on the page above.
- Replay window: no answer depends on the maximum. Default 512 and minimum 64 are confirmed in both sources. "Anti-replay cannot be disabled" and "multi-SNS always enabled, up to eight spaces with QoS" are confirmed in the design guide.
- BFD dead time: no answer depends on a default dead time.
- IaaS: none of the 12 IaaS questions cites or depends on the 17.x guide. All rest on the 26.x AWS, Azure and Google Cloud chapters of Cloud OnRamp for Multicloud, Cisco's current IaaS integration. `iaas-azure-vhub-nva` uses only the 26.x Azure IaaS-versus-Multicloud table.
- Confirmed and unchanged:
  - OMP graceful restart timer is per peer, communicated at session setup (26.x OMP graceful restart page), for `omp-gr-peer-timer`.
  - Transport gateway: border routers only from 17.16.1a / 20.16.1 (26.x Transport Gateways page).
  - MRF facts on the 26.x mrf-basics page: border router role IOS XE only, controller region parity, no MRF/non-MRF mix, unsupported features, three tunnels between regions.
  - `controller-send-path-limit` default: all paths up to 128.
  - Design guide: Manager services, Manager the only stateful component, 4 ms cluster latency, Validator DNS addresses tried in succession, symmetric NAT needs full-cone NAT or a public IP at the other site.
  - Tunnel interface keywords: `vmanage-connection-preference` 0-8 (default 5), `encapsulation`, `vbond-as-stun-server`.

## Chapter fixes for FIX-ensdwi-course

- Chapter 12, anti-replay row and key points: "a power of 2 from 64 to 4096". The command reference allows 8192 and the design guide says 4096. Write "512 by default, configurable" without a maximum, or name both sources.
- Chapter 13, phased-out table: "Management region → a management VRF" was not found on the 26.x end-of-support page I read. Check it, or drop the replacement.
- Chapter 14:
  - The Colocation section is titled "(17.x guide)", but the source is the Cloud OnRamp for Colocation Solution Guide, Release 20.10.1. Rename it and cite that guide.
  - Its "Cluster states" row and the CSP-5444/5456 mixing are release details that no question uses any more.
  - The IaaS section teaches only the 17.x transit-VPC model. It should say that Cisco's current IaaS integration is the AWS, Azure and Google Cloud cloud-gateway workflow of Cloud OnRamp for Multicloud, which the 1.3.2 questions use.
- Chapter 14 is correct on one point: the Colocation exam trap says the control components stay where they were. The 20.10.1 guide does not say so explicitly, so no question relies on it.

## Not confirmed / left as is

- `ensdwi-1a-mgr-persona-first-node` still rests on the 17.x Getting Started guide (personas). No 26.x page with the persona list was found.
- `ensdwi-1b-utd-version-mismatch` keeps Cisco's sample values (`_XE17.9`); the stem names no release.
- `ensdwi-1b-ngfw-one-engine` depends on the Release 26.2 restriction named in the stem. Recheck it when 26.3 ships.
- `ensdwi-1b-last-release` depends on the device compatibility page as of December 2026.
- Q-ensdwi-1b exhibit share (8 of 46) is unchanged: no further `show` output with a layout seen on a fetched Cisco page was added.
- Data sheet figures (throughput, slots, memory) in 1b were not re-fetched one by one; the page titles were re-checked.
