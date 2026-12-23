A logistics company opens a warehouse and connects forty new phones. The network and the cluster work, but no phone registers. The cause is often an ordinary network service. This chapter shows what a phone, Cisco Unified Communications Manager (Unified CM), a CUBE router and Webex ask of these services, and what you see when one fails.

<!-- section: startup-chain | objectives: 1.5.1, 1.5.4, 1.5.5 -->
## The chain before registration

An on-premises phone crosses these steps in order.

1. **CDP or LLDP-MED**: the phone learns the voice VLAN.
2. **DHCP**: address, default router, DNS server and address of the TFTP server.
3. **TFTP**: its configuration file, with the list of Unified CM servers in order of priority.
4. **DNS**, only if a server is given by name.
5. **SIP**: registration (chapter 26).

The status messages of the phone name the failed step:

| Status message | Meaning | Check first |
| --- | --- | --- |
| `DHCP timeout` | The DHCP server didn't answer | VLAN, relay, server, free addresses |
| `Duplicate IP` | Another device uses the address of the phone | DHCP scope, static addresses |
| `No default router` | No router address was given | Router option of the DHCP scope |
| `TFTP timeout` | The TFTP server didn't answer | Route, filter, TFTP service |
| `File not found` with a configuration file name | The server answered, but has no file for this phone | Phone not created in Unified CM, or **wrong** TFTP server |
| `No DNS server IP` | A name was given, but no DNS server | DNS option of the DHCP scope |
| `DNS unknown host` | DNS can't resolve the name | The host record |

> **Exam trap.** `File not found` isn't a network failure: the TFTP server was reached and answered. The same message for `CTLFile.tlv` alone is normal on a cluster that isn't in secure mode, and the phone can still register.

<!-- section: cdp-lldp | objectives: 1.5.5 -->
## CDP and LLDP: voice VLAN and power

The phone learns its voice VLAN from the switch.

| | CDP | LLDP with LLDP-MED |
| --- | --- | --- |
| Origin | Cisco | IEEE 802.1AB, with an extension for voice devices |
| Gives a Cisco phone | Voice VLAN, power negotiation | Voice VLAN (*network-policy* element), power, inventory |
| Catalyst 9300 with IOS XE | Enabled by default | **Disabled** by default: `lldp run`, then `lldp transmit` and `lldp receive` on the interface |

In the warehouse, the Cisco phones are in the voice VLAN, 20. The phones of another vendor take an address in the data VLAN:

```text
SW1# show interfaces GigabitEthernet1/0/7 switchport | include Access Mode|Voice
Access Mode VLAN: 10 (DATA)
Voice VLAN: 20 (VOICE)
SW1# show lldp
% LLDP is not enabled
```

The port is correct, but nothing announces the voice VLAN in a protocol that these phones understand. The fix is `lldp run`, with LLDP permitted on the interface, not a change of VLAN.

The voice VLAN must also exist and be active on the switch, and an *Admin VLAN ID* typed on the phone counts only if the switch gives no voice VLAN.

**Power.** After a restart of the phone, the switch locks to one protocol for the power negotiation: the first one in which the phone sends a power request. If this protocol is then disabled, the phone can't power up accessories. On a switch that runs both, disable LLDP for power on the ports where CDP does this work: `no lldp tlv-select power-management`.

> **Exam trap.** A security team disables CDP on every access port. The Cisco phones lose their voice VLAN if LLDP isn't running.

<!-- section: dhcp | objectives: 1.5.4 -->
## DHCP: the scope of the voice VLAN

| Option | Content | Remark |
| --- | --- | --- |
| **150** | A list of **IP addresses** of TFTP servers | Recommended by Cisco; the order gives the preference |
| 66 | One TFTP server **name** | Possible, not recommended for Unified CM; a name needs DNS |
| 42 | NTP servers | Used by devices that register to Webex |

```text
ip dhcp excluded-address 10.20.0.1 10.20.0.20
!
ip dhcp pool VOICE
 network 10.20.0.0 255.255.255.0
 default-router 10.20.0.1
 dns-server 10.1.1.53
 domain-name example.com
 option 150 ip 10.1.1.11 10.1.1.12
```

