Three questions sort almost every compute security ticket. Is the user authenticated? Do they have the right role, on the right organization? Which key locked the drive? This chapter covers Cisco UCS Manager 6.0 and Intersight Managed Mode (IMM). Find out first which of the two manages the domain. AAA on NX-OS and ACI is in chapter 53, the connection to Intersight in chapter 52.

<!-- section: ucsm-aaa-evidence | objectives: 5.5.1 -->
## UCS Manager: authentication or authorization?

A provider (LDAP, RADIUS or TACACS+) authenticates a remote user. The answer, or an LDAP group map, then gives one or more **roles** (what the user may do) and **locales** (in which organizations):

| Observation | Layer | Next check |
| --- | --- | --- |
| No remote user can log in | Connection to the provider | From `connect local`: `ping`, then `telnet` to the server's port; DNS |
| One user is refused, others work | Account, or no role | `test aaa group ldap <user> <password>` from `connect nxos` |
| The user logs in, everything is read-only | No role was found | Group map, or the role attribute |
| The user can write, but not in one organization | Locale | Organizations in the locale |
| The user writes in **every** organization | No locale, or a locale without organizations | Give a locale with the right organizations |

For a user without a role, the **Role Policy for Remote Users** decides: read-only access with **Assign Default Role** (the default), a refused login with **No Login**, even with the right password.

> **Exam trap.** A read-only session proves that authentication works: the server was reached and the password accepted. Look for the role.

<!-- section: ldap-case | objectives: 5.5.1 -->
## Worked case: the new engineer who can only read

UCS Manager uses Active Directory. The senior engineers have full access. A new engineer logs in with the right password, but can't change anything. The facts:

| Item | Value |
| --- | --- |
| Role Policy for Remote Users | Assign Default Role |
| Group Authorization | Enable |
| Group Recursion | Non Recursive |
| LDAP group map | `CN=ucs-admins,OU=Groups,DC=example,DC=com`, role admin |
| Senior engineers | Direct members of `ucs-admins` |
| New engineer | Member of `dc-team`, which is itself a member of `ucs-admins` |

1. The login succeeds, so the provider, the password and the bind are good.
2. The senior engineers get their role from the same map: its DN is right.
3. Only the path differs: the new engineer reaches `ucs-admins` through another group. With **Non Recursive**, UCS Manager searches only the groups that the user belongs to directly.

UCS Manager finds no role and applies the default: read-only. The fix is **Recursive**, or a map for `dc-team`. Nested groups are supported with Active Directory only.

The engineer must then log in again.

<!-- section: ucsm-aaa-symptoms | objectives: 5.5.1 -->
## UCS Manager AAA and RBAC symptoms

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| `Can't contact LDAP server` in the test | Ping or telnet fails from the fabric interconnect | Network path or DNS | Repair the path |
| Everybody is refused, months after the setup | The server refuses the bind account | Its password has expired | Password that never expires |
| Some users aren't found | **Filter** of the provider | The search is limited to it | Correct the filter |
| No role from the *primary* group | Active Directory | Not read by default | **Use Primary Group** |
| LDAP works, LDAP with SSL doesn't | Provider entered by IP address, or port changed to 636 | UCS Manager uses STARTTLS on port 389, and the name must match the certificate | Use the hostname and port 389; check the trusted point |
| The GUI login works, SSH doesn't | The user types `example\ana` | SSH needs the prefix `ucs-`, and the domain is case-sensitive | `ucs-example\ana` |
| Requests from one fabric interconnect are rejected | The AAA server knows only the virtual IP address | Requests come from the management address of each fabric interconnect | Declare both addresses on the server |
| Everybody lost the role after a change in the directory | The group was renamed; the map has the old DN | Maps aren't updated with the directory | Correct the DN: it must match exactly |
| A remote user has unexpected rights | A local account has the same name | The local roles replace the remote ones | Rename or delete the local account |
| Changing an LDAP provider fails | An authentication domain uses it | Not allowed while in use | Set the domain to local first |
| A Storage Administrator can't edit one organization | Its locale doesn't contain it | The role is right, the scope isn't | Add the organization to the locale |
| A new role is accepted and has no effect, with a fault | More than 48 roles in the domain | The roles after the first 48 are inactive | Delete unused roles |

