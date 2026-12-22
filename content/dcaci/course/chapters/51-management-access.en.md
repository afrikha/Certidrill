APICs, leaves and spines can be managed through two independent networks: **out-of-band** (OOB), on their dedicated management ports, and **in-band** (INB), through the fabric itself. Both are configured in the predefined tenant `mgmt`, with special node management EPGs. This chapter explains what each network needs, how contracts protect it, which one the APIC prefers for its own traffic, and how to verify the result.

<!-- section: two-networks | objectives: 5.1.1 -->
## Two management networks

| | Out-of-band | In-band |
| --- | --- | --- |
| Path | Dedicated ports: `mgmt0` on switches, the OOB ports of the APIC (`oobmgmt`) | Fabric links; the APIC uses its fabric-facing bond, `bond0.<VLAN>` |
| VRF in tenant `mgmt` | `oob` (`management` on the switch CLI) | `inb` (`mgmt:inb` on the switch CLI) |
| Bridge domain | None to configure | `inb`, with a subnet that is the gateway |
| Node management EPG | Out-of-Band EPG (`mgmtOoB`) | In-Band EPG (`mgmtInB`), with an encapsulation VLAN |
| Contract type | **Out-of-band contract** (`vzOOBBrCP`) | **Standard** contract (`vzBrCP`) |
| External side | External management network instance profile (`mgmtInstP`) with subnets | An EPG in another bridge domain, or the external EPG of an L3Out in the `inb` VRF |
| Access policies | None | VLAN pool, domain, AAEP, policy group and profiles for the APIC-facing ports |
| Extra cabling | Yes, a management network | No |
| Depends on the fabric | No | Yes |

OOB is mandatory for the initial APIC setup: the setup dialog asks for the OOB address and gateway. In-band is added later, when management traffic must use the fabric bandwidth or when a tool needs it. Flow telemetry to Cisco Nexus Dashboard, for example, requires in-band management.

The two networks can coexist, and usually do: OOB stays reachable when a fabric problem breaks in-band.

> **Exam tip.** "The fabric is down and I must still reach the APIC" points to out-of-band. "No separate management cabling" or "flow telemetry" points to in-band.

<!-- section: node-addresses | objectives: 5.1.1 -->
## Node management addresses

The addresses are assigned under **Tenants > mgmt > Node Management Addresses**. Two methods exist:

- **Static node management addresses**: a node range, the type (out-of-band, in-band or both), the EPG, the first address and the gateway. Addresses increase with the node ID.
- **Node management address policies**, which select nodes and give the APIC a **range** from which it assigns one address to each node.

Points to remember:

- The OOB address that you type in the APIC setup dialog makes the APIC reachable, but the Cisco SNMP guide insists that the APIC addresses must also be configured explicitly in tenant `mgmt` before an OOB contract takes effect on them.
- Switches have no OOB address until you assign one here. The APIC manages them through the infra VLAN and the TEP addresses, so a switch without a management address still works in the fabric.
- In-band addresses must belong to the subnet of the `inb` bridge domain, with that bridge domain address as gateway. Use a different subnet from the OOB network.
- A leaf must have an in-band address before the in-band VRF is deployed on it.

This payload, posted to `uni/tn-mgmt/mgmtp-default`, gives two leaves their OOB addresses and makes the default OOB EPG provide a contract:

```json
{
  "mgmtOoB": {
    "attributes": { "name": "default" },
    "children": [
      { "mgmtRsOoBProv": { "attributes": { "tnVzOOBBrCPName": "oob-admin" } } },
      { "mgmtRsOoBStNode": { "attributes": {
          "tDn": "topology/pod-1/node-101", "addr": "192.0.2.101/24", "gw": "192.0.2.1" } } },
      { "mgmtRsOoBStNode": { "attributes": {
          "tDn": "topology/pod-1/node-102", "addr": "192.0.2.102/24", "gw": "192.0.2.1" } } }
    ]
  }
}
```

The in-band equivalent uses `mgmtInB` (with its `encap`, for example `vlan-10`), `mgmtRsInBStNode` and the ordinary `fvRsProv` relation to a standard contract.

<!-- section: oob-contracts | objectives: 5.1.1 -->
## Configuring out-of-band access

In tenant `mgmt`:

1. **Node Management Addresses**: assign OOB addresses to the APICs and switches.
2. **Contracts > Out-of-Band Contracts**: create the contract, a subject and its filters (SSH, HTTPS, SNMP…).
3. **Node Management EPGs > Out-of-Band EPG - default**: add the contract under **Provided Out-of-Band Contracts**.
4. **External Management Network Instance Profiles**: create a profile, **consume** the same contract, and list the **subnets** of the administrators.

