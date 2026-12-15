Every router and switch must stay reachable for the people and tools that manage it: the console for out-of-band recovery, VTY lines for Telnet and SSH sessions, a web server for GUIs and APIs, and file transfers (SCP, FTP, TFTP) for images and configurations. ENARSI turns these into troubleshooting items: an administrator gets an error message or no prompt at all, SSH refuses a connection that Telnet accepts, a copy to a server times out. This chapter covers what the device checks, in which order, and which command explains the failure. AAA method lists (TACACS+, RADIUS, local fallback) are the subject of chapter 31; here the line uses either its own password or the local user database. The examples use R1 (management address 10.1.1.1, management subnet 10.1.99.0/24) and a file server at 10.1.99.20.

<!-- section: lines-and-login | objectives: 4.1.1 -->
## Console and VTY lines

The console (`line console 0`) is a physical serial port; VTY lines (`line vty 0 4`, `line vty 0 15`; the number of VTY lines depends on the platform and release) are virtual terminals that inbound Telnet and SSH sessions occupy. Each line decides how users are authenticated:

| Line configuration (no AAA) | What happens at login |
| --- | --- |
| `login` with `password ...` | The line password is asked, no username |
| `login` without a password on a VTY | Telnet is refused with `Password required, but none set`; IOS warns `% Login disabled on line ..., until 'password' is set` when `login` is entered first |
| `login local` | Username and password from the local database (`username ... secret ...`) |
| `login local` with no `username` defined | Nobody can log in on that line |

Other line settings that cause classic symptoms:

| Command | Behaviour |
| --- | --- |
| `exec-timeout minutes [seconds]` | Idle sessions are disconnected; the default is 10 minutes; `no exec-timeout` (stored as `exec-timeout 0 0`) removes the limit |
| `logging synchronous` | Off by default; reprints the prompt and the typed text after a log message instead of interleaving them |
| `access-class 10 in` | Only the sources the ACL permits may open a session **to** this line; `access-class ... out` restricts the connections users start **from** the device |
| `transport input ssh` | Only SSH sessions are accepted on the line; `transport input all` also accepts Telnet |

The Catalyst 9300 guide documents numbered ACLs for `access-class` ("You cannot apply named ACLs to lines") and insists on identical restrictions on all VTY lines, because a user can land on any of them.

> **Exam trap.** `access-class` on a VTY line filters **who may log in to the device**; `ip access-group` on an interface filters traffic **through** it. A standard ACL is enough for `access-class` because only the source of the session matters.

<!-- section: vty-troubleshooting | objectives: 4.1.1, 4.1.2 -->
## Troubleshooting VTY access

A security audit reports that R1 still accepts Telnet, although the engineer configured `transport input ssh` on the VTY lines.

```text
R1# show running-config | section line
line con 0
 stopbits 1
line vty 0 4
 transport input ssh
line vty 5 15
 transport input all
```

Lines 0 to 4 accept only SSH, but lines 5 to 15 accept every protocol, so Telnet sessions can still reach R1 on those lines. Cisco's guidance is to set identical restrictions on all VTY lines, because a user can attempt to connect to any of them. The fix is to apply the same `transport input`, `access-class` and login method to `line vty 0 15` (or to every VTY range the device has). IOS XE consolidates identical line ranges in the running configuration by default (`line auto-consolidation`), which is why a range appears as one block once it is configured identically.

Read a failed remote login in this order:

| Symptom | Cause to check |
| --- | --- |
| Connection refused or reset immediately | Transport not allowed on the line (`transport input`), SSH server not running (no RSA key), `access-class` denies the source, all VTY lines busy |
| `Password required, but none set` | `login` on the VTY lines but no line password configured |
| Username and password rejected | `login local` with the wrong or no local user; with AAA, the method list (chapter 31) |
| Works from one subnet, not from another | `access-class` permits only some sources, or the device has no route back to the client |
| Session drops after a few idle minutes | `exec-timeout` (10 minutes by default) |
| Console works, remote access fails | A VTY problem: transport, ACL, login method, SSH keys |

> **Exam tip.** The console is the recovery path: a mistake on the VTY lines (`login local` with no user, `access-class` that denies the management subnet) never locks out the console port unless the console itself is configured with the same method.

<!-- section: ssh | objectives: 4.1.2 -->
## SSH and Telnet

