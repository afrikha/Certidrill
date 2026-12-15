# C-ensdwi-1 — COURSE, ENSDWI (300-415 v1.2), English only

Files written: `content/ensdwi/course/chapters/00-getting-started.en.md`, `11-planes-validator-manager-controller.en.md` (1.1.1, 1.1.2, 1.1.3), `12-data-plane-edge-platforms.en.md` (1.1.4, 1.2.1), `13-multi-region-fabric.en.md` (1.1.5). About 1,480, 2,190, 1,780 and 1,750 words excluding code blocks. `npm run content:validate` reports 0 problems in these chapters. `check-cert` reports 0 course problems in them; the 6 problems it lists for all chapters belong to other tasks' files.

Release: Cisco Catalyst SD-WAN 26.x ("Release 26.x and Later" guides), with 17.x and 20.x pages where no 26.x page exists. Current names are used throughout, and vBond, vManage and vSmart appear only as "formerly" or as CLI keywords (`vbond`, `vmanage-connection-preference`, the `vsmart` peer type).

## Sources (all fetched 2026-12-15)

- Solution Overview 26.x: `.../routers/sdwan/26x-later/solution/cisco-catalyst-sd-wan-solution-overview/solution.html`
- Onboarding guide 26.x: automated bring-up pages (Validator, Manager and Controller authentication), configure-validator, organization name, port hopping, port offset, ports for edge devices and for multiple vCPUs, administrative ports, autonomous and controller modes, mode switch (configuration persistence, bootstrap file, verify mode, reset to day zero)
- Install and upgrade guide 17.2 and later (`.../sdwan-xe-gs-book/install-upgrade-17-2-later.html`): `controller-mode enable | disable | reset`
- Qualified CLI command reference: system, SD-WAN tunnel interface, BFD, OMP, MRF, transport gateway and troubleshooting commands (`show sdwan bfd sessions` layout, `show sdwan control connections`)
- Routing guide 26.x: OMP pages (route types, redistribution, administrative distance, best-path algorithm, graceful restart, path limits), BFD pages
- Network guide 26.x: TLOC, color, encapsulation and system interface pages
- Security guide 26.x overview: data plane authentication, encryption, integrity, anti-replay, VPN label, UTD platforms and memory, NAT types
- Catalyst SD-WAN Design Guide (CVD, `.../solutions/CVD/SDWAN/cisco-sdwan-design-guide.html`, current names)
- MRF configuration guide 26.x: basics, regions and controllers workflow, router affinity, transport gateways, route aggregation, policy, MRF for cloud, end of support for three region types, subregions, secondary regions and management regions
- Device compatibility (last updated October 5, 2026); vEdge end-of-life dates from `factory/reports/R-cisco-12.md`
- Centralized policy guide 17.x (policy default actions, used in chapter 00)

## Doubts and choices

1. **Chapter 13 title vs current MRF.** `course.yaml` titles chapter 13 "…border routers and subregions", but the MRF guide 26.x says that subregions, secondary regions and management regions are phased out from 20.15.1 and 17.15.1a. They are no longer recommended, can be configured by API only if necessary, and 17.15.x and 20.15.x are the last releases that support subregions. The chapter teaches them in a "phased out" section, with Cisco's replacements: tunnel groups (IDs 0–61, up to 62 per region) or affinity groups for subregions, and a management VRF for management regions. Questions should not rest on subregion configuration details. The orchestrator may want to retitle the chapter (the id stays).
2. **OMP default advertisement of connected and static routes.** The OMP redistribution page says connected, static and OSPF intra- and inter-area routes are redistributed automatically. A configuration-group table elsewhere says "not advertised by default". The chapter follows the redistribution page.
3. **BFD `pmtu-discovery` default.** The command reference says "PMTU discovery is disabled". The encapsulation page says path MTU discovery is "enabled by default on all TLOCs". No default is stated in the course.
4. **BFD multiplier default 7.** This comes from the design guide (2024) and from the multiplier column of Cisco's `show sdwan bfd sessions` samples. The command reference gives only the range 1–60.
5. **Site ID range.** The command reference says 0–4294967295 with default 101, and the design guide says 1–4294967295. No range is stated in the course.
6. **`vbond` port fallback.** The command reference lists 12346, 12366, then "12388", which is probably a typo for 12386 (the port-hopping list). The course quotes only the port-hopping sequence.
7. **`restrict` on IOS XE.** The CLI form `color <color> restrict` was seen only in vEdge syntax on fetched pages. The course mentions `restrict` in prose only (chapter 00, confusing pairs).
8. **Rekey wording.** The security overview says routers regenerate AES keys "by default, every 24 hours". The design guide says each key lives 24 hours and a new one is generated every 12 hours, with two keys present. The course says the default rekey timer is 24 hours and the previous key stays valid during the change.
9. **AES-256-CBC fallback.** This is stated only in the design guide ("as in the case of multicast"). The 26.x security overview names only AES-GCM-256. The course attributes the fallback to the design guide.
10. **Platform table characterizations** (chapter 12, "Notes" column): Catalyst 8500 described as "higher-throughput aggregation platforms" and Catalyst 8200/8300 as "branch platforms". The compatibility page only lists models and releases. The release range for the Cisco 8000 Series Secure Routers (17.15 to 26.2) is based on the first model listed in each family.
11. **Enterprise firewall needs no security virtual image.** This is an inference: the security overview says IPS, URL filtering and AMP use the security virtual image, and says nothing of the kind for the firewall.
12. **Border router re-origination between levels** (chapter 13, routing section). The MRF guide describes re-origination by border routers (re-origination dampening) and the best-path steps, but no fetched page has a step-by-step "access to core" re-origination paragraph. Keep questions on the documented best-path steps.
13. **Show outputs.** The only command-output exhibit is `show sdwan bfd sessions` (chapter 12), which follows the default layout of the command reference page. All other outputs are described in prose.
