Once a Threat Defense device is registered, the Secure Firewall Management Center holds its whole configuration, in several places: device settings, shared policies, objects. This chapter covers what topic 2.5.a names: **certificates** that identify the device, the **platform settings policy** for its management behaviour, and the **health policy** that watches it. It ends with **deployment**, because almost nothing you change exists on the device until you deploy. Exam questions often describe a correct change that "has no effect", or ask which of these policies holds a setting.

<!-- section: registration | objectives: 2.5.1 -->
## Registration and the device list

The device and the Management Center build a management connection on TCP port **8305** by default. Each side needs information about the other:

| Item | Rule |
| --- | --- |
| Address | At least one side must be able to reach the other by address or host name |
| Registration key | A one-time shared secret; the same value on both sides |
| NAT ID | An identifier, unique for each device (the registration key can be shared), needed when one side does not give the other's address (NAT), or when a data interface is used for management |
| Access control policy | Chosen when you add the device; it receives the first deployment |

On the device, the command is `configure manager add` with the Management Center address, the key and the NAT ID if there is one. When the device cannot reach the Management Center's address because of NAT, `DONTRESOLVE` replaces it and the NAT ID becomes mandatory. Then add the device in the Management Center with the same key and NAT ID.

If registration fails, compare the key and NAT ID on both sides, check the device's addressing with `show network`, test reachability with a ping from the device, and confirm that TCP 8305 is open.

**Device groups** make it easier to select several devices, for example for deployment. Adding the primary unit of a high availability pair adds both.

> **Exam trap.** **Unregistering** a device cuts the management connection but leaves the configuration on it: the device keeps processing traffic. The configuration is removed when you register the device again, even with the same Management Center, so export it first. The export holds the **device settings** only (interfaces, inline sets, routing, DHCP, associated objects). It can be imported only to the same device with the same software version, not from a standalone device to a high availability pair or the reverse, and must then be deployed.

<!-- section: certificates | objectives: 2.5.1 -->
## Certificates

Threat Defense needs an **identity certificate** when it acts as a VPN gateway or authenticates a VPN with certificates. You work in two steps:

1. Create a **certificate enrollment object**: how to obtain the certificate, from which certification authority (CA), and with which subject name and key.
2. On the certificates page, **add** the certificate: choose the device and the enrollment object. Enrollment starts at once, in the background.

The device then has a **trustpoint** with the same name as the object; this is what you select in the VPN policy.

| Enrollment type | How it works | Choose it when |
| --- | --- | --- |
| **Self-signed** | The device signs its own certificate; no CA; the common name is mandatory | Lab or test |
| **SCEP** (default type) | The device gets the CA and identity certificates from the CA server automatically | The CA offers SCEP |
| **EST** | Automatic, over the newer protocol; no automatic renewal when the certificate expires | The CA offers EST |
| **Manual** | The device generates a request (CSR); the CA signs it; you import the result | Public CA, or CA with no online enrollment |
| **PKCS12** | Imports one file with certificate and private key, protected by a passphrase | The key pair already exists, or is shared |
| **ACME** | Automatic domain validation and issue; Threat Defense 10.0 and later; can renew automatically | An ACME-enabled CA |

Manual enrollment is the only type that waits for an administrator. It also has a **CA Only** option, which installs a CA certificate without an identity certificate. Use it to validate peers whose certificates come from that CA, and with ACME, which does not install the CA certificate for you.

Common points of failure:

- The device, not only the Management Center, needs a route to the CA server, and name resolution if you gave a host name.
- One enrollment object can serve several devices, but each needs its own name: override the common name or subject per device.
- An enrollment object that is associated with a device cannot be edited.
- Re-enroll before expiry. The certificate monitoring health module warns you.
- In a high availability pair, the secondary unit takes the host name of the primary. After you break the pair, correct the name and re-enroll its self-signed certificate.

Do not confuse this enrollment with the other PKI objects, which are used by policies:

| Object | Contains | Used for |
| --- | --- | --- |
| Internal CA | CA certificate and private key of your organization | Decrypting **outbound** traffic by re-signing server certificates |
| Internal certificate | Your server's certificate and private key | Decrypting **inbound** traffic to that server; captive portal; ISE connection |
| Trusted CA | CA certificate, without private key | Trusting servers, LDAP over TLS realms, ISE |
| External certificate | Certificate of a server you do not own | Matching traffic of that server in decryption rules |

> **Exam trap.** Threat Defense cannot act as a certification authority. "The remote access VPN gateway needs a certificate that clients trust" means an enrollment object and a trustpoint, not an internal CA object.

<!-- section: platform-settings | objectives: 2.5.1 -->
## Platform settings policy

A platform settings policy groups unrelated features of the device itself, which you want to be the same on several devices. It is a **shared policy**: even for one device, you create the policy, assign the device and deploy. Threat Defense, Classic Firepower devices and chassis each have their own policy type.

| Setting | What to remember |
| --- | --- |
| SSH access | SSH works on the Management interface by default; this setting is needed to allow it on **data** interfaces, from given networks |
| HTTP access | For data interfaces only; port 443 by default |
| ICMP access | Who may ping the firewall's interfaces; as soon as an interface has one rule, everything else is denied on **that interface** |
| External authentication | Users of the device CLI, through LDAP or RADIUS; one active object per policy |
| DNS | Resolution through data interfaces; the Management interface's DNS is set in the CLI |
| Syslog | Destinations, severity filters, event lists by class, severity or message ID |
| SNMP | Versions 1, 2c and 3; read only |
| Time synchronization | By default, NTP servers taken from the Management Center; you can name others |
| Time zone | Used only by time-based rules; the device itself stays in UTC |
| Timeouts | Connection 1 hour, translation slot 3 hours, UDP 2 minutes by default |
| SSL | Minimum TLS version when the device is the server, for example remote access VPN |
| ARP inspection, fragments | Protection against ARP spoofing in transparent mode; reassembly limits |
| Banner | Text shown to users who connect |

