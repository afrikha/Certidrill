# FIX-ensdwi-course-1: correction pass, chapters 00 to 36 and their quizzes

Date: 2026-12-22. Scope: the introduction and 12 chapters (11 to 36) of `content/ensdwi/course/chapters/`, one title in `course.yaml`, and the quizzes 11 to 36. Chapters 41 to 62 were not touched. Everything stays `status: draft`. Quiz ids, objectives, types, difficulty and answers are unchanged: only stems (and one drag-and-drop target) were edited.

Method: the points come from the FIX-bank, QZ, Q and C reports. Most were checked in the copies of the Cisco pages saved by the earlier ENSDWI runs. Refetched today: the 26.x disaster recovery page, the 26.x policy groups page and the Cloud-Pro migration page.

Checks: `content:validate --cert ensdwi`, `check-cert.ts ensdwi` and `check-quiz.ts ensdwi`: 0 problem(s), 0 warning(s).

## Changed chapters

- `11-planes-validator-manager-controller`: the router and the Validator authenticate each other in parallel (https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/onboarding/sdwan-onboarding-guide/, page "authentication-between-validator-and-wan-edge"); "no IKE" is now the default behaviour; Port Hop is deprecated in favor of Full Port Hop from 17.18.1a (26.x VPN Ethernet interface page and segmentation guide); one vRoute advertisement per system IP from 17.18.2 (https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/OMP-routing-protocol-ref/omp-rib-out-optimization-using-tloc-path-sharing.html).
- `12-data-plane-edge-platforms`: optional IKEv2 keying from 26.2.1, in the text, the exam trap and the key point (https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/sd-wan-ikev2-and-post-quantum-encryption.html); the anti-replay maximum is no longer given (see "Not confirmed").
- `13-multi-region-fabric`: `BR-R` and `TGW-R` status and region path in `show sdwan omp routes`, used by the quiz (https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/mrf/mrf-configuration-guide/migrate.html). The management VRF is confirmed by the QZ-13 report and kept. The section on subregions already presents them as phased out.
- `course.yaml`: chapter 13 title without "subregions" (id unchanged).
- `14-cloud-onramp`: Colocation now follows its own guide, Release 20.10.1; the cluster states and the CSP mixing rule are removed (no question uses them); high availability is per VNF, not per service chain; a service group is attached after the cluster is active (https://www.cisco.com/c/en/us/td/docs/routers/sdwan-cloud-onramp-for-colocation/solution-user-guide/cisco-sdwan-cloud-onramp-colocation-solution-guide-20-10/high-availability.html and "configure-…-devices-from-vmanage.html"); current IaaS integration through Cloud OnRamp for Multicloud (https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-multi-cloud-azure.html); traffic when no DIA path is usable (https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cor-saas.html).
- `21-controller-deployment`: installation steps put in the guide's order (VM, first boot, configuration, certificate, cluster) (https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/onboarding/sdwan-onboarding-guide/onboarding-cisco-sd-wan-manager/deploy-manager.html); automated disaster recovery and its arbitrator dated 26.2.1 (https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/disaster-recovery/dis-recovery.html); the lower of the OMP session and control connection limits applies (https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/high-availability/high-availability-guide/high-availability/configure-affinity-on-cisco-xe-sd-wan-devices.html); Cloud-Pro migration by the Cloud Operations team, up to 6 hours, window of at least 8 (https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/Cloud-Guide/cloud-guide/migration-from-cloud-pro/migrating-to-cloud.html and migration-faqs.html).
- `22-certificates-control-troubleshooting`: parallel authentication; meaning of the LOCAL ERROR and REMOTE ERROR columns (https://www.cisco.com/c/en/us/support/docs/routers/sd-wan/222302-troubleshoot-common-sd-wan-control-and-d.html); the quarantine is optional and ends when the certificate is renewed (https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/certificate-management/certificate-mgmt-guide/, "Expired certificate indication and quarantine").
- `31-wan-edge-onboarding`: YANG-based configuration belongs to Controller mode; `controller-mode disable` erases the ConfD database (https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/onboarding/sdwan-onboarding-guide/device-install-upgrade-17-2-later/config-persistence-during-mode-switch.html); a bootstrap file has no effect on the mode at Day N (17.x Getting Started guide); only border routers can be transport gateways in an MRF network from 17.16.1a / 20.16.1 (https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/mrf/mrf-configuration-guide/, "Transport gateways").
- `32-data-plane-tloc-extension`: send-path-limit 16 recommended, 32 maximum; an aggregate from the hub is not a valid backup path; backup route status `R` when the tunnel is active (https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/network/network-configuration-guide/dynamic-ondemand-tunnels/prerequisites-for-on-demand-tunnels.html, mechanism-of-on-demand-tunnels.html, view-omp-routes.html); `overlay-as` works with `propagate-aspath`.
- `33-omp-tlocs`: last best-path step reworded (https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/OMP-routing-protocol-ref/); one advertisement per system IP from 17.18.2; Port Hop and Full Port Hop; `overlay-as` needs `propagate-aspath` (https://www.cisco.com/c/en/us/support/docs/routers/sd-wan/215992-how-to-avoid-bgp-omp-routing-loop-in-sd.html).
- `34-templates-service-routing`: connected and static routes enter OMP by default ("Configure OMP", same 26.x routing guide); Track OMP decrements by 10 from 17.18.1a (https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/interfaces/interfaces-configuration-guide/vrrp-int-tracking/configure-vrrp.html); the VRRP example no longer tracks its own LAN interface, and its TLOC preference matches the output; `overlay-as` needs `propagate-aspath` (tech note 215992).
- `35-multicast`: MSDP peers must be at one site, dual-homed case included, with its commands and CLI-only configuration ("MSDP to interconnect Cisco SD-WAN and non-SD-WAN", https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/multicast-overlay/); replicator set per VRF; `spoke` command for hub-and-spoke (same guide); Auto-RP disabled in SPT-only mode (https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/rendezvous-point-selection-process-by-pim-bsr-ref/rendezvous-point-selection-process-by-a-pim-bsr-process.html).
- `36-configuration-policy-groups`: "no custom applications" removed, because the live page no longer lists it; rewrite policies not supported in policy groups (https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policy-groups/policy-groups-configuration-guide/pg/policy-groups-info.html); unique VPN value per router for dual-router groups used with policy groups (https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/config-groups/configuration-group-guide/using-configuration-groups.html).
- `00-getting-started`: read, no change needed. `factory/profiles/ensdwi.md`: no outdated trap found, no change.

## Changed quiz questions

- `ensdwi-qz-12-04`: the stem says that the security virtual image cannot be installed.
- `ensdwi-qz-21-07`: the stem says that all instances are prepared, certificates included, before any cluster is formed.
- `ensdwi-qz-22-09`: the Validator logs now confirm the cause; the RXTRDWN / CRTVERFL pair was only deduced.
- `ensdwi-qz-31-08` (target t1): the router is in the PnP portal, but its entry is linked to no Validator.
- `ensdwi-qz-31-09`: every data center router connects to the same transports as the branches.
- `ensdwi-qz-34-06`: the stem gives the release (17.15.x) and the shutdown behaviour of Track OMP. With the decrement of 17.18.1a, priorities 105 and 100 would not produce the symptom described.
- `ensdwi-qz-35-05`: no other multicast setting exists for VPN 20.
- `ensdwi-qz-35-06`: the OMP sessions of the five routers are up.

## Bank questions to change (not edited)

- `ensdwi-1a-omp-send-path-limit`: the count of six paths supposes one advertisement per TLOC. Add the release (before 17.18.2), or say that the optimization is not in use.
- `ensdwi-3c-mcast-replicator-role`, explanation of option b: "MSDP is used only toward non-SD-WAN domains" is too strong, because the two routers of a dual-homed site also peer. Suggested: "MSDP between SD-WAN sites and Anycast RP on SD-WAN routers are not supported".
- `ensdwi-1a-mgr-persona-first-node`: cites the 17.x guide, although a 26.x page exists (manager-persona.html in the onboarding guide).
- FIX-ensdwi-bank-controllers advised removing the arbitrator. The 26.x disaster recovery page supersedes that advice. No question found on the arbitrator.

## Not confirmed / left as is

- Anti-replay maximum: 4096 in the Design Guide, 8192 in the command reference. The chapter gives only the default and the minimum.
- `controller-mode disable`: the 17.x guide says the YANG-based configuration is preserved, the 26.x page says the ConfD database is erased. The chapter follows the 26.x page.
- Port hopping on the Manager and Controllers: the 26.x interface table gives "Disabled" as the default, the port-hopping page only says it is generally not needed. Kept as off.
- MSDP: the multicast overview still lists "MSDP/Anycast-RP on Cisco Catalyst SD-WAN routers" as unsupported, while the MSDP page describes peering inside a dual-homed site. The chapter follows the MSDP page.
- Order of the persona prompt and the first login on SD-WAN Manager: the pages do not say, so both are in one step.
- `show sdwan cloudexpress load-balance applications`: confirmed in the command reference (from 17.5.1a), kept.
- Symmetric NAT needs TLS control connections: confirmed on the 26.x security overview, kept.
- Firewall without the security virtual image (chapter 12, quiz 12 question 4): deduced from the list of features that use the image; no page says it in one sentence.
- Highest service VPN number: 65527 in the Design Guide, other values elsewhere. Left as is.
