SD-WAN Manager (formerly vManage) is where operators log in, where device logins are defined, and where the overlay is watched and repaired. This chapter covers who can log in and with which rights (authentication order, RADIUS and TACACS+, Duo MFA, roles and scopes), how the overlay is monitored (dashboard, events, alarms, audit log), which reports Manager produces, and which troubleshooting tools it offers. Objective 6.1.1 asks you to describe these functions, objective 6.2.1 to configure authentication, monitoring and reporting.

<!-- section: authentication-order | objectives: 6.1.1, 6.2.1 -->
## Authentication order and fallback

The **authentication order** sets the methods tried when a user logs in to an IOS XE Catalyst SD-WAN device through SSH or the console, and how the device proceeds when a method is unavailable.

| Method | How it validates |
| --- | --- |
| local | Username and password in the device's running configuration |
| radius | RADIUS server |
| tacacs | TACACS+ server; with several servers, the device tries the next one only if the current one is unreachable |

The **default order is local, then radius, then tacacs**. If no method succeeds, access is denied. The `auth-order` command changes it with one, two or three methods; if only one method is configured, it must be **local**. The admin user is always authenticated locally unless `admin-auth-order` is configured.

The fallback rules are the classic trap:

| Configured order | Behaviour |
| --- | --- |
| radius local | Local is used **only when all RADIUS servers are unreachable**. A RADIUS reject is final, even if the local credentials are correct |
| local radius | RADIUS is tried when the username and matching password are not in the local configuration |
| radius tacacs local | TACACS+ only if all RADIUS servers are unreachable, local only if all TACACS+ servers are unreachable |

After remote authentication, the user group comes from the server. If the server returns **no group, the user lands in the basic group**. If the server returns group X and the user is also defined locally in group Y, the user gets **both** X and Y.

> **Exam trap.** "Fallback to local" means fallback when the server cannot be reached, not when it says no. With `radius local`, an engineer whose RADIUS account is disabled cannot log in with a local account while RADIUS answers.

<!-- section: aaa-configuration | objectives: 6.2.1 -->
## Configuring AAA, MFA and lockout

With configuration groups, AAA for devices is a **AAA feature in the System profile** (Configuration > Configuration Groups). The feature holds:

| Part | Key fields and defaults |
| --- | --- |
| Local users | Lowercase name, password (default admin password is **admin**, change it), privilege **1** (user EXEC, read-only) or **15** (privileged EXEC, full access), optional SSH public key |
| RADIUS servers | Address, key, auth port **1812**, accounting port **1813**, timeout, retransmit count |
| TACACS+ servers | Address, key, port **49** |
| Server group order | The authentication order, choosing among local, RADIUS and TACACS+ groups |
| Authorization and accounting | Accounting of commands, EXEC sessions, network and system events |

A device can use **up to 8 RADIUS servers**. A server **priority** from 0 to 7 picks between them, the **lower number preferred**; all RADIUS servers must be in the same VPN; **tags** group servers for AAA, 802.1X or 802.11i. Since 20.9.1, the RADIUS attribute **Viptela-User-Group** carries the user group, instead of Viptela-Group-Name. On the CLI, a RADIUS server group from the User Management Guide looks like this:

```text
Edge1# config-transaction
Edge1(config)# aaa group server radius server-10.99.144.201
Edge1(config-sg-radius)# server-private 10.99.144.201 auth-port 1812 timeout 5 retransmit 3
```

Access to SD-WAN Manager itself is hardened under **Administration > Settings**:

- **DUO MFA Configuration** (since 20.12.1): enter the Duo **integration key**, **secret key** and **API hostname** from a Duo Auth API application. Users then approve a second factor on their mobile device. Duo MFA does not apply to the admin user by default.
- **Account Lockout** (since 20.12.1): lock users inactive for a number of days (2 to 90), and lock users after consecutive failed logins within a counting window, with an automatic cooldown (lockout interval) or a manual unlock by an administrator.

