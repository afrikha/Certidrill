# Q-dcid-3a: 43 questions, DCID, domain `storage` (2026-12-23)

Files: `content/dcid/questions/storage/dcid-3a-*.yaml`. 3.1.1 = 27 (`isc-*`), 3.2.1 = 16 (`fcq-*`). Types: single 32, multi 7, dragdrop 3, ordering 1. Difficulty: 11 easy, 21 medium, 11 hard. 18 questions have an exhibit. Right answers of the `single` questions: 8 in each position; the right answer is the longest option in 7 of 32.

Check: `CERT=dcid npx tsx factory/validate.ts --prefix dcid-3a-` gives `0 problem(s)`; `content:validate` gives 0 problem and 0 warning.

## Sources read on 2026-12-23

- www.cisco.com, with WebFetch, which returns extracts and not the full text: MDS 9.x QoS chapter; MDS 9.x congestion chapter (characters 0 to 200,000 of 297,000); MDS 9.x zones chapter (0 to 200,000 of 216,000); FlashStack X-Series design guide; FlashStack M7 design guide (from character 90,000); FlexPod Zero Trust design guide; UCS Manager 6.0 server boot chapter (0 to 100,000 of 165,000); UCS Manager 4.3 QoS and network policies chapters (the second: 0 to 100,000 of 156,000); NX-OS 10.6(x) vPC chapter (0 to 100,000 of 174,000); Intersight storage best practices (read, not cited).
- RFC 7143 (`curl`, sections searched); RFC 7348 (`curl`, title only: used for the general fact that VXLAN extends a Layer 2 segment over a routed network).
- techdocs.broadcom.com: path selection policies, multipathing overview (cited), software iSCSI networking (read, not cited).

## Doubts

- `isc-fabric-failover-off`: no page read says that fabric failover hides the loss from the operating system. The stem states it.
- `fcq-ucs-new-class`: the cited UCS page describes the classes, but its extract has no rule for the weights. The stem gives the rule. Same for the share formula of `fcq-weight-set`. In `fcq-members-for-minimums`, the count rests on the sum of the needs; the explanation then applies the same formula.
- `fcq-priority-in-slow-link`: the mapping table and the advice are in the congestion chapter. The page doesn't say which number the zone values high, medium and low receive, so the stem gives the number 3.
- `fcq-independent-of-policy`: an ISL reserved for one VSAN is general design, not a sentence of the cited QoS guide.
- `fcq-same-flow-two-zones`: the rule (higher value wins) is documented. The second array port is my application of it.
- `isc-evpn-segment`, `isc-guest-initiator`, `isc-adapter-failure`, `isc-no-common-switch`, `isc-or-split-vlan` and `isc-dhcp-dependence` rest on general design principles, with the deciding facts in the stem.
- `isc-session-limit`: the limit of 2,048 sessions is invented, as are all the loads and capacities.
- `isc-virtual-portal`: the redirection is in RFC 7143 and in the VMware page. The permit list is my application.
- `isc-mu-bonded-host` compares nothing between a port channel and multipathing in general: the stem gives one session, one address and portals that don't move.
- Avoided: port binding (see below), sessions per host as a recommendation, direction of zone-based QoS, "absolute" high data priority, behavior of a rate limit for reads, QoS with inter-VSAN routing (the QoS guide says that it isn't supported in an unclear sentence).

## Overlap

Compared with `content/dcid/questions/` (network and compute) and with the iSCSI questions of DCCOR. Neighbours: `isc-fabric-failover-off` and `dcid-2b-sp-failover-or-teaming`; `isc-spare-server` and `dcid-2b-sp-*`; `isc-mu-boot-plan` and `dccor-3b-ucs-boot-multipath-iqn` (one initiator name). `dcid-3b-` and `dcid-3c-` had no file yet: compare 3b (iSCSI QoS, ISLs) with `fcq-ucs-new-class`, `fcq-members-for-minimums` and `fcq-independent-of-policy`, and 3c with `fcq-dd-problem-response`.

## Chapter to complete / correct

- `31-iscsi-design`, section `multipathing`, sentence "The exact rule depends on the operating system and the subnets.": for VMware it can be stated. Port binding isn't used when the target ports, or the VMkernel adapters used for iSCSI, are in different broadcast domains and IP subnets. This settles doubt 1 of C-dcid-6 for ESX, but it disagrees with the FlashStack guide, which binds with two subnets. An older page (7.0) also accepts binding with a gateway for each VMkernel port. Source: https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/9-0/vsphere-storage/configuring-iscsi-and-iser-adapters-and-storage-with-esxi/setting-up-network-for-iscsi-and-iser-with-esxi/multiple-network-adapters-in-iscsi-or-iser-configuration.html
- `31-iscsi-design`, section `multipathing`, sentence "Multipathing with a round robin policy spreads the commands over several sessions.": add the two other policies, Fixed (returns to the preferred path) and Most Recently Used (stays on the new path), tested by `isc-dd-path-policy`. Source: https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/9-0/vsphere-storage/understanding-multipathing-and-failover-in-the-esxi-environment/vmware-psps.html
- `31-iscsi-design`, section `path-model`, table row "**Portal**": arrays with one virtual portal that redirects the login are missing (tested by `isc-virtual-portal`). Source: https://www.rfc-editor.org/rfc/rfc7143.html
- `32-storage-qos`, section `fc-priorities`, sentence "The three data queues share the link by weight.": add that the weights must decrease from high to low (tested by `fcq-mu-plan-review`). Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/qos/cisco-mds-9000-nx-os-qos-configuration-guide-9x/configuring_qos.html
- `32-storage-qos`, section `fc-methods`: add that QoS must be enabled on the switch and that a changed zone priority takes effect when the zone set is activated (tested by `fcq-mu-conditions`). Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/configuring_and_managing_zones.html
- `32-storage-qos`, section `fc-methods`: add the mapping of QoS priorities to virtual links in ER_RDY mode. Priorities 2 to 4 use the virtual link of slow traffic (tested by `fcq-priority-in-slow-link`). Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/congestion_avoidance_isolation.html

## Access

- **One slip**: the WebFetch of the FlashStack M7 design guide went out in the same message as a local command (a listing of repository files), against the rule. All the other www.cisco.com pages were fetched alone. No curl on that site.
- docs.redhat.com answered 403 to a WebFetch (device mapper multipath guide). The page wasn't opened in another way, and nothing rests on it.
- No page addressed an instruction to an AI. No git command, no sub-agent. Downloads and scripts are only in the private scratch folder.
