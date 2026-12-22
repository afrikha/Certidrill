# QZ-cbrfir-26-volatility-sysinternals-sift-tcpdump

10 questions, all on 2.6.1: 7 `single`, 1 `dragdrop` (6), 1 `ordering` (7), 1 `multi` with three answers (9). Topics: Volatility 3 (1, 4, 10), Sysinternals (3, 5, 6, 9), SIFT (7), tcpdump (2, 8, 10).

## Checks made

- Questions 8 and 10: the tcpdump lines come from tcpdump 4.99.4, run on small capture files made for the purpose (invented data, documentation addresses). Question 8: data bytes 1 to 7,341,000 for the workstation and 1 to 3,020 for the server.
- Sysinternals pages (Autoruns, Handle, ListDLLs, ProcDump, Process Explorer, Process Monitor, Sigcheck, Sysmon), the SANS SIFT page, the tcpdump manual page and the Volatility 3 pages were read with WebFetch. SP 800-86 was read as text extracted from the PDF returned by WebFetch.

## Doubts and unverified facts

- Not run here: Volatility 3, Sysinternals, Plaso. The Volatility exhibits use documented columns with invented values, and the times are shortened (no fraction, no "UTC", mostly no date).
- Question 5: the Autoruns page does not show the CSV columns. The field names (Entry, Signer, Launch string) and the "(Verified)" wording are from general knowledge, and the exhibit is condensed.
- Question 7: the roles of `log2timeline.py` and `psort.py` were read on plaso.readthedocs.io, a host that `lib/vendors.ts` does not accept. The references are the SANS page (Plaso, E01 mounting) and SP 800-86 (hash, read-only access). The order rests on the three laboratory rules in the stem: Plaso can also read an image file directly.
- Question 9: "a new file can overwrite deleted files" rests on SP 800-86 (free space can be overwritten). The rule "whole memory first" rests on the chapter and on the requirement in the stem.
- Question 10 is near `cbrfir-2a-pr-pid-reuse` (a process that ended before a connection). The decision is different: here the owner is missing, and the times of three sources select a candidate.

## Mock-exam questions

No error found in the 24 questions of 2.6.1.

## Chapter to complete / correct

Chapter `26-volatility-sysinternals-sift-tcpdump`; no error found that changes an answer of this quiz.

- Section `sysinternals`, "The first lists all categories of automatic starts (`-a *`)": add that without `-a`, Autorunsc lists only the logon startups. Question 9 uses it. Source: https://learn.microsoft.com/en-us/sysinternals/downloads/autoruns
- Section `sysinternals`, table row "Sigcheck: Signature, version, hashes, entropy of files": add that `-a` reports the entropy in bits per byte. Question 6 uses the entropy. Source: https://learn.microsoft.com/en-us/sysinternals/downloads/sigcheck
- Section `sysinternals`, table row "Handle, ListDLLs": add `listdlls -d <name>`, which shows only the processes that loaded a DLL, and warn that `handle -c` closes a handle and can make the system unstable. Sources: https://learn.microsoft.com/en-us/sysinternals/downloads/listdlls and https://learn.microsoft.com/en-us/sysinternals/downloads/handle
- Section `tcpdump`, "completed a TCP connection to the returned address on port 8443 and sent 517 bytes": add that after the first packet of each side the sequence numbers are relative, that the second number of `seq 1:518` is not included, and that the last number gives the volume sent. Question 8 uses it; its stem says that the numbers are relative. Source: https://www.tcpdump.org/manpages/tcpdump.1.html
- Section `sysinternals`, "An entry that starts `rundll32.exe` with a malicious DLL is based on a Microsoft file": whether the Microsoft filter hides such an entry is still not confirmed by the page (already noted by Q-cbrfir-2c). Question 5 shows an unfiltered list with `powershell.exe` and does not depend on this point.
