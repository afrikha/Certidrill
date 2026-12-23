An engineer leaves the company, and somebody must delete an account on eleven controllers. Two months later, a WLAN is shut down at night, and nobody can say who did it. Central device access solves both problems: one place for the accounts, one place for the records. This chapter covers objective 8.1.1 on a Catalyst 9800 (IOS XE 17.18): choosing RADIUS or TACACS+, building method lists for each entry point, giving each role its rights, and never locking yourself out. Chapter 83 decides **from where** administrators may connect. The SISE course covers the configuration of device administration in ISE.

<!-- section: choose-protocol | objectives: 8.1.1 -->
## RADIUS or TACACS+ for administrators

Both work for the web interface and the CLI. LDAP isn't an option for administrators of this controller.

| Requirement | RADIUS | TACACS+ |
| --- | --- | --- |
| Log in with a central account | Yes | Yes |
| Give a privilege level at login | Yes, in the Access-Accept | Yes, in the authorization response |
| Allow or refuse **each CLI command** | No | **Yes** |
| Record each command typed | No | **Yes** |
| Transport | UDP, 1812 and 1813 | TCP, 49 |
| Protected in the packet | The password only | The whole body, by obfuscation |
| On ISE | Network access policy | **Device Admin Service**, with its license |

The choice depends on one question: is the privilege level enough? If auditors ask "which commands did this person type?", choose TACACS+.

Neither protection is modern encryption. Keep this traffic in a management network. TACACS+ can also run inside TLS 1.3 (RFC 9887).

> **Exam trap.** A controller already works with ISE by RADIUS for 802.1X. An administrator adds TACACS+ on the controller, and every login fails. On ISE, the network device needs its **TACACS settings** and their shared secret too, and the Device Admin Service must run on the node. The RADIUS part of the same device proves nothing.

<!-- section: method-lists | objectives: 8.1.1 -->
## Method lists: the order decides who can enter

A method list names the places to ask, in order. The next method is used only if the previous one **doesn't answer**. A refusal ends the search.

| List | Server answers | Server silent | Use |
| --- | --- | --- | --- |
| `group TAC-GRP local` | The server decides; local accounts don't work | Local accounts work | **Usual choice** |
| `local group TAC-GRP` | Local accounts are examined first; the server is asked only if the user isn't found there | Local accounts work | Local accounts always work, without any central control |
| `group TAC-GRP` | The server decides | **Nobody enters** | Avoid it alone |

Read the first line again with a case. The server refuses `mlopez`, who has left. A local account `mlopez` still exists on the controller. With `group TAC-GRP local`, the login fails: a refusal is an answer. If the server is unreachable, the forgotten local account works. So keep **one** rescue account, with a strong secret, and delete the others.

> **Exam trap.** "The local fallback doesn't work: I type the local account and I'm refused." Test it with the server **stopped**. While the server answers, a local account that it doesn't know is refused, and this is correct.

<!-- section: configure | objectives: 8.1.1 -->
## Configuration for the CLI and the web interface

```text
WLC-1(config)# username rescue privilege 15 secret Ex4mple-Rescue
WLC-1(config)# aaa new-model
WLC-1(config)# tacacs server ISE-1
WLC-1(config-server-tacacs)# address ipv4 10.20.1.21
WLC-1(config-server-tacacs)# key Ex4mple-Key
WLC-1(config-server-tacacs)# exit
WLC-1(config)# aaa group server tacacs+ TAC-GRP
WLC-1(config-sg-tacacs+)# server name ISE-1
WLC-1(config-sg-tacacs+)# exit
WLC-1(config)# aaa authentication login ADMIN-IN group TAC-GRP local
WLC-1(config)# aaa authorization exec ADMIN-EXEC group TAC-GRP local
WLC-1(config)# line vty 0 50
WLC-1(config-line)# login authentication ADMIN-IN
WLC-1(config-line)# authorization exec ADMIN-EXEC
WLC-1(config-line)# exit
WLC-1(config)# ip http authentication aaa login-authentication ADMIN-IN
WLC-1(config)# ip http authentication aaa exec-authorization ADMIN-EXEC
WLC-1(config)# no ip http secure-server
WLC-1(config)# ip http secure-server
```

