# C-spcor-2 — COURSE, SPCOR (350-501 v1.1), English only (2026-12-23)

Files in `content/spcor/course/chapters/`: `14-nfv-containers.en.md` (1.3.1 to 1.3.4), `15-qos-architecture.en.md` (1.4.1 to 1.4.5), `16-control-plane-security.en.md` (1.5.1, 1.5.2, 1.5.4), `17-bgp-security.en.md` (1.5.3, 1.5.5, 1.5.6). `wc -w`: 2145, 2173, 2139, 2084. `npx tsx factory/check-cert.ts spcor` on the four chapters: 0 problem. `course.yaml` not edited.

## Rule slips

**Twice**, a www.cisco.com WebFetch was sent in the same message as local shell commands: the Catalyst 8000V interface mapping page, and the IOS XE FlowSpec client page. Never two www.cisco.com fetches in one message, no `curl` on that site. No refusal by any site. No page addressed an instruction to an AI in what was read. No git, no sub-agent, no page saved in the repository.

## Sources (read 2026-12-23)

www.cisco.com was read with WebFetch, which returns extracts: check a quote before you copy it. Marks `R-…`, `X-…`, `X17` are those of R-cisco-32 §3.6.

- **14**: ETSI GS NFV 002 V1.2.1, NFV 003 V1.4.1, NFV-MAN 001 V1.1.1 (accepted path `/deliver/etsi_gs/`); https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/ ; IOS XR application hosting guide, chapters `linux-for-application-hosting.html` and `host-a-simple-application-on-ios-xr.html` (base: https://www.cisco.com/c/en/us/td/docs/iosxr/asr9000/app-hosting/b-application-hosting-configuration-guide-asr9000/ ); IOS XE https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/26x/26x-programmability-cg/application-hosting.html ; OVS, DPDK, SR-IOV, passthrough https://www.cisco.com/c/en/us/support/docs/routers/enterprise-nfv-infrastructure-software/221679-understand-nfvis-virtual-networks-ovs.html
- **15**: RFC 1633, 2475, 3270, 4124, 4125, 4127, 4594, 6437; R-qos `modular-qos-overview.html`, `config-mod-qos-service-packet-classification.html`; the 7.11 page `modular-qos-deployment-scenarios.html`; X-mpls `m_mp-diffserv-tun-mode.html`, `m_mp-te-tun-select-xe.html` (CBTS); R-mpls `implementing-mpls-te.html`, first 100,000 characters (MAM, RDM, PBTS).
- **16**: R-ip `implementing-lpts.html`; LPTS commands (flow types, output) https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/ip-addresses/command/reference/b-ip-addresses-cr-asr9000/b-ipaddr-cr-asr9k_chapter_0111.html ; X17 `qos/b-quality-of-service/m_qos-plcshp-ctrl-pln-plc-0.html` (CoPP); https://sec.cloudapps.cisco.com/security/center/resources/Cisco-IOS-XR-HardeningGuide ; Cisco 8000 BGP guide `c-bgp-ebgp-security-gtsm.html` and `c-bgp-keychains.html`; R-sec `implementing-keychain-management.html`; X17 `ip-routing/b-ip-routing/m_irg-neighbor-0.html`; R-mpls `implementing-mpls-ldp.html`; ASR 9000 LDP command reference https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-label-distribution-protocol-commands.html ; X-mpls `m_mp-ldp-md5-global.html`, `m_mp-ldp-inbound-filtr.html`; X17 `mpls/b-mpls/m_mp-ldp-lossless-md5.html`, `m_mp-ldp-alloc-filter.html`; RFC 5082, 5925.
- **17**: RFC 7454, 6811, 8205, 8955; R-rt `implementing-ospf.html` (prefix suppression), `implementing-bgp-flowspec.html`; X-rt `m_iro-pref-supp-v3.html`, `m_bgp-flow-specification-client.html`.

Exhibits are built by me on output formats seen on these pages, with documentation addresses; they were not captured on a router. Recomputed: MAM and RDM table (8 above 6; 9 within 10; 12 above 10), TTL 255 - 1 = 254 and 255 - 3 = 252, CoPP counters (80 bytes per packet), DSCP values.

## Doubts (no question may depend on these)

**14**
1. Docker on IOS XR: the guide says that Docker isolates application processes. The shared kernel comes from the Docker documentation, not from the Cisco page.
2. Namespace names and the interfaces of the IOS XR container (`global-vrf`, `fwdintf`, `fwd_ew`) changed with the releases: not in the chapter. Don't ask.
3. The IOS XE page writes "supports only Docker applications" and still shows a type `vm` in an output. Other IOS XE guides mention LXC. Ask about Docker, or say "according to the current guide". "The resources are reserved" for ACTIVATED is my wording.
4. LXC as "a small system with its own root file system", CNF, Kubernetes, control groups, service chaining, and the load of control or forwarding functions: general knowledge.
5. SR-IOV against DPDK: the direction of the traffic (outside or inside the server) comes from one Cisco tech note. State it in the stem.

**15**
6. The IOS XR 7.11 page says about uniform mode that marking changes in the MPLS network are "not permanent" (extract), which contradicts its own table (EXP copied to the IP precedence) and RFC 3270. The chapter follows the RFC and the IOS XE page. A question must do the same.
7. Explicit null with pipe mode comes from the IOS XE page, where the CE sends the explicit null in one variant. Ask for the reason (the egress must see the EXP), not for the router that sends it.
8. No Cisco page defines the trust boundary between an enterprise and a provider. The place (PE interface) is a design principle built on RFC 2475 and 4594: describe the management of the CE in the stem.
9. CBTS without a default tunnel: the page says that a tunnel is chosen arbitrarily. PBTS without a default tunnel: the behavior changed with an enhancement. Don't ask either.
10. MAM and RDM questions: give every constraint, and say whether preemption is allowed. Class numbers (CT1 = voice) must be in the stem.

**16**
11. LPTS: rates and flow names vary with the platform; the names in the output come from the ASR 9000 reference. Give the output. The effect of a rate of 0 is documented for one form of the policer only.
12. LPTS and CoPP "where the excess is dropped": the CoPP cell is general.
13. TTL security with multihop on IOS XR: sources disagree, left out of the chapter.
14. LDP on IOS XR: only an MD5 password was found, no key chain and no "required" option on the pages read. The table leaves these cells empty: absence from an extract isn't proof. Don't ask whether IOS XR can do it.
15. `%TCP-6-BADAUTH` messages: format of IOS XE only. The page says which router logs each one (it depends on the router ID): don't ask on which router.
16. `mpls ldp advertise-labels` (IOS XE) was only seen named on the allocation page; its options weren't read.
17. `label local advertise to … for …`: on the older reference, `disable` must also be configured so that prefixes without a rule aren't announced. The guide extract doesn't say it for the current form. Don't ask for the full configuration of an outbound filter.
18. "A PE loopback without a label breaks the VPN and not the ping" follows from RFC 3031 and 4364; give the evidence in the stem.

**17**
19. **1.5.3** has no Cisco definition: the chapter says that the reading (infrastructure prefixes kept out of BGP) is ours. The stem must say what is looked for.
20. OSPF prefix suppression on IOS XR for a whole process or area: the guide says "all interfaces" and doesn't name loopbacks. The exclusion of loopbacks is documented on the IOS XE OSPFv3 page only. The example is therefore on one interface. Don't ask about loopbacks on IOS XR.
21. IS-IS `suppressed` was read by the architect, not reopened.
22. FlowSpec validation: the IOS XR page words the conditions differently from RFC 8955 and RFC 9117. Follow the RFCs (see C-spri-3). `local-install` is marked optional on IOS XR: give it in the stem.
23. BGPsec: RFC 8205 only. No Cisco product is said to support it or not.

## Chapter to complete / correct

None in the chapters of other agents.
