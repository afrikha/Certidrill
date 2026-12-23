# QZ-cbrfir-13-antiforensic-ttps — end-of-chapter quiz (2026-12-22)

File: `content/cbrfir/quizzes/13-antiforensic-ttps.yaml`. 10 questions on 1.3.1: 6 single, 2 multi, 1 dragdrop, 1 ordering. The correct answer is never strictly the longest option of a `single` question (question 5 has four options of equal length).

## Pages read
- MITRE ATT&CK v20.1: FAQ, T1014, T1036, T1070, T1070.004, T1070.006, T1685.005.
- Microsoft Learn: Sysmon, SDelete, dir, events 1102, 4719 and 4688, Eventlog Key, USN_RECORD_V2, File Streams, Get-WinEvent.
- NIST SP 800-86 (text extracted from the PDF): sections 4.1 and 4.2.3 (deleted files, slack space, alternate data streams, file times).

## Doubts and inferences
- Question 8: ATT&CK says that changing `$FILE_NAME` typically requires the kernel, or moving or renaming the file. That a rename carries the values of `$STANDARD_INFORMATION` into `$FILE_NAME` is known NTFS behavior, but no accepted page read states it: the explanation keeps the wording of ATT&CK. The key rests on the journal, not on this detail.
- Question 7: the size of the local log (almost empty or full) as the way to separate "cleared" from "overwritten" is a deduction from the documented retention behavior. The Eventlog Key page describes the older API; it is the page that states that old records are overwritten when `Retention` is 0.
- Question 6: the counts of files are the examiner's notes, not the output of a tool. The exhibits of questions 8 to 10 are also condensed notes.
- Question 2: SP 800-86 says "non-NTFS filesystems"; FAT32 is one of them.
- ATT&CK tactic names (Stealth, Defense Impairment) are not tested: older material still uses "Defense Evasion".

## Chapter to complete / correct
- Chapter `content/cbrfir/course/chapters/13-antiforensic-ttps.en.md`, section "Deletion, wiping and hiding places", sentence "Rarely the content; often the name, the times, the tool that did it" (and key point "wiping leaves names, times and tools rather than content"): to qualify. SDelete also replaces the name of a file that it deletes, by renaming it 26 times. The original name then has to come from another record, such as the change journal, process events or file listings. Source: https://learn.microsoft.com/en-us/sysinternals/downloads/sdelete
- Same section, sentence "Sysmon helps if it was configured before the incident: event 23 logs a deletion **and keeps a copy** of the file, event 26 only logs it.": to complete with event 28, which reports that Sysmon detected and blocked file shredding. Source: https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon
- Section "False time stamps", sentence "Compare with sources outside those attributes: the USN change journal, which logs file creations, deletions and changes on the volume": to complete with the reasons used in question 8 (`FILE_CREATE`, `BASIC_INFO_CHANGE` for attributes or time stamps, `RENAME_OLD_NAME` / `RENAME_NEW_NAME`) and with the limit that the record names the file, not the process. Source: https://learn.microsoft.com/en-us/windows/win32/api/winioctl/ns-winioctl-usn_record_v2

## Mock-exam question to correct
- `cbrfir-1a-anti-sdelete-remains`, explanation: "Its documentation states that it does not securely delete file names located in free disk space." This limit concerns the cleaning of free space. For a file that it deletes, SDelete overwrites the name by renaming it 26 times. The key (search for traces of the names and of the tool in the rest of the image) stays correct; the explanation should give this distinction. Source: https://learn.microsoft.com/en-us/sysinternals/downloads/sdelete
