A management platform shows red, and the devices work. Before you touch a switch or a server, find out what is broken: the platform, the path, the credentials, or only the configuration comparison. This chapter covers objectives 5.2.1 (Nexus Dashboard 4.x, which now includes the former Fabric Controller, Insights and Orchestrator) and 5.2.2 (Cisco Intersight). Automation with a target that is already connected is in chapter 44.

<!-- section: nd-cluster | objectives: 5.2.1 -->
## Nexus Dashboard: is the cluster itself healthy?

**Normal state.** The nodes of the cluster see each other on the **data** network, and share the same time. The data and the management networks are two different subnets. If one node is down, repair the cluster before you look at a fabric.

Log in to a node as `rescue-user`:

| Command | Question |
| --- | --- |
| `acs health` | Is the cluster healthy, and if not, what is the problem? |
| `acs show nodes` | Which nodes are active? |
| `acs ntp show` | Is the time synchronized? |
| `acs version` | Which release runs? |
| `acs techsupport collect` | Files for Cisco TAC |

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| The GUI answers from time to time | `acs health` reports a problem on one node | Nodes lose each other on the data network | Repair the path between the nodes |
| One node is `Inactive` | `acs show nodes` | Failed node | Primary: factory reset, then **Register**. Secondary or standby: delete it, add it again |
| Blank page after the two-factor login | Other browser works | Browser cache | Clear the cache |
| The data address of a node must change | – | It can't be changed on a running cluster | Rebuild the cluster |

> **Exam trap.** `acs reboot clean` is allowed only when `acs health` says that the cluster is healthy, and on one node at a time. `acs reboot factory-reset` erases everything. Neither is a first test.

<!-- section: nd-switches | objectives: 5.2.1 -->
## NX-OS fabrics: discovery status

**Normal state.** In the inventory, the discovery status of each switch is **Ok**. Nexus Dashboard discovers the switches with SNMPv3 and connects to them with SSH, with the same user and the same password. It has no NAT between its addresses and the management addresses of the switches.

| Discovery status | What it means | Fix |
| --- | --- | --- |
| **Unreachable** | The address of the switch doesn't answer a ping | Route, VRF, cable, firewall |
| **Timeout** | SNMP didn't answer in 10 seconds | SNMP filtered, or slow path |
| **Unknown User Or Password** | The SNMP user or password is wrong | Credentials; with AAA, see below |
| **SSH Session Error** | SNMP is good, SSH isn't | SSH on the switch, filter on TCP 22 |
| **SSH Host Key Mismatch** | The switch has another key than the one stored | Check why first, then clear the stored key and rediscover |
| **Discovery Timeout** | The discovery isn't finished after 5 minutes | Check the path, then rediscover |

Two causes are easy to miss:

- With **remote AAA**, the server must return the role `network-admin` and the SNMPv3 parameters in the AV pair: `shell:roles="network-admin" snmpv3:auth=SHA priv=AES-128`. Without them, SSH works and the discovery fails.
- A **password shorter than eight characters** can't be used for SNMPv3. The addition fails late, with "Unexpected error during post add processing".

> **Exam trap.** A key mismatch may be harmless (someone regenerated the key, or the switch was replaced) or it may be another device that answers at this address. Verify before you accept the new key.

**Worked case.** Leaf-7 is replaced after a hardware failure. The new switch has the same address and the same configuration. Nexus Dashboard shows **SSH Host Key Mismatch**.

1. The switch answers the ping: the status isn't Unreachable.
2. The user and the password were accepted by SNMP: the status isn't Unknown User Or Password.
3. The new switch has its own SSH key. Nexus Dashboard still has the key of the old switch.

Compare the fingerprint on the console of Leaf-7 with the one that is received. If they are equal, clear the stored key and rediscover.

<!-- section: nd-config-status | objectives: 5.2.1 -->
## NX-OS fabrics: In-Sync or Out-of-Sync

Discovery says that the switch is reachable. The configuration status says whether it has the expected configuration. **Out-of-Sync** means that the intent in Nexus Dashboard and the running configuration differ: it isn't a connection problem.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Out-of-Sync after a night change | **Side-by-side Comparison** shows a line that exists on the switch only | Change made by CLI | Deploy to remove it, or add it to the intent |
| Out-of-Sync after a change in the GUI | **Pending Config** lists the new lines | Saved, not deployed | **Recalculate and Deploy** |
| The configuration of a new switch is erased | **Preserve Config** wasn't selected | Greenfield import: the switch is cleaned | Restore the backup; preserve for a brownfield import |

> **Exam trap.** Read **Pending Config** before you deploy. A deployment removes the emergency change that a colleague made by CLI last night, and perhaps the fault comes back.

<!-- section: nd-aci | objectives: 5.2.1 -->
## ACI fabrics: onboarding and telemetry

**Normal state.** The APIC, the switches and Nexus Dashboard have the same time. The **data** interfaces of Nexus Dashboard reach the in-band or the out-of-band addresses of the APICs and the switches. The telemetry status is OK.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Onboarding fails at the login | The address was typed with `https://`, or the wrong login domain | Input | Address only; right domain and an admin account |
| Onboarding fails, with instructions to clean the APIC | The APIC has a `telemetryStatsServerP` object for another cluster | The fabric already sends telemetry elsewhere | Disable telemetry on the **old** cluster first |
| Fabric onboarded, no flow data | Telemetry uses the out-of-band network | Flow telemetry needs in-band | Configure in-band and its contract |
| Nothing arrives by in-band | `ping` from the leaf reaches its gateway only | No contract between the external EPG and the in-band EPG, or no route | Add it. Out-of-band needs none by default |
| Data missing or at a wrong time | `show ntp` on the APIC, `show ntp peer-status` on a leaf | A clock isn't synchronized | Repair NTP |

