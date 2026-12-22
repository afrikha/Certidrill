A branch that sends its internet traffic to a secure internet gateway (SIG) depends on a tunnel, on a health probe and on a routing decision. When users lose the internet, any of the three can be the cause. Objective 5.1.4 covers the IPsec tunnel that you configure yourself on an IOS XE router (chapter 35), objective 5.3.2 the tunnels that Catalyst SD-WAN builds (chapter 42). The examples use Cisco Secure Access, which replaces Cisco Umbrella SIG; Zscaler appears where the outputs differ.

<!-- section: three-questions | objectives: 5.1.4, 5.3.2 -->
## Three questions, in order

| Question | Autonomous IOS XE | Catalyst SD-WAN |
| --- | --- | --- |
| Is the tunnel up? | `show crypto ikev2 sa`, `show crypto session detail` | `show sse all`, `show sdwan secure-internet-gateway tunnels` |
| Is it healthy at layer 7? | Not checked by the tunnel itself | `show endpoint-tracker` |
| Is traffic sent into it, and does it come back? | Route map or BGP, packet counters | Service route or policy, `show ip route vrf` |

Then compare with the provider's view. In Secure Access, open **Connect > Network Connections > Network Tunnel Groups**:

| Status of the group | Meaning | Consequence |
| --- | --- | --- |
| Connected | Secure Access receives and logs traffic from a tunnel | Normal |
| Warning | One hub has no active tunnel | Traffic flows, redundancy is lost |
| Disconnected | Both hubs are down, no active tunnel | The site has no path through the group |

**Warning is a fault to repair**, even if no user complains: Cisco asks for a primary and a backup tunnel, because maintenance of one data center interrupts a site that has only one.

> **Exam tip.** Read the symptom for its scope. One site down: its tunnel, its probe or its route. All sites correct and one application blocked: look at the access rules of the gateway before the tunnel.

<!-- section: iosxe-negotiation | objectives: 5.1.4 -->
## IOS XE: the tunnel doesn't come up

The method of chapter 52 applies: path, IKE SA, IPsec SA. What changes is the **identity**. Secure Access recognizes a router by the tunnel ID, a text in email form, together with the passphrase. This is why the router may sit behind NAT without a fixed public address.

A healthy tunnel, from a router behind NAT:

```text
R1# show crypto ikev2 sa
IPv4 Crypto IKEv2 SA
Tunnel-id Local              Remote              fvrf/ivrf  Status
1         10.1.1.70/4500     198.51.100.86/4500  none/none  READY
      Encr: AES-GCM, keysize: 256, PRF: SHA256, Hash: None, DH Grp:20, Auth sign: PSK, Auth verify: PSK
      Life/Active Time: 86400/255 sec
```

| Symptom | Probable cause | Correction |
| --- | --- | --- |
| No SA, requests without an answer | UDP 500 or 4500 filtered, wrong data center address | Open both ports; use an address of the tunnel group |
| Authentication refused | `identity local email` or the key differs from the tunnel group | Copy the tunnel ID and the passphrase again |
| No proposal chosen | Algorithms outside the supported list | AES-GCM-256, group 19 or 20 |
| First tunnel up, second one never stable | Both tunnels use the same local and remote identity pair | One tunnel ID per tunnel, such as `branch1+tunnel2@…` |
| Second tunnel interface to the same data center refused | Two interfaces with the same source and destination | One loopback per tunnel as the source |
| Tunnel up, lost at each reconnection or rekey | **PFS** enabled on the router | Remove `set pfs`, or follow Cisco's rekey conditions |

