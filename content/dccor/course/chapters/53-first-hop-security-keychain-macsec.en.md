Topic 5.1 of DCCOR ends with three link-level protections on Nexus 9000 switches running NX-OS 10.6(x). **First-hop security** filters what end hosts send into a VLAN. **Keychains** hold and rotate the secrets that routing and redundancy protocols use to authenticate neighbors. **MACsec** (IEEE 802.1AE) encrypts every frame on a point-to-point Ethernet link. This chapter covers objectives 5.1.c (5.1.3), 5.1.d (5.1.4) and 5.1.e (5.1.5). Examples use leaf `N9K-1`, access VLAN 100 and uplink Ethernet1/49.

<!-- section: fhs-overview | objectives: 5.1.3 -->
## First-hop security features on NX-OS

First-hop security runs on the switch that faces the end nodes. Every feature below starts with `feature dhcp`: the IPv4 features refuse their commands without it, and the Security Configuration Guide uses the same command to enable the IPv6 features. `no feature dhcp` erases all DHCP configuration.

| Feature | Stops | Scope | TCAM region |
| --- | --- | --- | --- |
| DHCP snooping | Rogue DHCP servers | Global **and** per VLAN, trust per port | ing-redirect |
| Dynamic ARP Inspection (DAI) | ARP spoofing, cache poisoning | Per VLAN, trust per port | `arp-ether` |
| IP Source Guard (IPSG) | IP and MAC source spoofing | Per Layer 2 interface | `ipsg` (size 0 by default) |
| IPv6 RA Guard | Rogue router advertisements | Policy on interface or VLAN | ing-redirect carving, then ifacl (port policies) or FHS (VLAN policies) |
| DHCPv6 Guard | Rogue DHCPv6 servers and relays | Policy on interface or VLAN | ing-redirect carving, then ifacl (port policies) or FHS (VLAN policies) |
| IPv6 Snooping | Spoofed IPv6 addresses, ND attacks | Policy on interface or VLAN | ing-redirect carving, then ifacl (port policies) or FHS (VLAN policies) |

TCAM carving with `hardware access-list tcam region <region> <size>` takes effect only after `copy running-config startup-config` and a reload; the DAI configuration is refused until `arp-ether` is in effect. Cloud Scale 9300-X switches need no carving for IPSG.

> **Exam trap.** These features check traffic entering the first-hop switch: DAI performs no egress checking, and RA Guard and IPv6 Snooping work in the ingress direction only. They protect the local switch's hosts: a host on a switch without DAI can still poison caches in the same VLAN.

DHCP snooping, DAI and FHS are not supported on Nexus 9500 -R, -RX or -R2 line cards. DHCP snooping is not supported on VXLAN VLANs and does not work with DHCP relay on the same switch, because relay takes precedence. The exception is DAI: from 10.1(1), `ip dhcp relay dai` builds the binding database from the relay process (Nexus 9300-FX only, IPv4 only, no vPC, no IPSG).

<!-- section: dhcp-snooping-dai-ipsg | objectives: 5.1.3 -->
## DHCP snooping, DAI and IP Source Guard

Every interface is **untrusted** for DHCP snooping by default. On an untrusted port the switch drops server messages (DHCPOFFER, DHCPACK, DHCPNAK) and, with MAC address verification (on by default), packets whose source MAC differs from the client hardware address. Each DHCPACK adds a **binding**: MAC, IP, lease, type, VLAN and interface. Hosts behind trusted ports get none. DAI and IPSG read this table.

```text
N9K-1(config)# feature dhcp
N9K-1(config)# ip dhcp snooping
N9K-1(config)# ip dhcp snooping vlan 100
N9K-1(config)# ip arp inspection vlan 100
N9K-1(config)# ip arp inspection validate src-mac dst-mac ip
N9K-1(config)# interface ethernet 1/49
N9K-1(config-if)# ip dhcp snooping trust
N9K-1(config-if)# ip arp inspection trust
N9K-1(config-if)# exit
N9K-1(config)# interface ethernet 1/10
N9K-1(config-if)# ip verify source dhcp-snooping-vlan
N9K-1(config-if)# exit
N9K-1(config)# ip source binding 10.1.100.50 0000.5e00.5302 vlan 100 interface ethernet 1/11
```

Ethernet1/49 leads to the DHCP server, so it is trusted for DHCP and ARP. Snooping needs the feature, the global command **and** a VLAN. The fixed-address host on Ethernet1/11 gets a static entry.

```text
N9K-1# show ip dhcp snooping binding
MacAddress         IpAddress    LeaseSec   Type           VLAN    Interface
00:00:5E:00:53:01  10.1.100.21  6943       dhcp-snooping  100     Ethernet1/10
00:00:5E:00:53:02  10.1.100.50  infinite   static         100     Ethernet1/11
```

