# QZ-cbrfir-41-antiforensic-techniques — end-of-chapter quiz (2026-12-22)

File: `content/cbrfir/quizzes/41-antiforensic-techniques.yaml`. 10 questions on 4.1.1: 6 single, 2 multi, 1 dragdrop, 1 ordering. The correct answer is never the only longest option of a `single` question (it ties for longest in questions 3, 5 and 7). Check: 0 problem(s), 0 warning(s).

## Pages read
- MITRE ATT&CK: T1070, T1070.006, T1090.003, T1480, T1497, T1497.001, T1560.001, T1685 (WebFetch gives summaries with short quotations).
- Microsoft Learn: Sysmon, about_Logging (PowerShell 5.1).
- Amazon S3: Deleting object versions from a versioning-enabled bucket, Working with delete markers, ListObjectVersions.
- NIST SP 800-86 (sections 3.1, 4.2 and 6.4.4) and NIST IR 8006 (entries FC-29, FC-54, FC-55): WebFetch downloads the PDF but cannot read it; the text was extracted from the downloaded file.
- No page of `www.cisco.com` was needed. No site refused access.

## Doubts and inferences
- Question 3: IR 8006 describes the jurisdiction problem and SP 800-86 says that the records of a provider usually require a court order and that alternate sources should be used. "Ask early, through the legal team, for preservation" is the advice of the chapter, not a sentence of these sources. No country's law is tested.
- Question 5: that a rule excluding one folder explains a selective silence is a deduction from the documented filters and from event 16.
- Question 6: the changes to the analysis (physical computer, other public address, clock, network resource) are deductions from the condition shown in each trace. ATT&CK lists shares, domains and addresses among guardrail values; a date is not in the text read. The traces are simplified.
- Question 7: the inventory and the list of versions are shown as tables; the service returns XML. The key depends on the version dates and on the documented effect of a delete marker.
- Question 8: the sign-in table is simplified and is not the output of a product. The stem states what makes the second factor decisive.
- Question 9: near the mock-exam question `cbrfir-1a-anti-protect-logs` (forwarding, local permissions). The decision differs: the intruder is a domain administrator, permissions do not help, and the collector must be administered separately.
- Question 10: the key rests on the backups and on Sysmon event 11, not on the way in which `$FILE_NAME` was changed.

## Chapter to complete / correct
No contradiction found with the chapter `content/cbrfir/course/chapters/41-antiforensic-techniques.en.md`. Points tested here that would deserve one more sentence:
- Section `data-destruction`, row "Deletion of cloud objects, images or virtual machines", sentence "Provider versions and retention, if enabled; the audit log of the deletion": add "In a versioned S3 bucket, a deletion without a version ID only adds a delete marker, and the earlier versions remain; a deletion with a version ID is permanent." Source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjectVersions.html
- Section `obfuscation-evasion`, sentence "A longer analysis can defeat a sleep; it does nothing against a guardrail that waits for the victim's domain name.": add "Supply the missing value instead: the share, the domain name or a public address in the target country." Source for the values: https://attack.mitre.org/techniques/T1480/
- Section `hindering-forensics`, sentence "forward logs in near real time to a server that host administrators cannot modify": add "A collector that belongs to the same domain can be modified by a domain administrator: give it administrators of its own." Source for secure central log servers: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf (section 3.1.1); the detail on the domain is a deduction.
- Section `hindering-forensics`, table of independent sources, row "File times": add "the first backup that contains the file gives the latest possible arrival date". Deduction; SP 800-86 (section 3.1.1) says that regular backups show the contents of a system at a given time.

## Mock-exam questions
No error found in the 21 questions of 4.1.1.
