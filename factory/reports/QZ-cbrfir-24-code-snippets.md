# QZ-cbrfir-24-code-snippets — 10 questions, objective 2.4.1

Types: 6 single (1 to 5, 8), 1 dragdrop (6), 1 ordering (7), 2 multi (9, 10). Difficulty: 1, 1, 2, 2, 2, then 3. `npx tsx factory/check-quiz.ts cbrfir 24-code-snippets`: 0 problem(s), 0 warning(s). The correct answer is the only longest option in 0 of 6 single questions.

## Checks

- Question 6: the visible Base64 and hexadecimal prefixes were decoded (`https://f`, `MZ`). Question 4: the URL-encoded value was decoded.
- Question 7: the path through the batch file was followed by a small script that applies the `goto` and `if` rules of the Microsoft pages. It was not run in cmd.exe.
- Question 8: the array indexes were evaluated with Node.js and stand-in objects: `WScript.Shell`, `SpecialFolders("Startup")`, `CopyFile`.
- The PowerShell scripts of questions 5 and 10 were not run (no PowerShell here). Their behavior was checked on the documentation: a `[switch]` parameter is false when absent, `Invoke-WebRequest` throws a terminating error on a status such as 404, `Get-Service -ComputerName` (5.1).
- The Python script of question 9 was not run.
- Pages read: Microsoft Learn, man7.org, OWASP and ATT&CK pages cited in the questions. No page of www.cisco.com was needed.
- All code is incomplete or harmless; documentation addresses and `example.com` / `.net` names only.

## Doubts

- Question 1: the part of bash(1) that describes `-gt` and `$( )` was not reached (long page). Both are usual Bash syntax, already used in the chapter. The subexpression operator `$( )` of PowerShell was not checked on a page either.
- Question 9 says that `crontab -l` does not show the files of `/etc/cron.d`. This is a deduction from crontab(1) (files of individual users in `/var/spool`) and cron(8) (`/etc/cron.d` read separately).
- No question depends on a point listed as unsettled in `factory/cisco9-pipeline.md`.

## Chapter to complete / correct

Chapter `24-code-snippets`:

- Section `language-clues`, table, row "Windows batch", cell "Nothing else uses `%NAME%` in this way": too strong. The JavaScript example of section `script-host` in the same chapter contains `"%TEMP%"`, expanded by `ExpandEnvironmentStrings`. Suggested: "`%TEMP%` inside a string of another language". No source URL: the contradiction is internal to the chapter.
- Section `malicious-patterns`, row "Persistence installer", "Create a service, a task, a Run value, a cron line": add a copy in the Startup folder (used by question 8). Source: https://attack.mitre.org/techniques/T1547/001/
- Optional, section `verdict`: say that the recorded command line shows which optional part of a script was used, since a `[switch]` parameter is false when it is absent (used by question 5). Source: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_functions_advanced_parameters?view=powershell-5.1

Mock-exam questions of 2.4.1: read, nothing wrong found.