| Setting | Default |
| --- | --- |
| DHCP feature, global snooping, snooping per VLAN | Disabled |
| Snooping and DAI trust state | Untrusted on every interface |
| MAC address verification | Enabled |
| Option 82 insertion, strict validation | Disabled |
| DAI | Disabled on all VLANs, no additional validation |
| DAI log buffer | 32 entries (1–1024), dropped packets only |

**DAI** checks ARP requests and replies on untrusted ports against IP-to-MAC bindings; trusted ports skip every check. Trust links to other switches running DAI; leave hosts and switches without DAI untrusted. `validate` adds `src-mac`, `dst-mac` and `ip` (invalid and multicast addresses) checks. ARP ACLs are not supported, and a port channel's trust state applies to its members.

**IPSG** permits IP traffic only when source IP **and** MAC match a binding or an `ip source binding`; until then the port passes only DHCP. `ip dhcp snooping ipsg-excluded vlan <list>` exempts trunk VLANs. IPSG and port security cannot share an interface.

> **Exam trap.** Each `ip arp inspection validate` command **replaces** the previous one: `validate src-mac dst-mac` followed by `validate ip` leaves only the `ip` check.

> **Exam tip.** In a vPC, requests can reach one peer and replies the other. NX-OS uses CFSoE so that both peers see every DHCP packet and build the same bindings for clients behind vPC links. Keep the DHCP configuration identical on both peers.

<!-- section: ipv6-fhs | objectives: 5.1.3 -->
## IPv6 RA Guard, DHCPv6 Guard and IPv6 Snooping

The IPv6 features use named policies attached to an interface or to `vlan configuration <id>`.

```text
N9K-1(config)# ipv6 nd raguard policy HOSTS
N9K-1(config-raguard-policy)# device-role host
N9K-1(config-raguard-policy)# exit
N9K-1(config)# ipv6 dhcp guard policy DHCP-SRV
N9K-1(config-dhcpg-policy)# device-role server
N9K-1(config-dhcpg-policy)# exit
N9K-1(config)# interface ethernet 1/10
N9K-1(config-if)# ipv6 nd raguard attach-policy HOSTS
N9K-1(config-if)# exit
N9K-1(config)# interface ethernet 1/49
N9K-1(config-if)# ipv6 dhcp guard attach-policy DHCP-SRV
```

| Feature | Setting | Behavior |
| --- | --- | --- |
| RA Guard | `device-role host` | Accepts router solicitations; blocks RA and redirect messages |
| RA Guard | `device-role router` | Accepts solicitations, RA and redirects |
| RA Guard | `switch` / `monitor` | `switch` behaves like `host` (trunk label); `monitor` also receives solicitations |
| DHCPv6 Guard | `device-role client` / `server` | Client port blocks server packets; server port allows all DHCPv6. Client messages always pass |
| IPv6 Snooping | `device-role node` (default) / `switch` | Learns bindings from ND and DHCPv6; `limit address-count` caps them |
| IPv6 Snooping | `security-level glean` / `inspect` / `guard` | Learn only; learn and drop on issues; drop threats such as RA or DHCP server packets |

Optional RA checks (`hop-limit`, `managed-config-flag`, `other-config-flag`, `router-preference maximum`) and DHCPv6 `preference min`/`max` are skipped when not set. `trusted-port` disables a policy's policing. Router solicitations are not replicated to RA Guard ports, so router-facing ports need the `router` role. IPv6 Snooping must see client **and** server messages, so attach policies on both sides (at VLAN level with a relay). vPC peers need identical IPv6 snooping configuration: no consistency check covers it.

> **Exam trap.** RA Guard does not filter DHCPv6. A rogue DHCPv6 server on a host port is stopped by DHCPv6 Guard with `device-role client`, or by IPv6 Snooping at `guard` level.

<!-- section: keychains | objectives: 5.1.4 -->
## Keychains and key lifetimes

A keychain is a named list of keys. Each key has an ID, a key string and two lifetimes: the switch sends the key during its **send lifetime** and accepts it during its **accept lifetime**. Overlapping lifetimes give a hitless rollover. Keychains have three types, and each client accepts only its own:

| Type | Created with | Used by |
| --- | --- | --- |
| Classic | `key chain <name>` | OSPFv2, EIGRP, HSRP MD5 |
| MACsec | `key chain <name> macsec` | MACsec MKA pre-shared keys |
| TCP | `key chain <name> tcp` | BGP TCP Authentication Option (TCP-AO) |

