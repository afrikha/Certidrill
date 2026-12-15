Every data center platform answers the same three questions: who are you (authentication), what may you do (authorization) and what did you do (accounting). Each one also limits administrators to part of the system through role-based access control (RBAC). The building blocks change from one platform to the next: rules and interface or VLAN policies on NX-OS, security domains on APIC, locales and organizations on UCS Manager, and VSAN policies on MDS. This chapter covers objectives 5.1.1 (network AAA and RBAC), 5.2.1 (compute AAA and RBAC) and 5.3.1 (storage AAA and RBAC). It uses the Nexus 9000 NX-OS 10.6(x) Security Configuration Guide, the APIC 6.2(x) Security Configuration Guide, the UCS Manager 4.3 Administration Management Guide and the MDS 9000 NX-OS 9.x Security Configuration Guide. Examples use `N9K-1`, `MDS1` and fabric interconnect `FI-A`.

<!-- section: nxos-aaa | objectives: 5.1.1, 5.3.1 -->
## AAA on NX-OS: servers, methods and fallback

NX-OS on Nexus 9000 and MDS 9000 share the same AAA model. Method lists name server groups, local authentication or none, for console logins and for default (SSH and Telnet) logins separately.

| | TACACS+ | RADIUS |
| --- | --- | --- |
| Transport | TCP 49 | UDP 1812 (authentication), 1813 (accounting) |
| Encryption | Whole payload | Password only |
| AAA functions | Independent facilities; roles come in a separate authorization request | Roles come in the authentication reply (`cisco-av-pair`) |
| Command authorization on the server | Supported (`aaa authorization commands`) | Not offered by the NX-OS guide |

```text
N9K-1(config)# feature tacacs+
N9K-1(config)# tacacs-server host 192.0.2.50 key 0 Ex4mpleKey
N9K-1(config)# aaa group server tacacs+ TAC-DC
N9K-1(config-tacacs+)# server 192.0.2.50
N9K-1(config-tacacs+)# use-vrf management
N9K-1(config-tacacs+)# exit
N9K-1(config)# ip tacacs source-interface mgmt 0
N9K-1(config)# aaa authentication login default group TAC-DC
N9K-1(config)# aaa accounting default group TAC-DC
```

| Setting | Default |
| --- | --- |
| Console and default authentication | Local |
| Accounting | Local, log of 250 KB |
| TACACS+ dead-time interval | 0 minutes (no dead-time); the guide writes the command both as `tacacs-server dead-time` and `tacacs-server deadtime`, with ranges starting at 0 or 1, up to 1440 minutes |
| `aaa user default-role` | Enabled: a remote user without a role gets the default role |
| Fallback to local | Enabled when **all servers are unreachable** |

The fallback rule is a favorite exam topic. With `aaa authentication login default group TAC-DC`, NX-OS uses the local database only if no server answers. A server that **rejects** the password ends the login, and the local database is not tried. With `group TAC-DC none`, an unreachable server means no authentication at all. `no aaa authentication login default fallback error local` removes the fallback and warns "WARNING!!! Disabling fallback can lock your switch". Cisco recommends keeping it on at least one of console or default.

Remote servers deliver roles in the Cisco vendor-specific attribute (vendor ID 9, `cisco-av-pair`), for example `shell:roles="network-admin"`. Write `shell:roles*` to make the attribute optional for devices that do not understand it. If a local user has the same name as a remote one, the local roles apply.

> **Exam trap.** `aaa authorization commands default group TAC-DC` sends every command to TACACS+ and **disables RBAC**, including the default roles. NX-OS prompts "Per command authorization will disable RBAC for all users. Proceed (y/n)?". Without `local` in the method list, commands fail when the servers are down.

<!-- section: nxos-rbac | objectives: 5.1.1 -->
## NX-OS roles and rules

A user gets one or more roles. A role contains numbered rules plus optional interface, VLAN and VRF policies.

| Role | Access |
| --- | --- |
| `network-admin` | Full read-write (`vdc-admin` is the same on the single-VDC Nexus 9000) |
| `network-operator` | Read-only, but cannot display the running or startup configuration |
| Custom role | Only what its rules permit |

```text
N9K-1(config)# role name NOC-L2
N9K-1(config-role)# rule 1 deny command clear users
N9K-1(config-role)# rule 2 deny read-write
N9K-1(config-role)# rule 3 permit read feature router-bgp
N9K-1(config-role)# vlan policy deny
N9K-1(config-role-vlan)# permit vlan 100-110
N9K-1(config-role-vlan)# exit
N9K-1(config-role)# interface policy deny
N9K-1(config-role-interface)# permit interface ethernet 1/1-24
N9K-1(config-role-interface)# exit
N9K-1(config-role)# exit
N9K-1(config)# username ops1 password Ex4mplePwd role NOC-L2
```

