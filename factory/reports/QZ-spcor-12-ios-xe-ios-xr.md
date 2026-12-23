# QZ-spcor-12-ios-xe-ios-xr — end-of-chapter quiz, SPCOR, chapter 12

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/12-ios-xe-ios-xr.yaml`: 1.2.1 (1), 1.2.2 (2), 1.2.3 (7). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 1, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spcor 12-ios-xe-ios-xr` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, a, d, c, b, c. The right answer is the longest option in 1 of 6 (a tie).

## Pages read (www.cisco.com, WebFetch extracts)

- ASR 9000 command reference, configuration management commands (whole page except the last 8,000 characters); ASR 9000 7.10 software installation (first 100,000 characters); ASR 9000 26.x OSPF chapter (first 100,000).
- IOS XE 17: software packaging and architecture (ASR 1000); managing configuration files; rollback confirmed change (read, not cited). Early IOS note 13327.
- The process command chapter cited at position 8 wasn't opened again: its facts (restart of a process, reboot of the node for a mandatory process) come from the reports C-spcor-1 and Q-spcor-1a.

## Doubts

- Position 7: undoing one commit in the middle (`load rollback changes <commit-id>`) is in the command reference, not in the chapter. The options describe the method in words, and the other three can be excluded with the chapter.
- Position 8: the exhibit gives the facts (no standby IOS process, first restart successful). No option speaks of what happens to the packets on E1.
- Position 10: the page doesn't say in words that a rollback is a commit. Its examples show it (client `Rollback` in the list, new identifier), and the exhibit shows it too.
- Position 9 follows the add, activate, commit steps of the 7.10 guide of the ASR 9000. Other platforms may use other commands: no command is named.

## Chapter to complete / correct

- `12-ios-xe-ios-xr.en.md`, section `confirmed-rollback`, after the table of rollback commands. Possible addition: "To undo one earlier commit and keep the later ones, load its reverse into the target with `load rollback changes 1000000010`, check it, then commit." Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/system_management/command/reference/b-system-managment-cr-asr9000/configuration-management-commands.html
- Same file, section `ios-xe-architecture`, sentence "The router can start from this single file, or from the extracted subpackages." To check: an extract of the ASR 1000 page says that from IOS XE 17.5 the subpackages are consolidated into a monolithic package. Not tested. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr1000/software/configuration/xe-17/asr1000-sw-config-xe-17/software_packaging_architecture-1.html

## Access and rules

- **One rule slip, mine:** the WebFetch of the ASR 9000 software installation page was sent in the same message as a local shell command (`sed` on a report). The other www.cisco.com fetches of this quiz were alone.
- The IOS 15SY "Managing Configuration Files" address now shows a general support page: the IOS XE 17 chapter was used instead. No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