The nodes provide, the outside consumes. A standard contract does not appear in these lists: the OOB EPG accepts only out-of-band contracts.

OOB contracts have their own behaviour:

- **APIC and switches differ.** The subnets of the external profile apply to the **APIC** only. Leaves and spines accept any source (`0.0.0.0/0`).
- **Be explicit for SSH and HTTPS.** Without an OOB contract, the APIC accepts them from any source. The ACI hardening guide says that, as soon as a contract is applied, the default ports stay open only to the APIC's own OOB subnet. List every administrator subnet in the profile, and put TCP 22 and TCP 443 in the filters.
- **Do not use a missing filter to block a port.** Cisco lists ICMP, SSH (TCP 22), HTTP (TCP 80), HTTPS (TCP 443) and TCP 4200 as traffic that an OOB contract cannot deny.
- **Built-in safeguard.** By default, hosts in the APIC's own OOB subnet can always reach it with ICMP, SSH, HTTP, HTTPS and TCP 4200, whatever the contract says. From 6.1(1), **Strict Security on APIC OOB Subnet** in the Management Access policy (**Fabric > Fabric Policies > Policies > Pod > Management Access**) removes this safeguard. If you lock yourself out, log in on the console and run `acidiag enableoobrecovery`.
- **Address families are separate.** The contract applies to IPv6 only if the profile has at least one IPv6 subnet, and the same goes for IPv4.
- **SNMP on switches** is checked first against the **Client Entries** of the SNMP policy. Without client entries, a switch accepts SNMP from any source.
- Contract logging (permit or deny) is not supported on OOB contracts.

> **Exam trap.** A monitoring server polls the leaves with SNMP but not the APIC, over the same OOB network. The switches do not use the subnets of the external management network instance profile; the APIC does. Check that the profile lists the server's subnet and that the contract permits UDP 161.

<!-- section: inband-configuration | objectives: 5.1.1 -->
## Configuring in-band access

In-band management uses regular fabric forwarding, so it needs an access policy chain as any server port does. The APICs are the "servers".

1. **Access policies for the APIC-facing leaf ports**: a VLAN pool with **static** allocation that contains the in-band VLAN, a physical domain, an AAEP, an access port policy group with **LLDP enabled**, and the interface and switch profiles. LLDP must stay on, because the fabric discovers the APIC with it.
2. **Tenants > mgmt > Networking > Bridge Domains > inb**: create the subnet, whose gateway address is the gateway of all nodes.
3. **Node Management EPGs**: create the in-band EPG with its encapsulation (for example `vlan-10`) and bridge domain `inb`, and make it **provide** a standard contract.
4. **Node Management Addresses**: assign in-band addresses to the APICs, leaves and spines.
5. **Connect the outside**, with one of the two options below, and make that side **consume** the contract.
6. If required, set the APIC connectivity preference.

| Option for the outside | Use when |
| --- | --- |
| Another bridge domain and EPG in the `inb` VRF | The management stations or tools are attached to the fabric (for example a directly attached Nexus Dashboard cluster) |
| L3Out in the `inb` VRF | The management network is routed and several hops away. The `inb` subnet must be **Advertised Externally** and the bridge domain associated with the L3Out |

Do not put management stations directly in the `inb` bridge domain. The in-band address of a **spine** is on a loopback interface with a /32 mask, and a spine does not answer ARP for it. It can be reached only by routing, so stations in the same subnet cannot reach the spines.

> **Exam trap.** If the leaves answer on their in-band addresses and the spines do not, from a host in the `inb` subnet, nothing is broken. Move the host to another subnet, behind a different bridge domain or an L3Out.

If the access policies are missing or the in-band VLAN is not in the pool, the in-band EPG raises fault **F0467** (invalid path or VLAN configuration), the same fault as for an application EPG.

<!-- section: connectivity-preference | objectives: 5.1.1 -->
## Which network the APIC uses

When both networks exist, the APIC chooses the outgoing interface in this order:

1. A **reply** leaves through the interface on which the request arrived.
2. Traffic to a **directly connected** subnet uses the connected interface.
3. Traffic that the APIC **starts** toward a **remote** network follows the **connectivity preference**.