If DHCP can't be changed, set **Alternate TFTP** on the phone: this local address wins over DHCP. So a phone that comes from another site with an old alternate address ignores your correct option 150.

**Diagnosis by symptom**

- **No phone of the VLAN gets an address.** If the server is in another subnet, check `ip helper-address` on the **voice** VLAN interface. With a relay on the data VLAN only, computers work and phones don't.
- **The first phones work, the last ones don't.** The pool above has 254 - 20 = 234 free addresses. The 235th phone gets `DHCP timeout`. `show ip dhcp pool` counts the leased and excluded addresses.
- **Duplicate addresses after a router reload.** Without `ip dhcp database`, the router forgets its leases.
- **An address, but no configuration file.** Read the TFTP address on the phone. If it is empty, option 150 is missing.

**Cloud phones** for Webex Calling contact a Cisco server on the internet. They need DNS, NTP and an HTTPS path, not option 150 (chapter 22).

<!-- section: dns-records | objectives: 1.5.1 -->
## DNS: which record for which question

| Record | Question | Use in collaboration |
| --- | --- | --- |
| A, AAAA | What is the IPv4 or IPv6 address of this name? | Unified CM nodes, Expressway, CUBE |
| SRV | Which servers offer this service, on which port? | Discovery by the Webex App, SIP trunks |
| PTR | Which name belongs to this address? | Check of the cluster nodes |

An SRV record holds a priority, a weight, a port and the **name** of a server:

```text
_sip._udp.sip.example.com.   SRV 10 60 5060 sbc1.example.com.
_sip._udp.sip.example.com.   SRV 10 40 5060 sbc2.example.com.
_sip._udp.sip.example.com.   SRV 20  0 5060 sbc3.example.com.
sbc1.example.com.            A   203.0.113.11
sbc2.example.com.            A   203.0.113.12
sbc3.example.com.            A   203.0.113.13
```

The **lowest** priority is tried first. Between equal priorities, the weight shares the load: about 60 % for `sbc1` and 40 % for `sbc2`. `sbc3` is used only when the first two can't be reached.

**Two records locate the phone service of the Webex App** when it uses Unified CM (chapter 22):

| Record | Where | Points to |
| --- | --- | --- |
| `_cisco-uds._tcp.example.com` | **Internal** DNS only | The Unified CM nodes, port 8443 |
| `_collab-edge._tls.example.com` | **Public** DNS | The Expressway-E servers, port 8443 |

If `_cisco-uds` can be resolved from the internet, a client at home believes that it is inside and doesn't start mobile and remote access.

> **Exam trap.** The two records aren't a primary and a backup. And without an internal version of the zone (*split DNS*), clients in the office find only `_collab-edge` and use remote access too.

<!-- section: dns-cube-cluster | objectives: 1.5.1 -->
## DNS on CUBE and on the cluster

**CUBE.** The target of a dial peer (a call routing rule, chapter 41) can be a name. Its form changes the query:

| Target | What CUBE asks |
| --- | --- |
| `session target dns:sip.example.com` | SRV first, then A/AAAA if SRV fails |
| `session target dns:sip.example.com:5060` | A/AAAA **only**: a port switches off the SRV lookup |

So a `:5060` added "for clarity" removes the redundancy of the three servers. `show hosts` lists the name servers and the cached answers. If the call uses a VRF, CUBE sends its DNS queries in that VRF only.

**Unified CM.** The nodes need forward **and** reverse records. If `utils diagnose test` reports `validate_network : Reverse DNS lookup failed`, test the node with `utils network host`, which resolves the name and the address. When the name gives 10.1.1.12 but the address gives no name, the **PTR** record is missing. On an IM and Presence node, an unreachable primary DNS server delays requests by about two minutes, even if the secondary works.

**Webex Calling.** Permit DNS on UDP **and TCP** port 53: some answers don't fit in UDP.

For a SIP trunk of Unified CM that is down, the status reason separates the causes:

| Reason | Meaning |
| --- | --- |
| `local=1` | No answer to the OPTIONS messages after all retries |
| `local=2` | No socket (connection) with the remote device |
| `local=3` | DNS server not reachable, or the name or SRV record of the trunk can't be resolved |

