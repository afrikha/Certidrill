A tunnel to a cloud has two ends, and you see only one of them on the router. Objective 5.1.2 asks you to diagnose IPsec between an IOS XE router and Azure VPN Gateway, objective 5.1.3 the same with Google Cloud HA VPN. This chapter reads the router first, then the provider's status and logs. The configurations are in chapters 33 and 34, the method applied to AWS in chapter 51, and BGP inside the tunnel in chapter 54.

<!-- section: method | objectives: 5.1.2, 5.1.3 -->
## Four layers, from the bottom

Find the lowest broken layer: everything above it is a consequence.

| Layer | What must work | First evidence on the router |
| --- | --- | --- |
| Path | UDP 500, UDP 4500 when NAT is present, and ESP (IP protocol 50) without NAT | Requests retransmitted, no answer |
| IKE SA | Peer addresses, proposal, identity, pre-shared key | `show crypto ikev2 sa` |
| IPsec SA (child SA) | Transform set, PFS group, traffic selectors | `show crypto session detail`, `show crypto ipsec sa` |
| Traffic | Routes, cloud firewall rules, MTU | Packet counters, ping through the tunnel |

IKEv2 names its refusals. The notification, and **who sends it**, tell you which configuration to open:

| Notification (RFC 7296) | Meaning | Look at |
| --- | --- | --- |
| `NO_PROPOSAL_CHOSEN` during the first exchange | No common IKE algorithms | IKEv2 proposal and policy |
| `NO_PROPOSAL_CHOSEN` for the child SA | No common ESP algorithms | Transform set, PFS |
| `INVALID_KE_PAYLOAD` | The peer wants another Diffie-Hellman group | `group` in the proposal |
| `AUTHENTICATION_FAILED` | Key or identity refused | Keyring, identities |
| `TS_UNACCEPTABLE` | Traffic selectors refused | VTI or crypto map, cloud selectors |

Without any notification, the router repeats its request, then abandons the negotiation after five attempts and starts again: packets are dropped on the path. Check the access lists, then capture the packets (`monitor capture`) on the WAN interface.

> **Exam tip.** Silence points to the path or to a wrong peer address. A refusal points to a parameter.

<!-- section: router-outputs | objectives: 5.1.2, 5.1.3 -->
## Reading the router

Start with the IKE SA:

```text
R1# show crypto ikev2 sa
IPv4 Crypto IKEv2 SA
Tunnel-id Local              Remote             fvrf/ivrf  Status
1         203.0.113.10/500   198.51.100.4/500   none/none  READY
      Encr: AES-GCM, keysize: 256, PRF: SHA384, Hash: None, DH Grp:20, Auth sign: PSK, Auth verify: PSK
      Life/Active Time: 86400/255 sec
```

`READY` means that both ends agreed on the algorithms and authenticated each other. Port **4500** means that NAT was detected. Then look at the session:

```text
R1# show crypto session detail
Interface: Tunnel1
Session status: UP-ACTIVE
Peer: 198.51.100.4 port 500 fvrf: (none) ivrf: (none)
  IKEv2 SA: local 203.0.113.10/500 remote 198.51.100.4/500 Active
  IPSEC FLOW: permit ip 0.0.0.0/0.0.0.0 0.0.0.0/0.0.0.0
        Active SAs: 2, origin: crypto map
        Inbound:  #pkts dec'ed 0 drop 0 life (KB/Sec) 4608000/2499
        Outbound: #pkts enc'ed 412 drop 0 life (KB/Sec) 4607951/2499
```

| Output | Reading | Next step |
| --- | --- | --- |
| No IKE SA | IKE never completed | Path, peer address, proposal, key |
| `UP-IDLE` | IKE SA present, no IPsec SA | Transform set, selectors |
| `UP-ACTIVE`, encrypted and decrypted both rise | The tunnel carries traffic | Routes, hosts, MTU |
| `UP-ACTIVE`, encrypted rises, **decrypted stays at 0** | Nothing comes back | Cloud status, cloud routes and firewall rules |
| `UP-ACTIVE`, encrypted stays at 0 | The router sends nothing into the tunnel | Local routing toward the tunnel |

The output above is the fourth case.

`show crypto ipsec sa` adds the selectors (`local ident`, `remote ident`), the path MTU and PFS (`N` before the first rekey). For a negotiation that fails, limit the debug to one peer first:

```text
R1# debug crypto condition peer ipv4 198.51.100.4
R1# debug crypto ikev2
```

After a correction, `clear crypto session remote 198.51.100.4` deletes the SAs of that peer. Without a parameter, it deletes **all** sessions.

<!-- section: azure-checks | objectives: 5.1.2 -->
## Azure: from the connection status to the logs

