# QZ-sise-12-deployment-sizing-ztp — end-of-chapter quiz, SISE chapter 12

File: `content/sise/quizzes/12-deployment-sizing-ztp.yaml`, 10 questions `sise-qz-12-01` to `-10`. English only, all `status: draft`, written for ISE 3.5.

- Objectives: 1.2.1 (01, 05, 06, 10), 1.3.1 (02, 04, 07, 09), 1.4.1 (03, 08).
- Types: single 7, multi 1 (06), ordering 1 (08), dragdrop 1 (09). All are scored all or nothing, with no NOTE sentence.
- Difficulty: 1, 1, 2, 2, 2, then 3 for positions 6 to 10.
- Check: `npx tsx factory/check-quiz.ts sise 12-deployment-sizing-ztp` gives 0 problem(s) and 0 warning(s), before and after the reread.

## Sources fetched (www.cisco.com, 2026-12-15)

- Performance and Scalability Guide for Cisco ISE: deployment types, hardware rules for large deployments, how active sessions are counted, session tables per PAN/MnT appliance and per PSN (dedicated or shared), and the multi-data-center and N+1 guidance.
- ISE 3.5 Installation Guide pages:
  - hardware and virtual appliance requirements: OVA reservations, the SNS 3800 specifications, 512n/512e disks only (no 4Kn), the 50/300 MB/s storage minimums, snapshots, `application stop` before `halt` or power-off, vMotion and cold migration, and Extra Small;
  - disk space requirements, with the minimum per persona;
  - disk space guidelines, including the single-disk rule;
  - Zero Touch Provisioning: the procedure, the serial console, unmounting the image after services start, firmware set to EFI for GPT disks of 2 TB or more, the 150-second countdown, and the `create_ztp_image.sh` hosts.

## How the quiz avoids the mock exam

There are 51 mock questions on 1.2.1, 1.3.1 and 1.4.1, and the quiz tests decisions they do not:

- counting sessions per unique MAC address;
- cold migration and `application stop`;
- 4Kn disks;
- primary, secondary and tertiary RADIUS servers across three data centers;
- the hardware rules for large-deployment PAN and MnT nodes;
- the medium-deployment cap set by the PAN/MnT appliance (including the trap of an SNS 3695 limited to 50,000 sessions);
- a ZTP flow on a reused VM (EFI firmware, serial console, unmount timing);
- VM specifications per persona and appliance;
- PSN count with N+1 for each data center group.

ZTP has 16 mock questions, so only two quiz questions use 1.4.1.

## Doubts and choices

- **Contradictions in the pipeline notes, not used.**
  - No answer depends on the personas allowed on an Extra Small VM. In 09, Extra Small is a distractor only because its vCPUs do not match an SNS 3615.
  - No answer depends on a ZTP configuration key other than the script command shown on the page.
  - No answer depends on MnT failover.
  - No answer depends on the large-deployment PSN maximum, which changes at patch 5.
- **"Shared PSN"** is defined only by the table label "Cisco ISE node has multiple personas". Question 10 avoids the question by making every PSN a dedicated SNS 3815, so the shared figure appears only as a distractor.
- **Question 03** relies on Cisco's statement that ZTP logs appear on the serial console. The wrong options about the GUI and SSH not showing the installation are inferences: neither service exists before installation and setup. No page states this.
- **Question 08**: the page lists firmware to EFI, the boot order and drive mapping as separate steps whose relative order does not matter. They are merged into one action so that the sequence has only one answer. The wrong option "unmount when the countdown ends" rests on Cisco's instruction to unmount after the services start. No page describes what happens if the image is removed early.
- **Chapter notes**:
  - The chapter's statement that decreasing RAM or CPU forces a reimage was not found on the Installation Guide pages fetched. The hardware page links reimaging only to snapshots, so no quiz answer uses it.
  - The 3.5 hardware page also lists Red Hat OpenShift 4.19 and later (from 3.4 patch 4) among the supported platforms, and the chapter's hypervisor table does not include it.
  - The medium-deployment value for the SNS 3695 (50,000 sessions, below the SNS 3755's 150,000) is as documented. It is used as a trap in question 07.
