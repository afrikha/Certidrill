Ten lines of a script, no file name, no context: which language is it, what is it for, and what do you do next? CBRFIR gives incomplete snippets, often with parts removed or encoded, and expects a quick and justified answer. This chapter gives a method in two passes, the language and then the purpose, and shows where a harmless administration script and a malicious one look alike. You never need to run the code to answer.

<!-- section: two-passes | objectives: 2.4.1 -->
## Two passes: language, then purpose

**First pass, the language.** Look at the marks that can't be hidden without breaking the code: how variables are written, how blocks are closed, the comment character, the operators. File extensions and comments can lie; syntax must obey the interpreter.

**Second pass, the purpose.** Ignore the variable names, which are often random, and list the **verbs**: what is read, decoded, written, started, contacted. Two or three verbs together describe a type of code.

| Order | Question | Example of clue |
| --- | --- | --- |
| 1 | Script, compiled source, assembly, query, markup? | `mov eax, ebx` is neither a script nor C |
| 2 | Which language? | `$x = ` with `-eq` is PowerShell, with `===` and `;` more likely PHP |
| 3 | Which host runs it? | The same JavaScript syntax in a browser or in Windows Script Host |
| 4 | Which verbs? | Decode, then execute |
| 5 | What is missing? | Truncated string, second stage not present |

<!-- section: language-clues | objectives: 2.4.1 -->
## Language clues that decide

| Language | Strong clues | Often confused with |
| --- | --- | --- |
| PowerShell | `Verb-Noun` commands, `$name`, operators `-eq` `-like` `-join`, types in brackets such as `[Convert]::`, pipe of objects | PHP, Bash (both use `$`) |
| Bash and other shells | `#!/bin/bash`, `if [ … ]; then … fi`, `$(command)`, assignment **without** spaces and without `$` | PowerShell |
| Windows batch | `@echo off`, `%NAME%`, `rem`, `set`, `for /f`, `goto` | Another language with `%TEMP%` inside a string |
| Python | `import`, `def name():`, blocks made by **indentation**, no braces | Pseudocode |
| VBA, VBScript | `Sub … End Sub`, `Dim`, `Set x = CreateObject(…)`, strings joined with `&`, comment with `'` | Each other: `Dim x As String` is VBA, VBScript doesn't accept `As` |
| JavaScript | `var`, `let`, `function () { }`, `===`, `//` | C, PHP |
| PHP | `<?php`, `$name` **with** `;`, `$_GET`, `$_POST` | PowerShell |
| SQL | `SELECT … FROM … WHERE`, `UNION`, comment with `--` | The language that builds the query |
| C, C++ | `#include`, typed declarations, pointers `*` `&`, `->` | JavaScript, Java |
| Assembly | One instruction per line: `push`, `mov`, `xor`, `call`, `jmp`, register names | Python bytecode: `LOAD_FAST`, `RETURN_VALUE` |

