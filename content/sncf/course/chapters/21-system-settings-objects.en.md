Two parts of the Secure Firewall Management Center come before any policy. The **system configuration** controls the manager itself: who can reach it, how long sessions last, how many events it keeps, where audit records go. **Object management** holds the named values (networks, ports, zones) that every policy reuses. Exam questions rarely ask where a menu is. They ask which setting produces a result, what its default is, and what happens after the change. Facts follow the 10.x guides.

<!-- section: system-vs-device | objectives: 2.1.1 -->
## System configuration, platform settings, health policy

Three similar names cause most wrong answers:

| Configuration | Applies to | Takes effect |
| --- | --- | --- |
| **System configuration** | The Management Center only | When you save (some changes restart a service or the manager) |
| **Platform settings policy** | Threat Defense devices: their SSH access, NTP, syslog, SNMP, banner | After a **deployment** |
| **Health policy** | Health monitoring of the manager and the devices | When applied (deployed) to the appliances; a registered device gets the default health policy |

A second consequence of this separation: a user account created on the Management Center does not exist on the devices.

> **Exam trap.** An NTP server set in the system configuration changes the clock of the manager. The firewalls get their time source from the platform settings policy, which must be deployed. Different clocks give events with misleading times and can break features that compare time.

<!-- section: access-sessions | objectives: 2.1.1 -->
## Access to the manager

| Setting | Default | What to know |
| --- | --- | --- |
| **Access list** | TCP 443 (HTTPS) and 22 (SSH) open to **any** address | Limits which addresses reach the manager. SNMP (161) is closed: enable SNMP in the system configuration, then add it to the list. If you delete the entry that covers your own address, you lose access when you save |
| **Session timeout** | Browser: 60 minutes; CLI: 0 (never) | Maximum 1440 minutes for each. Users with the Administrator role cannot be exempted |
| **HTTPS certificate** | Self-generated server certificate | Import one signed by your own authority to remove browser warnings; you can also require **client certificates**, signed by the same CA as the server certificate. If your browser has no valid one when you save, you lose web access |
| **Login banner** | None | Text shown before login |
| **REST API preferences** | Enabled | Clear it if no tool uses the API |
| **User configuration** | No limit on password reuse or on concurrent sessions, no timed lockout | Set limits here to harden the user accounts |

Users are **internal** (local database) or **external**, with LDAP or RADIUS; single sign-on uses SAML 2.0. Each web user has one or more **roles**. Know the difference between **Network Admin** (network policies, objects, deployment), **Access Admin** (access control policies, but **cannot deploy**), **Security Approver** (views and deploys, but does not edit policies) and **Security Analyst** (events). After five failed logins (the default maximum for a new account), the account is locked; the predefined `admin` account is exempt unless security certification compliance is enabled.

**UCAPL/CC compliance** hardens the manager for government standards. It **cannot be reversed** without a reimage, it reboots the manager, and it disables remote storage of backups and reports. The manager and its devices must use the same mode: otherwise, the manager receives no events from them. Enable it on the manager first, then on the devices with a platform settings deployment, which reboots them.

> **Exam trap.** "Restrict SSH to the manager" is the access list of the system configuration. "Restrict SSH to the firewall" is the platform settings policy of the device.

<!-- section: management-network-time | objectives: 2.1.1 -->
## Management interfaces, time and mail

**Management interfaces.** By default, one interface carries both kinds of traffic between the manager and its devices: **management traffic** and **event traffic**. You can enable a second interface for events only, which keeps heavy event traffic away from management traffic; only one event-only interface is allowed. A device that cannot reach it sends its events to the management interface. The manager and the devices use TCP **8305**. If you change the port, change it on every device as well. DHCP works on `eth0` only, and the address should be reserved.

**Time.** Synchronize the manager with one or more NTP servers and use the **same servers** for the devices. If no NTP server is available, the manager itself can serve time to the devices. NTP authentication supports MD5, SHA-1 and AES-128 CMAC keys. The manager stores times in UTC and shows them in each user's time zone, a personal preference: two analysts can see different times for the same event.

**Email notification** defines the mail relay. Scheduled reports, change reconciliation, change management and data pruning notices all depend on it: if none of them sends mail, check the relay first.

**Remote storage** sends backups and reports to an NFS, SMB or SSH server instead of the local disk. You cannot send backups to one remote system and reports to another.

<!-- section: events-audit-change | objectives: 2.1.1 -->
## Event storage, audit and change control

**Database.** Each event type has a maximum number of records. When the limit is reached, the manager **deletes the oldest events**; it does not stop recording. Limits depend on the model: for intrusion events, 10 million on a Management Center Virtual (60 million on FMCv300), 800 million on a 4800.

- Setting the maximum of connection events to **zero** stops their storage and immediately deletes the existing ones. Connection events linked to Security Intelligence, intrusion, file or malware events are still kept. Choose this only if connection events are stored elsewhere, for example in Security Analytics and Logging.
- To keep events longer than the database allows, send them to an external system; a larger dashboard period does not bring deleted events back.

**Following changes.** Four features look alike:

| Feature | Question it answers |
| --- | --- |
| **Audit log** | Who did what on the manager? Can be sent to syslog servers (up to five; only one with TLS) or an HTTP server |
| **Change reconciliation** | What changed in the last 24 hours? A daily report by mail; it does not cover interface or routing changes on devices |
| **Change management** | Who must approve a change before it is deployed? Create and open a ticket, edit, submit, approve, deploy; 1 approver by default, 5 at most |
| **Comments on rule change** (access control preferences) | Why was this rule changed? **Disabled** by default; can be **Optional** or **Required** |

