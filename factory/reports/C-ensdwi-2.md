# C-ensdwi-2 — ENSDWI course chapters 14, 21, 22, 31

## Result
- Written (English only):
  - `content/ensdwi/course/chapters/14-cloud-onramp.en.md` (about 1,970 prose words)
  - `21-controller-deployment.en.md` (about 1,640)
  - `22-certificates-control-troubleshooting.en.md` (about 1,410)
  - `31-wan-edge-onboarding.en.md` (about 1,690)
- Counts exclude code blocks; `wc -w` gives 1,756 to 2,256 per file.
- Every objective is in a section marker: 1.3.1–1.3.4, 2.1.1, 2.2.1–2.2.3, 2.3.1, 2.4.1, 3.1.1, 3.1.2.
- `npx tsx factory/check-cert.ts ensdwi 14-cloud-onramp 21-controller-deployment 22-certificates-control-troubleshooting 31-wan-edge-onboarding`: referential OK, 0 course problems for these chapters.
- `npm run content:validate -- --cert ensdwi --course --chapters ...`: 0 problems.
- There are no links in the chapters, following the ENCOR model chapter.

## Sources
All fetched on 2026-12-15 from www.cisco.com:
- Cloud OnRamp Configuration Guide, Release 26.x and later: SaaS chapters (20.3.1–20.14.x and 20.15.1+), Multicloud, AWS, Azure, Cloud Interconnect, Megaport.
- Cloud OnRamp Configuration Guide, Cisco IOS XE Release 17.x: IaaS and Colocation chapters. CSP 5000 end-of-sale and end-of-life notice.
- Onboarding Guide, Release 26.x and later:
  - control component deployment, personas, Validator and Controller configuration, enterprise ZTP server, firewall ports and port hopping
  - automated bring-up and ZTP authentication
  - PnP and non-PnP onboarding, device modes, bootstrap and generic bootstrap
  - Quick Connect workflow
- Cisco SD-WAN Cloud (Getting Started, feature differences, prerequisites) and the Catalyst SD-WAN Portal guide (Cloud-Pro, inbound rules, FAQ).
- High Availability guide, 26.x: overview, control component redundancy, affinity. Manager cluster and disaster recovery pages.
- Compatibility matrix and recommended computing resources for 26.2.x.
- Certificate management guide, 26.x.
- Qualified command reference: troubleshooting, system and tunnel-interface commands.
- Tech note 214509, "Troubleshoot SD-WAN Control Connections".
- Multi-Region Fabric Configuration Guide, 26.x: basics, transport gateways, end of support for three region types.
- Cisco Catalyst SD-WAN Design Guide (CVD, updated August 21, 2024): data center, TLOC extension, horizontal scaling, multi-regional deployment.

## Deviations and decisions
- **1.3.2 IaaS and 1.3.3 Colocation** are taught from the "Cloud OnRamp Configuration Guide, Cisco IOS XE Release 17.x", and the chapter names that guide (orchestrator decision).
  - The Colocation section says the CSP 5000 is end-of-sale (December 15, 2023) and gives its last date of support (December 31, 2028).
  - Questions should only use architecture facts: transit VPC/VNet with CSR 1000v pairs; cluster of 2–8 CSP plus two Catalyst 9500; NFVIS; service chains.
- **Command exhibits copy layouts seen on Cisco pages:**
  - `show sdwan cloudexpress local-exits` and `gateway-exits` (Cloud OnRamp guide)
  - `show sdwan certificate validity` (command reference)
  - `show sdwan control connection-history` (IOS XE layout of the command reference)
  - Values were changed: documentation addresses, the error code CTORGNMMIS taken from the legend, and dates. The legend is cut to one line followed by `...`.
- **Validator configuration** is shown as a running-config style snippet (Viptela CLI, no IOS XE prompt), following the guide's running-config example. The `tunnel-interface` line comes from the guide's procedure, not from its example output.
- **MRF border router snippet** is CLI-template style without a prompt, as in the MRF guide. Chapter 13 (another task) covers MRF in depth; chapter 31 only gives the regional-hub view.

## Doubts and inconsistencies in Cisco sources (not taught as exam facts)
- **Controllers per domain:** the HA guide says up to 12 in the affinity section and up to 8 in another place. The 26.2 resource page gives tested limits of 12 Controllers and 8 Validators. The chapter uses the resource page.
- **Onboarding page:** it says "a controller supports up to 2,000 control sessions, a Manager or cluster up to 20 controllers". Not used.
- **BFD timers:** the HA overview gives a dead time of 3 s. The affinity/HA parameters page says hello 1000 ms with multiplier 7 (hardware) or 20 (cloud routers). Not used in these chapters.
- **Manager persona prompt:** the persona page numbers the choices in two contradictory ways (1/2/3 order). The chapter names the personas without numbers.
- **Mode switch:** the non-PnP page says `controller-mode disable` keeps the YANG-based configuration for a return to Controller mode. The "Configuration persistence during mode switch" table says Controller to Autonomous erases the CDB. The chapter states the first; no question should depend on it.
- **MRF subregion:** the CLI syntax says `subregion`, but an example shows `sub-region`. Subregions are phased out and are not taught.
- **Validator wording:** the profile asks for "public (or 1:1 NAT)". The guide says only "must be a public address". The chapter keeps the profile wording.
- **Cloud-Pro feature set:** only the Cisco SD-WAN Cloud limits are stated, from the feature differences page. For Cloud-Pro the chapter only says it is the model for those features and that BYOIdP exists only there.
- **NETCONF 830:** the 17.18.1a/20.18.1 change (reachable only via system IP / closed by default) is worded ambiguously in the sources and was left out.