Telnet (TCP port 23) sends everything, credentials included, in clear text. SSH encrypts the session; IOS XE supports SSH version 2. The SSH server needs:

1. A hostname and a domain name (`hostname`, `ip domain name`).
2. An RSA key pair: `crypto key generate rsa` **automatically enables SSH**; Cisco recommends a modulus of at least 1024 bits. `crypto key zeroize rsa` deletes the key pair and **disables the SSH server**.
3. A line configuration that accepts SSH (`transport input ssh`) and authenticates users (`login local` or AAA).

```text
R1(config)# hostname R1
R1(config)# ip domain name example.com
R1(config)# crypto key generate rsa modulus 2048
R1(config)# ip ssh version 2
R1(config)# username netops privilege 15 algorithm-type scrypt secret N3t-0ps-Pa55
R1(config)# access-list 10 permit 10.1.99.0 0.0.0.255
R1(config)# line vty 0 15
R1(config-line)# login local
R1(config-line)# transport input ssh
R1(config-line)# access-class 10 in
```

| Command | Default and role |
| --- | --- |
| `ip ssh version [1 | 2]` | Without it, the command reference describes compatibility mode (versions 1 and 2); set `2` so that no weaker version 1 session is accepted |
| `ip ssh timeout seconds` (the security command reference spelling; the Catalyst 9300 guide writes `time-out` in one syntax line and `timeout` in its example) | 120 seconds (maximum 120); applies only to the SSH negotiation phase, after which the VTY timeouts apply |
| `ip ssh authentication-retries n` | 3 (maximum 5) |
| `ip ssh source-interface interface` | Source address the device uses as an **SSH client** (sessions started from the device); by default the address of the interface closest to the destination |

`show ip ssh` shows whether SSH is enabled, the version, the timeout and the retries; `show ssh` lists the active sessions.

Since IOS XE 17.10, the key exchange algorithm `diffie-hellman-group14-sha1` and the MAC algorithms `hmac-sha1`, `hmac-sha2-256` and `hmac-sha2-512` are no longer in the default SSH server list. An old client or script that only offers them fails to negotiate after an upgrade, while newer clients still connect; `ip ssh server algorithm kex` and `ip ssh server algorithm mac` change the lists.

> **Exam trap.** "SSH is configured but the router refuses SSH": check for the RSA key first (`show ip ssh` reports whether SSH is enabled). Zeroizing the keys turns the SSH server off even though `ip ssh version 2` and `transport input ssh` are still in the configuration, and with `transport input ssh` the VTY lines then accept nothing.

<!-- section: http-https | objectives: 4.1.2 -->
## HTTP and HTTPS servers

The IOS XE web server serves the web UI and the RESTCONF API. `ip http server` runs it in clear text (port 80), `ip http secure-server` runs HTTPS. Points that explain failures:

| Item | Behaviour |
| --- | --- |
| HTTPS port | 443 by default; `ip http secure-port` accepts 443 or 1025 to 65535, and the browser URL must then include the port |
| Certificate | `ip http secure-trustpoint name` uses a CA certificate; without a trustpoint the switch generates a self-signed certificate: temporary (lost at reload) when no hostname and domain name are configured, persistent when both are |
| Access control | `ip http access-class { ipv4 {number | name} | ipv6 name }` limits which sources reach the web server; the older `ip http access-class number` form is being deprecated and each form overrides the other |
| Authentication | `ip http authentication local` makes the server check the local user database |
| Status | `show ip http server status` (contains "HTTP secure server capability: Present" or "Not present") and `show ip http server secure status` |

Disabling plain HTTP (`no ip http server`) while keeping `ip http secure-server` is the usual hardening: management stays available over HTTPS only.

> **Exam tip.** A browser warning about the certificate is not a server failure: with no CA trustpoint, the HTTPS server presents a self-signed certificate. A certificate that changes after every reload points to the temporary certificate, which means the hostname or the domain name is missing.

<!-- section: scp | objectives: 4.1.2 -->
## SCP

SCP copies files over SSH, so every SSH prerequisite applies. The user needs **privilege level 15** (a lower level closes the connection) and the SCP server must be enabled with `ip scp server enable`. Cisco's pages differ on the login method: the IOS XE Secure Copy guide says SCP requires **AAA** (authentication and authorization, so that the device can verify the privilege level), while a Cisco tech note on OpenSSH 9 clients lists "local login or AAA" and shows SCP working with `login local` and a privilege-15 local user. The configuration below uses AAA, which satisfies both.