- Rules are applied in **descending order**: rule 3 before rule 2 before rule 1. When a permit and a deny match the same command, the higher-numbered rule wins. A partial match does not stop the evaluation: it continues until an exact match, and without one the most precise rule is chosen.
- A rule can match a command, read or read-write for everything, a feature, a feature group (such as the default `L3` group) or an SNMP OID.
- For a user with several roles, a permit in any role wins over a deny in another.
- The default interface, VLAN and VRF policies permit all. `vlan policy deny` restricts the role to the listed VLANs.
- Limits: 64 user roles, 256 rules per role, 64 roles per user, role names up to 16 characters. Check with `show role` and `show user-account`.

Local passwords are hashed with SHA-256 (type 5). Since 10.3(1)F, the stronger types 8 (PBKDF2) and 9 (scrypt) are also available. `password strength-check` is enabled by default.

<!-- section: apic-aaa-rbac | objectives: 5.1.1 -->
## APIC: security domains, roles and login domains

APIC RBAC combines three elements. A **role** groups privileges (such as `fabric-equipment`). A **privilege type** is read-only or write. A **security domain** tags the parts of the management information tree a user may see. The `all`, `common` and `mgmt` domains are pre-created. A tenant can be tagged with a security domain, but objects inside a tenant cannot.

| Element | Example |
| --- | --- |
| Role with all privileges | `admin`; the `admin` user cannot be deleted |
| Aggregate roles | `access-admin`, `fabric-admin`, `tenant-admin` group several narrower roles |
| Read-only role | `read-all` |
| Security domain | `all`, `common`, `mgmt`, or a custom domain tagging tenants or VMM domains |

> **Exam trap.** Assigning a role to an APIC user is not enough. The user also needs at least one **security domain**, or the user sees nothing. An unauthorized read returns "DN/Class Not Found", and an unauthorized write returns HTTP 401.

Since 6.0(1), these settings are under **Admin > AAA**, with Authentication (default settings, login domains, providers), Security (security domains, roles, RBAC rules) and Users (local, remote). **Login domains** select the realm: local, LDAP, RADIUS, TACACS+, RSA, SAML, DUO or OAuth 2. In the GUI, the user picks the domain from a drop-down list. In REST, the user name takes the form `apic:Domain\user`. If the providers of a login domain are unreachable, APIC does not fall back to local users unless configured to. The built-in **fallback** login domain always authenticates locally. The guide gives two strings: `APIC#fallback\\username` for the REST API, GUI and CLI, and `apic:fallback\\username` for the REST API and GUI only (not the CLI). Cisco warns not to change this login domain. Since 4.2(4), APIC can lock out an account after repeated failed logins, local or remote; only incorrect passwords count, not failures caused by an unreachable AAA server, and a lockout on one APIC applies to the whole cluster.

Remote servers return one AV pair for RADIUS, TACACS+ and LDAP alike:

```text
shell:domains=all//read-all
shell:domains=TenantA/tenant-admin/read-all,TenantB//read-all(16001)
```

The format is domain, slash, write roles, slash, read roles, with `|` between roles and a comma between domains. Both slashes are mandatory even when a field is empty. The value is case-sensitive, and the optional UNIX ID (recommended range 16000 to 23999) goes in parentheses.

<!-- section: ucs-aaa-rbac | objectives: 5.2.1 -->
## UCS Manager: roles, locales and authentication domains

On UCS Manager, a user writes to a resource only if a **role** grants the privilege **and** a **locale** covers the organization that owns it. A Server Profile Administrator whose locale contains only the Engineering organization cannot change service profiles in Finance. A user assigned to a parent organization also has access to all organizations below it.

| Default role | Read-write scope (read access to the rest) |
| --- | --- |
| Administrator | Everything; assigned to the `admin` account, which cannot be deleted |
| AAA Administrator | Users, roles and AAA configuration |
| Network Administrator | Fabric interconnect infrastructure and network security |
| Storage Administrator | Storage operations |
| Server Equipment Administrator | Physical server operations |
| Server Profile Administrator | Logical server operations (service profiles) |
| Server Security Administrator | Server security operations |
| Server Compute | Most of service profiles, but not vNICs or vHBAs |
| Facility Manager | Power management |
| Operations | System logs (including syslog servers) and faults |
| Read-Only | None |