The preference is under **System > System Settings > APIC Connectivity Preferences**, with the values `inband` and `ooband`. In-band is preferred by default as soon as it is configured. The setting only changes the metrics of the two default routes, so both networks still accept incoming sessions. Cisco's example (in-band VLAN 300):

| Preference | Metric of `oobmgmt` | Metric of `bond0.300` | Default route used |
| --- | --- | --- | --- |
| ooband | 16 | 32 | Out-of-band |
| inband | 16 | 8 | In-band |

Typical symptom: right after in-band management is deployed, vCenter, TACACS+ or remote backup connections from the APIC fail, because the APIC now sources them from its in-band address, which the remote firewall or server does not accept. Either permit the in-band subnet on the path or set the preference to `ooband`.

The preference concerns the **APIC only**. Leaves and spines use the management EPG selected in each protocol policy (NTP, syslog, SNMP). On the APIC, the connectivity preference takes precedence over that selection. For a specific destination, static routes can be added on the node management EPG (since release 5.1). They win over the preference, because they are more specific than the default routes.

<!-- section: verification | objectives: 5.1.1 -->
## Verification

On the APIC, `show inband-mgmt` lists the in-band address of every node, and the default routes show which network is in use. Here the in-band default route has metric 32, the value seen with the preference `ooband`:

```text
APIC1# show inband-mgmt
 Type          Node ID     IP Address            Gateway               Inband EPG            Oper State
 ------------  ----------  --------------------  --------------------  --------------------  --------------------
 APIC1         1           192.168.6.1/24        192.168.6.254         default               up
 APIC2         2           192.168.6.2/24        192.168.6.254         default               up

APIC1# bash
admin@APIC1:~> ip route show
default via 192.168.6.254 dev bond0.10 metric 32
192.168.6.0/24 dev bond0.10 proto kernel scope link src 192.168.6.1
192.168.6.254 dev bond0.10 scope link src 192.168.6.1
```

| Check | Command |
| --- | --- |
| Configured static OOB addresses | `moquery -c mgmtRsOoBStNode` on the APIC |
| APIC OOB interface up | `ifconfig oobmgmt` |
| APIC in-band interface up | `ifconfig bond0.10` (the VLAN of the in-band EPG) |
| Leaf OOB interface | `show interface mgmt 0` |
| Leaf in-band SVI | `show ip interface vrf mgmt:inb` (expect protocol-up, link-up, admin-up) |
| Reachability from a leaf | `iping -V management 192.0.2.50` (OOB), `iping -V mgmt:inb 192.0.2.50` (in-band) |

Troubleshoot from the inside out. First the addresses and gateway, then the interface state, then ping the gateway, then the contract and the subnets of the external side, and only then the external network. When only APIC-initiated traffic fails, look at the connectivity preference first.

<!-- section: key-points -->
## Key points

- Both networks live in tenant `mgmt`: OOB uses dedicated ports, in-band uses the `inb` VRF and bridge domain over the fabric.
- OOB chain: node addresses, out-of-band contract, provided by the Out-of-Band EPG, consumed by the external management network instance profile with its subnets.
- The profile subnets apply to the APIC, not to the switches. List the administrator subnets, and permit SSH and HTTPS explicitly.
- In-band chain: access policies on the APIC ports (static VLAN pool, LLDP on), `inb` subnet, in-band EPG with VLAN and standard contract, node addresses, L3Out or external bridge domain.
- Spine in-band addresses are loopbacks: reach them from another subnet.
- The APIC prefers in-band for remote traffic that it starts, once in-band is configured; change it in APIC Connectivity Preferences. Replies always leave by the arrival interface.
- `acidiag enableoobrecovery` from the console restores OOB access after a strict-security lockout.

Sources: [Management Access in Cisco ACI, Basic Configuration Guide 6.2(x)](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/basic-configuration/cisco-apic-basic-configuration-guide-62x/management-62x/management-access-in-aci.html), [ACI Design Guide](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-application-centric-infrastructure-design-guide.html), [Configure In-Band Management in ACI](https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/221867-configure-in-band-management-in-aci.html), [ACI Hardening](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-aci-hardening.html), [Troubleshoot In-band and Out-of-band Management](https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/218028-troubleshoot-aci-management-and-core-ser.html), [Managing APIC Using the REST API](https://www.cisco.com/c/en/us/td/docs/switches/datacenter/aci/apic/sw/4-x/rest-api-config/Cisco-APIC-REST-API-Configuration-Guide-401/Cisco-APIC-REST-API-Configuration-Guide-401_chapter_01.html).