In Azure, the tunnel state is the status of the **connection** resource (portal, or `connectionStatus` in `az network vpn-connection show`). When it isn't connected, compare the two ends:

| Check | Frequent error | Correction |
| --- | --- | --- |
| Local network gateway, IP address | Not the public address of the router | Enter the router's public address |
| Tunnel destination on the router | Address of the wrong gateway instance | Use the public address of each instance |
| Shared key | Different on the connection and in the keyring | Set the same key at both ends |
| Local network gateway, address space | Contains the router's own public address: sporadic disconnections | Remove it |
| GatewaySubnet | A route table or network security group blocks traffic | Remove it, then test again |

The gateway **doesn't answer ping** on its local address: test with a virtual machine. With a router **behind NAT**, the on-premises device must initiate the tunnel.

Azure offers two resets. Resetting the **connection** touches that connection only. Resetting the **gateway** reboots the active instance: the tunnels are briefly interrupted, and evidence can be lost.

The gateway's diagnostic logs say more than a status:

| Log | Question it answers |
| --- | --- |
| `GatewayDiagnosticLog` | Did somebody change the configuration? |
| `TunnelDiagnosticLog` | When did the tunnel connect and disconnect, on which instance? |
| `IKEDiagnosticLog` | What was sent and received during the negotiation? |
| `RouteDiagnosticLog` | Did static routes or BGP sessions change? |

In `TunnelDiagnosticLog`, a disconnection on one instance followed within seconds by a connection on the **other** instance is a gateway failover (maintenance or reset). A disconnection and a connection on the **same** instance indicate a network glitch, a DPD timeout or a disconnection sent by the on-premises device.

> **Exam trap.** A change of instance in the tunnel log is normal behavior of the service. The correction is a design that survives it (chapter 33), not a new IKE proposal.

<!-- section: azure-proposals | objectives: 5.1.2 -->
## Azure: proposal and PFS mismatches

**Symptom.** The path is clean, and the first exchange ends with `NO_PROPOSAL_CHOSEN` or `INVALID_KE_PAYLOAD`. The router proposes AES-GCM-256, SHA-384 and group 20; the connection has no custom policy.

**Cause.** With its [default policy](https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpn-devices), a route-based Azure gateway uses only Diffie-Hellman **group 2** for IKE.

**Correction.** Don't add group 2 to the router. Attach a **custom IPsec/IKE policy** to the connection. From then on, [Azure sends and accepts only that exact combination](https://learn.microsoft.com/en-us/azure/vpn-gateway/ipsec-ike-policy-howto), so every line must match:

| Azure policy field | Example | IOS XE counterpart |
| --- | --- | --- |
| IKE encryption | GCMAES256 | `encryption aes-gcm-256` |
| IKE integrity | SHA384 (used as PRF with GCM) | `prf sha384` |
| DH group | ECP384 | `group 20` |
| IPsec encryption and integrity | GCMAES256 for both | `esp-gcm 256` |
| PFS group | ECP384 | `set pfs group20` |
| SA lifetime | 27,000 s | Local value, needn't match |

**Second symptom.** The PFS groups differ. In IKEv2, IKE_AUTH creates the first child SA without its own Diffie-Hellman exchange, so a disagreement can stay hidden until the first **rekey**: the tunnel works, then drops. Azure's documentation describes both results, a tunnel that drops and, in the [FAQ](https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-vpn-faq), a connection that can't be established. In both cases, compare the PFS group of the policy with `set pfs`. If the router doesn't use PFS, select None.

Check the DPD timeout too: 45 seconds by default. Values below 30 make the gateway rekey aggressively, and the connection seems to disconnect.

> **Exam trap.** A custom policy accepts one combination per connection: there is no second proposal to add in Azure.

<!-- section: google-statuses | objectives: 5.1.3 -->
## Google Cloud: read the tunnel status