- Every role includes read access, and **read-only** cannot be selected as a privilege. Roles are cumulative. A custom role can mix privileges, for example `server-equipment` plus `ext-san-config`.
- A UCS domain supports up to 48 local user accounts, 48 user roles and 48 locales. Roles and locales beyond 48 are accepted but inactive, with faults raised.
- A locale with **no organization** gives access to **all** organizations. Do not assign locales to users with `admin` or `aaa` privileges. Locales cannot be assigned to users holding `aaa`, `admin`, `fault` or `operations`.
- Reserved names that a custom role cannot use: `network-admin`, `network-operator`, `vdc-admin`, `vdc-operator`, `server-admin`.

Remote users authenticate through LDAP, RADIUS or TACACS+ **provider groups**: up to 16 groups of up to 8 providers each. If all providers are unreachable, UCS Manager falls back to the local database. Roles and locales come in the `cisco-av-pair` attribute, required for TACACS+ and optional for RADIUS (vendor ID 009, attribute 001):

```text
shell:roles="admin,aaa" shell:locales="L1,abc"
```

The **role policy for remote users** decides what happens when the server returns no role. With `assign-default-role`, the default, the user gets read-only access. With `no-login`, access is denied. **Authentication domains** (up to eight) pair a realm (local, RADIUS, TACACS+, LDAP) with a provider group. The user picks one at login, and the console has its own realm setting. They are set in **Admin > User Management > Authentication**.

> **Exam trap.** A locale restricts write access by organization, not by device type. To stop a storage administrator from touching network settings, change the role. To stop a server administrator from touching another tenant's servers, change the locale.

<!-- section: mds-rbac | objectives: 5.3.1 -->
## MDS 9000: roles restricted by VSAN

MDS uses the same AAA commands as Nexus, including local fallback when all servers are unreachable. Its default roles are `network-admin` (full read-write, except changing other users' profiles), `network-operator` (read-only, without a few privileged show commands) and `server-admin` (read-only plus upgrade). A custom role holds up to 16 rules that combine permit or deny, a command type (`config`, `clear`, `show`, `exec`, `debug`) and an optional feature. Only `network-admin` users can create roles.

The storage-specific tool is the **VSAN policy**. It defaults to `permit`: the role can act on every VSAN. Set it to `deny` and permit chosen VSANs to create a VSAN administrator:

```text
MDS1(config)# role name SAN-A-ADMIN
MDS1(config-role)# rule 1 permit config feature zone
MDS1(config-role)# vsan policy deny
MDS1(config-role-vsan)# permit vsan 10-30
MDS1(config-role-vsan)# no permit vsan 15-20
MDS1(config-role-vsan)# exit
MDS1(config-role)# exit
MDS1(config)# role commit
```

The role above may configure zoning only in VSANs 10 to 14 and 21 to 30. Users in a VSAN-restricted role cannot change E ports, only F or FL ports. The guide states that the VSAN policy needs the ENTERPRISE_PKG license. Role names, rules and VSAN policies are distributed through Cisco Fabric Services (CFS) when distribution is enabled with `role distribute` (disabled by default). The first change locks the fabric. `role commit` applies the pending database to all switches, and `role abort` discards it. `show role` displays `Vsan policy: permit (default)` for untouched roles.

> **Exam tip.** On MDS, the VSAN is the unit of delegation, like the organization on UCS and the security domain on APIC. A question about "an operator who may change zoning only for VSAN 20" calls for `vsan policy deny` plus `permit vsan 20` in a custom role.

<!-- section: key-points -->
## Key points

- TACACS+ uses TCP 49, encrypts the whole payload and separates the AAA functions. RADIUS uses UDP 1812 and 1813 and encrypts only the password.
- NX-OS falls back to local only when every server is unreachable, not after a rejection. `group ... none` means no authentication. Disabling fallback can lock you out.
- Command authorization through TACACS+ disables RBAC. Include `local` as a backup method.
- NX-OS rules apply from the highest number down. Across roles, permit wins. Interface, VLAN and VRF policies narrow a role.
- APIC access needs a role, a privilege type and a security domain. The AV pair is `shell:domains=domain/write-roles/read-roles`. The fallback login domain always reaches local users.
- UCS Manager: role (what) plus locale (which organizations). A locale without organizations covers all of them. The remote role policy is `assign-default-role` (read-only) or `no-login`.
- UCS limits: 48 local users, roles and locales; 16 provider groups of 8 providers; 8 authentication domains.
- MDS: the VSAN policy defaults to permit. `vsan policy deny` plus `permit vsan` creates VSAN administrators, and CFS distributes roles with `role commit`.
