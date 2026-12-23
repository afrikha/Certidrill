# Q-dcid-1e — question report (2026-12-23)

45 questions in `content/dcid/questions/network/`, prefix `dcid-1e-`: 1.7.1 = 8 (`mg-*`), 1.7.2 = 13 (`dr-*`), 1.7.3 = 7 (`nd-*`), 1.8.1 = 17 (`sg-*`). Types: single 32, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 22 medium, 11 hard. 14 questions have an exhibit. The correct option is the longest in 7 of 32 `single` questions.

Check: `CERT=dcid npx tsx factory/validate.ts --prefix dcid-1e-` gives `0 problem(s)`; `content:validate` gives 0 problem and 0 warning.

## Sources (read on 2026-12-23)

- www.cisco.com with WebFetch, which returns extracts and not the full text: Nexus Dashboard 4.3 prerequisites, deployment overview, high availability paper (characters 0 to 100,000 of 116,000), in-band management, connecting clusters, system settings (0 to 100,000 of 129,000), telemetry paper; out-of-band network with VXLAN EVPN; FlashStack with ACI Multi-Pod (0 to 100,000 of 149,000); ACI Multi-Pod and service nodes (0 to 100,000, not used as a reference); ACI Multi-Site (0 to 200,000 of 332,000); GPO paper (0 to 100,000 of 162,000); ESG design guide; ACI contract guide (0 to 100,000 of 393,000); VXLAN EVPN design guide (0 to 100,000 of 122,000); external VRF connectivity (10.3(x)); Layer 3 virtualization (10.6(x)).
- vPC best practices guide (PDF): WebFetch couldn't read it, so the text was extracted from the copy that WebFetch stored outside the repository.
- `curl`: NIST SP 800-34 Rev. 1 and SP 800-209 (full text), RFC 1035, 7011, 7348, 7364 and 9232. The `csrc.nist.gov` pages were read for the titles.
- Each www.cisco.com fetch was alone in its message. No refusal, no instruction addressed to an AI, no git command, no sub-agent, nothing downloaded into the repository.

## Doubts

- Invented figures, all in the stem or exhibit: ports per rack, telemetry and image volumes, site capacities, failover steps, round-trip times, TCAM use, restore time.
- `nd-inband-candidate` and `nd-flow-telemetry-path` give the product limits in the exhibit. The first are those of Release 4.3.1; the second comes from the telemetry paper, which says it for its out-of-band design.
- `dr-host-access-both-arrays`: the paper confirms that virtual machines continue with uniform access when only the local array fails. It doesn't describe this failure for non-uniform access; the restart follows from its sentence that such a host reaches a volume only through the local array.
- `dr-io-suspension`: the two separate links in the explanation are design advice, not a NIST sentence.
- `dr-dns-failover-time`: the stem says that the clients respect the TTL.
- `sg-order-gpo-introduction`: the paper confirms that the template and the reload come before the function, and that a VRF starts unenforced. Defining the contracts before the enforcement follows from the requirement in the stem.
- `sg-groups-from-vm-tags`: the need for the read-write integration is in the ESG guide.
- `sg-many-tenants`: the extract of the VXLAN EVPN guide confirms that spines hold no tables per VRF or VLAN. The part on Layer 3 VNIs wasn't in the extract; the course chapter covers it.
- `sg-shared-internet-exit`: the page covers centralized leaking with the default VRF on the border node.
- General knowledge without a dedicated reference: role of the console, private VLANs limited to one broadcast domain (also in the GPO paper), scope of Intersight and Catalyst Center in `nd-one-console`.
- Avoided, as the notes ask: number of border gateways, PBR when all nodes are down, distance of synchronous replication without a stated limit, state after the loss of the mediator alone, isolation inside a GPO group (planned for a later release).

## Overlap with the other batches

Stems compared with `dcid-1a-` to `dcid-1d-`. Dropped because already covered: stretched bridge domain without flooding, firewall model over two sites, VRF lite session count, `mgmt0` keepalive with two supervisors. Neighbours that remain, with another decision: `mg-keepalive-dependency` (dependency on the management network) and `dcid-1c-vpc-keepalive-dual-supervisors`; `sg-shared-internet-exit` (place of the leaking) and `dcid-1d-vrf-leak-not-transitive`.

## Chapter to complete / correct

- `111-management-monitoring`, worked example, requirement 3 "One view of configuration, health and anomalies for both sites.": **the pipeline note on the single view is settled.** The 4.3.1 system settings page says that a cluster connects to another one "for a single pane of glass view" into the fabrics and services of all the clusters. Add two conditions: the operator must log in as a remote user configured on all the clusters (a local `admin` sees only the local cluster), and each cluster keeps its own configuration database. Sources: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/working-with-system-settings.html and https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/connecting-clusters.html
- `111`, section `monitoring-data`, sentence "Options: 10 Gbps uplinks for the OOB network, or telemetry through the in-band path and OOB for access only.": add that flow telemetry isn't supported from `mgmt0` in the out-of-band design of the telemetry paper, and that the telemetry always goes to the data interfaces of the cluster. Source: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/deploy-nexus-fabrics-telemetry.html
- `112-active-active-disaster-recovery`, section `recovery-objectives`: the maximum tolerable downtime isn't mentioned (tested by `dr-rto-from-mtd`). The RTO must leave time to reprocess the data within this limit. The planning steps (tested by `dr-order-planning`) aren't there either. Source: https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
- `112`, section `network-role`, sentence "storage access from the other site when only the array of a site has failed": name the two models, uniform access (hosts connected to both arrays) and non-uniform access (local array only), tested by `dr-host-access-both-arrays`. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/ucs_flashstack_vsi_m5_multipod.html
- `113-segmentation-vrf-lite-vxlan-aci`, section `vxlan-segmentation`: add that contracts use a policy TCAM separate from the one of access lists, QoS and NAT (tested by `sg-rules-and-tcam`), and that external prefixes are classified on the border leaves (tested by `sg-group-of-branch-traffic`). Source: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/securing-datacenters-with-microsegmentation-and-vxlan-gpo.html
- `113`, section `aci-segmentation`: add that a contract between an ESG and an EPG isn't supported (tested by `sg-esg-plan-review`), and that selectors on the tags of virtual machines need a read-write integration (tested by `sg-groups-from-vm-tags`). Source: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-aci-esg-design-guide.html
