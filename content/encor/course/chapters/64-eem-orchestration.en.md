Embedded Event Manager (EEM) automates a single IOS XE device from the inside: when an event occurs (a syslog message, a timer, a command, a tracked object going down), an applet runs actions such as CLI commands, syslog messages or e-mails. Orchestration tools work from the outside, across many devices. Objective 6.6 asks you to construct applets for configuration, troubleshooting or data collection; objective 6.7 asks you to compare agent-based tools (Puppet, Chef, Salt) with agentless ones (Ansible, Salt SSH).

<!-- section: eem-architecture | objectives: 6.6.1 -->
## How EEM works

| Component | Role |
| --- | --- |
| Event detectors | Software agents that watch one source each (syslog, CLI, timer, SNMP, interface counters, Enhanced Object Tracking, IP SLA, none…) and notify the EEM server when an event of interest occurs |
| EEM server | Matches published events against the registered policies and schedules them |
| Policies | Define the event and the actions. **Applets** are written in the CLI configuration; **Tcl scripts** are written off the device, copied to the flash directory set with `event manager directory user policy`, then registered with `event manager policy` |

Rules that decide exam answers:

- An applet is created with `event manager applet NAME` in global configuration and is **registered when you leave applet configuration mode, if it contains an event**. Without an event statement it is not registered; without actions it is registered but does nothing.
- A plain applet takes **one** `event` statement. Several events need `event tag` statements combined with `trigger` (multiple event support).
- **Action labels are sorted as strings, not numbers.** `action 120` runs before `action 13`. Use labels of equal length with gaps (`0010`, `0020`) or decimals (`1.0`, `2.0`) to keep the order and leave room for insertions.
- **`maxrun`** on the event statement limits the run time; the default is **20 seconds**. An applet that collects long outputs needs a larger `maxrun`, and `term length 0` so that output paging does not stall it.
- **AAA.** With command authorization, the applet's CLI commands are authorized like a user's: either add `authorization bypass` to `event manager applet`, or name a user allowed to run them with `event manager session cli username`.
- **CLI sessions start in user EXEC.** The first CLI action of an applet that needs privileged commands is `cli command "enable"`.

> **Exam trap.** An applet whose actions are numbered 1, 2, …, 9, 10, 11 runs 1, 10, 11, 2, 3… because labels sort alphanumerically. If a `configure terminal` labelled `10` runs before the `enable` labelled `2`, the applet fails silently.

<!-- section: eem-events | objectives: 6.6.1 -->
## Event statements

| Event statement | Fires when | Typical use |
| --- | --- | --- |
| `event syslog pattern "REGEX" [occurs N] [period S]` | A syslog message matches the regular expression (N times within S seconds if given) | React to an interface, protocol or hardware message |
| `event timer watchdog time S` | Every S seconds (resets itself) | Periodic data collection |
| `event timer countdown time S` | Once, S seconds after registration (does not reset) | One-off delayed action |
| `event timer cron cron-entry "M H DoM Mon DoW"` | The cron entry matches the clock | Scheduled changes (minute, hour, day of month, month, day of week with Sunday = 0) |
| `event timer absolute time S` | At an absolute time | One action at a given moment |
| `event cli pattern "REGEX" sync {yes \| no} [skip {yes \| no}]` | A command matching the regex is entered (matched after expansion: `sh run` is seen as `show running-config`) | Audit, block or wrap commands |
| `event track N state {up \| down \| any}` | Tracked object N changes state (default `any`) | IP SLA or interface tracking |
| `event snmp oid OID get-type exact entry-op OP entry-val V poll-interval S` | A polled MIB value crosses a threshold | CPU, memory |
| `event interface name INTF parameter COUNTER entry-op OP entry-val V entry-type {value \| increment \| rate} poll-interval S` | An interface counter crosses a threshold | Input errors, load |
| `event none` | Only when run manually with `event manager run NAME` | Tests and on-demand scripts |

Most event statements accept `maxrun`. Comparison operators are `gt`, `ge`, `eq`, `ne`, `lt`, `le`.

**`event snmp` exit criteria.** When the entry criterion matches, the event triggers and monitoring is disabled until the optional exit criteria are met (`exit-op` with `exit-val`, or `exit-time`). Without exit criteria, monitoring is re-enabled at once, so the applet can trigger again at the next poll while the value stays past the threshold. With `exit-op` and `exit-val`, monitoring resumes only when the polled value meets the exit condition, which gives one run per threshold crossing.

