# C-dcit-5 — course chapters 26, 31, 32, 33 (300-615 DCIT v1.2), English only

Date: 2026-12-23. Files written in `content/dcit/course/chapters/`:

- `26-vic-firmware-upgrades.en.md` (2.4.1, 2.4.2, 2.5.1)
- `31-fabric-initialization-vsan.en.md` (3.1.1, 3.1.4)
- `32-buffer-credits.en.md` (3.1.2)
- `33-npv-npiv-fcid.en.md` (3.1.3, 3.2.1)

Check: `npx tsx factory/check-cert.ts dcit` with the four ids: 0 problem. Each chapter is under 2,200 words (`wc -w`).

## Pages read

www.cisco.com with WebFetch, each fetch alone in its message:

- MDS 9.x guides: congestion avoidance and isolation, interface buffers, interfaces (first part), trunking, NPV, domain parameters, VSANs, FLOGI. MDS notes 226524 (congestion counters) and 217690 (trunk and port channel). Slow-drain white paper c11-737315 (2016): the PDF saved by WebFetch was converted to text in the private scratch folder.
- MDS troubleshooting guide for SAN-OS 3.x: VSANs, domains and FSPF; NPV.
- UCS: 6.0 firmware prerequisites, 6.0 CLI firmware chapter, troubleshooting guide chapter on upgrades (old), cross-version support, faults reference 4.3, driver notes 116349 and 225942.

intersight.com help pages, rendered with Playwright: HCL compliance, custom HCL, troubleshooting, supported systems (IMM), servers, IMM configuration, server policies. For the last three of the IMM pages (supported systems, configuration, server policies) I read the copies that agent C-dcit-4 had rendered the same day.

WebFetch returns extracts, so quotes were seen through it, not in the raw page. No page refused access. None of the pages read showed an instruction to an AI.

## Doubts (question writers: do not build a question on these)

- **Cross-version firmware table**: the extract does not show clearly which axis is the infrastructure bundle and which is the host firmware. Chapter 26 gives only the rule (an A bundle can run with *earlier* B or C bundles, in the combinations of the table). No question on a precise pair of releases unless the stem gives the fact.
- **NPIV default on MDS**: the 9.x page says enabled by default from 8.4(2); DCCOR chapter 32 found a second wording. A question must show the state (`show feature`).
- **NPV and isolation strings** ("Failed(NPIV is not enabled in upstream switch)", "Waiting for External Interface", "Isolation due to domain overlap", FSPF log lines) come from the SAN-OS 3.x troubleshooting guide. The 9.x interfaces guide confirms the isolation reasons, not the NPV state strings. The chapters say so. "Isolation due to vsan not configured on peer" is in the 9.x trunking page.
- **Trunk line for VSAN 20 in chapter 31**: the layout (`fc3/7 is trunking` / `Vsan 1000 is down (Isolation due to ...)`) is documented; I combined it with the documented reason "domain overlap".
- **`show feature` line with `disabled`** in chapter 33: the note prints only the enabled state.
- **Restart needed for a static domain ID**: the guide says that a disruptive restart is needed for most changes, manual domain IDs included, and also that a nondisruptive restart is acceptable only when a preferred ID becomes static. Safe: a *new value* needs the disruptive restart.
- **Data rate log**: `show logging onboard datarate` prints TX_DATARATE_RISING and TX_DATARATE_FALLING. The conditions for an entry (port monitor policy, threshold) were not read. A stem should give the rate itself.
- **Credit defaults** depend on the platform (the buffer guide extract gives 1000 for E ports and 100 for F ports, 64-Gbps module). The chapter gives no default.
- **Default host firmware package after an upgrade**: the prerequisites page says that it starts blank and is set for immediate reboot. Removed from the chapter for lack of room.
- **Bootflash**: the 6.0 prerequisites page says that faults are raised and Auto Install does not proceed above 80 percent; DCCOR chapter 27 also gives a 70 percent fault threshold. Only 80 percent is used.
- **ESXi driver names**: the Cisco notes use fnic and enic, and nfnic and nenic for the native drivers. HCL shows the name in "Driver Protocol". `vmkload_mod -s` is not in the chapter, because the module name depends on the release.
- **"Set startup only" and host firmware package**: the CLI guide says that the keyword cannot be used for an adapter in the host firmware package. The exact error message was not seen.
- **HCL "Not Found"** (servers on firmware trains without HCL history) exists on the page and is not in the chapter.

## Left out on purpose

- VIC and fabric interconnect or I/O module pairs (chapter 22), zone merges (34), fabric binding (56), Data Center switch upgrades (51).
- B-Series VIC mixes (retired products), FCoE counters.