A named list does nothing until an entry point uses it. A line without a named list uses the `default` list. The controller has several entry points:

| Entry point | Which list it uses |
| --- | --- |
| SSH | The lists on the **VTY lines** |
| Web interface | The lists of **`ip http authentication`** |
| NETCONF | The **default** lists for login and exec authorization, unless you name others (since 17.9.1) |
| Console | The default login list, or one that you set on the line |

- **Two lists, two jobs.** `login` checks the identity. `exec` asks for the privilege level.
- **Restart the web service** after a change of its lists. If HTTP is also enabled, restart it too. The same web server redirects guests (chapter 62), so choose a quiet moment.
- **VTY lines.** The web interface uses them too, and the default number, 15, may run out. Cisco recommends 50. Apply the lists to **every** line, the added ones included.
- **NETCONF.** If Catalyst Center manages the controller, its account passes through the lists of NETCONF and needs level 15. Define `aaa authentication login default` and `aaa authorization exec default`, or name other lists with `yang-interfaces aaa authentication method-list` and `yang-interfaces aaa authorization method-list`.
- **Console.** Give it a local login list. AAA **authorization** doesn't apply to the console by default (`aaa authorization console` changes this), so a mistake in the other lists doesn't close this door.

For **RADIUS**, only the server, the group and the name of the group in the lists change:

```text
WLC-1(config)# radius server ISE-R1
WLC-1(config-radius-server)# address ipv4 10.20.1.21 auth-port 1812 acct-port 1813
WLC-1(config-radius-server)# key Ex4mple-Key
WLC-1(config-radius-server)# exit
WLC-1(config)# aaa group server radius RAD-GRP
WLC-1(config-sg-radius)# server name ISE-R1
WLC-1(config-sg-radius)# exit
WLC-1(config)# aaa authentication login ADMIN-IN group RAD-GRP local
WLC-1(config)# aaa authorization exec ADMIN-EXEC group RAD-GRP local
```

If the policy of the server expects the Service-Type attribute, add `radius-server attribute 6 on-for-login-auth`. On ISE, the rule must test the **group** of the administrator, not only the controller: Wi-Fi users arrive from the same controller, by the same protocol. Before you add `send-ma` and `validate-ma` (Message-Authenticator) to the server, check that it supports this attribute for requests **without EAP**, such as these logins.

**The source address.** ISE identifies the controller by the address that sends the request. By default, it is the wireless management interface. If the servers are in the out-of-band network, behind the service port, tell the group to use the VRF of this port:

```text
WLC-1(config)# aaa group server tacacs+ TAC-GRP
WLC-1(config-sg-tacacs+)# server name ISE-1
WLC-1(config-sg-tacacs+)# ip vrf forwarding Mgmt-intf
```

<!-- section: roles | objectives: 8.1.1 -->
## Roles: what each administrator may do

| Role | RADIUS answer | TACACS profile | Result in the web interface |
| --- | --- | --- | --- |
| Wireless engineer | `cisco-av-pair = shell:priv-lvl=15` | Privilege 15 | Everything |
| Help desk | `cisco-av-pair = shell:priv-lvl=1` | Privilege 1 | **Monitoring** tab only |
| Level 0 | `shell:priv-lvl=0` | Privilege 0 | No access |

Levels 1 to 14 all give the same thing in the web interface: monitoring. Level 7 isn't "half an administrator".

**Reception desk.** The **lobby ambassador** creates and deletes guest accounts, and does nothing else. The TACACS profile gives privilege **15** and a mandatory custom attribute, `user-type` = `lobby-admin`. Check this attribute twice: without it, the profile is an ordinary level 15 profile.

> **Exam trap.** An auditor asks for an engineer who can change WLANs but not delete them, in the web interface. A level 15 profile with a restricted command set **doesn't** do this. Cisco says that such a user can still change the configuration in the web interface. Command sets limit the CLI. Give this person a level below 15, or CLI access only.

<!-- section: commands | objectives: 8.1.1 -->
## Controlling and recording commands