<!-- section: ntp | objectives: 1.5.2 -->
## NTP: one clock for the cluster

The publisher, the first server of the cluster, uses an **external** NTP source. The subscribers take the time from the publisher.

A wrong clock breaks other things:

- **Database replication** between the servers. Cisco expects it to fail with a difference of 15 minutes or more.
- **Certificates**, which look expired or not yet valid (chapter 16).
- **SSO** (chapter 17).

```text
admin:utils ntp status
ntpd (pid 28435) is running...

     remote           refid      st t when poll reach   delay   offset  jitter
==============================================================================
 10.1.1.5        .INIT.          16 u    -   64    0    0.000    0.000   0.000

unsynchronised
  polling server every 64 s
```

| Field | Healthy | Above |
| --- | --- | --- |
| `*` before the server | Present: this source is used | Absent |
| `st` (stratum) | Low; Cisco advises less than 4 on the publisher | 16 = not a valid time source |
| `reach` | 377 when the last eight polls succeeded (the value is octal) | 0 = no answer at all |

`reach` 0 points to the path: UDP port 123, filter, address. `utils network capture port 123` shows if answers return. If `reach` is 377 and the stratum 16, the server answers but isn't synchronized itself: correct the NTP router, not the firewall.

The source should run **NTPv4** on Linux, IOS or IOS XE. Cisco doesn't support the Windows time service as a source for Unified CM.

**Phones.** SIP phones need a **Phone NTP Reference**. It belongs to a **Date/Time Group**, assigned through the device pool (common settings for phones). If the phone can't reach this source, it takes the time from Unified CM when it registers. The time zone comes from the Date/Time Group, not from NTP.

**Devices for Webex.** A device with a wrong clock can stay at "Registering" or show a certificate error. A known cause is a DHCP server that gives **its own** address in option 42, although it runs no NTP service.

<!-- section: ldap | objectives: 1.5.3 -->
## LDAP: reaching the directory

Unified CM uses LDAP for two separate functions: **synchronization** copies the users, and **authentication** checks their password (chapter 310). Each has its own server name, port and account settings.

| Port | Service of Active Directory |
| --- | --- |
| 389 | LDAP |
| 636 | LDAP over TLS (LDAPS) |
| 3268 | Global catalog |
| 3269 | Global catalog over TLS |

Test from the network up:

1. **Name.** Does it resolve on Unified CM?
2. **Port.** Does the firewall allow it? An open 389 proves nothing for 636.
3. **TLS.** Check three things: **Use TLS** with an LDAPS port, the CA certificates of the directory in the **tomcat-trust** store (Cisco's note adds `CallManager-trust`), and a server name that matches the certificate. After the upload, restart Cisco Tomcat on each node, and Cisco CTIManager where it is used.
4. **Account.** The **LDAP Manager Distinguished Name** must have access to the directory, with its current password.
5. **Service.** For synchronization only: **Cisco DirSync** active on the publisher.

> **Exam trap.** Unified CM supports LDAPS but **not StartTLS**. "TLS on port 389" is StartTLS: use 636 or 3269.

**Concrete case.** Port 389 is closed. The administrator moves the LDAP directory page to 636 with **Use TLS** and imports the CA: new users arrive. But directory passwords are refused: the **LDAP authentication** page still says 389. PINs still work: Unified CM never checks them in LDAP.

<!-- section: key-points -->
## Key points

- Follow the chain: voice VLAN, DHCP, TFTP, DNS, registration. The status message of the phone names the step.
- LLDP is off by default on the Catalyst 9300; phones without CDP need it.
- Option 150 = list of IP addresses, recommended. Option 66 = one name. An alternate TFTP address on the phone wins over DHCP.
- `_cisco-uds` stays internal, `_collab-edge` is public. On CUBE, a port after the name removes the SRV lookup.
- Unified CM nodes need A and PTR records. Trunk reason `local=3` means DNS.
- The publisher uses an external NTPv4 source, the subscribers use the publisher. Stratum 16 = invalid, `reach` 0 = no answer.
- LDAPS on 636 or 3269, no StartTLS; synchronization and authentication are configured separately.
