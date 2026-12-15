# QZ-dccor-24-ucs-storage-management — end-of-chapter quiz, DCCOR chapter 24 (UCS Manager storage management)

File: `content/dccor/quizzes/24-ucs-storage-management.yaml`, 10 questions `dccor-qz-24-01` to `-10`, objective 2.2.4, English only, all `draft`.
Check: `npx tsx factory/check-quiz.ts dccor 24-ucs-storage-management` → 0 problem(s), 0 warning(s), before and after the candidate reread.

| # | Type | Diff. | Decision tested |
|---|---|---|---|
| 1 | single | 1 | Switch-based zoning: zones on the MDS, zoning disabled on the VSAN, not visible in UCS Manager |
| 2 | single | 1 | WWN pool assignment order Default = random (Sequential = lowest available) |
| 3 | single | 2 | Named VSAN FCoE VLAN ID equal to a LAN VLAN: critical fault, Ethernet traffic on that VLAN dropped |
| 4 | single | 2 | SAN connectivity policy and local vHBAs are exclusive: including the policy erases the vHBAs |
| 5 | single | 2 | Initial vHBA template does not update its vHBAs (2112 is a valid Max Data Field Size) |
| 6 | ordering | 3 | Cisco's suggested storage sequence (ports, WWN pools, vHBA templates, SP template, instantiate); boot policy not needed for local boot |
| 7 | dragdrop | 3 | Level of each setting: FC switching mode and uplink trunking per FI, zoning per VSAN, WWNN per service profile, pin group and Max Data Field Size per vHBA |
| 8 | multi (2) | 3 | Binding a local vHBA to a vHBA template (CLI exhibit): reconfiguration and server reboot, then changes only through the template |
| 9 | multi (2) | 3 | 240 vHBAs x 36 targets = 8,640 zones > 8,000: Single Initiator Multiple Targets; zoning enabled per VSAN |
| 10 | single | 3 | Local zoning with active FC uplinks to MDS (tape VSANs) is not supported, even with zoning per VSAN or trunking disabled |

No overlap with the 9 mock-exam questions of 2.2.4 (`dccor-2b-*`): their decisions (WWN pool type matching, UCS Manager zoning procedure order, direct attach → switch mode + storage ports, NPIV on MDS, pin group retarget, SAN uplink design / channel mode active, VSAN 3840-4079 with trunking, valid WWPN block, WWxN size) are not reused.

## Sources fetched (2026-12-15, cisco.com)

- UCS Manager Storage Management Guide 4.3 (GUI): Overview, SAN Ports and Port Channels, Fibre Channel Zoning, Named VSANs, SAN Pin Groups, WWN Pools, Storage-Related Policies; book table of contents.
- UCS Manager Storage Management Guide using the CLI 4.3: Fibre Channel Zoning, Named VSANs, Storage-Related Policies; book table of contents.
- UCS Manager Network Management Guide 4.3, LAN Connectivity (Fibre Channel switching modes; read, not cited).

## Doubts and points to check on review

- Q8: the exhibit follows the syntax table of the CLI guide (`create vhba-templ name fabric a fc-if vsan`); the guide's own example writes `create vhba template VhbaTempFoo`. The guide says UCS Manager "reboots the server" when binding reconfigures the vHBA; whether the maintenance policy can defer that reboot is not stated, so no option depends on the timing.
- Q3: that UCS Manager accepts the commit and then raises the fault (rather than refusing it) is inferred from the guide's wording ("causes a critical fault and traffic disruption"); the correct answer itself is stated by the guide.
- Q6: the order "ports before pools" rests only on Cisco's suggested sequence, which the stem names explicitly.
- Q7: Fibre Channel switching mode "per fabric interconnect" rests on the GUI path (Equipment > Fabric Interconnects > FI > General > Set Fibre Channel Switching Mode) and the chapter; the Network guide's statements about how both FIs reboot are contradictory (see below), not used.
- Not used (Cisco self-contradictions): the Fibre Channel zoning page says VSANs 3840-4079 are reserved "if you use FC end-host mode", while the Named VSANs page restricts it to end-host mode with trunking or SAN port channels; the CLI command is written `clear-unmanaged-fc-zone-all` in prose and `clear-unmanaged-fc-zones-all` in the CLI examples; the LAN Connectivity page says the FIs reboot sequentially since 3.1(3) and, in a note, simultaneously with 10-15 minutes of downtime; the SAN connectivity policy manual WWNN range (20:FF:FF:FF:FF:FF:FF:FF) differs from the WWN pool range (20:FF:00:FF:FF:FF:FF:FF); the CLI table gives `set qos-policy mac-pool-name`.
- Not used (not taught in the chapter): the Named VSANs advice to enable uplink trunking on the secondary fabric interconnect first, then on the primary; the zoning page recommendation to configure both FIs with the same set of VSANs.

## Chapter remarks (no edit made)

- Chapter 24 writes `clear-unmanaged-fc-zone-all`; the CLI guide's examples and syntax tables use `clear-unmanaged-fc-zones-all` (prose uses the singular). The chapter could mention both spellings or follow the syntax table.
- Chapter 24 says the vHBA template has no failover option (inferred, see C-dccor-4 report); the fetched Storage-Related Policies page indeed lists no failover field for vHBA templates. No question depends on it.
- The chapter's VSAN table says 3840-4079 applies in end-host mode "when the domain uses Fibre Channel trunking or SAN port channels" (Named VSANs page); the zoning page words it more broadly. Consistent with the more detailed page.