```text
N9K-1(config)# key chain UNDERLAY
N9K-1(config-keychain)# key 1
N9K-1(config-keychain-key)# key-string 0 Leaf-Spine-Key1
N9K-1(config-keychain-key)# accept-lifetime 00:00:00 Jan 01 2027 23:59:59 Jul 01 2027
N9K-1(config-keychain-key)# send-lifetime 00:00:00 Jan 01 2027 23:59:59 Jun 30 2027
N9K-1(config-keychain-key)# cryptographic-algorithm HMAC-SHA-256
N9K-1(config-keychain-key)# exit
N9K-1(config-keychain)# key 2
N9K-1(config-keychain-key)# key-string 0 Leaf-Spine-Key2
N9K-1(config-keychain-key)# accept-lifetime 00:00:00 Jun 29 2027 infinite
N9K-1(config-keychain-key)# send-lifetime 00:00:00 Jun 30 2027 infinite
N9K-1(config-keychain-key)# cryptographic-algorithm HMAC-SHA-256
```

| Parameter | Value |
| --- | --- |
| Key ID | 0–65535; OSPFv2 accepts 0–255 only |
| Lifetimes | Always valid by default; UTC unless `local`; end at a time, after a `duration` in seconds or `infinite` |
| Key string | `0` clear text (default), `7` Cisco type 7, `6` AES (from 10.3(3)F) |
| `cryptographic-algorithm` (OSPFv2) | HMAC-SHA-1, -256, -384, -512 or MD5, one per key |

Type-6 needs `key config-key ascii` (EXEC mode, a 16–32 character primary key), then `feature password encryption aes`; `encryption re-encrypt obfuscated` converts existing secrets. `show key chain <name>` marks usable keys `[active]`.

> **Exam trap.** Key lifetimes follow the system clock. Without overlap between consecutive keys, a gap with no valid key drops the neighbors; synchronize clocks and overlap lifetimes.

<!-- section: keychain-clients | objectives: 5.1.4 -->
## Applying keychains to protocols

| Protocol | Keychain command |
| --- | --- |
| OSPFv2 | `ip ospf authentication message-digest` and `ip ospf authentication key-chain <name>` on the interface (overrides area authentication) |
| EIGRP | `authentication key-chain <name>` and `authentication mode md5` in the address family, or `ip authentication key-chain eigrp <tag> <name>` on the interface (overrides the process) |
| HSRP | `authentication md5 key-chain <name>` in HSRP group mode |
| BGP | `ao <name>` in neighbor or peer template mode, with a TCP keychain (from 10.4(2)F); `password` is TCP MD5, without a keychain |

```text
N9K-1(config)# interface ethernet 1/49
N9K-1(config-if)# ip ospf authentication message-digest
N9K-1(config-if)# ip ospf authentication key-chain UNDERLAY
```

**TCP-AO** (RFC 5925) replaces TCP MD5 (RFC 2385). A TCP keychain key is active only with all five settings: `send-id`, `recv-id`, `key-string`, `send-lifetime` and `cryptographic-algorithm` (AES-128-CMAC, HMAC-SHA-1 or HMAC-SHA-256). The **send-id** on one peer must equal the **recv-id** on the other (0–255, unique per chain). The youngest active key is used, and rollover needs at least **15 minutes** of overlap. MD5 on one peer and TCP-AO on the other is not supported; with both `password` and `ao` in a template, NX-OS uses TCP-AO. Here BGP-AO is a `key chain BGP-AO tcp`:

```text
N9K-1(config)# router bgp 65001
N9K-1(config-router)# neighbor 10.0.0.1
N9K-1(config-router-neighbor)# remote-as 65001
N9K-1(config-router-neighbor)# ao BGP-AO
```

> **Exam trap.** A MACsec keychain used by OSPF, or a classic keychain used as a TCP keychain by BGP, is not supported; NX-OS logs the type mismatch. Match the keychain type to the client.

<!-- section: macsec-concepts | objectives: 5.1.5 -->
## MACsec and MKA concepts

MACsec gives line-rate encryption and integrity checking **hop by hop**: each switch decrypts, can inspect and mark, then re-encrypts on the next MACsec link. NX-OS supports the **MACsec Key Agreement (MKA)** protocol only, not SAP, and one MACsec peer per interface.

- In a MACsec keychain the key ID is the **CAK name (CKN)** and the `key-octet-string` is the CAK. Both peers need the same pair.
- The **key server** generates the SAK that encrypts data and sets the operational cipher suite. `key-server-priority` ranges from 0 (highest) to 255, default 16.
- GCM-AES-128 and GCM-AES-256 use 32-bit packet numbers and rekey automatically at 75 % of 2^32 − 1 (about every 216 seconds at 10G line rate with 64-byte frames). The **XPN** suites use 64-bit numbers.
- MKA uses EAPOL frames, by default to 0180.c200.0003 with Ethernet type 0x888e.

