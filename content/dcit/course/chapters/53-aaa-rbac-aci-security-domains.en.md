"I can't log in" and "I log in, but I can't do anything" are two different faults. The first is authentication, the second is authorization. On NX-OS, authorization is a role. On the APIC, it is a role **in a security domain**. This chapter covers Nexus switches with NX-OS 10.6(x) and APIC 6.2(x). UCS Manager and Intersight are in chapter 55, MDS in chapter 56.

<!-- section: aaa-evidence | objectives: 5.3.2 -->
## NX-OS: did the server answer, and what did it say?

**Normal state.** `aaa authentication login default group TAC-GRP` sends each login to the servers of the group. The server accepts, and returns the role in the attribute `cisco-av-pair`. The next server of the group is tried only until one of them **responds**. If no server answers, the switch uses the local database.

| Answer of the server | What the switch does |
| --- | --- |
| Accept | Login, with the returned role |
| **Reject** | Login refused. The local database is **not** tried |
| No answer, or error, from all servers | Fallback to the local database |

To see which case it is, enable `aaa authentication login error-enable` (off by default). The terminal then says it:

```text
Remote AAA servers unreachable; local authentication done.
Remote AAA servers unreachable; local authentication failed.
```

Both lines prove that no server answered. Without either line, look in the log of the server: did it reject the user?

> **Exam trap.** Fallback is for servers that are **unreachable**, not for users who are **rejected**. The local `admin` account doesn't open the switch while a TACACS+ server is alive and refuses this name.

<!-- section: tacacs-case | objectives: 5.3.2 -->
## Worked case: the new switch never asks the server

N9K-3 has just been installed. The engineers use TACACS+ on every other switch. On N9K-3, only the local account works, with the message "Remote AAA servers unreachable; local authentication done." The facts:

```text
N9K-3# show running-config tacacs+
...
feature tacacs+
ip tacacs source-interface mgmt0
tacacs-server host 192.0.2.50 key 7 "..."
aaa group server tacacs+ TAC-GRP
    server 192.0.2.50
```

| Test | Result |
| --- | --- |
| `test aaa group TAC-GRP ana <password>` | Fails |
| `ping 192.0.2.50 vrf management` | 5 answers of 5 |
| `ping 192.0.2.50` | No route to the host |
| Log of the server | No line for N9K-3 |

1. The server didn't reject anybody: the account and the role of Ana aren't the cause.
2. The server has a path from `mgmt0`: the ping in the VRF management answers.
3. The server saw no request. With a wrong shared key, a request would have reached it.
4. The group has no `use-vrf`. So the switch looks for 192.0.2.50 in the VRF **default**, where it has no route.

```text
N9K-3(config)# aaa group server tacacs+ TAC-GRP
N9K-3(config-tacacs+)# use-vrf management
```

The source interface alone doesn't choose the VRF of the group. Test again with `test aaa group` before you close the local session.

<!-- section: nxos-aaa-symptoms | objectives: 5.3.2 -->
## AAA and role symptoms on NX-OS

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| The server logs a request it can't read, or an unknown client | Log of the server | Different shared key, or requests from another address | Same key (the key of a server replaces the global one); `ip tacacs source-interface` |
| One dead server slows each login | Dead time is 0 | With 0, a silent server is never marked dead | Set a dead time |
| A server is marked dead, then alive, again and again | Its test user gets no answer | The server must always answer the test request | Correct the test account |
| Anybody can log in when the servers are down | `group TAC-GRP none` | `none` means no authentication | Replace it with `local` |
| Every SSH login is refused for a few minutes | `system login block-for` | Quiet mode after too many failures; ACLs aren't exempt | `system login quiet-mode access-class` for the administrators |
| One user stays refused | `show aaa local user blocked` | `aaa authentication rejected` | `clear aaa local user blocked` |
| Nobody can log in when the servers are down, console included | `no aaa authentication login default fallback error local` | Fallback disabled; the switch warns "Disabling fallback can lock your switch" | Keep the fallback for the default login or the console |
| The console asks for a TACACS+ account | The default method was changed without `local` | It replaces the console method too | `aaa authentication login console local` |
| Login succeeds, configuration refused | `show user-account`: network-operator | The server returned no role; the default role is given | `shell:roles="network-admin"` on the server |
| The same user is refused at login | `no aaa user default-role` | No role returned, and no default role allowed | Same fix on the server |
| The server returns `network-admin`, the user has fewer rights | A local account has the same name | The **local** roles apply | Delete the local account |
| The new role has no effect | The session is older than the change | Attributes are read at login | Log out, log in |
| The rules of a role are ignored | `aaa authorization commands default` is configured | Command authorization disables RBAC, default roles included | Correct the command set on the server |
| Every command is refused, servers down | Command authorization without `local` | Nothing answers the authorization | Add `local` as the last method |
| Command authorization works by SSH, not on the console | Method `default` only | Disabled on the console by default | Configure the `console` method |

