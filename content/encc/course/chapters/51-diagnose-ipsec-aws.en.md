An AWS Site-to-Site VPN connection fails in a few well-known ways, and nearly all of them leave evidence at both ends. The skill is to find the lowest layer that fails and to correct only that one. This chapter sets out the method, applies it to a tunnel between an IOS XE router and AWS, and reads the evidence on the router and in Amazon CloudWatch. The configuration is in chapters 31 and 32, BGP faults are treated in chapter 54, and chapter 52 applies the same method to Azure and Google Cloud.

<!-- section: method | objectives: 5.1.1 -->
## The method: four layers, two tunnels

AWS's own [troubleshooting guide for Cisco devices](https://docs.aws.amazon.com/vpn/latest/s2svpn/Cisco_Troubleshooting.html) checks four things in order: **IKE, IPsec, tunnel, BGP**. Each layer needs the one below it.

| Layer | Question | Evidence on R1 |
| --- | --- | --- |
| IKE | Did the two ends agree and authenticate? | `show crypto ikev2 sa`: `READY` |
| IPsec | Is there an SA in each direction? | `show crypto ipsec sa`: inbound and outbound ESP SAs `ACTIVE` |
| Tunnel | Is the interface up, does the inside address answer? | `show interfaces Tunnel1`, ping of the AWS inside address |
| Routing | Are prefixes exchanged and installed? | `show ip bgp summary`, `show ip route bgp` |

The example is the connection of chapter 32:

| | R1, on premises | AWS tunnel 1 | AWS tunnel 2 |
| --- | --- | --- | --- |
| Outside address | 198.51.100.10 | 203.0.113.11 | 203.0.113.12 |
| Inside address | 169.254.10.2/30 and 169.254.11.2/30 | 169.254.10.1/30 | 169.254.11.1/30 |
| BGP ASN | 65010 | 64512 | 64512 |

Both ends use IKEv2, a pre-shared key, AES-256, SHA2-256 and Diffie-Hellman group 19. R1 has one VTI per tunnel, Tunnel1 and Tunnel2.

**Every VPN connection has two tunnels.** Diagnose them separately. If one works and the other fails with the same configuration, compare the values that belong to each tunnel: outside address, inside address and pre-shared key. If both fail in the same way, look for a common cause: access list, NAT, proposal, or the wrong customer gateway address in AWS.

> **Exam trap.** AWS's page shows `show crypto isakmp sa` and the state `QM_IDLE`. These belong to IKEv1. With an IKEv2 configuration, that command proves nothing: use `show crypto ikev2 sa` and look for `READY`.

<!-- section: ike-no-answer | objectives: 5.1.1 -->
## IKE: no answer, or a refusal

**Symptom.** Tunnel1 is down, and the IKE SA never completes:

```text
R1# show crypto ikev2 sa detailed
Tunnel-id Local              Remote              fvrf/ivrf   Status
1         198.51.100.10/500  203.0.113.11/500    none/none   IN-NEG
      Life/Active Time: 86400/0 sec
      Status Description: Initiator waiting for INIT response
      Local spi: 5B2C94D17E03A6F8     Remote spi: 0000000000000000
```

**Reading.** R1 sent its first message and received nothing: the remote SPI is all zeros. No parameter has been compared yet, so changing the proposal or the key is useless.

