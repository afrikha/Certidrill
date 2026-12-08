Before a technician can check a switch or a router, they must reach it: through a cable on its console port, across the network with SSH, from home through a VPN, or not at all because the device is managed from the cloud. Once connected, a few `show` commands answer most questions about ports, addresses, neighbors and hardware. The exam asks you to choose an access method for a situation, recognize the prompt and privilege level, use the CLI help, and pick the `show` command that answers a question.

<!-- section: access-methods | objectives: 5.4.1 -->
## Ways to reach a network device

| Method | How it works | Port | Notes |
| --- | --- | --- | --- |
| **Console** | Cable from the PC to the device's console port (RJ-45 or USB), terminal emulator on the PC | None: serial link | **Out-of-band**: works with no IP configuration and when the network is down; physical presence needed |
| **SSH** | Encrypted remote CLI session over the network | TCP **22** | The standard remote method; the device needs an IP address and SSH configured |
| **Telnet** | Remote CLI session over the network | TCP **23** | **Cleartext**: username, password and commands can be captured. Avoid |
| **RDP** | Remote Desktop Protocol: the graphical desktop of a Windows computer | TCP **3389** | Reaches a Windows server or a management PC (jump host), not the CLI of a switch |
| **VPN** | Encrypted tunnel from a remote computer into the company network | Depends on the VPN type | Not an access method to the device itself: it puts you on the network, then you use SSH or a web interface |

A **terminal emulator** is the program that opens the session: PuTTY, Tera Term or SecureCRT for console and SSH on Windows, or the `ssh` command in a terminal on macOS, Linux and current Windows. For the console, select the serial (COM) port of the console cable and the usual settings: **9600 baud, 8 data bits, no parity, 1 stop bit**, no flow control.

```bash
ssh admin@192.168.10.2
```

**In-band** management uses the production network (SSH, Telnet, web, SNMP); **out-of-band** management uses a separate path (console port, a dedicated management network). When an SSH session fails because the device lost its IP connectivity, the console still works.

> **Exam trap.** Telnet and SSH give the same CLI, but only SSH encrypts it. When a question mentions credentials crossing an untrusted network, or asks for the secure remote method, the answer is SSH on TCP 22, never Telnet on TCP 23.

<!-- section: nms-cloud-scripts | objectives: 5.4.1 -->
## Network management systems, cloud management and scripts

Logging in device by device does not scale. Three other ways collect data about many devices:

| Approach | What it does | Example |
| --- | --- | --- |
| **Network management system (NMS)** | Polls devices (SNMP), receives alerts (SNMP traps, syslog), draws maps and graphs, keeps inventories | Cisco Catalyst Center (formerly DNA Center) for campus networks, or a third-party NMS |
| **Cloud-managed network** | Devices connect to a cloud service; you configure and monitor them from a web dashboard | **Cisco Meraki**: the Meraki dashboard, in a web browser |
| **Scripts** | A program connects to many devices (often over SSH or an API), runs the same commands and gathers the results | Python scripts, Ansible playbooks |

About **Meraki**, remember three facts:

- The **dashboard** is a web tool: no console cable or CLI session is needed for daily work, and it shows analytics and client details for every site.
- Only **management data** goes to the Meraki cloud; **user traffic does not** flow through it.
- If a device loses its connection to the cloud, it **keeps running with its last known configuration** until the connection returns.

| Situation | Best method |
| --- | --- |
| New switch with no configuration, or a device unreachable over the network | Console |
| Routine check of a switch on the company network | SSH |
| Working from home on a device of the internal network | VPN, then SSH |
| Checking the status of 200 switches every morning | NMS or a script |
| Small sites with no local IT staff, devices configured from anywhere | Cloud-managed (Meraki) |

<!-- section: cli-modes | objectives: 5.5.1 -->
## Prompts and privilege levels

Cisco IOS XE has **16 privilege levels**, 0 to 15. Two matter in practice:

| Mode | Prompt | Level | What you can do |
| --- | --- | --- | --- |
| **User EXEC** | `SW1>` | 1 | Basic monitoring: `ping`, a limited set of `show` commands |
| **Privileged EXEC** | `SW1#` | 15 | Every `show` command, including `show running-config`; entering configuration mode |

`enable` moves from user EXEC to privileged EXEC (usually after a password); `disable` goes back. `show privilege` displays the current level. Configuration modes (`SW1(config)#`) are for engineers and outside the technician's scope.

```text
SW1> enable
Password:
SW1# show privilege
Current privilege level is 15
SW1# disable
SW1>
```

> **Exam trap.** The prompt tells you the level: `>` is user EXEC, `#` is privileged EXEC. If `show running-config` is refused, check the prompt first: you are probably still at `>`.

<!-- section: cli-help | objectives: 5.5.1 -->
## Command help and auto-complete

| You type | Result |
| --- | --- |
| `?` | Lists all the commands available in the current mode |
| `sh?` | Lists the commands that begin with `sh` |
| `show ?` | Lists the keywords that can follow `show` |
| `show ip ?` | Lists the next keywords after `show ip` |
| `sh` then **Tab** | Completes the command name to `show` |
| `sh ip int br` | Works: any **unique abbreviation** of each word is accepted |
| Ctrl+P or Up arrow | Recalls the previous command |

Long outputs stop at `--More--`: press the **Spacebar** for the next screen, **Return** for the next line. Filter an output with a pipe: `show running-config | include hostname`, `| begin`, `| exclude`.

