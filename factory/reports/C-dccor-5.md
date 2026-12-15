# C-dccor-5 — course chapters 27, 31, 32, 33 (350-601 DCCOR v1.2), English only

Date: 2026-12-15. Files written (English only, no `.fr.md`):

- `content/dccor/course/chapters/27-ucs-firmware-backup-monitoring.en.md` (2.4.1, 2.5.1, 2.6.1; 2,221 words by `wc -w`, about 2,155 without code blocks)
- `content/dccor/course/chapters/31-fc-fabric-vsan-port-channels.en.md` (3.1.1, 3.1.2, 3.1.3, 3.1.6, 3.1.9; 2,256 words, about 2,060 without code)
- `content/dccor/course/chapters/32-fc-zoning-device-alias-npv.en.md` (3.1.4, 3.1.5, 3.1.7, 3.1.8; 2,236 words, about 2,075 without code)
- `content/dccor/course/chapters/33-nfs-iscsi.en.md` (3.2.1; 1,806 words)

`wc -w` counts section markers, tables and code blocks; 27, 31 and 32 are slightly above the 2,200-word target, in the range of the other DCCOR chapters.

Checks:

- `npx tsx factory/check-cert.ts dccor 27-ucs-firmware-backup-monitoring 31-fc-fabric-vsan-port-channels 32-fc-zoning-device-alias-npv 33-nfs-iscsi` → referential OK, 0 problems for these chapters (the remaining problems belong to chapters of other agents still in progress).
- `npm run content:validate -- --cert dccor --course --chapters 27-ucs-firmware-backup-monitoring,31-fc-fabric-vsan-port-channels,32-fc-zoning-device-alias-npv,33-nfs-iscsi` → 0 problems in these four chapters.

Method: Cisco pages and RFCs were downloaded with curl and converted to text locally (pandoc), then every command, keyword, default, menu path and output layout was checked against that text. Exhibits follow layouts seen on the pages (`show flogi database`, `show fcdomain domain-list`, `show fcns database`, `show vsan`, `show port-channel summary`, `show cfs application`, `show zoneset active` with device aliases, `show npv status`, UCS `show` of an Ethernet monitoring session); values were adapted to MDS1/MDS2.

## Sources fetched (2026-12-15)

- MDS 9000 NX-OS 9.x configuration guides (www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/): fabric guide (`managing_flogi`, `configuring_and_managing_vsans`, `configuring_and_managing_zones`, `distributing_device_alias_services`, `advanced_features_and_concepts`), interfaces guide (`configuring_interfaces`, `configuring_fibre_channel_interfaces`, `configuring_trunking`, `configuring_portchannels`, `configuring_npv`, `interface_overview`), system management guide (`configuring_domain_parameters`, `using_the_cfs_infrastructure`), plus `monitoring_network_traffic_using_span` (not taught: chapter 34).
- Nexus 9000 NX-OS 10.6(x) SAN switching guide (hardware support, enabling feature-set fcoe, zones, SAN port channels, overview) and FC NPV/FCoE NPV guide (Configuring FC NPV).
- Nexus 5000 SAN troubleshooting guide (well-known FC addresses) and MDS 1.x troubleshooting guide `tsht04` (PLOGI to FFFFFC).
- UCS Manager 6.0: Firmware Management Guide GUI (chapters 01, 011, 0100, 0101, guidelines and prerequisites) and CLI (chapters 0100, 0101, 011); Administration Guide (backup and restore, Cisco Intersight management); System Monitoring Guides GUI and CLI (traffic monitoring, overview); Server Management CLI guide (server boot, iSCSI boot).
- Cisco Host Upgrade Utility user guide 4.3 (Updating the Firmware).
- Cisco Intersight data sheet, Intersight solution overview, Intersight Alarms Reference Guide (PDF), tech note 215172 (Proactive RMA).
- RFC 7143 (iSCSI), RFC 1813 (NFSv3), RFC 7530 (NFSv4.0), RFC 8881 (NFSv4.1), RFC 7862 (NFSv4.2, not cited).

## Doubts and points for review

1. **MDS port channel default mode**: the 9.x interfaces guide states the default changed from On to Active in 8.4(1) and that F port channels are Active only, but procedure steps still say "default ON mode" and the `show port-channel database` example shows "Administrative channel mode is on". Chapter 31 teaches Active and does not reproduce that exhibit (prose only).
2. **NPIV default**: the NPV page says NPIV is enabled by default from 8.4(2) (and stays disabled after an upgrade if it was disabled), while one procedure line still says "Disables (default)". Chapter 32 teaches enabled by default from 8.4(2).
3. **Reserved VSAN range**: Cisco pages give 3040–4078 or 3840–4078 depending on the page and mode; chapter 31 does not teach a reserved range (chapter 24 covers the UCS case).
4. **Login sequence**: FLOGI to FFFFFE, PLOGI to FFFFFC and SCR to the Fabric Controller come from Cisco pages; "PLOGI then PRLI to the target" rests on general Fibre Channel knowledge plus the MDS statement that the switch's VHBA performs PRLI to learn FC-4 features (no T11 host on the accepted list).
5. **`show zoneset active` asterisk**: Cisco pages show `*` before some members without explaining it; the chapter shows the exhibit and does not interpret the asterisk.
6. **FSPF**: chapter 31 says FSPF routes toward the domain part of the FCID; the pages name FSPF as a per-VSAN service but the routing-by-domain wording is general FC knowledge.
7. **UCS CLI example**: the UCS Manager 6.0 CLI monitoring guide example uses `set speed 20gbps`, which is not in its own list of allowed values; the chapter does not use `set speed`.
8. **Firmware Auto Sync Server policy**: the 6.0 firmware guide contradicts itself on the default (No Action vs User Acknowledge); the policy is not taught.
9. **Intersight sources**: intersight.com/help pages render only with JavaScript and the cisco.com IMM configuration guide chapters now point to the Intersight Help Center, so Intersight facts come from the cisco.com data sheet, alarms reference guide (PDF), proactive RMA tech note and the UCS Manager administration guide. No IMM procedure is taught.
10. **Blade vs rack firmware impact** (2.4.1): Cisco pages describe bundles, host firmware packages and maintenance policies for both; the chapter adds the Host Upgrade Utility for standalone C-Series servers. No statement on CIMC activation rebooting the host was found, so none is made.
11. **Design statements in chapter 33** (dedicated VLANs for iSCSI, consistent MTU for NFS with jumbo frames, host multipathing) are general practice, not taken from a fetched Cisco page; protocol facts are from the RFCs and the UCS iSCSI boot chapter.
12. **Device naming**: chapter 32 uses MDS2 for the NPV edge switch (MDS1 is the core in chapters 31 and 32), beyond the profile's example names.