**Role and locale together.** The role is always necessary. A locale **restricts** it to some organizations: a user without a locale, or with an empty one, has the privileges of the role in all of them. Privileges of several roles add up. A locale with a parent organization includes those below it. A user with the role `admin` or `aaa` can't have a locale.

**Locked out.** If the default authentication points to servers that nobody can reach, Cisco's [LDAP note](https://www.cisco.com/c/en/us/support/docs/servers-unified-computing/ucs-infrastructure-ucs-manager-software/200092-UCSM-LDAP-Troubleshooting-guide.html) first disconnects the management cable of the primary fabric interconnect (the servers' traffic isn't affected). Then, on its console: `scope security`, `set authentication console local`, `set authentication default local`, `commit-buffer`. Reconnect the cable afterwards.

<!-- section: intersight-rbac | objectives: 5.5.1 -->
## Intersight: role, organization and resource group

Intersight has no locale. Its equivalent is a chain with three links: a **role** gives privileges on **organizations**, an organization contains policies and profiles, and **resource groups** give it the servers. Policies follow the organization, hardware follows the resource group.

**Worked case.** An engineer has the role Server Administrator on the organization `Prod`. They create a server profile in `Prod`, with policies that the organization `Common` shares. At the assignment step, the list of servers is empty. The free server is in the resource group `RG-Rack7`, linked to the organization `Lab` only.

- The role and the sharing work: the engineer creates the profile and sees the policies of `Common`. Sharing never covers servers.
- `Prod` has no link to a resource group that contains the server: link `RG-Rack7` to `Prod`.

| Symptom (IMM) | Cause | Fix |
| --- | --- | --- |
| A Server Administrator can't claim a target | The role doesn't include it | Device Technician, Device Administrator or Account Administrator |
| A Server Administrator can't upgrade a fabric interconnect | That belongs to UCS Domain Administrator, who can't upgrade servers | Add the privilege |
| A User Access Administrator can't create an organization | Only an Account Administrator creates organizations and resource groups | Ask one |
| A user sees every server of the account | The role uses the default organization, which receives all targets | A dedicated organization, and a resource group with **Custom** membership |
| A domain profile can't be assigned | The servers of the domain aren't in one resource group linked to its organization | Group them and link the group |
| An organization can't be deleted | A role, policy, profile, pool or sharing rule still uses it. A linked resource group doesn't prevent it | Remove the use first |
| A resource group can't be deleted; or an organization that has one can't be shared | They are linked | Remove the link |
| The role of a user can't be changed | The user has an API key | Delete the key, change the role, create a new key |

<!-- section: key-states | objectives: 5.5.2 -->
## Key management: what the drive says

A self-encrypting drive encrypts in hardware, and a **security key** locks it: a stolen or moved drive is unreadable without the key. The key is typed by you (local or manual key) or kept by a **KMIP** server (remote key). The Drive Security policy (IMM) or the security policy of the storage profile (UCS Manager) sets the method. Read the controller first, then the drive:

| UCS Manager | IMM | Meaning |
| --- | --- | --- |
| Security Capable | `DriveSecurityCapable` | Supported, not configured |
| Security Enable | `DriveSecurityEnabled, Local` or `DriveSecurityEnabled, Remote` | A key is in place; IMM also shows who holds it |
| (no flag) | Unlocked | Normal: encrypted and readable |
| Locked | Locked | The key of the drive isn't the key of the controller |
| Foreign Secured | Foreign Secured, after an unlock | The drive is open, but its configuration comes from another server |

> **Exam trap.** In IMM, **Unlocked** is the healthy state of a secured drive. It doesn't mean that the data is in clear text; that state is **Unencrypted**.