**Reading a role.** Rules are applied in **descending** order: rule 10 before rule 5. A new rule with a high number can hide an old one. A user with two roles gets the more generous result: a permit in one role beats a deny in the other. So a restriction placed in a second role restricts nothing.

The rules decide *which commands*, three policies decide *where*: `interface policy`, `vlan policy` and `vrf policy`. All permit everything by default. After `interface policy deny`, only the permitted interfaces remain.

> **Exam trap.** `network-operator` can't run `show running-config`. For a read-only user, this refusal is normal.

**Test the authorization** without the user: `test aaa authorization command-type commands user ana command reload`. It uses the default method, never the console method.

<!-- section: apic-authentication | objectives: 5.4.1 -->
## APIC: which login domain, which answer?

**Normal state.** The user chooses a **login domain**, or gets the default one. The domain points to a realm (local, TACACS+, RADIUS, LDAP…) and its providers. The server accepts the password **and** returns the rights in an AV pair. The APIC creates a remote user with these rights.

The log `/var/log/dme/log/nginx.bin.log` on the APIC shows each step ([Cisco tech note](https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/225717-troubleshoot-remote-access-problems-in.html)):

| Evidence | Meaning | Fix |
| --- | --- | --- |
| Faults `F1773` (TACACS+), `F1775` (RADIUS), `F1777` (LDAP) | The provider isn't reachable | Management EPG, contract, address, port |
| Faults `F1774`, `F1776`, `F1778` | The provider is there, authentication fails | Shared secret, bind account |
| `User ana was denied during AAA authentication` | Wrong realm or wrong password | Login domain, account |
| `… FAILED - error message is Invalid shell:domains string` | The password was accepted, the AV pair can't be read | Syntax of the AV pair |
| `Injection of remote user ana was completed` | Authentication **and** AV pair are good | Look at the domain and the role |
| `non admin logins on switch are denied` | SSH to a leaf or spine needs an admin | Connect to the APIC, or give the role |

With RADIUS (UDP), a wrong shared secret looks like a server that is down: the request is dropped in silence.

> **Exam trap.** The APIC doesn't try the local users by itself when the remote servers are down. The local `admin` enters `apic#fallback\\admin` or `apic:fallback\\admin`, depending on the version: the hidden **fallback** domain always uses the local database.

<!-- section: av-pair-case | objectives: 5.4.1 -->
## Worked case: accepted by the server, refused by the APIC

After a change on the TACACS+ server, all the engineers of the group `rad-team` are refused. The network team logs in normally. The server shows "passed" for each attempt. On the APIC:

```text
Injection of remote user ana data FAILED - error message is Invalid shell:domains string
```

| Group | Value of `cisco-av-pair` | Result |
| --- | --- | --- |
| `net-team` | `shell:domains=all/admin/` | Login, full rights |
| `rad-team` | `shell:domains=radiology/tenant-admin` | Refused |

