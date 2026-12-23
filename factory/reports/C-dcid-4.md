# C-dcid-4: course report (2026-12-23)

Chapters written, English only, in `content/dcid/course/chapters/`: `112-active-active-disaster-recovery`, `113-segmentation-vrf-lite-vxlan-aci`, `21-ucs-ethernet-connectivity`, `22-ucs-storage-connectivity`. Word counts (`wc -w`): 2,145 / 2,160 / 2,114 / 2,122. `check-cert` on the four chapters: 0 problem.

## Points of the pipeline notes

- **Split brain and distance of synchronous replication (112): settled.** Source: `UCS_CVDs/ucs_flashstack_vsi_m5_multipod.html` (old design, ACI 3.2): RPO zero and RTO zero for the storage, 5 ms round trip at most between arrays, mediator in a third site in a separate failure domain, independent access from each site, virtual machines restarted in about one minute. The 50 to 300 km range comes from an old DCI guide (`DCI/4-0/EMC/dciEmc/EMC_1.html`). A question must give the limit in the stem.
- **FCoE storage port (22): half settled.** The UCS Manager 6.0 storage guide says that the *Fibre Channel* mode must be switch mode, for Fibre Channel and for FCoE storage ports ("Before you begin" of both procedures). **The *Ethernet* mode stays unsettled**: no page read states it. No question on it.

## Doubts (no question may depend on them)

- **Restart when the Fibre Channel mode changes.** The UCS Manager guide, the Intersight help and the Ethernet modes paper say that a mode change restarts the fabric interconnect. The Intersight storage best practices guide says that going from end-host to switch mode needs no reboot, and that going back does. The chapters say "restarts", the safe planning answer.
- **Unified storage port**: Fibre Channel switch mode is documented. Ethernet end-host mode is deduced from its appliance part.
- **Appliance port with *Warning***: the tech note documents the default (port shut when its pinned uplink fails) and the Intersight help applies the policy to appliance ports, but its description of *Warning* speaks of servers, not of storage. The chapter's row on storage that survives the loss of all LAN uplinks rests on this reading.
- **Appliance ports in Ethernet switch mode**: only the X-Series Direct guide says that end-host mode is required. For other models, put the rule in the stem.
- **Protocols on appliance ports**: the UCS Manager guide says NFS only; the Intersight guide lists iSCSI, NFS and NVMe/TCP. The chapter says "NFS and other IP storage".
- **No FCoE storage role in Intersight**: absence from the port policy help, not a Cisco statement.
- **What happens when only the arbiter is lost**: not documented in the pages read; the chapter only says that arbitration is lost and that an alarm is needed.
- **Firewall cluster over two sites**: about 20 ms is a recommendation for ACI Multi-Pod, not a general limit.
- **GPO**: "members of a group always communicate" is stated up to NX-OS 10.5(3); not checked for 10.6 and later.
- **VRF lite rules** (border node, eBGP, no VXLAN over subinterfaces): read in the 10.3(x) guide; the 10.6(x) version of that chapter was not found.
- **Bandwidth examples**: nominal speeds. The FCIA throughput table is payload dependent: give the usable rate in the stem if it matters.
- Multi-Pod 50 ms comes from the DCACI chapter; the FlashStack page gives 10 ms for an older release.

## For the question writers

- 21: the ratio is computed per fabric and per stage; say whether the failure is a fabric interconnect, an uplink or an upstream switch.
- 22: say which failures are combined; four 32G links and five 32G links are both right for different wordings.
- 113: sessions = VRFs × links; double for subinterfaces only when both ends are counted. Give the address families.
- 112: RPO of a periodic copy = interval + transfer time; give both.

## Access

- `www.cisco.com` was read with WebFetch only, never with curl. **One slip against the rules**: the second reading of the X-Series Direct "connecting" page went out in the same message as a local shell command. No effect on the facts. Every other fetch was alone in its message.
- Several long pages were read only up to 100,000 characters: FlashStack Multi-Pod, Multi-Pod service nodes, GPO paper, VXLAN EVPN design guide.
- WebFetch returns extracts and paraphrases: check the wording before quoting.
- The 25G IFM data sheet (PDF) was read from the copy that WebFetch stored. The Intersight help came from the copy saved today by the architect in the scratch folder, because my own reading returned an empty page. The NIST documents were downloaded to the scratch folder.
- No page refused access, none carried an instruction to an AI. No git command, no sub-agent, `course.yaml` untouched.

## Pages used

`whitepaper_c11-701962.html`; UCS Manager 6.0 storage guide (`m-san-ports-and-port-channels`, `m-direct-attached-storage`), 4.3 storage overview, 6.0 network guide (disjoint Layer 2), 6.0 infrastructure guide (equipment policies); X-Series Direct `m-connecting.html`; data sheets of the 6600 Series, VIC 15000 and 25G IFM; `intersight-best-practice-config-guide.html`; tech note 116075; ACI `white-paper-c11-739571.html`, `cisco-aci-esg-design-guide.html`; GPO paper; NX-OS external VRF connectivity (10.3(x)) and Layer 3 virtualization (10.6(x)); NIST SP 800-34 Rev. 1 and SP 800-209.