```text
R1(config)# aaa new-model
R1(config)# aaa authentication login default local
R1(config)# aaa authorization exec default local
R1(config)# username netops privilege 15 algorithm-type scrypt secret N3t-0ps-Pa55
R1(config)# ip scp server enable
```

With this, a management station can push an image to R1 (`scp` from the station) and R1 can pull files as a client with `copy scp:`, which prompts for the server, username and file names:

```text
R1# copy scp: flash:
Address or name of remote host [10.1.99.20]?
Source username [netops]?
Source filename [images/new-image.bin]?
Destination filename [new-image.bin]?
```

| SCP symptom | Cause |
| --- | --- |
| Session opens then closes before the transfer | User below privilege 15, or, with AAA, no exec authorization that gives the user level 15 |
| Connection refused | SSH server down (no RSA key) or `ip scp server enable` missing |
| Local accounts work, server accounts fail | The AAA server does not authorize those users at level 15 (chapter 31) |

<!-- section: tftp-ftp | objectives: 4.1.3 -->
## TFTP and FTP

**TFTP** runs over UDP port 69 with no authentication: the server accepts or refuses a file only from its own settings, and some TFTP servers need the destination file to exist and be writable before a device can copy over it. **FTP** runs over TCP, needs a username and password, and is faster and more reliable for large images.

```text
R1(config)# ip tftp source-interface Loopback0
R1(config)# ip ftp username backup
R1(config)# ip ftp password Bkp-Pa55
R1(config)# ip ftp source-interface Loopback0
R1(config)# end
R1# copy running-config tftp://10.1.99.20/R1-confg
R1# copy ftp://10.1.99.20/images/new-image.bin flash:
```

| Item | Default or rule |
| --- | --- |
| `ip tftp source-interface` / `ip ftp source-interface` | By default the source address is that of the interface closest to the destination (the exit interface); servers that filter by source address then reject the device. If the configured interface is down, TFTP falls back to the closest interface |
| FTP username | First one found: the username in the `copy` URL, then `ip ftp username`, then anonymous |
| FTP password | The password in the URL, then `ip ftp password`, then `username@routername.domain` built by IOS |
| FTP password characters | The password must not contain `@`: the `copy` command then fails to parse the server address |
| `ip ftp passive` | Passive-mode FTP only; the default (`no ip ftp passive`) allows all types of FTP connections |
| VRF | A `vrf name` keyword at the end of `copy` (for example `copy scp: flash: vrf MGMT`) copies through that VRF |
| `tftp-server flash ...` | Makes the device itself a TFTP server for a file in flash, optionally limited by a numbered ACL |

> **Exam trap.** `copy tftp: running-config` (or FTP) **merges** the file into the running configuration: existing commands are not erased, only those the file overwrites change. To get an exact copy of a stored configuration, copy it to `startup-config` and reload.

<!-- section: key-points -->
## Key points

- Line login: `login` + line password, `login local` (local users), or AAA method lists; `login` without a password gives `Password required, but none set`.
- Apply the same `transport input`, `access-class` and login method to every VTY range: a Telnet client takes any free line that accepts Telnet.
- `access-class N in` filters the sources allowed to open a session (numbered ACL on the 9300); `exec-timeout` defaults to 10 minutes; `logging synchronous` is off by default.
- SSH needs a hostname, a domain name and an RSA key; generating the key enables SSH, zeroizing it disables SSH; set `ip ssh version 2`; negotiation timeout 120 seconds, 3 retries.
- IOS XE 17.10 removed `diffie-hellman-group14-sha1` and the `hmac-sha1`/`hmac-sha2` MACs from the default SSH lists: old clients may fail after an upgrade.
- HTTPS: port 443, self-signed certificate without a trustpoint (temporary without hostname and domain name), `ip http access-class` restricts sources.
- SCP: SSH + privilege 15 + `ip scp server enable`; the IOS XE guide also requires AAA authentication and authorization (a tech note shows local login working too).
- TFTP: UDP 69, no authentication; FTP: username from the URL, then `ip ftp username`, then anonymous; set source interfaces for servers that filter by address; copying a file to `running-config` merges it.