Cisco Support uses two special accounts, **ciscotacro** (operator group, read-only) and **ciscotacrw** (netadmin group, read-write). They log in with a **consent-token** challenge and response, a new token for each session, limited to 16 concurrent sessions and four hours per session; you can remove them.

> **Exam tip.** Privilege 1 versus 15 is a device CLI concept in the AAA feature; read, write and deny on features is the SD-WAN Manager RBAC concept. Do not mix them in an answer.

<!-- section: rbac | objectives: 6.1.1, 6.2.1 -->
## Role-based access control and scopes

In SD-WAN Manager, users receive privileges only through **roles** (user groups) and **scopes**, configured under **Administration > Users and Access**. A role sets **read, write or deny** per feature; a scope sets which objects (sites, devices, templates) the user can act on. A user can write only where both allow it.

| System default role | Rights |
| --- | --- |
| basic | Built in, cannot be modified; copy it to create a custom role |
| operator | View only; no access to running and local configurations |
| netadmin | All operations; includes the admin user; only netadmin users view the running configuration and install software |
| network_operations | All non-security operations; security policies view only |
| security_operations | All security operations (for example TLS/SSL proxy, IPS signature updates); non-security policies view only |

Device-level privileges fall into five **tasks**: Interface, Policy, Routing, Security and System. With **RBAC by scope**, a **global admin** (netadmin in the global scope, like the default admin) manages everything; **regional admins** are limited to their scope and can create the **scope admin**, **scope operator** and **scope basic** groups. A new custom role is created with Add Role, choosing Deny, Read or Write per feature. From SD-WAN Manager 20.13.1, a user can have only one role and one scope.

<!-- section: monitoring | objectives: 6.1.1, 6.2.1 -->
## Monitoring: dashboard, events, alarms and audit log

**Monitor > Overview** is the customizable dashboard of dashlets: control status, BFD connectivity, WAN Edge health and inventory, transport health, site, tunnel and application health, top applications, application-aware routing and top alarms. **Monitor > Devices** opens one device with its interfaces, tunnels, applications, real-time data and troubleshooting tools.

When something of interest happens, a device reports an **event** three ways: a notification to SD-WAN Manager, an **SNMP trap** to the configured target, and a **syslog** message in /var/log (and on a remote server if configured). A device stores at most **256 events** and drops the oldest beyond that. SD-WAN Manager correlates events and consolidates major and critical ones into **alarms**.

| Log | Path | Content |
| --- | --- | --- |
| Alarms | Monitor > Logs > Alarms | Severity Critical (red), Major (yellow), Medium and Minor; redundant alarms suppressed (a site-down alarm hides its node and TLOC alarms) |
| Events | Monitor > Logs > Events | Every event from devices, heatmap and table |
| Audit Log | Monitor > Logs > Audit Log | Who changed what, with a Config Diff for templates; enhanced logging of unauthorized login activity |

Alarm notifications are configured with **email** (Administration > Settings, Email Settings with SMTP server) or **webhooks** (Webex or Slack from 20.15.1; a custom channel from 20.16.1, with VPN 0 or VPN 512 as source VPN). On the device, alarms are visible from IOS XE Catalyst SD-WAN Release 17.12.x:

```text
Edge1# show sdwan alarms detail
alarms 2023-06-01:00:38:46.868569
 event-name     geo-fence-alert-status
 severity-level minor
 host-name      Router
 kv-pair        [ system-ip=:: alert-type=device-tracking-stop alert-msg=Device Tracking stopped in Geofencing Mode latitude=N/A longitude=N/A geo-color=None ]
-------------------------------------------------------
alarms 2023-06-01:00:38:47.730907
 event-name     system-reboot-complete
 severity-level major
 host-name      Router
 kv-pair        [ ]
-------------------------------------------------------
```

`show sdwan alarms summary` gives the same alarms as a table of timestamp, event name and severity.

<!-- section: reports | objectives: 6.1.1, 6.2.1 -->
## Reports

**Reports** (since 20.10.1) summarize the health and performance of sites, devices and tunnels; 20.15.1 added security reports and CSV output.