The last line surprises engineers who come from Google Cloud, where PFS is required. [Cisco's parameter page](https://securitydocs.cisco.com/docs/csa/olh/120435.dita) warns that with PFS a tunnel to Secure Access can be established and then **fail to rekey and lose service**. Its hub prefers child SAs without PFS.

Correct the identity in the IKEv2 profile, then restart the tunnel:

```text
R1(config)# crypto ikev2 profile SSE-TUNNEL-2
R1(config-ikev2-profile)# match identity remote address 198.51.100.87 255.255.255.255
R1(config-ikev2-profile)# identity local email branch1+tunnel2@org-id-sse.cisco.com
R1(config-ikev2-profile)# exit
R1(config)# interface Tunnel2
R1(config-if)# shutdown
R1(config-if)# no shutdown
```

> **Exam trap.** Without `identity local`, a router with a pre-shared key presents its IP address. The key can be right and the tunnel still refused, because the identity isn't the tunnel ID.

<!-- section: iosxe-traffic | objectives: 5.1.4 -->
## IOS XE: tunnel up, no internet

`UP-ACTIVE` proves the negotiation only. Look at the counters of the session:

```text
R1# show crypto session detail
Interface: Tunnel1
Session status: UP-ACTIVE
Peer: 198.51.100.86 port 4500 fvrf: (none) ivrf: (none)
  IPSEC FLOW: permit ip 0.0.0.0/0.0.0.0 0.0.0.0/0.0.0.0
        Active SAs: 2, origin: crypto map
        Inbound:  #pkts dec'ed 0 drop 0 life (KB/Sec) 4608000/2499
        Outbound: #pkts enc'ed 0 drop 0 life (KB/Sec) 4608000/2499
```

**Both counters at 0**: the router never sends user traffic into the tunnel. With policy-based routing, check that the route map is applied to the LAN interface that receives the traffic, that its access list matches the users' subnet, and that `set interface` names the tunnel. With BGP, check that the session is up and that the expected routes are installed.

**Encrypted rises, decrypted stays at 0**: Secure Access receives the packets and the return path fails. By default, it sends only the private RFC 1918 ranges back into the tunnel. Two corrections:

| Situation | Correction |
| --- | --- |
| Static routing, users with public source addresses | Add the range to the **client-reachable prefixes** of the group; it must be unique in the organization |
| BGP | Advertise the users' prefixes to Secure Access, but never a default route, which isn't supported |

Also remove any `ip nat` command from the tunnel interface: Cisco asks that no NAT be applied to traffic sent to Secure Access.

**Large transfers hang, ping works**: the inner packet [may not exceed **1,390 bytes**](https://securitydocs.cisco.com/docs/csa/olh/120419.dita), and packets above it are dropped. Set `ip mtu 1390` and `ip tcp adjust-mss 1350` on the tunnel interface, and leave the MTU of the physical interfaces alone.

**BGP stays down over a healthy tunnel**: compare the ASN with the field "Peer (Secure Access) BGP AS" of the group. Organizations created since November 2025 use 32644, older ones 64512. A router that itself uses 64512 can't peer with a group in 64512. Above 10,000 routes, Secure Access resets the session.

**Slow at peak hours**: one tunnel carries up to 1 Gbps. Add tunnels with ECMP, and check that the prefixes received from both peers are identical, otherwise the router installs one path only.

<!-- section: sdwan-provisioning | objectives: 5.3.2 -->
## SD-WAN: the automatic tunnel isn't created

With automatic tunnels, SD-WAN Manager calls the provider's API and the WAN Edge builds the tunnel. On the device, one command summarizes the result for Secure Access:

```text
Edge1# show sse all
***************************************
 SSE Instance Cisco-Secure-Access
***************************************
 Tunnel name : Tunnel16000001
 Site id: 2
 Tunnel id: 655184839
 HA role: Active
 Local state: Up
 Tracker state: Up
 Destination Data Center: 198.51.100.88
 Tunnel type: IPSEC
 Provider name: Cisco Secure Access
```

If the instance is missing or its local state isn't Up, work through the prerequisites:

| Symptom | Cause | Correction |
| --- | --- | --- |
| Provisioning error in **Monitor > Logs > Audit Logs** (search "sse") | API key wrong, expired or without write permission on network tunnel groups | Correct the credentials in SD-WAN Manager |
| Nothing is created | Policy group associated but not deployed | Deploy it |
| Provider names don't resolve | Domain lookup is disabled by default | Enable it in the System Profile, give VPN 0 a DNS server |
| No path to the provider from VPN 0 | No NAT outside WAN interface, or no direct internet access configuration | Correct the transport side |
| Failure after a rebuild of the same router | The old network tunnel group still exists in Secure Access | Delete it there, then provision again |
| Change of provider refused | The previous tunnels still exist | Delete and deploy first, then add the new provider |

The fifth line has a documented reason: deleting the tunnels in SD-WAN Manager **doesn't delete** the group on the Secure Access side.

> **Exam trap.** Secure Access tunnels are configured in a **policy group**. If the scenario uses device templates and asks why the automatic Secure Access option is missing, the correction is the move to policy groups, not another API key.

<!-- section: sdwan-tracker | objectives: 5.3.2 -->
## SD-WAN: tunnel up, traffic not using it

This is the most typical case of 5.3.2. The WAN Edge sends an HTTP probe through each tunnel, the **layer 7 health check**. If the probe fails or exceeds its threshold, the IKE session **stays up** but the routes that use the tunnel are withdrawn. SD-WAN Manager shows the tunnel as **Degraded**.

```text
Edge1# show endpoint-tracker
Interface       Record Name             Status   RTT in msecs   Probe ID   Next Hop
Tunnel100002    #SIGL7#AUTO#TRACKER     Up       194            44         None
Edge1# show logging | include SIG
 ... Tracker entry Tunnel100001/#SIGL7#AUTO#TRACKER state => DOWN
```

| Reading | Cause | Correction |
| --- | --- | --- |
| Down on one tunnel | The provider's data center or the path to it | Let the backup carry the traffic, check the provider's status |
| Down on **all** tunnels, IKE up | The probe itself fails: DNS, source address, inspection | See below |
| Up and Down alternate | RTT close to the threshold | Compare the RTT with the threshold before you change it |

With default values, the threshold is 300 ms, the interval 60 seconds and the multiplier 3. `show endpoint-tracker records` displays those in use. When all probes fail, verify that:

- the endpoint name resolves (`ip domain lookup`, a DNS server reachable from the router);
- DNS and internet traffic leave through the same interface;
- the tracker has a private /32 source address that isn't in 169.254.0.0/16;
- a firewall policy on the router inspects DNS and HTTPS from the **self zone**.

If the tracker is up, the fault is the redirection. Traffic enters the tunnel through a service route in the service VPN or through a policy. The routing table shows the result:

```text
Edge1# show ip route vrf 1
S*    0.0.0.0/0 [2/65535], Tunnel100002
                [2/65535], Tunnel100001
```

No such default route: add the service route of type SIG or SSE to the service VPN, or correct the Application Priority & SLA policy.

> **Exam trap.** "IKE is READY but users have no internet" doesn't call for a change of the IKE proposal. Read the tracker, then the route.

<!-- section: sdwan-views | objectives: 5.3.2 -->
## SD-WAN: the views in SD-WAN Manager and other providers

| View | Use |
| --- | --- |
| Monitor > Security | Share of SIG/SSE tunnels that are up, down or degraded |
| Monitor > Tunnels > SIG/SSE Tunnels | Local and remote state, high-availability pair, tracker of each tunnel |
| Monitor > Logs > Events | History: `ftm-tunnel` for Umbrella, `ftm-zia` for Zscaler |
| Monitor > Logs > Audit Logs | Provisioning errors |

Compare the **local** and the **remote** state of each tunnel before you change anything: they come from the two ends.

For Zscaler, `show sdwan secure-internet-gateway zscaler tunnels` gives the state of the provisioning and the last HTTP response of the API. A code **401** on the authentication request means a wrong user name, password or partner key. If the credentials are correct, check the clock: a router without NTP can fail the API calls. For a GRE tunnel that isn't recreated, look for the old static IP address still registered at Zscaler.

Two tunnels to different data centers form an **active/backup pair**. If a failover never happens although the active data center is unreachable for users, check that a tracker is attached to the tunnel: the tracker is what withdraws the routes of a tunnel that is still up.

<!-- section: key-points -->
## Key points

- Three questions: is the tunnel up, is the probe healthy, is traffic routed into it and back?
- Secure Access identifies the router by its tunnel ID (`identity local email`) and passphrase; each tunnel needs its own identity pair.
- PFS toward Secure Access can break the rekey; it is required toward Google Cloud.
- Return traffic follows RFC 1918 by default: add other ranges as client-reachable prefixes, or advertise them with BGP. Never advertise a default route.
- Inner MTU 1,390 bytes, MSS 1,350.
- SD-WAN: `show sse all` for the tunnel, `show endpoint-tracker` for the layer 7 probe, `show ip route vrf` for the redirection.
- Degraded means tunnel up, probe failed, routes withdrawn.
- Deleting a tunnel in SD-WAN Manager leaves the network tunnel group in Secure Access.