**`event cli` options.** `sync yes` runs the applet **before** the command and waits; the command then runs only if the applet sets `_exit_status` to 1 (the default, 0, skips it). `sync no` runs the applet in parallel and must be paired with `skip yes` (the command is not executed) or `skip no` (it is).

```text
R1(config)# event manager applet CLI-AUDIT
R1(config-applet)# event cli pattern "write memory.*" sync yes
R1(config-applet)# action 1.0 syslog msg "$_cli_msg Command Executed"
R1(config-applet)# action 2.0 set _exit_status 1
```

> **Exam trap.** With `sync yes` and no `_exit_status 1`, the matched command is never executed: the applet "blocks" the command by accident. To block a command on purpose, use `sync no skip yes`.

<!-- section: eem-actions | objectives: 6.6.1 -->
## Actions and variables

| Action | Effect |
| --- | --- |
| `action L cli command "CMD"` | Runs a command in the applet's CLI session; the output is in `$_cli_result` |
| `action L syslog [priority LEVEL] msg "TEXT"` | Writes a syslog message (informational if no priority) |
| `action L mail server HOST to ADDR from ADDR subject "S" body "B"` | Sends an e-mail through an SMTP server |
| `action L info type routername` | Puts the device name in `$_info_routername` |
| `action L set VAR VALUE` | Sets a variable |
| `action L if A eq B` … `action L else` … `action L end` | Branching (`while` … `end` for loops) |
| `action L regexp "PATTERN" "$_cli_result" MATCH SUB1` | Extracts text from an output: `$_regexp_result` is 1 if the pattern matches, 0 otherwise; the optional first variable stores the entire match, the next ones the parenthesized submatches |
| `action L track read N` / `track set N state up` | Reads (`$_track_state`) or sets a `track stub-object` |
| `action L counter name C value V op inc` | Updates a named EEM counter |
| `action L snmp-trap strdata "TEXT"` | Sends an EEM SNMP trap |
| `action L puts "TEXT"` | Prints to the terminal of a manual run |
| `action L reload` | Reloads the device |

With `action 1.0 regexp "(.*) (.*) (.*)" "one two three" _match _sub1`, Cisco's example prints `match is one two three` for `$_match` and `submatch 1 is one` for `$_sub1`. To pull one field out of a `show` output, put the field in parentheses and use the first submatch variable, not the match variable, and test `$_regexp_result` before using them.

