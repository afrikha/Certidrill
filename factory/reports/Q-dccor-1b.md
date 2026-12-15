# Q-dccor-1b — questions, dccor, objectives 1.3.1, 1.4.1, 1.4.2, 1.4.3

52 standalone questions in `content/dccor/questions/network/`, prefix `dccor-1b-`, English only (`{ en: … }`, no `fr` key), all `status: draft`.

- Per objective: 25 for 1.3.1 (VXLAN EVPN), 9 for 1.4.1 (ACI fabric discovery), 9 for 1.4.2 (ACI access policies), 9 for 1.4.3 (ACI VMM integration).
- Types: single 37, multi 9 ("(Choose two.)" with 5 options, or "(Choose three.)" with 6 options, no scoring NOTE), dragdrop 4, ordering 2.
- Difficulty: 13 easy, 26 medium, 13 hard. Per objective: 1.3.1 is 6/13/6, 1.4.1 is 2/5/2, 1.4.2 is 3/4/2, 1.4.3 is 2/4/3.
- Correct option of the singles: a 9, b 8, c 10, d 10. After a length check, the correct option is the longest one in 9 of the 37 singles, by a few characters in most of them.
- 12 questions have an exhibit: 11 in 1.3.1 and 1 in 1.4.1. The output exhibits follow layouts seen on the fetched pages: `show nve peers`, `show nve vni`, `show bgp l2vpn evpn` and `show discoveryissues`. The other exhibits are NX-OS configurations built from the commands in the guide examples: the leaf BGP config, the spine eBGP config, the NVE config with BGP ingress replication, anycast gateway SVIs, vPC loopbacks, `advertise-pip` and the OSPF point-to-point uplink.
- Checks: `CERT=dccor npx tsx factory/validate.ts --prefix dccor-1b-` gives 52 files, 0 problem(s). `npm run content:validate -- --cert dccor --prefix dccor-1b-` gives 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-15)

The pages were downloaded in full from www.cisco.com and read as text. WebFetch cuts the long VXLAN pages at 100k characters.

- Cisco Nexus 9000 Series NX-OS VXLAN Configuration Guide, Release 10.6(x):
  - Overview
  - Configure VXLAN
  - Configure VXLAN BGP EVPN
  - Configuring the Underlay
  - Configure vPC Multi-Homing
  - Configure External VRF Connectivity and Route Leaking
- Cisco APIC Getting Started Guide, Release 6.1(x):
  - Initial Setup
  - Fabric Initialization and Switch Discovery
  - Cisco APIC Cluster Management
- Cisco Application Centric Infrastructure Fundamentals, Release 6.1(x):
  - Fabric Provisioning
  - ACI Policy Model
  - Networking and Management Connectivity
  - Virtual Machine Manager Domains
- Cisco APIC Layer 2 Networking Configuration Guide, Release 6.1(x):
  - Access Interfaces
  - Networking Domains
  - EPGs
- Cisco ACI Virtualization Guide, Release 6.1(x):
  - Cisco ACI Virtual Machine Networking
  - Cisco ACI with VMware VDS Integration
- RFC 7432 (EVPN route types 1 to 4) and RFC 9136 (route type 5)

## Doubts and choices

- **ACI release.** All ACI questions use the 6.1(x) guides. A 6.2(x) Getting Started Guide also exists, split into smaller pages. Release-specific facts are tied to their release in the stems: `acidiag setrole` from 6.1(2), warm standby from 6.1(2), Interface Configuration from 6.0(1).
- **APIC fabric initialization page.** It gives two different recommendations for leaf and spine node numbering, so no question uses numbering beyond "node ID greater than 100". It also says a leaf-default switch cabled as a spine "is automatically converted" once discovered, while a spine-default switch cabled to an APIC must first be discovered through another switch. `dccor-1b-apic-setrole` only uses the second case and the `acidiag setrole` note.
- **eBGP example of the VXLAN guide.** The guide states that `route-target both auto` applies only to iBGP and that eBGP needs manual route targets. Its eBGP example, however, uses auto route targets with all leaves in one AS. `dccor-1b-auto-rt-ebgp` uses a design with one AS per leaf, where the auto route targets clearly differ.
- **Guide errors not copied.** The underlay page uses 198.51.100.1/31 and 198.51.100.2/31 on the two ends of one link, which are in different /31 subnets. The exhibit uses 198.51.100.0/31 instead. The vPC page writes `address-family 12vpn evpn`, and the exhibit uses `l2vpn`.
- **`send-community extended` symptom.** The guide lists the command as a required step. The symptom in `dccor-1b-evpn-send-community`, where routes reach the spines without route targets and are not imported, comes from standard BGP behavior and is not described on the page.
- **Anycast gateway MAC mismatch.** The guide requires the same virtual MAC on every VTEP. The symptom in `dccor-1b-anycast-gw-mac-mismatch`, where the host keeps the old gateway MAC until its ARP entry expires, is standard ARP behavior and is not described on the page.
- **Course chapter 16.** `content/dccor/course/chapters/16-aci-fabric-access-policies.en.md` uses a "System > System Settings > BGP Route Reflector" menu path and a "First Time Setup" wizard that do not appear on the fetched 6.1 pages. The questions do not use them. The route reflector question only says what the policy contains.
- **Few exhibits in the ACI objectives.** Per the profile, the ACI GUI tasks are described in prose. The only ACI exhibit is `show discoveryissues`, whose layout is printed on the fetched page.
- **Dropped topics.** Duplicate host detection, symmetric IRB, `global mcast-group` and the spine `nv overlay evpn` were dropped, either to keep the count or because the guide gives too few details for a fair question.