**Worked case.** An engineer restores an old configuration export on the APIC, to recover a deleted tenant. The tenant is back. An hour later, Nexus Dashboard shows this fabric as unavailable. The other two fabrics are fine.

1. The cluster works: two fabrics are connected.
2. The APIC works too: its GUI answers, from the same network as Nexus Dashboard. The path is good.
3. The only change is the import. The export was made **before** the fabric was onboarded. It doesn't contain the information about this Nexus Dashboard cluster.

Edit the fabric, choose **Re-register Fabric** and enter the details again. Then make a new export of the APIC configuration, or the next restore creates the same fault. This action exists for ACI fabrics only.

<!-- section: intersight-connector | objectives: 5.2.2 -->
## Intersight: the device connector tells you why

**Normal state.** The **device connector** is in the endpoint: the fabric interconnects, Cisco IMC, the APIC or Nexus Dashboard. It opens the connection **from the inside**, to `svc.intersight.com`, TCP port 443. No inbound rule is needed. The status is **Connected**.

Open the device connector page of the endpoint. The message gives the layer:

| Message | Meaning | Fix |
| --- | --- | --- |
| **Administratively Disabled** | Management by Intersight is off | Enable it |
| **DNS Not Configured** | No DNS server | Add one on the management interface |
| **DNS Misconfigured** | None of the DNS servers can be reached | Address of the servers, route, port 53 |
| **NTP Not Configured** | A small offset may still work. Out of the validity of the certificate, the connection is blocked | Add NTP servers |
| **Intersight Unreachable** | The network configuration doesn't lead to Intersight | Firewall for port 443, **proxy** |
| **Not Claimed** | The connection is **good**, nobody has claimed the device | Claim it |
| **Connected** | Connected and claimed | Look somewhere else |

**Check Connection**, in the settings of the connector, tests each stage and proposes a remedy.

The proxy has three traps. It isn't detected: configure it in the connector. When its address changes, the connector must be changed too. And if it opens the TLS sessions (inspection), the connector refuses the certificate: it trusts only its built-in one. Import the certificate of the proxy, in base64 `.pem`, in **Certificate Manager**, or exempt the Cisco address from the inspection.

> **Exam trap.** **Not Claimed** isn't a network fault. DNS, NTP, proxy and firewall have already done their work.

<!-- section: intersight-claim | objectives: 5.2.2 -->
## Claim and use: the other faults

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| The claim code is refused | The code was copied this morning | It changes every 10 minutes | Copy the current one |
| No Device ID on new fabric interconnects in Intersight mode | The cluster isn't formed, or the connection isn't established | Both are needed first | Finish the cluster, then the connection |
| An EMEA account can't claim | Only the European address is open in the firewall | The claim also needs `svc.intersight.com` | Open both |
| The user has no claim option | Role Server Administrator | The claim needs Device Technician, Device Administrator or Account Administrator | Right role |
| The target is **Not Connected** in Intersight | It was connected yesterday; alarm after some minutes | The path from the endpoint is cut, or the endpoint is off | Read the message on the endpoint |
| A device can't be claimed in a new account | It was unclaimed on the endpoint; the old account shows it as **Unclaimed** | The old entry remains | Delete it in the old account |
| Connected, but upgrades and deployments fail | Access Mode **Read-only** in the connector | Intersight may read, not write | **Allow Control** |

**Unclaiming isn't a test.** On a domain in Intersight Managed Mode, it removes the domain profile, the port and the VLAN configuration from the fabric interconnects: the servers lose the network. On a standalone rack server, the configuration stays.

**Worked case.** Four standalone C220 servers are installed in a new site. Three are claimed. The fourth shows **Intersight Unreachable**.

| Setting | Servers 1 to 3 | Server 4 |
| --- | --- | --- |
| Subnet and gateway | `10.20.0.0/24`, `10.20.0.1` | Same |
| DNS servers | `10.20.0.10` | Same |
| NTP | Synchronized | Synchronized |
| Proxy in the connector | On, `10.20.0.80`, port 8080 | Off |

1. The message isn't DNS Misconfigured: the DNS server answers.
2. The clock is right, so the certificate is in its validity period.
3. The firewall treats the subnet in the same way, and three servers are connected.
4. Only the proxy differs. Server 4 tries to go out directly, and the site lets only the proxy out.

Enter the proxy in the device connector. The status becomes **Not Claimed**: this is progress, not a new fault. Claim the server.

<!-- section: key-points -->
## Key points

- Nexus Dashboard: cluster first (`acs health`), then discovery, then configuration.
- Unreachable is the ping, Timeout is SNMP, Unknown User Or Password is the SNMP account.
- Out-of-Sync isn't a loss of connection; read Pending Config before you deploy.
- ACI: a restore of an old export may need Re-register Fabric; telemetry goes to one cluster only.
- The device connector goes out to port 443, and needs DNS, a correct time and, if there is one, the proxy.
- Not Claimed means connected. Connected with Read-only means visible, not manageable.
- Unclaiming a domain in Intersight Managed Mode cuts its servers.