**Built-in variables** depend on the event: `$_syslog_msg` (the syslog message that triggered the applet), `$_cli_msg` (the fully expanded command), `$_event_type`, `$_cli_result` (the output of the last `cli command`). **Environment variables** are set globally with `event manager environment NAME VALUE` and used in any applet as `$NAME`, which keeps addresses out of the applet body (the mail server must accept the device's messages):

```text
SW1(config)# event manager environment email_server 192.0.2.25
SW1(config)# event manager environment email_from sw1@example.com
SW1(config)# event manager environment email_to noc@example.com
```

<!-- section: eem-applets | objectives: 6.6.1 -->
## Building applets: data collection, troubleshooting, configuration

**Data collection when a tracked path fails.** The tracked object follows an IP SLA probe; when it goes down, the applet appends outputs to a file in flash, with timestamps on each command:

```text
R1(config)# event manager applet SLA-DOWN authorization bypass
R1(config-applet)# event track 10 state down maxrun 60
R1(config-applet)# action 0010 cli command "enable"
R1(config-applet)# action 0020 cli command "term exec prompt timestamp"
R1(config-applet)# action 0030 cli command "term length 0"
R1(config-applet)# action 0040 syslog msg "Track 10 down, collecting data"
R1(config-applet)# action 0050 cli command "show ip route | append flash:sla_track.txt"
R1(config-applet)# action 0060 cli command "show ip arp | append flash:sla_track.txt"
R1(config-applet)# action 0070 cli command "show logging | append flash:sla_track.txt"
R1(config-applet)# end
```

**Troubleshooting on a syslog message.** The uplink of `SW1` flaps occasionally; the engineer wants the interface state and an e-mail each time the line protocol goes down:

```text
SW1(config)# event manager applet UPLINK-DOWN authorization bypass
SW1(config-applet)# event syslog pattern "LINEPROTO-5-UPDOWN.*GigabitEthernet1/0/48.*down" maxrun 60
SW1(config-applet)# action 0010 cli command "enable"
SW1(config-applet)# action 0020 cli command "term length 0"
SW1(config-applet)# action 0030 cli command "show interfaces GigabitEthernet1/0/48"
SW1(config-applet)# action 0040 info type routername
SW1(config-applet)# action 0050 mail server "$email_server" to "$email_to" from "$email_from" subject "$_info_routername uplink down" body "$_cli_result"
SW1(config-applet)# action 0060 syslog priority critical msg "Uplink down, mail sent"
SW1(config-applet)# end
```

The body of the mail is `$_cli_result`, so it holds the output of action `0030`, the last `cli command` before it.

**Configuration on a schedule.** A guest access port is shut every weekday at 18:00:

```text
SW1(config)# event manager applet GUEST-OFF authorization bypass
SW1(config-applet)# event timer cron cron-entry "0 18 * * 1-5"
SW1(config-applet)# action 0010 cli command "enable"
SW1(config-applet)# action 0020 cli command "configure terminal"
SW1(config-applet)# action 0030 cli command "interface GigabitEthernet1/0/10"
SW1(config-applet)# action 0040 cli command "shutdown"
SW1(config-applet)# action 0050 cli command "end"
SW1(config-applet)# action 0060 syslog msg "Guest port Gi1/0/10 shut by EEM"
```

**Branching on a tracked state**, run on demand:

```text
R1(config)# event manager applet CHECK-WAN
R1(config-applet)# event none
R1(config-applet)# action 1.0 track read 10
R1(config-applet)# action 2.0 if $_track_state eq down
R1(config-applet)# action 3.0 puts "WAN path down"
R1(config-applet)# action 4.0 else
R1(config-applet)# action 5.0 puts "WAN path up"
R1(config-applet)# action 6.0 end
R1(config-applet)# end
R1# event manager run CHECK-WAN
```

**Verification and debugging:**

```text
R1# show event manager policy registered
R1# show event manager history events
R1# show event manager environment
R1# show event manager statistics server
R1# debug event manager action cli
```

`show event manager policy registered` lists the registered applets and their event types; `show event manager history events` lists each run with its status; `debug event manager action cli` shows the CLI dialogue of every action, revealing a command stuck at a prompt or refused by authorization.

> **Exam tip.** When a question asks why an applet registered but never produced output, check in this order: the event really fires (pattern, track number, cron fields), `enable` comes first in label order, AAA (`authorization bypass` or a session username), and `maxrun` long enough for the commands.

<!-- section: agent-vs-agentless | objectives: 6.7.1 -->
## Agent-based and agentless orchestration

**Agent-based** tools install an agent on each managed node; the agent usually **pulls** its desired state from a central server on a schedule, applies it and reports back. **Agentless** tools install nothing: a control machine **pushes** changes over protocols the node already offers (SSH, NETCONF, HTTPS APIs), which suits network devices that cannot host third-party agents.

| | Ansible | Puppet | Chef | Salt |
| --- | --- | --- | --- | --- |
| Model | **Agentless**, push | **Agent** (Puppet agent), pull | **Agent** (Chef Infra Client), pull; also an Agentless mode over SSH, for Linux nodes only | **Agent** (minion) with master; agentless with Salt SSH |
| Central component | Control node (any Linux host with Ansible) | Puppet primary server (Puppet Server) | Chef Infra Server (deprecated, end of life in November 2026; Chef 360 Platform is Chef's current platform); authoring on Chef Workstation (`knife`) | Salt master |
| Transport | SSH (or NETCONF, HTTPS API for network devices) | HTTPS, agent connects out on TCP 8140, mutual certificate authentication | HTTPS to Chef Infra Server; SSH in Agentless mode | Minions connect to the master on TCP 4505 (publish) and 4506 (returns, files) |
| Code | YAML playbooks, modules, inventory | Manifests (`.pp`) in the declarative Puppet language, grouped in modules | Recipes, mostly in a Ruby DSL (YAML and JSON recipes for basic cases), grouped in cookbooks | SLS state files, YAML rendered with Jinja; `top.sls` maps states to minions |
| Default schedule | Runs when started | Agent run every 30 minutes (`runinterval`) | `chef-client` interval 1800 seconds, with optional `splay` | Master publishes jobs to connected minions on demand |
| Network devices | Modules run on the control node (`ansible.netcommon.network_cli`, `netconf`, `httpapi`; `ansible_network_os: cisco.ios.ios`) | Needs an agent or an agentless companion (Bolt) | Needs the client on the node, or Agentless mode, which only runs on Linux nodes | Proxy minion (`salt-proxy`) for devices that cannot run a minion |

**Details worth knowing.**

- **Ansible**: Python on the control node; Linux targets usually run Python modules copied over SSH, but network modules run on the control node because most network devices cannot run Python, and backups are written on the control node. Playbooks are idempotent: running one again changes nothing if the device already matches.
- **Puppet**: the agent sends its facts, receives a compiled **catalog** (desired state of every resource) from the primary server, enforces it, then submits a report. Puppet's **Bolt** is a separate, agentless tool that runs commands, tasks and plans over SSH or WinRM.
- **Chef**: in the classic model, the Chef Infra Client on each node asks the Chef Infra Server for its configuration (run list of recipes) and converges the node; `chef-client --local-mode` works from a local repository instead of the server. Chef Infra Server is deprecated (end of life in November 2026), and Chef now documents an **Agentless mode**: a control system runs Chef Infra Client against nodes that do not have it installed, over SSH, on Linux nodes only. Recipes are usually written in Ruby; YAML and JSON recipes exist for basic cases, with significant limitations.
- **Salt**: connections are always opened by the minion, never by the master, so only the master needs open ports; the master still **pushes** jobs instantly over the publish channel to connected minions (ZeroMQ publish/subscribe). **Salt SSH** needs no agent, only SSH (and Python on the target unless raw commands are sent), but is substantially slower than the master-minion model.

| Requirement | Answer |
| --- | --- |
| Nothing may be installed on the routers and switches | Ansible (or Salt SSH, Puppet Bolt) |
| Nodes must correct drift on their own every 30 minutes even if the server is not driving them | Puppet agent (pull, `runinterval`) |
| Engineers already write Ruby and want cookbooks tested with Test Kitchen | Chef |
| Thousands of nodes must receive a command within seconds over persistent connections | Salt master and minions |
| Playbooks written in YAML, run from a laptop over SSH | Ansible |

> **Exam trap.** Push versus pull is not the same question as agent versus agentless. Salt uses agents (minions) yet pushes jobs from the master; Puppet and classic Chef use agents that pull. Ansible is the classic agentless, push tool; "Ansible requires an agent on IOS XE" is always wrong.

> **Exam trap.** Language pairs are favorite distractors: Ansible uses YAML playbooks, Puppet uses its own declarative language in `.pp` manifests, Chef uses recipes and cookbooks, mostly in Ruby, Salt uses YAML SLS files. Puppet manifests are not Ruby, and "Chef recipes are YAML playbooks" is wrong: YAML recipes exist only for basic cases, and playbooks are Ansible's.

<!-- section: key-points -->
## Key points

- EEM: event detectors publish events, the EEM server matches them to policies; applets live in the configuration, Tcl scripts are registered from flash.
- One `event` per applet (tags and `trigger` for more); registered on exit only if an event exists; `maxrun` default 20 seconds; labels sorted as strings; start with `cli command "enable"`; `authorization bypass` or `event manager session cli username` with AAA.
- Events: `syslog pattern`, `timer watchdog|countdown|cron|absolute`, `cli pattern … sync|skip`, `track N state`, `snmp oid`, `interface … parameter`, `none` with `event manager run`.
- Actions: `cli command` (output in `$_cli_result`), `syslog`, `mail`, `info type routername`, `set`, `if`/`else`/`end`, `regexp`, `track read`, `puts`; environment variables with `event manager environment`.
- `event cli … sync yes`: command runs only with `_exit_status` 1; `sync no skip yes` blocks it.
- Verify with `show event manager policy registered`, `show event manager history events`, `debug event manager action cli`.
- Agentless push: Ansible (SSH, YAML, control node), Salt SSH, Puppet Bolt. Agent pull: Puppet (TCP 8140, 30 minutes, `.pp` manifests, catalog), Chef (Infra Client, cookbooks mostly in Ruby, 1800 s; Infra Server deprecated, end of life November 2026; Agentless mode over SSH for Linux nodes). Salt: minions on 4505/4506, master pushes, proxy minions for network gear.
