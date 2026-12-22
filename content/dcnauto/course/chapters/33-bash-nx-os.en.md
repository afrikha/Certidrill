Topic 3.3 asks you to implement automation on the switch itself; its first half is the Bash shell. NX-OS runs on Linux, and Bash opens that Linux system: files, processes, packages, network stack. The exam shows a short session or a script and asks which command enables access, why a command is refused, or how to make a program survive. Python on the switch is chapter 34. Facts come from the Bash and Kernel Stack chapters of the NX-OS 10.6(x) Programmability Guide.

<!-- section: access-privileges | objectives: 3.3.1 -->
## Access, roles and root

```text
N9K-1(config)# feature bash-shell
N9K-1(config)# exit
N9K-1# run bash
bash-4.2$ whoami
admin
bash-4.2$ pwd
/bootflash/home/admin
bash-4.2$ sudo su root
bash-4.2# whoami
root
```

| Way in | Result |
| --- | --- |
| `run bash` | Interactive shell with the rights of your own Linux user |
| `run bash uptime` | Runs one command and returns to NX-OS |
| `run bash sudo su` | Root shell in one step |
| `username svc-bash shelltype bash` | The user lands in Bash at SSH login, even without `feature bash-shell` |

Three conditions explain most refusals. The feature must be enabled. The user needs the **network-admin** or **dev-ops** role. Then, inside Bash, reading is possible as your own user, but changing the system requires root, through `sudo`.

| Control | Effect |
| --- | --- |
| `system security sudo prompt-password` | Asks for a password at `sudo`; by default, an authenticated admin becomes root without one |
| `export TMOUT=300` | Closes an idle shell after 300 seconds; by default Bash never logs out |
| `system security consent-token shell-access` | Shell access needs a token obtained with a Cisco TAC case |

> **Exam trap.** Use `sudo su root`, never `sudo su -`: the guide warns that the system hangs with the second form.

> **Exam trap.** The consent token is not a simple lock to try out. While it is configured, NX-API, NETCONF and RESTCONF do not work, which stops external automation. There is no `no` form: removing it takes a write erase and a reload.

<!-- section: calling-nx-os | objectives: 3.3.1 -->
## Calling NX-OS from Bash

Bash does not know NX-OS commands: `show version` typed at the `bash-4.2$` prompt is an unknown program. `vsh -c` passes a string to the NX-OS shell.

```bash
vsh -c "show interface brief"
sudo vsh -c "configure terminal ; interface ethernet 1/2 ; shutdown"
```

- Quote the whole string. Without quotes, Bash takes the first `;` as the end of its own command and runs the rest itself.
- Separate NX-OS commands with ` ; ` inside the quotes, and start with `configure terminal` for configuration.
- A user whose default shell is Bash must escalate to root to send **configuration** commands, hence `sudo`. The guide also writes this call as `sudo su 'vsh -c "..."'` or `sudo bash -c 'vsh -c "..."'`.
- `sudo` applies to one program, not to a redirection: in `sudo echo x >> file`, your own shell opens the file. Use `echo x | sudo tee --append file`.
- Each `vsh -c` is a new NX-OS session: a configuration mode entered in one call is gone in the next.

The advantage of Bash is the Linux toolbox around the output. This script saves the configuration, compares it with the previous copy and writes a line to a history file only when something changed:

```bash
#!/bin/bash
# /bootflash/scripts/cfgdiff.sh
dir=/bootflash/cfgwatch
mkdir -p "$dir"
vsh -c "show running-config" | grep -v '^!' > "$dir/new.cfg"
if [ -f "$dir/last.cfg" ] && ! diff "$dir/last.cfg" "$dir/new.cfg" > "$dir/changes.txt"; then
  echo "$(date '+%F %T') $(grep -c '^[<>]' "$dir/changes.txt") lines changed" >> "$dir/history.log"
fi
mv "$dir/new.cfg" "$dir/last.cfg"
```

`grep -v '^!'` removes comment lines, such as the date in the header, which would make every run look different. Files belong on `/bootflash`, visible from NX-OS as `bootflash:`. On a switch with two supervisors, the files and directories listed in `/bootflash/bootflash_sync_list` are copied to the standby supervisor. To run the script from NX-OS, use `run bash bash /bootflash/scripts/cfgdiff.sh`.

> **Exam trap.** `|` has two meanings. In `vsh -c "show interface | include Eth1/1"`, NX-OS filters. In `vsh -c "show interface" | grep Eth1/1`, Linux filters. Both work, but `include`, `json` and `section` are NX-OS words and belong inside the quotes.

<!-- section: packages | objectives: 3.3.1 -->
## Feature RPMs and patches with dnf

NX-OS features are packaged as RPMs, managed from Bash with `dnf`. Older material shows `yum`.

```bash
dnf list installed | grep bfd
sudo dnf -y upgrade bfd
sudo dnf -y downgrade bfd
sudo dnf -y erase bfd
```

The SNMP and NTP packages are protected: they cannot be erased, and changing their version needs a reload.

A **patch** RPM follows a longer path, because activation and persistence are two steps:

| Step | Command |
| --- | --- |
| Add it to the patch repository | `sudo dnf install --add bootflash:/<patch>.rpm` |
| See what is available | `dnf list --patch-only available` |
| Activate | `sudo dnf install <patch> --nocommit` |
| Keep it after a reload | `sudo dnf install <patch> --commit` |
| Deactivate | `sudo dnf erase <patch> --nocommit`, then `sudo dnf install <patch> --commit` |
| Remove the inactive patch from the repository | `sudo dnf install --remove <patch>` |

Only the add step takes a file, with its extension and the NX-OS form of the path: `bootflash:/<patch>.rpm`, not `/bootflash/<patch>.rpm`. The other steps take the package name. The removal fails if the deactivation was not committed.

> **Exam trap.** A patch that worked yesterday and is inactive after a reload was activated but not committed.

<!-- section: services | objectives: 3.3.1 -->
## Making a program persistent

A program started by hand with `&` stops at the next reload, and nobody restarts it if it crashes. The guide describes a classic init script:

1. Install a start script as `/etc/init.d/<application_name>`, able to `start` and `stop` the program.
2. Register it and enable it at run level 3.
3. Start it and check.

```bash
sudo chkconfig --add netwatch
sudo chkconfig --level 3 netwatch on
chkconfig --list netwatch
sudo service netwatch start
ps -ef | grep netwatch
```

To stop the program, use `service netwatch stop`. With the Linux `kill` command, the application is started again, so killing it does not stop it. From NX-OS 10.5(2)F, a feature for third-party applications monitors them and restarts those that crash or exit.

| Requirement | Tool |
| --- | --- |
| Run at a fixed time or interval | NX-OS scheduler job |
| React to an event | EEM applet |
| Run permanently, start at boot | Service with `chkconfig` |
| Install third-party packages without touching the host system | Guest Shell, not Bash |

<!-- section: network-namespaces | objectives: 3.3.1 -->
## Reaching the network from Bash

Bash uses the Linux network stack (kstack), which sees the switch in its own way:

| NX-OS | Linux |
| --- | --- |
| VRF | Network namespace |
| mgmt0 | `eth1` |
| Ethernet1/17 | `Eth1-17` |

Bash starts in the **default** namespace, whereas most management servers are reachable through the management VRF only. Name the namespace:

```bash
sudo ip netns exec management ping -c 3 192.0.2.20
sudo ip netns exec management curl -s http://192.0.2.20/health
```

Two facts matter for troubleshooting. `tcpdump` in Bash captures packets that start or end on the switch, not the traffic that the ASIC forwards between ports. And front-panel ports always look administratively up in Linux: read `RUNNING` or `LOWER_UP` to know the real link state.

For a large file, NX-OS can use the same stack to copy faster: `copy scp://admin@192.0.2.20/image.bin bootflash: vrf management use-kstack`. In FIPS mode, the option has no effect and the copy uses the normal method.

Rules added with `iptables` belong to one namespace and disappear at a reload. To keep them, save them with `iptables-save` to `/etc/sysconfig/iptables`, and restore them at boot with a script enabled by `chkconfig`.

> **Exam trap.** A script that works from the server but times out from the switch usually runs in the wrong namespace, not behind a firewall. Compare `ping` in the default namespace with `ip netns exec management ping` before you look further.

<!-- section: good-practice | objectives: 3.3.1 -->
## What not to do in Bash

- **Avoid configuring the switch with Linux commands.** Linux utilities in Bash can change the network state, but the change is then not made through the NX-OS CLI. Prefer `vsh -c`, or NX-API and NETCONF from outside. In its section on the consent token, the guide says that TAC recommends making no changes through Bash.
- **Do not call the binaries in `/isan` directly.** They belong to NX-OS; use the CLI.
- **Do not import the Cisco Python modules from Bash.** Start Python from the NX-OS CLI (chapter 34).
- **Do not store passwords in scripts on bootflash**, and enable `feature bash-shell` only where a use case needs it: a user with Bash and `sudo` controls the whole system.

> **Exam tip.** Read the prompt first. `N9K-1#` is NX-OS, `bash-4.2$` is Bash as a normal user, `bash-4.2#` is Bash as root. Many wrong options are correct commands typed at the wrong prompt.

<!-- section: key-points -->
## Key points

- `feature bash-shell`, role network-admin or dev-ops, `run bash`; `shelltype bash` gives Bash at login without the feature.
- Root: `sudo su root`, not `sudo su -`; no password by default, `system security sudo prompt-password` to require one.
- `vsh -c "cmd ; cmd"` runs NX-OS commands, with `sudo` for configuration from a Bash login; one call, one session.
- `dnf` manages RPMs; a patch is activated with `--nocommit`, and needs `--commit` to survive a reload; SNMP and NTP cannot be erased.
- Services: `/etc/init.d`, `chkconfig`, `service ... stop` rather than `kill`.
- Bash starts in the default namespace: `ip netns exec management` for the management VRF.
- The consent token disables NX-API, NETCONF and RESTCONF, and only a write erase and reload removes it.