With TACACS+, the controller can ask permission for each command and record it:

```text
WLC-1(config)# aaa authorization commands 15 ADMIN-CMD group TAC-GRP if-authenticated
WLC-1(config)# aaa authorization config-commands
WLC-1(config)# aaa accounting exec default start-stop group TAC-GRP
WLC-1(config)# aaa accounting commands 15 default start-stop group TAC-GRP
WLC-1(config)# line vty 0 50
WLC-1(config-line)# authorization commands 15 ADMIN-CMD
```

| Line | Answers the question |
| --- | --- |
| `authorization commands 15` | May this person type this level 15 command? |
| `authorization config-commands` | The same, inside configuration mode; the `no` form stops this check |
| `accounting exec` | Who was connected, from when to when? |
| `accounting commands 15` | **Which commands** did they type? |

Accounting is configured for each level. The `default` accounting lists apply everywhere; a named one must be applied to the lines.

`if-authenticated` is the fallback: if the server is silent, an administrator who has logged in may work. Without it, the rescue account opens a session and can't type anything useful. With `none`, there is no control at all.

The night when the WLAN was shut down is then easy to explain: the command accounting report of ISE gives the user, the time and the command.

<!-- section: safe-change | objectives: 8.1.1 -->
## Changing AAA without losing the controller

1. Create the rescue account, and check that you have console access.
2. Declare the controller on ISE **first**, with the right address and secret.
3. Keep your present session open during the whole change.
4. Apply the lists to the VTY lines, then open a **second** session. If it fails, correct from the first one.
5. Apply the lists to the web interface, restart its service, and test with one account of each role.
6. Test the fallback: make the server unreachable, then log in with the rescue account.
7. Save the configuration only after these tests.

<!-- section: troubleshoot | objectives: 8.1.1 -->
## Finding the fault

A TACACS+ login has two exchanges. The first ends with **PASS** or **FAIL** for the identity. The second asks for the shell and receives the level:

```text
Authentication   user hdesk      result PASS
Authorization    service=shell   cmd*
                 result PASS     priv-lvl=1
```

Find out which one failed. `debug tacacs` shows them, `debug aaa authentication` and `debug aaa authorization` show the **list** that was selected, and `show aaa servers` or `show tacacs` shows whether the server answers. On ISE, the **TACACS live logs** show the rule and the profile; RADIUS logins are in the RADIUS live logs.

| Symptom | Probable cause |
| --- | --- |
| SSH works, the web interface refuses the same account | Lists missing in `ip http authentication`, or web service not restarted |
| Login works, but only the Monitoring tab | Level below 15, or no exec authorization list for HTTP |
| Every central account fails, the rescue account works | The server doesn't answer: route, VRF, TCP 49 |
| Every central account fails, the rescue account too | The server answers and refuses: look at its log |
| No line in the live log of ISE | Wrong source address, server or service |
| SSH works with an account, NETCONF refuses it | The lists of NETCONF (`default`, if none is named): missing, or pointing to another server |
| One-time password asked twice, or login sent to the second server | TACACS+ timeout too short on the controller |
| `Command authorization failed` in the CLI | The command set of the rule |

The third and fourth lines deserve attention. The behavior of the **rescue account** tells you whether the server is silent or refuses. It is the fastest test that you have.

`test aaa group` tests a server group without opening a session. **PASS** and **FAIL** are answers of the server. **ERROR** means that the exchange wasn't completed: TCP 49 blocked, for example.

<!-- section: key-points -->
## Key points

- TACACS+ for command control and command records. RADIUS gives a privilege level only.
- `group X local`: local accounts work only when the server is silent. A refusal is final.
- Lists must be applied: VTY lines for SSH, `ip http authentication` for the web interface. NETCONF uses the default lists, unless you name others.
- Web interface: 15 = everything, 1 to 14 = monitoring, 0 = nothing. Command sets don't limit a level 15 user there.
- Lobby ambassador: level 15 **with** the attribute `user-type=lobby-admin`.
- ISE must know the source address: the wireless management interface, or the service port with its VRF.
- Keep a session open, a rescue account and the console, and test the fallback.
