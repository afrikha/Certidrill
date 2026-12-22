Every request to the APIC, from the GUI or the REST API, is made by a user who has been authenticated and whose rights are checked object by object. This chapter explains how a login domain selects the authentication method, how to add TACACS+, RADIUS or LDAP servers without locking yourself out, and how roles and security domains together decide what a user can see and change.

<!-- section: aaa-model | objectives: 5.4.1 -->
## Who are you, what may you do, and where

Access to an ACI fabric is the answer to three questions:

| Question | ACI object | Example |
| --- | --- | --- |
| Who authenticates the user? | **Login domain** (realm + servers) | `TACACS-DC`, with two TACACS+ servers |
| **What** may the user do? | **Role**: a set of privileges, granted as read or write | `tenant-admin`, write |
| **Where** may the user do it? | **Security domain**: a tag on a subtree of the management information tree | `radiology`, set on tenant `Radiology` |

The third question is the one that candidates forget. Creating a user and giving a role is not enough: the role is always assigned **inside a security domain**, and it applies only to the objects that carry this tag.

The settings are grouped in three places:

- **Admin > AAA > Authentication**: default and console authentication, login domains, providers, LDAP group maps.
- **Admin > AAA > Security**: roles, security domains, RBAC rules, lockout, certificates.
- **Admin > AAA > Users**: local users and remote users.

<!-- section: login-domains | objectives: 5.4.1 -->
## Login domains and the fallback domain

A **login domain** (`aaaLoginDomain`) links a name to a **realm**: Local, LDAP, RADIUS, TACACS+, RSA, SAML, OAuth 2 or DUO. For the server-based realms it contains an ordered list of **providers**, the servers themselves.

The user chooses the domain at login, in the drop-down list of the GUI or in the user name: `apic:TACACS-DC\jdoe` for the REST API and the GUI, `apic#TACACS-DC\\jdoe` for the CLI. Without a domain, the **default authentication** applies.

Three settings use login domains, and they are independent:

| Setting | Applies to |
| --- | --- |
| Default authentication | Logins that name no domain (GUI, REST, SSH) |
| Console authentication | The console ports |
| **fallback** login domain | Always the **local** user database |

The `fallback` domain exists from the start and is hidden from the normal choice. It is the way back in when the default authentication points to servers that do not answer:

```text
apic#fallback\\admin
```

If the default method is remote and its servers are unreachable, the APIC does **not** try the local database by itself, unless this was configured. You must name the fallback domain. Do not change this domain, and keep the password of a local administrator in a safe place.

> **Exam trap.** All TACACS+ servers are down and `admin` with the correct local password is refused. The account is not broken: without a domain, the password was sent to the default (remote) method. Log in through the `fallback` domain.

When all controllers of the cluster but one are lost, remote authentication is disabled on the survivor: only a local administrator can log in.

<!-- section: remote-auth | objectives: 5.4.1 -->
## Adding remote authentication

| Realm | Default port | Points to know |
| --- | --- | --- |
| TACACS+ | TCP 49 | Separates authentication, authorization and accounting; encrypts the whole payload |
| RADIUS | UDP 1812 | Encrypts only the password; 5-second timeout by default |
| LDAP | TCP 389 (636 for LDAPS) | Bind DN, base DN, filter; rights from an attribute or from an **LDAP group map** |
| SAML, OAuth 2 | HTTPS | Single sign-on through an identity provider, one provider per domain |

RADIUS and TACACS+ providers use PAP, CHAP or MS-CHAP and a shared secret. Each provider also has a **Reachability EPG**: the in-band or out-of-band management EPG through which the server is reached. On the APIC itself, the **connectivity preference** takes precedence over this selection, so check both. A wrong path looks exactly like a dead server.

Work in this order:

1. On the server, declare the APICs **and the switches** as clients, and prepare the attribute that carries the rights (next section).
2. Create the **providers** under **Admin > AAA > Authentication > Providers**: address, key, port, protocol, reachability EPG.
3. Create the **login domain** with its realm and the ordered providers.
4. **Test** the login domain by selecting it at login, in a second browser session.
5. Only then change the **default authentication** to it.

The same objects in REST, posted to `uni/userext`. A provider group carries the name of the login domain:

```json
{
  "aaaUserEp": {
    "attributes": { "dn": "uni/userext" },
    "children": [
      { "aaaTacacsPlusEp": {
          "attributes": { "rn": "tacacsext" },
          "children": [
            { "aaaTacacsPlusProvider": {
                "attributes": { "name": "192.0.2.21", "key": "REPLACE_ME", "port": "49", "authProtocol": "pap" },
                "children": [
                  { "aaaRsSecProvToEpg": { "attributes": { "tDn": "uni/tn-mgmt/mgmtp-default/oob-default" } } }
                ] } },
            { "aaaTacacsPlusProviderGroup": {
                "attributes": { "name": "TACACS-DC" },
                "children": [
                  { "aaaProviderRef": { "attributes": { "name": "192.0.2.21", "order": "1" } } }
                ] } }
          ] } },
      { "aaaLoginDomain": {
          "attributes": { "name": "TACACS-DC" },
          "children": [
            { "aaaDomainAuth": { "attributes": { "realm": "tacacs", "providerGroup": "TACACS-DC" } } }
          ] } }
    ]
  }
}
```

> **Exam tip.** "Users must keep using the local database unless they choose the domain" means: create the login domain, leave the default authentication on local. "All users authenticate on TACACS+ without selecting anything" means: change the default authentication.

<!-- section: av-pair | objectives: 5.4.1 -->
## Authorization of remote users: the AV pair

A remote user has no account on the APIC, so the server must send the rights with its answer, in the **`shell:domains`** attribute-value pair:

```text
shell:domains=securityDomain/writeRole1|writeRole2/readRole1|readRole2
```

Each entry has three parts separated by slashes: the security domain, the **write** roles, the **read** roles. A vertical bar separates several roles, a comma separates several domains. Keep both slashes even when one list is empty. Values are case-sensitive.

| AV pair | Result |
| --- | --- |
| `shell:domains=all/admin/` | Full administrator of the fabric |
| `shell:domains=all//admin` | Reads everything, changes nothing |
| `shell:domains=radiology/tenant-admin/` | Administers what is tagged `radiology` |
| `shell:domains=radiology/tenant-admin/,common//read-all` | The same, plus read access to tenant common |

A write role includes read access at the same level. A UNIX user ID between 16000 and 23999 can follow in parentheses; without it, the APIC allocates one.

With LDAP, there are two ways: the same string in a user attribute, or a **group map**, whose rules associate the DN of a directory group with a security domain and roles. The group map avoids any change to the user objects of the directory.

What happens to an authenticated user without a valid AV pair depends on the **remote user login policy**:

- **No Login** (default): the login is refused.
- **Assign Default Role**: the user enters with minimal, read-only rights.

> **Exam trap.** The TACACS+ log shows "authentication passed" but the APIC refuses the user. The password is right; the **authorization** is missing. Check the `shell:domains` string: absent, wrong case, missing slash, or a security domain that does not exist on the APIC.

<!-- section: roles | objectives: 5.4.1 -->
## Roles and privileges

A **privilege** gives access to one function, for example `tenant-security` for contracts. A **role** collects privileges. The predefined roles cover most needs, and you can create custom ones.

| Role | Scope |
| --- | --- |
| `admin` | All privileges |
| `aaa` | Authentication, users, import and export policies |
| `access-admin` | Access policies (interfaces, AAEP, VLAN pools) |
| `fabric-admin` | Fabric policies |
| `tenant-admin` | Everything in a tenant |
| `tenant-ext-admin` | External connectivity of a tenant |
| `nw-svc-admin` | Layer 4 to Layer 7 services: insertion and orchestration |
| `vmm-admin` | Virtual machine manager integration |
| `ops` | Monitoring and troubleshooting |
| `read-all` | Reads all, writes nothing |

When a user receives a role in a security domain, you choose the **privilege type**, Read or Write. The same role `tenant-admin` can therefore serve the administrator and the auditor of a tenant.

<!-- section: security-domains | objectives: 5.4.1 -->
## Security domains

A **security domain** (`aaaDomain`) is attached to a subtree: a tenant, a VMM domain, a physical domain, an L3 domain. The **tenant is the smallest unit** for tenant policy: you cannot tag one application profile or one EPG. Three security domains exist from the start:

- **all**: the whole management information tree. Give it to fabric administrators only.
- **common**: tenant common.
- **mgmt**: tenant mgmt.

Example: a regional hospital wants the radiology team to manage its own tenant.

