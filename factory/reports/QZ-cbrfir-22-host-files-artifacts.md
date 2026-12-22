# QZ-cbrfir-22-host-files-artifacts: quiz of chapter 22 (objective 2.2.1)

10 questions: 6 single, 2 multi (5, 10), 1 dragdrop (6), 1 ordering (9). Difficulty 1, 1, 2, 2, 2, then 3. The correct answer is the longest option in 1 of 6 single questions (08).
Check: `npx tsx factory/check-quiz.ts cbrfir 22-host-files-artifacts`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 19 questions `cbrfir-2a-loc-*` were read first, then the questions of other objectives on the same artifacts (`1a-anti-psreadline-file`, `2a-fl-dev-shm`, `4a-wl-order-timezones`). Nearest pairs, with the difference:

- 05 and `loc-volatile-journal` / `loc-deleted-open-file` / `fl-dev-shm`: here the journal is on the disk (it is a distractor), and the decision is which two of five items the image will not contain. The deleted item is the program (`exe`), not an open file.
- 06 (t2) and `loc-encrypted-volume`: the unlocked disk without a key is one of four situations. The first situation is the opposite case (key available, disk off, so an image).
- 08 and `loc-linux-match`: the file name is the same, but the question is which home directory applies.
- 09 and `loc-volatile-journal`: the memory-only journal is one of five steps, here with `Storage=volatile`.
- 10 and `loc-prefetch-deleted` / `loc-mark-of-the-web`: the question is the limit of each artifact (no user, no opening), not its location.

## Doubts

- 10: no accepted page says that a Prefetch file doesn't name the user. This rests on the chapter. The Defender page confirms only the use for applications that were deleted. Amcache was left out on purpose (pipeline notes).
- 07: the Microsoft page describes the `.log` file as a transaction log of the changes to the hive. That recent changes may be missing from the main file is in the chapter, not in words on that page. The names `ntuser.dat.LOG1` and `.LOG2` are the usual ones on current Windows; the page names only `Ntuser.dat.log`. The sizes are invented.
- 04: the value name `ImagePath` was not read on a page for this task. The statement that a later change of path is not logged is in the note of the event 4697 page.
- 09: that the file disappears with the container is taught in chapter 17. It is not on the two pages cited.
- 04, 05, 07, 09, 10: the exhibits are analyst's summaries, not the raw output of one tool.
- NIST SP 800-86 was read as text extracted from the PDF.

## Chapter to complete / correct

No contradiction between the chapter and the quiz. All points are in `22-host-files-artifacts`.

- Section `linux-locations`, sentence "With `Storage=auto` in the journald configuration, systemd writes to disk only if `/var/log/journal` exists; with `volatile`, never." Correct, but the default has to be added: the current manual page gives `persistent` as the default for the default journal namespace, so do not assume `auto` when the line is absent from the file. An older systemd version can differ: check the manual page of the host (https://man7.org/linux/man-pages/man5/journald.conf.5.html). Questions 05 and 09 do not depend on the default.
- Section `linux-locations`, row "Remote access keys", "`~/.ssh/authorized_keys`": add that `~` is the home directory given by `/etc/passwd`, which is not always `/home/<name>`, and that `AuthorizedKeysFile` in `sshd_config` can set another path (https://man7.org/linux/man-pages/man5/sshd_config.5.html). Question 08.
- Section `linux-locations`, row "Accounts", "A second account with user ID 0 has root's rights.": add that the user ID is the third field of `/etc/passwd` and the home directory the sixth (https://man7.org/linux/man-pages/man5/passwd.5.html). Questions 02 and 08.
- Section `windows-registry`, row "`Ntuser.dat`", "RDP client history": add the key, `Software\Microsoft\Terminal Server Client\Default`, with the values `MRU0`, `MRU1` and so on, and that it is on the computer from which the connection started (https://learn.microsoft.com/en-us/troubleshoot/windows-server/remote/remove-entries-from-remote-desktop-connection-computer). Question 03.
- Section `windows-persistence`, row "Service", "Event 4697 logs the installation, not a later change of path": confirmed; add the source (https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4697) and the value to compare, `ImagePath`. Question 04.
