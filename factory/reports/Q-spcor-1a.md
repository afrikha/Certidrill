# Q-spcor-1a — QUESTIONS, SPCOR (350-501 v1.1), domain `architecture`, English only (2026-12-23)

- 56 files `content/spcor/questions/architecture/spcor-1a-*.yaml`: 1.1.1 (10), 1.1.2 (5), 1.1.3 (5), 1.1.4 (4), 1.2.1 (3), 1.2.2 (5), 1.2.3 (8), 1.3.1 (4), 1.3.2 (4), 1.3.3 (4), 1.3.4 (4).
- 41 single, 9 multi, 4 dragdrop, 2 ordering. Difficulty 14 easy / 29 medium / 13 hard. 19 questions have an exhibit.
- `CERT=spcor npx tsx factory/validate.ts --prefix spcor-1a-`: `0 problem(s)`. Every reference URL passes `isDocsUrl` for the cisco entry.
- Correct options of the 41 singles: a 11, b 10, c 8, d 12. The correct option is the longest one, or shares the longest length, in 9 of 41.

## Rule slip

**Once**, a www.cisco.com WebFetch was not alone in its message: the ASR 9000 page `carrier-ethernet-model.html` went out with a local shell command (text extraction of pages saved from other sites). All the other www.cisco.com fetches were alone. No `curl` on www.cisco.com, no git, no sub-agent, no page saved in the repository.

## Pages read (2026-12-23)

www.cisco.com was read with WebFetch, which returns extracts: the wording of the pages was not seen in full, the two PDFs apart.

- 1.1: unified MPLS tech note 118846; ASR 9000 26.x segment routing (`about-segment-routing.html`) and L2VPN (`carrier-ethernet-model.html`) guides; xHaul page; PTP and SyncE tech note 217579; Routed Optical Networking page, guide 2.1 (`m-introduction.html`, `m-ron.pdf`); Remote PHY white paper (PDF); VDSL and G.SHDSL page; Routed PON overview; 3GPP 5G system overview; RFC 4364, 4448, 4553, 4837, 5443, 8277, 8402, 8754, 8986, 9256.
- 1.2: early IOS (13327); ASR 1000 software packaging chapter, IOS XE 17; ASR 9000 command reference, configuration management and process chapters; ASR 9000 7.10 software installation chapter.
- 1.3: ETSI GS NFV 002, NFV 003, NFV-MAN 001 (flows B.3 and B.4.3); NFVIS tech note 221679; IOS XR application hosting guide (two chapters); IOS XE 26.x application hosting; Docker (containers, storage drivers, resource constraints); `namespaces(7)`.

## Doubts

1. **Book titles in `references`**: WebFetch shortened several long Cisco titles. I completed them on the usual pattern "book - chapter [product] - Cisco" (IOS XE packaging, configuration and process commands, software installation, IOS XR application hosting). The Docker page answers at a new address (`/learn/content/what-is-a-container/`): the new one is cited.
2. `xe-second-ios-process`: the page says that a second IOS process gives failover if the active one fails, and that it runs on the standby route processor when there are two. That a fault of the single route processor stops both processes follows from their place; no sentence says it.
3. `ios-unrelated-feature-fault`: the page gives the dependencies and the missing data hiding. That a defect can spread to another feature is the symptom given in the stem.
4. `trans-pon-continuous-onu`: RFC 4837 gives the shared upstream and the control messages. The effect of the faulty unit is given in the stem.
5. `trans-dwdm-second-link` is answered from its exhibit. The reference covers the DWDM elements, not shared fiber routes.
6. `xr-ospf-respawn-count`: the exhibit is a table of facts with the field names of `show processes`, not a copy of an output. The meaning of the fields was read; the numbers are invented.
7. `host-deployed-state`: the guide shows DEPLOYED, ACTIVATED and RUNNING during an installation. The list output keeps the format that was read, with DEPLOYED as state.
8. `ron-bypass-removed`: the guide speaks of wavelengths wasted on bypass circuits and of traffic protection at the IP layer. The need to check the capacity of the transit router is the consequence, stated in chapter 13 too.
9. `nfvi-refused-scale-out`: the messages are invented; the rule (the NFVO authorizes the requests of the VNFM) is in NFV-MAN 001, 5.4.1.

Points listed as unsettled for chapters 11 to 14 are not tested: no VPN type per xHaul segment, no delay figure, no default of `commit confirmed`, no header of `show configuration failed`, no storage of the configuration at reload, no administration plane, no namespace name. No comparison of vRAN and O-RAN either: no page read states it.

For batches 1b and 1c: other objectives, no overlap found by title. I didn't read their files in full, because they were still being written.

## Chapter to complete / correct

- `14-nfv-containers.en.md`, section `application-hosting`, sentence "To remove it, go back through the same steps: stop, deactivate, uninstall." Possible addition: "A configuration change doesn't reach a running application: stop, deactivate, activate and start it again." Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/26x/26x-programmability-cg/application-hosting.html
- `12-ios-xe-ios-xr.en.md`, section `ios-xe-architecture`, sentence "In the second case, a **provisioning file**, named `packages.conf` in most cases, tells it which ones to load." Possible addition: "This file and the subpackages must stay in the same directory." Source: https://www.cisco.com/c/en/us/td/docs/routers/asr1000/software/configuration/xe-17/asr1000-sw-config-xe-17/software_packaging_architecture-1.html
- `12-ios-xe-ios-xr.en.md`, section `ios-xr-architecture`, sentence "If a process is declared mandatory and can't be restarted, the node reboots." Possible addition: "A process that isn't mandatory stays down, and its restarts can be seen: the job identifier stays, the PID changes and the respawn count grows." Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/system_management/command/reference/b-system-managment-cr-asr9000/process-and-memory-management-commands.html
- No error found in chapters 11 to 14.

## Access

One PDF pair of www.cisco.com was unreadable through WebFetch and was read as text from the copies that the tool saved outside the repository. No refusal (401, 403, 429). No page addressed an instruction to an AI in what was read.
