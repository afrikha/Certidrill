# Q-cbrcor-2a — questions for 2.1.1, 2.2.1, 2.3.1, 2.4.1, 2.5.1 (2026-12-22)

59 questions in `content/cbrcor/questions/techniques/`: `ai-*` 2.1.1 (13), `im-*` 2.2.1 (10), `po-*` 2.3.1 (13), `ga-*` 2.4.1 (13), `ha-*` 2.5.1 (10).

- Types: single 43, multi 10, dragdrop 4, ordering 2. Difficulty: easy 15, medium 29, hard 15. Exhibits: 20.
- Correct positions of the single questions: a 10, b 10, c 11, d 12. The correct answer is the longest option (ties included) in 13 of 43.
- `CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-2a-`: 0 problem(s).

## Sources

- Pages opened with WebFetch for this batch: every reference URL. For the NIST publications, the page opened is the csrc.nist.gov landing page; the facts were read in the PDF texts already downloaded for C-cbrcor-2 and C-cbrcor-3 (SP 800-53, 800-53A, 800-70 Rev. 5, 800-94, 800-115, 800-123, 800-190, IR 7275, CSF 2.0). SP 800-82 Rev. 3 and SP 800-30 Rev. 1: used for their scope only (the second is a distractor and isn't cited).
- `www.cisecurity.org` answers WebFetch (FAQ and Cisco benchmarks page). It refused C-cbrcor-2's command-line client.
- `ncp.nist.gov` gives an empty page to WebFetch and isn't an accepted host: SP 800-70 is cited instead. `owasp.org` redirects ASVS to `asvs.owasp.org`, not an accepted host: not used.

## Doubts

- Inference, not quoted from a standard: the four gap types (chapter 22), the conditions before automatic blocking (`ai-before-blocking`), the split by date for a phishing classifier (`ai-lab-vs-production`), the separate profile for an acquired site (`ai-acquired-site`). The stems give the facts that decide.
- Exhibits are worksheets or condensed layouts, except the Packer block and the Splunk search syntax, which follow the documentation. The Packer scripts, the package `webd` and the 0-4 scale are invented.
- The Splunk page on scoring metrics words the definition of precision incorrectly: no question asks for the word "precision"; the numbers are given.
- SP 800-82 Rev. 4 is a public draft (comments until 2026-11-30): recheck the revision before publication.

## Chapter to complete / correct

Chapter `22-images-posture-control-gaps`:

- Section `posture-results`, sentence "What it does not prove: that the kernel is patched or the disk encrypted; the 91% hides both." In the scoring models of XCCDF, `notchecked`, `notapplicable` and `informational` are left out of the score, while `error` is counted without a point. Only the `notchecked` rule is therefore invisible in the score. Suggested: "`notchecked` rules are left out of the score, so 91% says nothing about them". Source: https://csrc.nist.gov/pubs/ir/7275/r4/upd1/final (7.3.2)
- Section `image-pipeline`, to add (tested by the batch): Sysprep must run before the capture of a Windows image, and isn't supported as a repair after the deployment (https://learn.microsoft.com/en-us/troubleshoot/windows-server/setup-upgrade-and-drivers/windows-installations-disk-duplication); remove SSH host keys and the command history (https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/building-shared-amis.html); a check script that always ends with `exit 0` never stops the build (https://developer.hashicorp.com/packer/docs/provisioners/shell).
- Section `image-decisions`, to add: a deprecated image can still be launched by a template that refers to it (https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-deprecate.html).
- Section `posture-process`, to add: passive discovery for fragile devices, and the false positive of a fix backported by the vendor. Source for passive discovery and false positives: https://csrc.nist.gov/pubs/sp/800/115/final (4.1, 4.3)

Chapter `21-ai-analytics-threat-intelligence`, section `evaluate-model`, to add:

- A profile that adapts constantly can learn a slow malicious growth; a fixed profile must be generated again periodically. Source: https://csrc.nist.gov/pubs/sp/800/94/final (2.3.2)
- Compare the number of alerts with the capacity of the team, and divide training and test data by date (inference).

Chapter `23-hardening-patching-services`, section `hardening-resources`, to add:

- SCuBA baselines and tools for Microsoft 365 and Google Workspace: https://www.cisa.gov/resources-tools/services/secure-cloud-business-applications-scuba-project
- SP 800-190 for containers and SP 800-82 for operational technology; a military checklist is a high-water mark to tailor, and a new version is compared with the previous one before its deployment. Source: https://csrc.nist.gov/pubs/sp/800/70/r5/final (2.4.3, 4.4)