The first line of a Unix script, [`#!` followed by an interpreter](https://man7.org/linux/man-pages/man2/execve.2.html), is the best clue when it is present, since the system uses it to choose the program.

The two "dollar" languages are the usual trap. Compare the same action, writing a count:

```text
A   $n = (Get-ChildItem C:\Logs -Filter *.log).Count ; if ($n -gt 10) { Write-Output $n }
B   n=$(ls /var/log/*.log | wc -l); if [ "$n" -gt 10 ]; then echo "$n"; fi
C   $n = count(glob('/var/log/*.log')); if ($n > 10) { echo $n; }
```

A is PowerShell (`Get-ChildItem`, braces with `-gt`), B is Bash (no `$` on the left of `=`, `then … fi`), C is PHP (`$` on the left, a function call and the operator `>`). The operator `-gt` exists in both A and B: alone, it decides nothing.

> **Exam trap.** One snippet may contain **two languages**. A batch file that calls `powershell.exe` with a long argument is batch outside and PowerShell inside; Python that holds a string starting with `SELECT` is Python. Name the language of the outer code, then the one of the payload.

<!-- section: script-host | objectives: 2.4.1 -->
## The same language, another host

JavaScript in a web page works on the page: `document`, `window`, forms, cookies. JavaScript run by Windows Script Host (`wscript.exe`, `cscript.exe`) uses Windows objects: `WScript`, `ActiveXObject`. The syntax is the same, and the risk isn't. A page can still deliver a file: with [HTML smuggling](https://attack.mitre.org/techniques/T1027/006/), the script builds it in the browser from a `Blob`, and the proxy log shows no separate download.

```text
var sh = new ActiveXObject("WScript.Shell");
var fs = new ActiveXObject("Scripting.FileSystemObject");
var p  = sh.ExpandEnvironmentStrings("%TEMP%") + "\\" + n + ".dat";
...[lines removed]
```

This is a script for Windows, not for a site: it can start programs and write files. If it arrived as `invoice.js` in an archive, a double-click may run it with the user's rights. The parent process to search for is `wscript.exe`.

In the same way, VBA lives in an Office document. A procedure with a special name such as `AutoOpen` or `Document_Open` runs when the document opens, if macros are allowed:

```text
Sub AutoOpen()
    Dim q As String
    q = "pow" & "ersh" & "ell"
    ...[lines removed]
    CreateObject("WScript.Shell").Run q & a, 0
End Sub
```

**Type**: VBA macro that launches a program. **Reasoning**: automatic start, name of the program cut in pieces to defeat a text search, window style `0`, which means hidden. **Not proved**: that the macro ran, or what argument `a` contains. **Next step**: look for a process created by `WINWORD.EXE` on the hosts that received the document.

<!-- section: malicious-patterns | objectives: 2.4.1 -->
## Verbs that reveal the type of code

| Type | Verbs found together | Evidence to look for on the host |
| --- | --- | --- |
| Downloader | Contact a URL, write a file or a variable, execute it | Proxy and DNS logs, file created, child process |
| Dropper | Decode **embedded** content, write it, execute it | File created without a matching download |
| Script loader in memory | Decode, then evaluate a string or load an assembly, no file written | Event 4104, memory (chapter 21) |
| Persistence installer | Create a service, a task, a Run value, a cron line, a copy in the Startup folder | 4697, 4698, Sysmon 12 to 14, `/etc/cron.d/` |
| Reverse shell | Open a socket **to the outside**, connect a command interpreter's input and output to it | Shell process with a network connection |
| Bind shell | Listen on a port, start an interpreter for whoever connects | New listening port |
| Web shell | Read a request parameter, pass it to a system command, print the result | Web server process that starts a shell |
| Reconnaissance | List users, shares, processes, network settings, then save the result | Burst of short commands, one output file |
| Ransomware behavior | Walk directories, open, encrypt, rename, delete copies | Many files changed in seconds |
| Keylogger | Hook or poll the keyboard, append to a file | Unknown process that writes regularly |

A web shell fragment, deliberately incomplete:

```text
<?php
$c = $_POST['q'];
if (md5($_POST['k']) !== '9b1c...[truncated]') { exit; }
...[lines removed: passes the value to a system command and prints the result]
```

The combination matters: a request parameter is an input that **anyone on the internet controls**, and here it reaches the system. The `md5` check is a password for the intruder, so a scanner that only visits the page sees an empty answer. ATT&CK describes the technique as [Web Shell](https://attack.mitre.org/techniques/T1505/003/); the proof of use is in the web server logs (chapter 42) and in the child processes of the web server.

> **Exam tip.** Downloader or dropper? Look for the origin of the second stage. An address in the code: downloader. A long encoded string in the code: dropper or in-memory loader; the presence of a file write decides between the two.

<!-- section: decode-execute | objectives: 2.4.1 -->
## Decode, then execute

The pattern that analysts search for first is the same in all languages: a readable function receives unreadable content.

| Language | Decodes | Executes a string |
| --- | --- | --- |
| PowerShell | `[Convert]::FromBase64String` | [`Invoke-Expression`](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/invoke-expression?view=powershell-5.1), alias `iex` |
| Python | `base64.b64decode` | `exec`, `eval` |
| JavaScript | `atob` in a browser | `eval` |
| PHP | `base64_decode` | `eval` |
| Bash | `base64 -d` | `eval`, or a pipe to `bash` |

```powershell
$b = 'RwBlAHQALQBEAGEAdABlAA=='
$t = [Text.Encoding]::Unicode.GetString([Convert]::FromBase64String($b))
iex $t
```

`[Text.Encoding]::Unicode` announces UTF-16LE. Decoded outside PowerShell, the string is `Get-Date`: harmless here. The **structure** is suspicious, the content isn't, and only the decoded content allows a verdict. To read such code safely, decode the string with a separate tool on an isolated station. Replacing `iex` with a print command in a copy is a known shortcut, but the rest of the script still runs: do it only in an isolated environment.

<!-- section: native-code | objectives: 2.4.1 -->
## Native code: read the API calls

A snippet in C, a list of imports or a disassembly is identified by the system functions it calls:

| Functions seen together | Suggested purpose |
| --- | --- |
| `VirtualAllocEx`, `WriteProcessMemory`, `CreateRemoteThread` | Code written into another process and started there: injection |
| `VirtualAlloc`, a memory copy, `VirtualProtect`, `CreateThread` | Code loaded in its own process |
| `RegCreateKeyEx`, `RegSetValueEx` with a `Run` path | Persistence in the registry |
| `CryptEncrypt` or similar, with file listing functions | Possible file encryption |
| `socket`, `connect`, `send`, `recv` | Network client |
| `socket`, `bind`, `listen`, `accept` | Program that waits for connections |

The suffix `Ex` in [`VirtualAllocEx`](https://learn.microsoft.com/en-us/windows/win32/api/memoryapi/nf-memoryapi-virtualallocex) is a real clue: this version takes a handle to a process, so it can act on another one. An import list shows what a program **can** do; debuggers and security products use the same functions. For assembly, recognize the loop, the `xor` with a constant and the `call`: a short loop with `xor` on successive bytes is usually a decoder (chapter 44).

<!-- section: injected-strings | objectives: 2.4.1 -->
## Code inside data: injection strings

Sometimes the snippet isn't a program but a value sent to one. The type is given by the interpreter that the attacker hopes to reach:

| Extract from a request parameter | Type | Interpreter targeted |
| --- | --- | --- |
| `id=12' OR '1'='1` | [SQL injection](https://community.owasp.org/attacks/SQL_Injection) | The database |
| `name=<script>…</script>` | [Cross-site scripting](https://community.owasp.org/attacks/xss/) | The **visitor's** browser |
| `host=192.0.2.10; id` | [Command injection](https://community.owasp.org/attacks/Command_Injection) | The server's shell |
| `file=../../../../etc/passwd` | Path traversal | The file system functions |

Decode URL encoding first: `%27` is a quote, `%3C` is `<`, `%3B` is `;`. The string shows an **attempt**. Success is judged from the response, the database or the processes started, not from the string.

<!-- section: verdict | objectives: 2.4.1 -->
## Suspicious or just administration?

```powershell
$hosts = Get-Content .\servers.txt
foreach ($h in $hosts) {
    Get-CimInstance Win32_Service -ComputerName $h |
        Where-Object StartName -like '*svc-backup*' |
        Export-Csv .\services.csv -Append -NoTypeInformation
}
```

It lists services on many servers and writes a file: reconnaissance, or a normal inventory? The code can't say. Nothing is hidden, decoded or sent out, the names are meaningful, and the output stays local. The verdict comes from the **context**: which account, from which host, at what time, with which change ticket.

| Weighs toward malicious | Weighs toward legitimate |
| --- | --- |
| Hidden window, encoded or split strings, random names | Readable names, comments, parameters, error handling |
| Content from an external address executed without a check | Internal repository, signed script |
| Removal of logs or of its own file | Writes a log of its actions |
| Started by a document, a browser or a web server | Started by a known scheduler or management agent |

No single row decides: attackers copy administration scripts, and administrators encode commands. Conclude in three sentences: the language and type, what the visible lines prove, and the evidence that would confirm execution. The recorded command line also shows which optional part ran: a PowerShell `[switch]` parameter is [false when it is absent](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_functions_advanced_parameters). Then preserve the original with its hash, and work on a copy.

<!-- section: key-points -->
## Key points

- Language first, by syntax: `$` and `-eq` with braces is PowerShell, `then … fi` is Bash, `%NAME%` is batch, `End Sub` is VBA or VBScript, `$_POST` is PHP.
- Purpose second, by verbs: contact, decode, write, execute, persist.
- An address points to a downloader, embedded content to a dropper, no file written to an in-memory loader.
- `WScript` or `ActiveXObject` means JavaScript for Windows, not for a web page.
- `VirtualAllocEx`, `WriteProcessMemory` and `CreateRemoteThread` together suggest process injection.
- An injection string is named after the interpreter it targets, and it proves an attempt only.
- Code shows capability. Execution is proved by processes, logs, files or connections.