| Policy setting | Default | Other values |
| --- | --- | --- |
| `cipher-suite` | GCM-AES-XPN-256 (system-default-macsec-policy) | GCM-AES-128, GCM-AES-256, GCM-AES-XPN-128 |
| `security-policy` | `should-secure`: unencrypted packets permitted | `must-secure`: packets without MACsec headers dropped |
| `sak-expiry-time` | 0 (rekey on packet-number rollover) | Seconds, minimum 30 from 10.5(3)F |
| `conf-offset` | CONF-OFFSET-0 | CONF-OFFSET-30, CONF-OFFSET-50 |
| `include-sci` | SCI included | `no include-sci` |

> **Exam trap.** `should-secure` still forwards unencrypted traffic while MKA is not secured. "Drop all traffic unless it is encrypted" needs `security-policy must-secure`.

<!-- section: macsec-config | objectives: 5.1.5 -->
## Configuring and verifying MACsec

```text
N9K-1(config)# feature macsec
N9K-1(config)# key chain KC-SPINE macsec
N9K-1(config-macseckeychain)# key 1000
N9K-1(config-macseckeychain-macseckey)# key-octet-string 0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef cryptographic-algorithm AES_256_CMAC
N9K-1(config-macseckeychain-macseckey)# exit
N9K-1(config-macseckeychain)# exit
N9K-1(config)# macsec policy MP-SPINE
N9K-1(config-macsec-policy)# cipher-suite GCM-AES-XPN-256
N9K-1(config-macsec-policy)# key-server-priority 0
N9K-1(config-macsec-policy)# security-policy must-secure
N9K-1(config-macsec-policy)# exit
N9K-1(config)# interface ethernet 1/49
N9K-1(config-if)# macsec keychain KC-SPINE policy MP-SPINE fallback-keychain KC-SPINE-FB
```

KC-SPINE-FB is a second MACsec keychain. Without `policy`, the interface uses **system-default-macsec-policy**. The octet string holds up to 64 hexadecimal characters (AES_128_CMAC or AES_256_CMAC), and a MACsec key ID has an even number of characters. A key without `send-lifetime` never expires; among active keys, the latest start time wins.

The **fallback keychain** starts a backup session when the primary fails on a CKN mismatch or an expired key. It holds one key with an infinite lifetime, whose CKN differs from every primary CKN.

```text
N9K-1# show macsec mka session interface ethernet 1/49
Interface      Local-TxSCI# Peers   Status        Key-Server     Auth Mode
-------------- -------------------- --------- ------------- -------------- -------------
Ethernet1/49   70df.2fdc.baf4/0001      0     Pending       Yes            PRIMARY-PSK
Ethernet1/49   70df.2fdc.baf4/0001      1     Secured       No             FALLBACK-PSK
```

The primary session has no peer and stays **Pending**; the fallback session protects the link. Check the primary CKN and key on both ends. `show macsec mka session detail` adds the CKN, priority and operational cipher suite; `show macsec policy` lists policies.

| Guideline | Detail |
| --- | --- |
| Interfaces | Layer 2 ports, Layer 3 routed ports, port channels. Since 9.3(1), MACsec is configured on the port-channel **member ports**, not on the port-channel interface (regular or vPC) |
| Flow control | Link-level flow control and **PFC** are not supported with MACsec |
| Licensing | Security license, consumed once a MACsec keychain is applied to an interface |
| Disable | `macsec shutdown` (global) keeps the configuration |

> **Exam trap.** MACsec needs MKA peers on both ends of one link; it is not end-to-end fabric encryption. A lossless RoCEv2 link relying on PFC cannot also run MACsec on Nexus 9000.

<!-- section: key-points -->
## Key points

- `feature dhcp` first; snooping needs the global command and a VLAN list; ports are untrusted by default.
- DAI and IPSG check the snooping binding table or static bindings; `validate` replaces itself; DAI needs `arp-ether`, IPSG `ipsg` TCAM (reload).
- RA Guard (`host`, `router`), DHCPv6 Guard (`client`, `server`) and IPv6 Snooping (`glean`, `inspect`, `guard`) are policies on interfaces or VLANs.
- Keychains: key ID 0–65535 (OSPFv2 0–255), lifetimes infinite and UTC by default; overlap them; classic, `macsec` and `tcp` types are not interchangeable.
- BGP TCP-AO: `ao` with a TCP keychain, send-id equal to the peer's recv-id, 15 minutes overlap.
- MACsec: MKA only, CKN and CAK in a `macsec` keychain, key-server priority 16, default GCM-AES-XPN-256 and `should-secure`, fallback CKN distinct, configured on port-channel member ports, no PFC.