Each HA VPN tunnel has a [status](https://docs.cloud.google.com/network-connectivity/docs/vpn/how-to/checking-vpn-status):

```text
gcloud compute vpn-tunnels describe tunnel-0 \
  --region=europe-west1 --format='flattened(status,detailedStatus)'
```

| Status | Google's explanation | Next step |
| --- | --- | --- |
| Waiting for full config | The route configuration is being prepared | Cloud Router interface and BGP peer |
| First handshake | IKE is in progress, and may have failed at least once | Tunnel logs, peer address |
| Authorization error | The handshake failed | Tunnel logs |
| Negotiation failure | The configuration was rejected, possibly because of a denylist | Tunnel logs, then Google Cloud support |
| No incoming packets | Nothing arrives from the peer | Router, path, UDP 500 and 4500, ESP |
| Established | The tunnel is up | BGP |

Read the other messages on the [troubleshooting page](https://docs.cloud.google.com/network-connectivity/docs/vpn/support/troubleshooting): they rarely name the wrong parameter, the logs do.

**Established says nothing about routes.** The VPN page shows a separate BGP session status, and HA VPN always needs BGP: without routes from the router, Google Cloud reaches nothing on-premises.

For redundancy, `gcloud compute vpn-gateways get-status` returns `CONNECTION_REDUNDANCY_MET`, or `CONNECTION_REDUNDANCY_NOT_MET` with a reason such as `INCOMPLETE_TUNNELS_COVERAGE`.

NAT in front of the router must be one-to-one and forward UDP 500 and UDP 4500.

> **Exam tip.** "No incoming packets" in Google Cloud and rising encryption counters on the router describe one fault: the packets are lost between the two.

<!-- section: google-ciphers | objectives: 5.1.3 -->
## Google Cloud: ciphers, rekey and logs

Cloud VPN writes its negotiation to Cloud Logging, under the resource type `vpn_gateway`. Search for these texts:

| Log text | Meaning | Correction |
| --- | --- | --- |
| `establishing IKE_SA failed, peer not responding` | No answer from the router | Path, peer address |
| `no-proposal-chosen` | No common cipher | Align the IKEv2 proposal or the transform set |
| `Peer proposal: DOES NOT HAVE DIFFIE_HELLMAN_GROUP` | Diffie-Hellman group mismatch | Align `group` and `set pfs` |
| `with pre-shared key successful` | The key is right | Look at the child SA |
| `received DELETE for ESP CHILD_SA` | The router closed the SA | Rekey settings on the router |

[**PFS is required**](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/supported-ike-ciphers) by Cloud VPN in phase 2: check that `set pfs` is present in the IPsec profile.

**Symptom: the tunnel goes down for a few seconds at regular intervals.** Google describes the cause as a peer that doesn't rekey: the connection is established again right after the SA is deleted. Compare the interval with Google's lifetimes, 36,000 seconds for IKE and **10,800 seconds** for the child SA, then check `set security-association lifetime seconds` and the PFS group on the router.

IOS XE also sends a configuration-exchange request by default with a tunnel interface, and Cisco warns that the IKEv2 negotiation can fail if the peer doesn't process it. The correction is in the IKEv2 profile:

```text
R1(config)# crypto ikev2 profile GCP-IKE
R1(config-ikev2-profile)# no config-exchange request
```

<!-- section: up-but-no-traffic | objectives: 5.1.2, 5.1.3 -->
## Tunnel up, application down

**Selectors.** A static VTI always proposes "any to any". That fits HA VPN, whose selectors are always 0.0.0.0/0 at both ends, and an Azure route-based connection with its default settings. If `UsePolicyBasedTrafficSelectors` is set to True in Azure, the peer must define one pair for each combination of on-premises and virtual network prefix, which a plain VTI doesn't do. Set it to False, unless the peer really is policy-based.

**MTU.** Ping works, a large transfer hangs: large packets are lost.

Neither provider supports ESP packets that are fragmented after encapsulation. For Google Cloud, the largest inner packet with AES-GCM is 1,406 bytes, or 1,398 with NAT-T. Test it with the DF bit:

```text
R1# ping 10.30.1.10 df-bit size 1406
```

Then correct the router: `ip mtu` on the tunnel interface, and `ip tcp adjust-mss` 40 bytes lower for IPv4. Both gateways also clamp the TCP MSS (Azure at 1,360 bytes over the internet), but UDP depends on `ip mtu` and on ICMP "fragmentation needed" messages, which the firewall rules must allow.

**Filters.** One virtual machine doesn't answer: check the network security group in Azure or the VPC firewall rules in Google Cloud. A ping needs a rule that allows ICMP, and a ping from the router uses the **tunnel address** as its source by default. It can fail while users succeed: add `source` with the LAN interface.

<!-- section: key-points -->
## Key points

- Diagnose from the bottom: path, IKE SA, IPsec SA, traffic.
- `READY` and `UP-ACTIVE` are the healthy states; encrypted packets without decrypted packets mean that nothing returns.
- Azure's default policy uses group 2 for IKE: attach a custom policy, and match every algorithm. SA lifetimes needn't match.
- In IKEv2, a PFS mismatch can stay hidden until the first rekey. Cloud VPN requires PFS.
- Google's "No incoming packets" is a path problem; "Established" says nothing about BGP.
- Large packets lost: `ip mtu` and `ip tcp adjust-mss` on the tunnel, 1,406 bytes for AES-GCM to Google Cloud.

