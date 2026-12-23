# C-cbrfir-3: chapters 21, 22, 23, 24 (English only)

Check: `check-cert.ts` 0 problems on the four chapters, `content:validate` 0 problems. Lengths by `wc -w`: about 2,130 / 2,100 / 2,080 / 2,140 words. All links outside www.cisco.com answered 200 on 2026-12-22; the www.cisco.com link (Secure Network Analytics 7.5.3 PDF) was read through WebFetch.

## Doubts to review

1. **Execution artifacts (22).** No accepted Microsoft page defines Amcache as a forensic artifact. "Path and SHA-1" comes from the Volatility 3 Amcache plugin; "does not prove, on its own, that it ran at a given time" is the usual examiner's caution, not a quoted source (the plugin's own description speaks of "executed applications"). Prefetch: path and use for deleted applications are on the Defender for Endpoint page; "can be disabled, old entries are replaced" is general knowledge.
2. **Layouts of exhibits (21, 23).** The Sysmon page describes events 19 to 21 but doesn't print their field names: the exhibit describes them in words. The same applies to the text label of event 4104. The exhibits of 4688, 4624 and 5156 use field names from the Microsoft pages, in a condensed layout. The Prefetch / Amcache / log summary in 22 and the comparison with the reference image are analyst's notes, not a tool's output.
3. **ATT&CK v20.1.** Defense Evasion is split into Stealth and Defense Impairment. Chapter 21 says it once and reasons with technique names; questions should not test the tactic name.
4. **Sysmon** is now also an optional feature of Windows 11 and Windows Server 2025, disabled by default. Not said in these chapters; chapter 26 could mention it.
5. **PSReadLine** history path: read on Microsoft Learn, but `/powershell/module/psreadline/` isn't in the accepted `docsPaths`, so there is no link.
6. **journald** (22): the current manual page gives `persistent` as the default of `Storage`, determined at compile time; many distributions used `auto`. The chapter asks to check the setting instead of naming a default.
7. **Cloud (23).** The instance ID as session name of an EC2 role is general knowledge; the CloudTrail pages read show only generic session names.
8. **Language clues and API purposes (24)** are partly general knowledge of the languages (PHP, C, VBScript, assembly). Checked on documentation: `Invoke-Expression`, `-EncodedCommand`, `#!`, `VirtualAllocEx`, `WriteProcessMemory`, `CreateRemoteThread`, AutoOpen, web shell, OWASP attack pages.

## Access

- `www.gnu.org` didn't answer (Bash manual): bash(1) on man7.org used instead.
- The kubernetes.io audit page isn't an accepted path: not linked.
- The Secure Network Analytics PDF came back from WebFetch as a saved binary file and was read from that copy.
