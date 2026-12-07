Administrators sign in to routers and switches to change their configuration, and they move files to and from them: configuration backups and software images. The CCNA v2.0 asks you to configure **local usernames**, to make the device an **AAA client** of a TACACS+ or RADIUS server, and to transfer files with **SFTP and SCP**, which both run over SSH. Questions show a configuration and ask which line is missing, which method is used when the server is down, or why a copy fails.

<!-- section: local-users-ssh | objectives: 4.1.1 -->
## Local usernames and SSH access

The local user database is the simplest authentication source and the fallback when AAA servers are unreachable.

```text
R1(config)# hostname R1
R1(config)# ip domain name example.com
R1(config)# crypto key generate rsa modulus 2048
R1(config)# ip ssh version 2
R1(config)# username netadmin privilege 15 algorithm-type scrypt secret Str0ng-Pa55
R1(config)# username helpdesk privilege 1 algorithm-type scrypt secret H3lp-Pa55
R1(config)# enable algorithm-type scrypt secret En4ble-Pa55
R1(config)# line vty 0 4
R1(config-line)# login local
R1(config-line)# transport input ssh
R1(config-line)# exec-timeout 10 0
R1(config-line)# exit
R1(config)# line console 0
R1(config-line)# login local
```

| Element | Rule |
| --- | --- |
| `secret` with `algorithm-type scrypt` | Stored as a type 9 hash. Prefer it to `password`, which is stored in clear text, or as a reversible type 7 string with `service password-encryption` |
| `privilege 15` | The user lands in privileged EXEC (`R1#`). Level 1 (default) lands in user EXEC (`R1>`) and needs the enable secret |
| `login local` | The line checks the local username database. `login` alone uses the line password; neither = no authentication on that line |
| `transport input ssh` | Only SSH is accepted on the VTY lines; Telnet sends credentials in clear text |
| RSA keys | SSH needs a key pair, which needs a hostname and a domain name. Use a 2048-bit modulus or more |

Verify with `show ip ssh`, `show ssh` (active sessions) and `show users`.

> **Exam trap.** `login local` with no `username` defined locks everyone out of the VTY lines. And `transport input ssh` with no RSA key pair refuses every connection: SSH is not running until `crypto key generate rsa` succeeds.

<!-- section: tacacs-radius | objectives: 4.1.1 -->
## TACACS+ and RADIUS compared

With **AAA**, a central server (for example Cisco ISE) checks administrators' credentials (authentication), decides what they may do (authorization) and records what they did (accounting). The router or switch is the **AAA client**: it relays the credentials to the server with a shared key.

| Item | TACACS+ | RADIUS |
| --- | --- | --- |
| Transport | TCP port 49 | UDP 1812 (authentication) and 1813 (accounting); older deployments use 1645 and 1646 |
| What is encrypted | The whole packet body | Only the password |
| AAA functions | Separate: authentication, authorization and accounting can use different servers or methods | Authentication and authorization combined in one exchange |
| Command authorization | Yes, command by command | No per-command authorization |
| Typical use | Device administration (CLI access) | Network access (802.1X, VPN, wireless), also device login |
| Origin | Cisco-developed, published as RFC 8907 | IETF standard, RFC 2865 and RFC 2866 |

| Requirement | Choose |
| --- | --- |
| Authorize every command an administrator types, and log each one | TACACS+ |
| Encrypt the whole AAA exchange, including the username | TACACS+ |
| Authenticate users and devices to the network with 802.1X | RADIUS |
| Use an open standard supported by any vendor's server | RADIUS |

<!-- section: aaa-client | objectives: 4.1.1 -->
## Configuring the device as an AAA client

The order is always the same: create a local fallback user, enable AAA, define the servers and a server group, build **method lists**, and apply them to the lines.

```text
R1(config)# username netadmin privilege 15 algorithm-type scrypt secret Str0ng-Pa55
R1(config)# aaa new-model
R1(config)# tacacs server TAC1
R1(config-server-tacacs)# address ipv4 10.9.9.10
R1(config-server-tacacs)# key T4c-Sh4red-Key
R1(config-server-tacacs)# exit
R1(config)# aaa group server tacacs+ ADMIN-TAC
R1(config-sg-tacacs+)# server name TAC1
R1(config-sg-tacacs+)# exit
R1(config)# aaa authentication login VTY-LOGIN group ADMIN-TAC local
R1(config)# aaa authorization exec VTY-LOGIN group ADMIN-TAC local
R1(config)# aaa accounting exec default start-stop group ADMIN-TAC
R1(config)# aaa accounting commands 15 default start-stop group ADMIN-TAC
R1(config)# line vty 0 4
R1(config-line)# login authentication VTY-LOGIN
R1(config-line)# authorization exec VTY-LOGIN
```

The RADIUS equivalent uses the same method lists with a RADIUS group:

