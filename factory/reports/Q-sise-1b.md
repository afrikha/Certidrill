# Q-sise-1b — questions, SISE domain `architecture` (1.3.1, 1.4.1)

34 standalone questions in `content/sise/questions/architecture/`, prefix `sise-1b-`. English only, all `status: draft`, written for Cisco ISE 3.5.

- 1.3.1 (hardware and VM performance specifications): 18 questions. 1.4.1 (zero-touch provisioning): 16 questions. Both counts are within the ±1 tolerance; the split keeps the type mix exact.
- Types: single 25, multi 6, dragdrop 2, ordering 1. Difficulty: 9 easy, 17 medium, 8 hard.
- Exhibits: 8 of 34. Their layouts come from fetched Cisco pages:
  - `show tech | begin "disk IO perf"` output;
  - VM Resource Check output;
  - VM and SNS boot menus;
  - ZTP "image missing" and "Sync with NTP server failed" messages;
  - an empty `show tech-support | include sse4_2`;
  - a VMware virtual hardware settings summary (not command output).
  The other ZTP facts (configuration file keys, user data) have no output layout on a Cisco page, so those questions are in prose. This puts the batch a little under the "about a third" target.
- Check: `CERT=sise npx tsx factory/validate.ts --prefix sise-1b-` gives 0 problem(s). `npm run content:validate -- --cert sise --prefix sise-1b-` gives 0 problems and 0 warnings.

## Sources fetched on 2026-12-15 (all on www.cisco.com)

- ISE 3.5 Installation Guide:
  - "Cisco ISE hardware and virtual appliance requirements";
  - "Virtual machine size recommendations";
  - "Disk space requirements for VMs";
  - "Disk space guidelines";
  - "CPU requirements for hypervisors";
  - "VMware virtual machine";
  - "Zero Touch Provisioning".
- Performance and Scalability Guide for Cisco ISE (updated 2026-12-15).
- Release Notes for Cisco ISE 3.5.
- Deploy Cisco ISE Natively on Cloud Platforms, AWS chapter.

## Doubts and decisions

- **Extra Small VM personas: Cisco pages contradict each other.**
  - The 3.5 Installation Guide says "You can enable only the PSN persona on Extra Small VM. PAN and MnT personas are not supported."
  - The Performance and Scalability Guide also lists ISELite, a standalone node (all personas) on the same 8 vCPU / 32 GB form factor, from 3.4.
  - `sise-1b-extra-small-psn` asks only about the dedicated PSN case, which both pages support. Its wrong options (secondary PAN, dedicated MnT, PAN/MnT in a medium deployment) are also wrong under ISELite. No question tests ISELite.
- **ZTP configuration file keys are not documented on the 3.5 page.** The ZTP page lists the parameters by name (hostname, IP address…), not by key. The only keys it shows are `SkipIcmpChecks`, `SkipDnsChecks`, `SkipNtpChecks`, `management_interface` and `guestinfo.ise.ztp`. Tech note 217536, which held a sample `ise-ztp.conf`, now redirects to a list page. The 3.4 guide has no sample either. So no question shows or asks for other ZTP keys, and nothing is shown in a `.conf` exhibit.
- **Living sizing data.** The Performance and Scalability Guide is updated often, and some of its figures depend on the patch level (for example, 100 PSNs from 3.5 patch 5). The questions use only figures without a patch condition:
  - PSN session limits of the 3855 and 3895;
  - RADIUS limited to 25 % on a mixed RADIUS/TACACS+ PSN;
  - the 60 % log share on a Monitoring node.
  The human reviewer should recheck these figures before publication.
- **`sise-1b-dd-ztp-delivery` and `sise-1b-ztp-input-methods`:** the DHCP/TFTP and Catalyst Center PnP distractors are not Cisco ISE ZTP methods. No Cisco page says this in so many words; it follows from the ZTP page, which lists only two options (a mapped image file and VM user data).
- **Cloud user data:** the AWS, Azure and OCI `User data` launch parameters are not called ZTP by Cisco. They are used only in 1.3.1 (`sise-1b-aws-psn-instance`, instance types), not as ZTP content.
- **Wording kept close to Cisco's:** "Cisco Secured Network Server" (page titles) and "Cisco Secure Network Server" (page body) both appear on Cisco pages. The questions say "Cisco SNS" only.
