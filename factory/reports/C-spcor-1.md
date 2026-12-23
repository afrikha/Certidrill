# C-spcor-1 — COURSE, SPCOR (350-501 v1.1), English only (2026-12-23)

Files written in `content/spcor/course/chapters/`: `00-getting-started.en.md`, `11-provider-architectures.en.md` (1.1.1), `12-ios-xe-ios-xr.en.md` (1.2.1, 1.2.2, 1.2.3), `13-access-optical-mobile.en.md` (1.1.2, 1.1.3, 1.1.4). `wc -w`: 1968, 2156, 1963, 2154. `npx tsx factory/check-cert.ts spcor` on the four chapters: 0 problem.

## Rule slip

**Once**, a www.cisco.com WebFetch was not alone in its message: the Catalyst 8500 "software packaging" page went with a WebFetch of blogs.cisco.com. All the others were alone. No `curl` on www.cisco.com, no git, no sub-agent.

## Sources (read 2026-12-23)

HTML pages of www.cisco.com were read through WebFetch, which returns extracts: check a quote before copying it. Three PDFs of www.cisco.com were saved by WebFetch outside the repository; two were read as text (IOS XR data sheet, Routed Optical Networking 2.1), the third (Remote PHY white paper) in its first pages.

- **11**: Unified MPLS https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/mpls/118846-config-mpls-00.html ; segment routing https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/about-segment-routing.html ; Carrier Ethernet https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/l2vpn/configuration/guide/b-l2vpn-cg-asr9000-26xx/carrier-ethernet-model.html ; RFC 3031, 3032, 4364 (CE, PE, P), 5462, 8402, 8986, 9256; `draft-ietf-mpls-seamless-mpls-07` (expired, for the roles only); Mplify Carrier Ethernet page.
- **12**: configuration commands https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/system_management/command/reference/b-system-managment-cr-asr9000/configuration-management-commands.html and https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/system-management/b-system-management/m-conf-mgmt-commands.html ; rollback to a commit https://www.cisco.com/c/en/us/td/docs/routers/crs/software/crs_r4-1/getting_started/configuration/guide/gs41crs/gs41init.html (old release, same meaning in the current command reference); processes: `process-and-memory-management-commands.html` of the first book; IOS XR data sheet https://www.cisco.com/c/en/us/products/collateral/ios-nx-os-software/ios-xr-software/datasheet-c78-743014.pdf ; `install commit` and SMU https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/710x/system-setup/configuration/guide/b-system-setup-cg-asr9000-710x/m_upgrading_and_managing_cisco_ios_xr_software.html ; IOS XE processes and packages https://www.cisco.com/c/en/us/td/docs/routers/asr1000/software/configuration/xe-17/asr1000-sw-config-xe-17/software_packaging_architecture-1.html ; early IOS https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/ios-software-releases-110/13327-ios-early.html ; confirmed replace on IOS XE https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/syst-mgmt/b-system-management/m_cm-config-rollback-confirmed-change.html ; OSPF hierarchy https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-ospf.html
- **13**: xHaul white paper https://www.cisco.com/site/us/en/solutions/service-provider/5g-network-architecture/5g-transport/converged-5g-xhaul-transport/index.html ; 5G system https://www.3gpp.org/technologies/5g-system-overview ; O-RAN fronthaul specification published by ETSI (TS 103 859 V17.1.0: O-RU, O-DU, O-CU, split 7-2x) and TS 138 401 (CU, DU), whose paths are **not accepted** as references; Routed Optical Networking https://www.cisco.com/site/us/en/solutions/routed-optical-networking/index.html , https://www.cisco.com/c/en/us/td/docs/optical/ron/2-1/solution/guide/b-ron-solution-21/m-ron.pdf and `m-introduction.html` of the same guide (transponder, muxponder, OADM, ROADM); Routed PON https://www.cisco.com/c/en/us/td/docs/iosxr/pon/guides/b-cisco-pon-solution/m-cisco-pon-controller-and-transceiver-module.html ; Remote PHY white paper https://www.cisco.com/c/dam/en/us/solutions/collateral/service-provider/cable-access-solutions/white-paper-sp-r-phy-transform-cable-access-network.pdf ; VDSL and SHDSL https://www.cisco.com/c/en/us/td/docs/routers/sdwan/17-x/systems-interfaces/systems-interfaces-guide-17-x/vdsl-and-gshdsl.html ; RFC 4837 (PON: splitter, downstream broadcast, upstream time slots), 3083 and 4036 (CMTS, cable modem), 4553 (TDM over packets); ITU-T titles G.694.1, G.984.1, G.9807.1, G.8275.1, G.8262, G.991.2, G.993.2.
- **00**: facts of R-cisco-32, A-spcor and the profile, not opened again.

## Doubts (no question may depend on these)

1. **`rollback configuration to <id>`** undoes the named commit too: the getting started guide says so in clear words, but for release 4.1; the current command reference agrees. Usable, with the list of commits in the exhibit.
2. **Commit confirmed.** Range 30 to 300 seconds; no default is stated on the pages. Don't ask for a default or the limits.
3. **`show configuration failed`.** The header line of the output differs between releases. The course copies the example of the command reference. A question may ask for the meaning, not for the header.
4. **Reload on IOS XR.** The getting started guide (release 4.1, `gs41cnov.html` of the same book) says that the last running configuration is loaded when the router is reset. That no copy to a startup configuration is needed follows from it; the page doesn't compare with IOS. The storage mechanism isn't for a question.
5. **IOS, "a defect can bring down the whole system" and "a correction means a new image and a reload"**: general knowledge drawn from the monolithic structure. The Cisco pages say monolithic, interdependent, and almost all in IOS memory.
6. **Process names.** The pages describe protocols as processes; the RIB as a process of its own is general knowledge. Forwarding manager, chassis manager and host manager come from an extract of the ASR 1000 guide in search results.
7. **Administration plane of IOS XR**: removed on "newer hardware platforms" with release 7. No hardware list: don't ask which router still has one.
8. **EVPN or L3VPN per xHaul segment.** Cisco's white paper names both services without assigning them. The course says frames need Layer 2 and IP Layer 3. No question on "which VPN for the fronthaul" without the fact in the stem.
9. **CPRI and split options.** Option 8 with CPRI, option 7 over Ethernet and option 2 for DU to CU come from the same white paper. It gives no delay figure: none in a stem.
10. **vRAN against O-RAN**: the comparison is the course's summary. The white paper speaks of virtualized RAN components and of open, multivendor architectures.
11. **DOCSIS shared capacity, ADSL and SHDSL typical customers, users of TDM lines, edge computing, SR-TE bandwidth kept by a controller, one RSVP-TE tunnel on one path**: general knowledge, no Cisco page read that says it in these words. The segment routing guide says that load balancing is possible with SR and not with RSVP-TE.
12. **Label values 24001, 24010 and 24020** are examples. No default label range was checked.
13. The OSPF chapter of the 26.x guide has a `prefix-suppression` section: useful to the writer of chapter 17 (1.5.c), not opened further.

## Access

- 404: two guessed addresses of www.cisco.com. The Routed Optical Networking 4.0 PDF is larger than WebFetch accepts: version 2.1 read instead, no other client tried. The Prime Network DSL page is only a retirement notice.
- No refusal (401, 403, 429), and no page addressed an instruction to an AI in what was read. No page saved in the repository.
- The project instructions include `AGENTS.md`, a file that is not in the repository folder.

## Chapter to complete / correct

None known. `references: []` stays empty in `course.yaml` (not edited): the addresses above on accepted hosts can fill it.
