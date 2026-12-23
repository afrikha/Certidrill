# Q-dcnauto-3b — 22 questions on 3.3.1 Bash (2026-12-22)

15 single, 4 multi, 2 dragdrop, 1 ordering; difficulty 5 / 12 / 5. Correct answer longest in 5 of 15 `single`. English only.

## How the questions were checked

- Sources read: Programmability Guide 10.6(x), chapters Shells and Scripting, Kernel Stack, NX-API CLI (iptables part), Guest Shell, Python API (scheduler); tech note "NX-OS Bash Shell DNS Configuration". Read through a page summariser.
- Run locally in Bash with stand-in `vsh` and `sudo` commands: the scripts of `vsh-mode-lost`, `loop-last-line`, `awk-down-ports`, the patterns of `link-state-lower-up`, `diff-header-time` (sample configuration header), the redirection error of `sudo-redirect-denied`, and the separation of iptables rules between two network namespaces. The stand-in `vsh` only prints what it receives.
- Not run: `dnf`, `chkconfig`, `service`, consent token, bootflash synchronization. No switch was available.
- `ip link` output is shortened from the example of the Kernel Stack chapter. The `show interface brief`, `ping`, `curl` and `chkconfig --list` exhibits are written for the questions.

## Doubts

- That each `vsh -c` is a separate NX-OS session is the statement of chapter 33; the guide shows only complete strings with `configure terminal`. The Python API chapter states the same for `cli()`.
- `sudo su -`: the 10.6(x) guide says that the system hangs, but the DNS tech note tells the reader to use `run bash sudo su -`. No question depends on it.
- `kill`: the guide says that it does not prevent the respawning, although its sample script uses `kill -9` (already noted in C-dcnauto-4). `stop-respawned-service` states the respawn as a symptom.
- iptables persistence: the guide names the script `iptables_init` and `iptables_int`, and the file `/etc/sys/iptables` in a heading but `/etc/sysconfig/iptables` in the command. The question uses the path of the command and no script name.
- The first Bash prompt is `bash-4.2$` in the Bash chapter and `bash-4.3#` in the NX-API chapter: both appear, as in the sources.

## Chapter to complete / correct

`content/dcnauto/course/chapters/33-bash-nx-os.en.md`:

- Table "NX-OS | Linux", row "VRF | Network namespace": now supported by a page that calls namespaces "logically equivalent to NX-OS VRFs": https://www.cisco.com/c/en/us/support/docs/switches/nexus-9000-series-switches/213959-nx-os-bash-shell-dns-configuration.html
- Sentence "**Do not configure the switch with Linux commands.** Changing an address with `ip addr` bypasses the NX-OS configuration." The Guest Shell chapter says that network state can be changed with the NX-OS CLI or with Linux tools in the host Bash shell. Present the sentence as a recommendation, and give a source for "Cisco TAC recommends no change through Bash" (not found on the pages read): https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-guest-shell.html
- Patch table, row "Deactivate | `sudo dnf erase <patch> --nocommit`": add that the deactivation must then be committed, otherwise the removal from the repository is refused: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-bash.html
- Not in the chapter, asked here: `/bootflash/bootflash_sync_list` for the standby supervisor (same page); iptables rules per namespace and their persistence with `iptables-save` and a boot script (`m-n9k-nx-api-cli-101x.html` of the same guide); `sudo` and redirection (`| sudo tee --append`, used on the Bash page); `/etc/resolv.conf` (DNS tech note).