| Cause | Check | Correction |
| --- | --- | --- |
| A firewall or ACL blocks the exchange | [Rules for each AWS outside address](https://docs.aws.amazon.com/vpn/latest/s2svpn/FirewallRules.html), both directions | Permit UDP 500 and ESP (IP protocol 50); add UDP 4500 with NAT |
| Wrong peer | `tunnel destination` and keyring address | Use the outside address of **that** tunnel |
| AWS does not know the router | IP address of the customer gateway in AWS | Enter the public address of R1, after NAT if there is one |
| Nobody starts the negotiation | Startup action of the tunnel | See below |

**Who starts?** With the default startup action, **Add**, AWS waits: the customer side must begin, when traffic needs the tunnel. With **Start**, AWS begins; this requires IKEv2 and a customer gateway defined by its IP address. A quiet tunnel can also go down for lack of traffic, usually after 10 seconds of idle time; AWS suggests [keepalive pings](https://docs.aws.amazon.com/vpn/latest/s2svpn/initiate-vpn-tunnels.html), such as an IP SLA probe, or the Start action.

**When there is an answer but it is a refusal**, the parameters differ:

| Evidence | Meaning | Correction |
| --- | --- | --- |
| `NO_PROPOSAL_CHOSEN` in reply to IKE_SA_INIT | No common IKE algorithm or group | Align the IKEv2 proposal with the phase 1 options of the tunnel |
| `AUTHENTICATION_FAILED` in IKE_AUTH | Key or identity refused | Copy the key of the right tunnel; check the identities behind NAT |

The tunnel options in AWS are lists. If they are restricted to AES-256, SHA2-256 and group 19, a router that offers AES-128 and group 14 is refused, even though both are in the AWS catalog. For strong security, restrict the lists **and** align the router; do not reopen the weak values to make the tunnel come up. The sample configurations that AWS supplies state minimum values (AES-128, SHA-1, group 2) and are meant to be changed.

> **Exam trap.** Behind NAT, R1 sends its private address as its identity while AWS knows the public one. AWS asks for an explicitly configured IKE identity on such a device: `identity local address` with the public address, in the IKEv2 profile.

To see the exchange, use `debug crypto ikev2` limited to one peer (`debug crypto condition peer ipv4 203.0.113.11`), or an embedded packet capture on the WAN interface. The capture shows which side sends the refusal, and the move from UDP 500 to UDP 4500 in IKE_AUTH when NAT is detected.

<!-- section: aws-side-evidence | objectives: 5.1.1 -->
## The AWS side: status, metric and logs

**CloudWatch metric.** [`TunnelState`](https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-cloudwatch-vpn.html) does not have the same meaning for every connection:

| Connection | 1 | 0 |
| --- | --- | --- |
| Static routing | Tunnel up | Tunnel down |
| BGP | BGP session **established** | Any other state |

For a whole connection, a value between 0 and 1 means that at least one tunnel isn't up. With BGP, a value of 0 may hide a healthy IPsec tunnel whose BGP session is down: read R1 before you touch the crypto configuration. `TunnelDataIn` counts what AWS receives from R1, `TunnelDataOut` what it sends.

**Tunnel logs.** Site-to-Site VPN can publish [tunnel activity logs](https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-logs.html) to CloudWatch Logs. Each record gives the state of phase 1 and phase 2, whether DPD is enabled, whether NAT-T was detected, and a message:

| Message | Meaning | Correction |
| --- | --- | --- |
| `No Proposal Match Found` | The algorithms offered by R1 are not in the AWS lists | Proposal or transform set |
| `AWS tunnel detected a pre-shared key mismatch with cgw` | The keys differ | Key of that tunnel, at both ends |
| `Phase 2 was unable to establish while keeping Phase 1` | IKE is up, the child SA is refused | Transform set, PFS group |
| `Traffic Selector: TS_UNACCEPTABLE` | The selectors do not match | Selectors at both ends (next section) |
| `AWS tunnel DPD timed out after n retransmits` | AWS lost contact with R1 | Path, router, or one-way filtering |

IKEv2 has no real phases, but AWS keeps the words: phase 1 is the IKE SA, phase 2 the child SA that carries data. A separate tunnel **BGP log** gives the state of the session and the routes accepted or denied, with the reason, such as a wrong remote AS.

> **Exam tip.** The end that **refuses** knows why; the end that is refused only learns that it failed. If the router shows a vague failure, the AWS log often names the parameter.

<!-- section: ipsec-sa | objectives: 5.1.1 -->
## IPsec: selectors, PFS and lifetimes

**Symptom.** IKE is `READY`, `show crypto session` displays `UP-IDLE`: the IKE SA exists without an IPsec SA. The child SA was refused.

- **Selectors.** AWS Site-to-Site VPN is route-based. Its local and remote network CIDR values default to 0.0.0.0/0, which matches the "any to any" selector of a static VTI. If someone entered specific ranges in the tunnel options, or if R1 uses a crypto map with an ACL, the two ends disagree. Correction: leave 0.0.0.0/0 in AWS and use a VTI.
- **Several ACL entries.** AWS accepts **one pair of SAs per tunnel**. A policy-based router that creates a pair for each ACL entry does not fit: some networks work and others fail. Consolidate into one entry, or move to a VTI.
- **Encapsulation.** `tunnel mode gre ip` with protection does not work with AWS Site-to-Site VPN, which accepts no additional encapsulation such as GRE. Use `tunnel mode ipsec ipv4`.

**Symptom.** The tunnel comes up, works for some time, then fails at the rekey, often with `NO_PROPOSAL_CHOSEN`. **PFS** does not match. IKE_AUTH creates the first child SA without a new Diffie-Hellman exchange, so the mismatch appears only at the first rekey.

```text
R1# show crypto ipsec sa interface Tunnel1
interface: Tunnel1
   local  ident (addr/mask/prot/port): (0.0.0.0/0.0.0.0/0/0)
   remote ident (addr/mask/prot/port): (0.0.0.0/0.0.0.0/0/0)
   current_peer 203.0.113.11 port 500
    #pkts encaps: 1248, #pkts encrypt: 1248, #pkts digest: 1248
    #pkts decaps: 0, #pkts decrypt: 0, #pkts verify: 0
     PFS (Y/N): N, DH group: none
```

`PFS (Y/N): N` is **normal** before the first rekey, even when both ends are correct. Compare the configurations instead: `set pfs group19` in the IPsec profile and group 19 in the phase 2 options.

**Lifetimes.** AWS uses 28,800 seconds for phase 1 and 3,600 for phase 2 by default. The phase 2 value must be lower than the phase 1 value. AWS warns that lifetimes that differ from those of the customer gateway can interrupt the connection: set the same values on R1 (`lifetime` in the IKEv2 profile, `set security-association lifetime seconds` in the IPsec profile).

<!-- section: traffic | objectives: 5.1.1 -->
## The tunnel is up but no traffic passes

The counters of `show crypto ipsec sa` split the problem in two. In the output above, R1 encrypts 1,248 packets and decrypts none.

| Encaps | Decaps | Reading | Where to look |
| --- | --- | --- | --- |
| Rises | 0 | R1 sends, nothing returns | AWS side, or ESP filtered on the way back |
| 0 | 0 | R1 routes nothing into the tunnel | Route on R1, BGP session |
| 0 | Rises | AWS sends, R1 answers elsewhere | Return route on R1; the other tunnel |
| Rises | Rises | The tunnel works | Host, security group, MTU |

For the first case, continue in AWS in the direction of the packet:

1. **Prefix known to the gateway**: the on-premises prefix is a static route of the VPN connection, or received by BGP.
2. **Route table of the subnet**: a route to the on-premises prefix toward the virtual private gateway or transit gateway, entered by hand or by route propagation.
3. **Security group** of the instance, which is stateful, and **network ACL** of the subnet, which is stateless: permit both directions in the ACL.

Ping the AWS inside address first (`ping 169.254.10.1`). If it answers and an instance does not, the VPN is not at fault.

**Two tunnels, one direction each.** AWS chooses one tunnel to send traffic on premises, and R1 may send on the other. AWS supports this asymmetry, and the return may change when AWS moves to the healthy tunnel. A stateful firewall behind or on R1 that expects both directions on the same interface drops the replies. Allow asymmetric routing, or guide the choice with BGP attributes (chapter 36). ECMP over both tunnels needs BGP **and** a transit gateway; a virtual private gateway selects a single tunnel.

**MTU.** Small packets pass and large transfers hang. The tunnel endpoints do not support path MTU discovery. With AES-256 and SHA2-256 on a 1,500-byte path, the [largest inner packet](https://docs.aws.amazon.com/vpn/latest/s2svpn/cgw-best-practice.html) is 1,438 bytes without NAT-T (MSS 1,398) and 1,422 with it (MSS 1,382). Chapter 32 sets `ip mtu 1399` and `ip tcp adjust-mss 1359`, which fit both cases. Check that they are on **both** tunnel interfaces, then verify with `ping 169.254.10.1 size 1399 df-bit`.

> **Exam trap.** Test the backup before you need it. AWS can't disable a tunnel for you: shut down Tunnel1 on R1 and check that the traffic continues through Tunnel2.

<!-- section: key-points -->
## Key points

- Order: IKE, IPsec, tunnel, routing. Work on the lowest layer that fails, one tunnel at a time.
- `IN-NEG` with a remote SPI of zero: no answer. Check the path (UDP 500, UDP 4500, ESP) and the addresses, not the algorithms.
- By default, the customer side starts the tunnel. The Start action needs IKEv2 and the customer gateway's IP address.
- `NO_PROPOSAL_CHOSEN`: algorithms or group. `AUTHENTICATION_FAILED`: key or identity. `TS_UNACCEPTABLE`: selectors.
- `UP-IDLE`: IKE without IPsec SA. AWS wants one SA pair per tunnel, 0.0.0.0/0 selectors, no GRE.
- Failure at the first rekey: PFS mismatch. `PFS: N` before that is normal.
- For a BGP connection, `TunnelState` 0 means "BGP not established", not "IPsec down".
- Encaps without decaps: look at the AWS routes, security group and network ACL, then at the return path.