1. Create the security domain `radiology` under **Admin > AAA > Security > Security Domains**.
2. Associate it with tenant `Radiology`, and with the VMM domain that the team uses.
3. Create the user, or the AV pair, with domain `radiology`, role `tenant-admin`, privilege type Write.
4. Add domain `common` with role `read-all`, Read, so that the shared filters and contracts are visible.

For a local user, the REST structure shows the nesting: roles are children of the domain, which is a child of the user.

```json
{
  "aaaUser": {
    "attributes": { "name": "rad-ops" },
    "children": [
      { "aaaUserDomain": {
          "attributes": { "name": "radiology" },
          "children": [
            { "aaaUserRole": { "attributes": { "name": "tenant-admin", "privType": "writePriv" } } }
          ] } }
    ]
  }
}
```

This team can create bridge domains and EPGs, but it has no right to the infra tree: the VLAN pools, AAEPs and interface policy groups remain with the fabric team, unless you grant them.

**Finer control** exists for three cases:

| Requirement | Tool |
| --- | --- |
| Two groups of administrators must not see each other's policies | **Restricted** security domain |
| One object of another domain must be shared | **RBAC rule**: DN of the object + security domain; children are included |
| A tenant team must configure the ports of its own leaf | **Node rule**: assigns a leaf to one security domain |

A node rule accepts leaf switches only, and a leaf belongs to one domain at most. The user also needs the `admin` role (Write) in the domain of the node and `port-mgmt` (Write) in domain `all`.

> **Exam trap.** A user has role `tenant-admin` but sees no tenant. The role is not the problem: the tenant does not carry the security domain in which the role was given. Associate the tenant with the domain; do not give the user domain `all`.

<!-- section: local-users-audit | objectives: 5.4.1 -->
## Local users, lockout and accounting

- The **admin** account cannot be deleted, and a user name cannot be changed after creation.
- Passwords have 8 to 64 characters and at least three character types when the strength check is on.
- A local user can have an expiration date, a one-time password, an SSH key and an X.509 certificate. The certificate allows **signature-based** REST calls: each request is signed, so automation needs no password and no login session.
- **Lockout** after failed logins is off by default (**Security Default Settings**). When enabled, the default is 5 failures in 5 minutes. It covers local and remote users on all controllers and switches. An unreachable server does not count as a failure.

Accounting needs no setup on the APIC: login sessions are recorded as `aaaSessionLR` objects, and changes as `aaaModLR`, the **audit log**, which shows who changed which object and when. Export it with syslog to keep a copy outside the fabric.

| Symptom | Look at |
| --- | --- |
| Remote logins fail, local ones work | Reachability EPG and APIC connectivity preference, key, protocol, state of the servers |
| Server accepts, APIC refuses | AV pair, remote user login policy |
| Login works, tenant invisible | Security domain on the tenant |
| Object visible, change refused | Privilege type Read, or a role without the privilege |
| Correct password refused after several attempts | Lockout, account status or expiration |

<!-- section: key-points -->
## Key points

- Login domain = who authenticates; role = what; security domain = where. A user needs a role **in** a security domain.
- Provider, then login domain, then AV pair, then test, and only then default authentication.
- The `fallback` domain always uses local users: `apic#fallback\\admin`.
- `shell:domains=domain/writeRoles/readRoles`; `all/admin/` is full access, `all//admin` is read-only access.
- No valid AV pair means no login by default.
- Security domains tag a subtree, never less than a tenant; `all`, `common` and `mgmt` are predefined.
- Restricted domains hide, RBAC rules share one object, node rules delegate a leaf.

Sources: Security Configuration Guide 6.2(x): [User access, authorization and accounting](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-62x/access-authentication-and-accounting-62x/user-access-authorization-and-accounting.html), [Access rights workflow dependencies](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-62x/access-authentication-and-accounting-62x/access-rights-workflow-dependencies.html), [Accounting](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-62x/access-authentication-and-accounting-62x/accounting.html), [Login domains](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-62x/tacacs-radius-ldap-62x/login-domains.html), [AV pair on the external authentication server](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-62x/tacacs-radius-ldap-62x/av-pair-on-external-authentication-server.html), [Restrict access by domains](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-62x/restricting-access-using-security-domains-and-node-rules-62x/restrict-access-by-domains.html), [Assign a node to a domain](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-62x/restricting-access-using-security-domains-and-node-rules-62x/assign-a-node-to-a-domain.html); [Troubleshoot ACI in-band and out-of-band management](https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/218028-troubleshoot-aci-management-and-core-ser.html).