```text
R1(config)# radius server RAD1
R1(config-radius-server)# address ipv4 10.9.9.11 auth-port 1812 acct-port 1813
R1(config-radius-server)# key R4d-Sh4red-Key
R1(config-radius-server)# exit
R1(config)# aaa group server radius ADMIN-RAD
R1(config-sg-radius)# server name RAD1
R1(config-sg-radius)# exit
R1(config)# aaa authentication login default group ADMIN-RAD local
```

| Element | Rule |
| --- | --- |
| `aaa new-model` | Enables AAA; from then on, lines use method lists instead of `login` / `login local` |
| `key` | Shared secret; must match the client entry for this device on the server |
| Method list `default` | Applies to every line without a named list |
| Named list (`VTY-LOGIN`) | Applies only where `login authentication VTY-LOGIN` is configured |
| `group ADMIN-TAC local` | Methods tried left to right |
| `aaa authorization exec` | Lets the server assign the privilege level and start the EXEC shell |
| `ip tacacs source-interface` / `ip radius source-interface` | Fixes the source address the server sees, which must match its client definition |

The next method is tried only when the previous one returns an **error** (no answer from any server in the group). If the server answers and rejects the password, authentication fails: the local database is **not** consulted.

```text
R1# show aaa servers
R1# show tacacs
R1# debug aaa authentication
```

> **Exam trap.** "The TACACS+ server is up, the administrator types the local password, and login fails": expected. `local` is a fallback for an unreachable server, not a second chance for a wrong password.

> **Exam tip.** Without the `local` method at the end of the list and a local user, a server or path failure locks every administrator out. The console is protected the same way: keep `local` in the `default` list or give the console its own list.

<!-- section: sftp-scp | objectives: 4.2.1 -->
## Secure file transfer with SFTP and SCP

TFTP and FTP send files, and FTP credentials, in clear text. **SCP** (Secure Copy) and **SFTP** (SSH File Transfer Protocol) carry them inside an SSH session, so both need SSH working on the device: hostname, domain name, RSA key pair, a user.

**Device as SCP server.** A workstation pushes or pulls files with its `scp` client. The device must authorize the user at privilege level 15 through AAA:

```text
R1(config)# aaa new-model
R1(config)# aaa authentication login default local
R1(config)# aaa authorization exec default local
R1(config)# username netadmin privilege 15 algorithm-type scrypt secret Str0ng-Pa55
R1(config)# ip scp server enable
```

```bash
scp new-image.bin netadmin@10.0.0.1:flash:/new-image.bin
```

**Device as SCP or SFTP client.** The device copies its files to a server, or downloads from it, with the `copy` command and a URL:

```text
R1(config)# ip ssh source-interface GigabitEthernet0/0/1
R1(config)# ip sftp username netadmin
R1(config)# end
R1# copy running-config sftp://netadmin@10.9.9.20/r1-confg
R1# copy sftp://netadmin@10.9.9.20/new-image.bin flash:
R1# copy running-config scp://netadmin@10.9.9.20/r1-confg
R1# copy scp://netadmin@10.9.9.20/r1-confg startup-config
R1# verify /md5 flash:new-image.bin
R1# dir flash:
```

| Requirement | Answer |
| --- | --- |
| Back up the running configuration to a server over an encrypted channel | `copy running-config scp://...` or `sftp://...` |
| Let an administrator upload an image from a laptop with `scp` | `ip scp server enable`, AAA authentication and exec authorization, privilege 15 user |
| SFTP client on a Catalyst 9300 | `ip ssh source-interface` first; the switch is an SFTP **client** only (no SFTP server) |
| Check that an image arrived intact | `verify /md5 flash:file` and compare with the hash published by Cisco |
| Restore a saved configuration completely | Copy it to `startup-config`, then reload |

| Symptom | Cause |
| --- | --- |
| SCP connection closes right after the password | User below privilege 15, or no `aaa authorization exec` |
| `Connection refused` from the workstation | `ip scp server enable` missing, or SSH not running (no RSA keys) |
| Copy fails with the right password | `ip ssh source-interface` missing or wrong, or no route from that source to the server |

> **Exam trap.** Copying a file **into** `running-config` merges it with the current configuration: commands that the file does not contain are not removed. To return exactly to a saved configuration, copy it to `startup-config` and reload.

<!-- section: key-points -->
## Key points

- `username name privilege 15 algorithm-type scrypt secret ...`; `login local` and `transport input ssh` on VTY lines; SSH needs hostname, domain name and RSA keys.
- TACACS+: TCP 49, whole body encrypted, separate AAA, per-command authorization. RADIUS: UDP 1812/1813, password only encrypted, authentication and authorization combined.
- AAA client: `aaa new-model`, `tacacs server` or `radius server` with address and key, `aaa group server`, method lists, `login authentication` on lines.
- `local` after a server group is used only when no server answers, never after a rejection.
- SCP and SFTP run over SSH. Device as SCP server: `ip scp server enable` plus AAA exec authorization and privilege 15. Device as client: `copy ... scp://` or `sftp://`.
- Copy to running-config merges; copy to startup-config and reload replaces.