Settings that name an interface use security zones or interface groups. If an interface belongs to none, its setting is not applied; a warning appears before the deployment.

Two settings need extra care:

- **UCAPL/CC compliance** cannot be disabled once enabled: only a reimage goes back. It requires routed mode and no evaluation license. Set it before you build a high availability pair: it cannot be changed on a unit in a pair.
- The **performance profile**, which shares CPU cores between the data plane and Snort, needs a reboot after deployment, and cannot be changed on units in a pair or a cluster.

> **Exam trap.** The syslog settings here are mainly for device messages. **Security events** (connection, Security Intelligence, intrusion, file and malware) are sent to syslog through the logging settings of the access control policy. That policy can reuse the syslog servers of platform settings, but **each rule** must also log to syslog; most other syslog platform settings do not apply to these events. "Connection events must reach the SIEM" is not solved by a severity filter in platform settings.

<!-- section: health-policy | objectives: 2.5.1 -->
## Health policy

A health policy lists the **health modules** that run on an appliance, and their thresholds. It applies to devices and to the Management Center itself.

- A **default** policy exists, with most modules enabled, and new devices receive it automatically. You cannot edit it: copy it, change the copy, and assign or set it as default.
- Modules exist for CPU (data plane, Snort, system), memory, disk, interfaces, processes, high availability and cluster status, time synchronization, certificate expiry, threat data updates and more. Many have a **Warning** and a **Critical** threshold.
- A module that does not apply to an appliance is shown as disabled.
- Changes reach a device only when the health policy is **deployed**.
- The policy can also stream metrics to a collector with **OpenConfig** telemetry; this is off by default.

Seeing a problem and being told about it are two settings:

| Need | Configure |
| --- | --- |
| Measure Snort memory use, warn at a lower level | Threshold in the health policy |
| Send an email when a device becomes critical | **Health monitor alert**: severity, modules, and an alert response (email, SNMP, syslog or webhook) |
| Hide a device from the global status during planned work | **Exclusion** of the device or of a module, with an end date |
| Stop a noisy alert but keep the graph | Turn off the alert for that metric, not the module |

Statuses are Normal, Warning, Critical, Error, Recovered and Disabled.

> **Exam trap.** Health policy and platform settings are often swapped in answers. **Health** = what the Management Center *watches* (CPU, disk, failover state). **Platform settings** = how the device *behaves* (SSH, NTP, SNMP, syslog). An SNMP server that polls the device is a platform setting; an SNMP trap when a health module turns critical is a health monitor alert.

<!-- section: deployment | objectives: 2.5.1 -->
## Deployment

Saving changes the Management Center; **deploying** changes the device. A deployment is needed after changes to access control and the policies it calls, NAT, platform settings, health policies, routing, interfaces and reusable objects. It is also needed after intrusion rule and VDB updates. A policy marked **out of date** on a device has not been deployed there. A few actions are immediate and need none: correlation policies, alert responses (except those that send connection logs), application detector states, and updates of Security Intelligence feeds and URL filtering data.

| Function | Rules |
| --- | --- |
| Validation | **Errors** stop the deployment; **warnings** can be ignored |
| Selective deployment | Choose which policies go; policies that depend on each other go together; not possible for scheduled deployments |
| Preview | Shows changes and pending CLI; not available for some parts, such as network discovery and network analysis policies |
| History | Successful, failed and rollback deployments, with a transcript |
| Rollback | Returns to one of the last ten versions; **disruptive**: connections are cut and routing tables reset. Snort binaries and the geolocation database are not reverted. The changes stay pending in the Management Center: deploy again before another rollback |

A **full** deployment is required for the first one after an upgrade or restore, and after interface or virtual router changes.

Some deployments **restart Snort**: the first after a software update that changes the Snort binary, a change of the highest MTU on data interfaces, adding or removing a decryption policy, some file, identity and discovery policy changes, or disabling the option that inspects traffic during policy application. Creating or breaking a high availability pair restarts Snort **at once** on both devices. The **Inspect Interruption** column announces it before you deploy; it considers all out-of-date policies, even in a selective deployment. What happens to traffic depends on the interface:

| Interfaces | During a Snort restart |
| --- | --- |
| Inline set with fail-open for Snort down | Passes without inspection |
| Inline set without it | Dropped |
| Routed or transparent | Existing TCP and UDP flows pass with the preserve-connection feature, with exceptions such as decrypted TLS; new flows are dropped |
| Passive, inline tap | Never interrupted: the device handles a copy |

> **Exam tip.** "The administrator corrected the rule, but `packet-tracer` on the device still shows the old result" has one first answer: the change was saved, not deployed.

<!-- section: key-points -->
## Key points

- Registration: TCP 8305, same registration key on both sides, NAT ID when an address is missing or management uses a data interface.
- Unregistering keeps the device's configuration; registering again removes it.
- Certificate = enrollment object + device; enrollment starts at once and creates a trustpoint of the same name. Manual needs an administrator; ACME needs 10.0.
- Internal CA for outbound decryption, internal certificate for inbound; neither is an enrollment object.
- Platform settings: one shared policy for SSH on data interfaces, NTP, SNMP, device syslog, timeouts, external authentication of CLI users.
- Security event syslog is set in the access control policy and in each rule.
- Health policy: modules and thresholds; health monitor alerts send notifications; exclusions silence planned work.
- Save, then deploy. Errors block, warnings do not. Check the Inspect Interruption column. Rollback is disruptive.