Administrator and Network Admin can edit in tickets and approve them, Access Admin only edits, Security Approver only approves. You cannot turn off change management while a ticket is **In Progress, On Hold, Rejected or Pending Approval**: complete or discard it first.

The access control preferences also hold **Object-group optimization**: the device receives optimized groups built from the network objects of the rules. The first deployment after you enable it can take much longer and use more CPU, so plan it for a quiet period.

> **Exam tip.** "Every rule edit must carry a justification" is **Comments on rule change: Required**. "A second administrator must validate" is **change management**. "An auditor wants a daily mail" is **change reconciliation**.

<!-- section: object-basics | objectives: 2.4.1 -->
## Objects: reuse, groups and changes

An object gives a name to one or more values. Policies refer to the name: when the value changes, every rule that uses it follows.

| Object | Content and limits |
| --- | --- |
| **Network** | Host, range, network or FQDN; groups can be nested up to 10 levels. A **wildcard** object (Snort 3, IPv4) has a non-contiguous mask, for example `10.10.0.10/255.255.0.255` for host .10 of every branch |
| **Port** | TCP or UDP ports, ICMP types and codes, other protocols. If a rule has source and destination ports, all must use the same transport protocol |
| **URL**, **VLAN tag** | A URL or a VLAN ID or range |
| **Geolocation** | Countries or continents; updates of the geolocation database add new countries to a continent, after a deployment |
| **Application filter** | Applications chosen by type, risk, business relevance, category and tag |
| **File list** | SHA-256 values: the clean list and the custom detection list; the clean list wins |
| **Variable set**, **Security Intelligence** list or feed, **sinkhole** | Used by intrusion, Security Intelligence and DNS policies (later chapters) |
| **PKI**: certificates and certificate enrollment | Used by decryption, VPN and device certificates |
| **SLA monitor**, **route map**, **access list** | Used by route tracking and routing |

Rules that questions test:

- **After you edit an object used by an active policy, you must deploy**. Until then, the device keeps the old value. API-created **dynamic objects** are the exception: their members change **without a deployment**.
- **You cannot delete an object that is in use**; **Find Usage** shows where. Deleting a group does not delete its members.
- A device receives an object only if a policy assigned to it uses the object.
- A literal value typed in a rule is not an object: it does not follow later changes.
- An **FQDN** network object matches the addresses that DNS returns, so the device needs DNS servers in its platform settings; those of the Management interface are not used. It works only in access control, prefilter and manual NAT rules (as translated destination).
- You can import many network, port, URL and VLAN tag objects from a CSV file, up to 1000 at a time.

<!-- section: overrides | objectives: 2.4.1 -->
## Object overrides

An **override** gives one object a different value on chosen devices or domains. The policy stays shared: one rule, one object name, several values. You need two steps: select **Allow Overrides** on the object, then add an override for each device or domain.

```text
Object: Branch-LAN (Allow Overrides selected)

Device      Value used by the rule
----------  ----------------------
FTD1        10.1.0.0/16  (override)
FTD2        10.2.0.0/16  (override)
FTD3        10.0.0.0/16  (default value, no override)
```

- A device without an override uses the **default value** of the object. An override for a domain applies to all its devices, except those with an override of their own.
- Network, port, VLAN tag, URL, access list, route map, prefix list and certificate enrollment objects allow overrides. Security zones, geolocation, application filters, time ranges and Security Intelligence objects do not.
- Changing an override requires a deployment, like any object change.

> **Exam trap.** Twenty branches need the same access control policy, but each has its own subnet. The expected answer is one policy and one network object **with overrides**, not twenty policies and not a group with all twenty subnets, which would allow every subnet in every branch.

<!-- section: interface-objects | objectives: 2.4.1 -->
## Security zones and interface groups

Both are **interface objects** that group interfaces, and both may span several devices.

| | Security zone | Interface group |
| --- | --- | --- |
| Membership | An interface belongs to **one zone only** | An interface can belong to **several groups**, and to one zone |
| Used in | Every policy that uses interface objects | Only some policies, such as NAT, prefilter and QoS |

All interfaces in one object must have the **same type**: routed, switched (bridge group members), inline or passive. You cannot change the type later, and you cannot convert a zone into a group. If an interface does not appear in the list for a zone, compare the types. Loopback and management-only interfaces can only be in groups; the dedicated Management interface belongs to neither.

Zones make a policy independent of the hardware: a rule from `inside-zone` to `outside-zone` works on every device, whatever the interface names. An interface **without** a zone does not match a rule that has a zone condition, so its traffic continues to the next rules and may reach the default action.

<!-- section: key-points -->
## Key points

- System configuration is for the manager only; platform settings are for devices and need a deployment.
- Defaults: access list open to any for 443 and 22, browser timeout 60 minutes, comments on rule change disabled, manager port 8305.
- UCAPL/CC mode cannot be reversed without a reimage.
- Database limits delete the oldest events; zero connection events deletes the existing ones.
- Audit log (who), change reconciliation (daily summary), change management (approval), rule comments (why).
- Editing an object requires a deployment; an object in use cannot be deleted; dynamic objects update without deployment.
- Overrides give per-device values with one shared policy; no override means the default value.
- One zone per interface, several groups per interface, always one interface type per object.