<!-- section: locked-drive-case | objectives: 5.5.2 -->
## Worked case: two drives moved to another server

In an IMM domain, server 3 breaks down. An engineer moves its two data drives to server 5, which has its own Drive Security policy with a manual key. The operating system of server 5 can't read them.

| Object on server 5 | Finding |
| --- | --- |
| Storage controller | `DriveSecurityEnabled, Local` |
| Drives 1 and 2 (own drives) | JBOD, **Unlocked** |
| Drives 5 and 6 (moved) | JBOD, **Locked** |

The local drives are unlocked, so the policy of server 5 is correctly deployed. The flag says `Local`: no KMIP server is involved. The two moved drives still carry the key of **server 3**.

1. On the controller, choose **Unlock Disks** and enter the passphrase of server 3, not that of server 5.
2. The status becomes **Foreign Secured**.
3. **Import** the foreign configuration to keep the data. **Clearing** it frees the drives and gives up the data.

In UCS Manager, the actions are **Unlock Disk** (local key) and **Unlock For Remote** (KMIP). Import before you unlock another set of drives: otherwise the first set locks again.

If nobody knows the passphrase of server 3, the data is lost: neither tool can recover a manual key.

<!-- section: key-symptoms | objectives: 5.5.2 -->
## Key management symptoms

| Symptom | Mode | Cause | Fix |
| --- | --- | --- | --- |
| Profile deployment fails after a key change | IMM | The current passphrase in the policy isn't the one on the server | Correct it, deploy again |
| Association completes **without error**, but LUNs are inoperable and drives locked | UCS Manager | Wrong credentials | Correct key for the locked drives; a **secure erase** of the foreign configuration frees them, without the data |
| Drives of a former server stay locked at the first association | UCS Manager | The profile also contains LUNs | First association with the security only, then the LUNs |
| Security is still enabled after a scrub | UCS Manager | Normal | **Disable Security**, on the disks first, without secure virtual drives |
| A JBOD drive isn't secured | IMM | Its slot isn't in **Secure JBOD Disk Slot** | Add the slot, deploy |
| New KMIP login saved, nothing changes | UCS Manager | A change of login details alone triggers nothing | Change another property too, or associate again |
| KMIP works by IP address, not by hostname | IMM | Hostnames need in-band management in the IMC Access policy, and DNS in its IP pool | Add both |
| **Set KMIP Client Certificate** fails | IMM | Certificate expired, key that doesn't match, or wrong bundle password | New certificate, or the right password |
| HTTPS certificate of the default key ring has expired, or the cluster name changed | UCS Manager | It isn't renewed automatically; alarms come 30 and 15 days before the expiry (from 6.0(3)) | CLI: `scope keyring default`, `set regenerate yes`, `commit-buffer` |

**Two certificates, two places.** In IMM, the KMIP server's **root CA** certificate goes in the Drive Security policy. The server's own **client** certificate and private key are set by a server action.

On a standalone rack server, Cisco IMC tests the KMIP path itself:

```text
C220-1# scope kmip
C220-1 /kmip # show kmip-server
Server number  Server domain name or IP address  Port  Timeout
1              10.10.20.40                       5696  5
C220-1 /kmip # show kmip-client-certificate
    KMIP Client Certificate Available: 1
C220-1 /kmip # scope kmip-server 1
C220-1 /kmip/kmip-server # test-connectivity
Result of test-connectivity: query on kmip-server run successfully!
```

If the test fails, check in this order: ping, port 5696, then the three files (client certificate, private key, root CA certificate).

<!-- section: key-points -->
## Key points

- Read-only after a successful login: authentication works, the role is missing.
- UCS Manager: a role gives rights, a locale restricts them; no locale, no restriction. Intersight: role, organization and resource group.
- Role changes in UCS Manager wait for the next login: they don't affect an open session.
- Locked means "another key". Unlock with the key of the **original** server, then import or clear.
- In UCS Manager, a wrong key can end without any error: check the drives.