1. The server, the secret and the passwords are right: the server accepts them.
2. The format is `domain/writeRoles/readRoles`. Both slashes are mandatory, even if the last part is empty. The value of `rad-team` has one.

The right value is `shell:domains=radiology/tenant-admin/`. Several roles are separated by `|`, several domains by a comma. The string is case-sensitive. If the server returns several matching AV pairs, the APIC takes the **first** one.

The **remote user login policy** is **No Login** by default. With **Assign Default Role**, the same error would have given a login with minimal read rights.

> **Exam trap.** `shell:domains` is for the APIC, `shell:roles` for NX-OS. A server profile copied from a Nexus switch gives no right on the APIC.

<!-- section: security-domain-case | objectives: 5.4.1 -->
## Worked case: one tenant out of two

Ana can now log in. She administers the tenant `RAD-PROD`, but she doesn't see `RAD-TEST`, created this morning by the network team.

| Object | Security domain |
| --- | --- |
| Remote user `ana` | `radiology`, role `tenant-admin`, write |
| Tenant `RAD-PROD` | `radiology` |
| Tenant `RAD-TEST` | none |

- The AV pair and the role are right: they work in `RAD-PROD`.
- The difference is the tag: `RAD-TEST` has no security domain that Ana has.

Add the security domain `radiology` to the tenant `RAD-TEST`. The domain `all` in the AV pair would also solve the symptom, and would open the whole fabric.

The APIC hides what the user may not read: a read gives the error "DN/Class Not Found", as if the object didn't exist. In `access.log`, a 401 for `aaaLogin` is a denied login, not a missing right.

> **Exam tip.** "Not found" for one user and visible for another isn't a deleted object. Compare the security domains.

<!-- section: apic-rbac-symptoms | objectives: 5.4.1 -->
## Role mapping symptoms on the APIC

| Symptom | Cause | Fix |
| --- | --- | --- |
| A new local user logs in and sees no tenant | A role without a security domain gives no access | Add the domain, then the role in it |
| Sees everything, changes nothing | The role is in the read part (`all//admin`), or its privilege type is Read | Move it to the write part |
| A tenant administrator can't use an object of `common` | No right in the domain `common` | `common//read-all` in addition |
| Can't attach an EPG to a physical domain | This domain isn't tagged | Tag the physical or VMM domain too, or write an RBAC rule for its DN |
| Must reach **one** object in another tenant | A tag covers a whole tenant, never one object in it | RBAC rule for this object |
| Must configure the ports of one leaf only | Tenants and nodes are separate | RBAC **node rule** for this leaf. Not for a spine; one security domain per node; policies only |
| An object given by an RBAC rule can't be found step by step in the CLI | The parents aren't readable | Go directly to its DN |
| The role `ops` can't create a monitoring policy | It only views them | Another role |
| Two teams with the same roles can't see each other's objects | Their domains are **restricted** | Normal: this is the purpose of the option |

To see the rights that the APIC really gave, read the last sessions and the roles of the user:

```text
apic1# moquery -c aaaSessionLR -x 'order-by=aaaSessionLR.created|desc' -x page-size=5
apic1# moquery -c aaaUserRole -x 'query-target-filter=wcard(aaaUserRole.dn,"user-ana")'
```

`readPriv` in the second answer means that the role only reads.

<!-- section: key-points -->
## Key points

- Reject: no fallback. Unreachable: fallback to local on NX-OS. On the APIC, name the `fallback` domain yourself.
- A server that sees no request: look at the VRF, the source and the path.
- network-operator after a remote login: the server returned no role.
- Several matching AV pairs: the APIC takes the first.
- NX-OS rules run from the highest number down; a permit in any role wins; command authorization replaces roles.
- `shell:domains=domain/write/read`, with both slashes and the exact case.
- No valid AV pair: refused with No Login, minimal read rights with Assign Default Role.
- APIC rights are a role **and** a security domain, on an object with the same tag.