Error messages to recognize:

```text
SW1# show ip interface bref
                         ^
% Invalid input detected at '^' marker.
```

The caret (`^`) points at the character where the device stopped recognizing the input (`bref` instead of `brief`). `% Incomplete command.` means keywords are missing; `% Ambiguous command` means the abbreviation matches several commands (type more letters).

<!-- section: show-commands | objectives: 5.5.1 -->
## Show commands every technician uses

| Command (short form) | Answers the question |
| --- | --- |
| `show running-config` (`show run`) | What is the current configuration in memory? (privileged EXEC) |
| `show version` | Which IOS XE version, model, serial number, uptime, and why did it last restart? |
| `show inventory` | Which hardware is installed? Name, description, product ID (PID) and serial number (SN) of the chassis, power supplies and modules such as SFPs |
| `show switch` | Which switches form the stack, their role, priority and state? |
| `show cdp neighbors` | Which Cisco devices are connected to which local port? Device ID, Local Intrfce, Platform, Port ID |
| `show ip interface brief` | Which interfaces have an IP address, and are they up? |
| `show interfaces status` | Per switch port: description, connected or not, VLAN, duplex, speed, type |
| `show interfaces` | Detailed state and counters of every interface (errors, drops) |
| `show interfaces GigabitEthernet1/0/5` | The same for one interface (the topics' "show interface x") |
| `show mac address-table` | Which MAC address was learned on which port and VLAN? |
| `show ip route` | Which networks can the device reach, and through which next hop? |

The topics write "show interface"; IOS XE accepts it as an abbreviation of `show interfaces`.

`show ip interface brief` gives the state of each interface in two columns: **Status** (Layer 1: `up`, `down`, `administratively down` when shut down by an administrator) and **Protocol** (Layer 2).

```text
SW1# show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
Vlan1                  unassigned      YES unset  administratively down down
Vlan10                 192.168.10.2    YES manual up                    up
GigabitEthernet1/0/1   unassigned      YES unset  up                    up
GigabitEthernet1/0/2   unassigned      YES unset  down                  down
```

`show interfaces status` is the quickest view of user ports. `notconnect` means no link (cable, device off); `err-disabled` means the switch shut the port itself after a violation.

```text
SW1# show interfaces status
Port         Name               Status       Vlan       Duplex  Speed Type
Gi1/0/1      PC-Reception       connected    10         a-full a-1000 10/100/1000BaseTX
Gi1/0/2                         notconnect   10           auto   auto 10/100/1000BaseTX
Gi1/0/3      Printer-2          err-disabled 10           auto   auto 10/100/1000BaseTX
```

`show mac address-table` finds where a device is plugged in:

```text
SW1# show mac address-table address 0050.56aa.0101
          Mac Address Table
-------------------------------------------

Vlan    Mac Address       Type        Ports
----    -----------       --------    -----
  10    0050.56aa.0101    DYNAMIC     Gi1/0/1
Total Mac Addresses for this criterion: 1
```

In `show ip route`, `C` marks a connected network, `L` the device's own address, `S` a static route, and `S*` with "Gateway of last resort" the default route:

```text
R1# show ip route | begin Gateway
Gateway of last resort is 203.0.113.1 to network 0.0.0.0

S*    0.0.0.0/0 [1/0] via 203.0.113.1
      192.168.10.0/24 is variably subnetted, 2 subnets, 2 masks
C        192.168.10.0/24 is directly connected, GigabitEthernet0/0/1
L        192.168.10.1/32 is directly connected, GigabitEthernet0/0/1
      203.0.113.0/24 is variably subnetted, 2 subnets, 2 masks
C        203.0.113.0/30 is directly connected, GigabitEthernet0/0/0
L        203.0.113.2/32 is directly connected, GigabitEthernet0/0/0
```

A **switch stack** (up to eight Catalyst 9300 switches joined by stacking cables) is managed as one device through its **active** switch; the others are standby or members. `show switch` lists each member's number, role, MAC address, priority (1 to 15, default 1), version and state (`Ready` when working). The member number is the first digit of interface names: `GigabitEthernet2/0/1` is on switch 2.

> **Exam tip.** Match the question to the command: "is it connected and in which VLAN" → `show interfaces status`; "does it have an IP and is it up" → `show ip interface brief`; "where is this MAC" → `show mac address-table`; "what is plugged on the other end" → `show cdp neighbors`; "serial number for the RMA" → `show inventory` or `show version`.

<!-- section: key-points -->
## Key points

- Console: out-of-band, no IP needed, 9600 8N1. SSH (TCP 22) encrypts; Telnet (TCP 23) is cleartext; RDP (TCP 3389) is a Windows desktop; a VPN puts you on the network, then you use SSH.
- NMS, cloud management and scripts collect data from many devices. Meraki: browser dashboard, management data only in the cloud, devices keep their last configuration if the cloud is unreachable.
- `>` = user EXEC (level 1), `#` = privileged EXEC (level 15); `enable`, `disable`, `show privilege`; 16 levels (0–15).
- `?`, `command ?`, Tab completion, unique abbreviations; `% Invalid input` (caret), `% Incomplete command.`, `% Ambiguous command`.
- Know which `show` command answers which question: `run`, `version`, `inventory`, `switch`, `cdp neighbors`, `ip interface brief`, `interfaces status`, `interfaces`, `mac address-table`, `ip route`.