| Category | Reports |
| --- | --- |
| Network | Executive Summary, Link Availability, Site Availability, Link Utilization, Link Performance (named Link SLA before 26.2.1), Link SLA Change (26.2.1) |
| Devices | CPU, Memory, Energy (26.1.x), Upgrade Pre-check (26.2.1) |
| Applications | Application Usage, All Applications (converged dashboard only) |
| Security | IPS Event Collection, Firewall Enforcement, Malware File Collection, Internet Browsing |

To run one: **Reports > Reports > Report Templates**, Generate on a report, then set the name, sites, file type (PDF or CSV), time range (default **7 days**), schedule (**Run Now**, **Run Later (One-Time)**, **Run Recurring**) and delivery (email to up to five addresses). Up to **100 PDF reports** can be generated; CSV has no limit.

> **Exam trap.** A scheduled report that never arrives by email usually means the **email settings** were never configured (Administration > Settings > Email Settings, SMTP server and port 25, 465 for SSL or 587 for TLS). Running the report itself does not require them.

<!-- section: troubleshooting | objectives: 6.1.1 -->
## Troubleshooting tools

From **Monitor > Devices > device > Troubleshooting**:

| Tool | Use |
| --- | --- |
| Device Bringup | Status of the device bring-up (onboarding) steps |
| Ping, Traceroute | Reachability and path from the device, in a chosen VPN and source interface (ping count 1 to 30, default 5) |
| Speed Test | iperf3 site-to-site or to an internet iperf3 server; runs through the **control plane**, so results depend on CPU and punt/inject |
| Packet Capture | Captures on an interface (not loopback), bidirectional since 20.7.1, downloaded for offline analysis |
| Simulate Flows | Shows the next hop that a packet with the headers you enter would take, or all possible paths |
| Tunnel Troubleshooting | Guided workflow for BFD sessions that are down, per local and remote circuit (20.18.1) |

Under **Tools**: **On Demand Troubleshooting** collects detailed flow statistics for a device only when requested. An entry names the device, the data type (SAIE for applications, or ConnectionEvents) and a backfill period (last 1 hour, last 3 hours or a custom range in the past). Once its status is COMPLETED, read the details in Monitor > Devices; by default it is removed 3 hours after creation. **Network Wide Path Insight** traces flows across the overlay; **Operational Commands** generates **admin-tech** files for Manager nodes or devices, which can be uploaded to a TAC case. On the device:

```text
Edge1# request platform software sdwan admin-tech
Requested admin-tech initiated.
Created admin-tech file '/home/vmanage-admin/cEdge-20201115-110540-admin-tech.tar.gz'
IOS filename::  'bootflash:vmanage-admin/cEdge-20201115-110540-admin-tech.tar.gz'
```

Options `exclude-cores`, `exclude-logs`, `exclude-tech` and, from Release 17.15.1a, `exclude-certs` and `timeout` (default 30 minutes) shape the file; only one admin-tech can run at a time on a device. For the overlay itself, start with `show sdwan control connections`, `show sdwan bfd sessions` and `show sdwan omp routes`.

> **Exam tip.** Match the symptom to the tool: no control connections, Device Bringup; "which path would this flow take", Simulate Flows; "what is on the wire", Packet Capture; "TAC needs logs", admin-tech.

<!-- section: key-points -->
## Key points

- Default authentication order: local, radius, tacacs; fallback happens only when servers are unreachable, not when they reject.
- Remote authentication without a group gives the basic group; AAA lives in the System profile AAA feature; RADIUS 1812/1813, TACACS+ 49, up to 8 RADIUS servers, lower priority wins.
- Duo MFA and account lockout are under Administration > Settings (20.12.1); ciscotacro and ciscotacrw use consent tokens.
- RBAC: roles basic, operator, netadmin, network_operations, security_operations; read, write, deny per feature; scopes limit objects.
- Events go to Manager, SNMP and syslog; Manager turns major and critical events into alarms; audit log records changes and suspicious logins.
- Reports: PDF (up to 100) or CSV, schedulable, email needs SMTP settings.
- Troubleshooting: device tools under Monitor > Devices, On Demand Troubleshooting and admin-tech under Tools.
