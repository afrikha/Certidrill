# QZ-dcnauto-33-bash-nx-os — quiz of chapter 33 (objective 3.3.1), 2026-12-22

10 questions: 6 single, 1 multi (three answers), 2 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3. The correct option is never strictly the longest of the 6 `single`. `check-quiz.ts`: 0 problem, 0 warning.

## How the content was checked

- **Pages fetched today**: chapters "Shells and Scripting" (twice) and "Kernel Stack" of the NX-OS 10.6(x) Programmability Guide, tech note "NX-OS Bash Shell DNS Configuration". Read through a page summariser: short quotes, not checked character by character.
- **Run in local Bash with stand-in `vsh`, `sudo` and `ip` commands**: the script of question 8 over four sample configurations (3 lines, then 1 line), the faulty and a corrected version of the script of question 9, the messages caused by a filter outside the string and by missing quotes. The stand-in `vsh` only prints what it receives.
- **Not run**: `dnf`, `chkconfig`, `service`, `use-kstack`, roles. No switch was available.

## Doubts

- Question 7: the guide starts the application before `chkconfig`; the chapter does it after. The stem says that the first start must take place after the start at boot is configured, so only one order is possible.
- Question 9 (and 6): the need for root to send configuration from a Bash login is in the guide, which writes it `sudo su 'vsh -c "..."'` or `sudo bash -c 'vsh -c "..."'`. The chapter and the quiz use `sudo vsh -c "..."`.
- Question 9: "each `vsh -c` is a new session" is the statement of the chapter, not a sentence of the guide (already noted in `Q-dcnauto-3b.md`).
- Question 4: the `show user-account` and `show feature` exhibits are written for the question in the usual NX-OS layout; the refusal is described in prose, because no page read gives its text.
- Question 10, `portwatch`: the stem and exhibit show no `chkconfig` command for it, which decides that it does not start at boot.
- `sudo su -` is not used anywhere (sources disagree, see `Q-dcnauto-3b.md`).

## Chapter to complete / correct

`33-bash-nx-os`; Bash guide = https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-bash.html

- `sudo vsh -c "configure terminal ; interface ethernet 1/2 ; shutdown"`: mention the two forms given by the guide (above), or give a source for the short form.
- "| Add it to the patch repository | `sudo dnf install --add bootflash:/<patch>` |" and the next rows: the guide uses the file name with `.rpm` in the add step only, and the package name without `.rpm` in every other step. The table writes `<patch>` everywhere.
- "| Deactivate | `sudo dnf erase <patch> --nocommit` |": then `sudo dnf install <patch> --commit`, otherwise the removal is refused (confirmed today, already asked in `Q-dcnauto-3b.md`).
- "For a large file, NX-OS can use the same stack to copy faster: ...": add that `use-kstack` does not work in FIPS mode.
- "| VRF | Network namespace |": source, "Network namespaces are logically equivalent to NX-OS VRFs", https://www.cisco.com/c/en/us/support/docs/switches/nexus-9000-series-switches/213959-nx-os-bash-shell-dns-configuration.html
- "`system security consent-token shell-access`": the timeout is 5 minutes by default and 2880 at most.

No mock-exam question of 3.3.1 was found wrong. Presentation only: the exhibits and options of `dcnauto-3b-ord-patch-activate` use `<patch>` for the file and for the package, like the chapter.

## Access

No site refused access.
