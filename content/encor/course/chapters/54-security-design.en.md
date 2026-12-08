Objective 5.4 asks you to describe the building blocks of an enterprise security design rather than configure each product: threat defense across the network, endpoint security, next-generation firewalls, and two Cisco technologies built into the switching infrastructure, TrustSec (group-based segmentation with Security Group Tags) and MACsec (IEEE 802.1AE link encryption). Exam questions give a requirement ("encrypt traffic on the uplinks between two switches", "enforce policy by user role instead of IP address", "inspect traffic without being a routed hop") and ask which component or behavior meets it.

<!-- section: threat-defense | objectives: 5.4.1 -->
## Threat defense: layered security and the Cisco components

No single product stops every attack, so a threat defense design is **layered (defense in depth)**: controls at the network edge, inside the network, on the endpoints and in the cloud, sharing threat intelligence and telemetry so that what one layer detects, another can block.

| Layer or function | What it does | Cisco component |
| --- | --- | --- |
| Threat intelligence | Researches threats and feeds signatures, reputations and indicators to the products | Cisco Talos |
| Perimeter and internal segmentation | Stateful access control, application control, intrusion prevention, URL filtering, malware inspection | Cisco Secure Firewall (Firewall Threat Defense) |
| DNS layer | DNS requests precede IP connections, so requests to malicious or unwanted destinations are blocked before a connection is established, for all network devices, office locations and roaming users | Cisco Secure Access DNS Defense (formerly Cisco Umbrella DNS; Umbrella DNS end of sale on 2027-01-31) |
| Network telemetry and anomaly detection | Uses existing network data with behavioral modeling and machine learning to detect unknown malware and insider threats, including in encrypted traffic | Cisco Secure Network Analytics |
| Identity and access policy | Authenticates users and devices, checks posture, assigns authorization such as a Security Group Tag | Cisco Identity Services Engine (ISE) |
| Endpoint protection and response | Prevents, detects and responds to attacks on hosts | Cisco Secure Endpoint |
| Correlation and response | Unifies detections from several products and automates response playbooks | Cisco XDR |

Two ideas recur in design questions:

- **The network as a sensor**: switches and routers export telemetry (for example Flexible NetFlow) that analytics platforms use to detect anomalies such as a host scanning the network.
- **The network as an enforcer**: the infrastructure itself blocks or isolates traffic, with ACLs, TrustSec SGACLs or a quarantine authorization from ISE, instead of relying only on a firewall at the edge.

> **Exam tip.** Match the verb to the layer: "block access to malicious domains for roaming users" is DNS-layer security (Cisco Secure Access DNS Defense); "detect a compromised host from flow data" is network analytics (Secure Network Analytics); "block an exploit in transit" is the IPS of a next-generation firewall; "quarantine the endpoint" is ISE or the endpoint agent.

<!-- section: endpoint-security | objectives: 5.4.2 -->
## Endpoint security

Endpoints (laptops, servers, phones, IoT devices) are where most attacks land. Endpoint security combines controls on the host itself with network controls that depend on the host's state.

| Control | Purpose |
| --- | --- |
| Antivirus and antimalware (endpoint protection platform) | Blocks known malicious files using signatures, reputation and behavior |
| Endpoint detection and response (EDR) | Records host activity, detects suspicious behavior after a file was allowed, supports threat hunting, isolation and remediation |
| Host-based firewall and intrusion prevention | Filters traffic on the host itself, also outside the corporate network |
| Patch and vulnerability management | Removes the weaknesses exploits use |
| Disk encryption and device control (for example USB) | Protects data on lost devices and limits removable media |
| Multifactor authentication | A stolen password alone is not enough to log in |
| Posture assessment | Checks compliance (agent running, definitions current, patches installed) before or during network access |

Cisco components:

- **Cisco Secure Endpoint** (formerly AMP for Endpoints): cloud-native endpoint protection with built-in EDR, threat hunting, USB device control, and integration with Cisco XDR.
- **Cisco Secure Client** (including AnyConnect): one agent with modules such as the AnyConnect VPN/ZTNA module, the Umbrella roaming module and the Secure Endpoint module.
- **Cisco ISE posture**: the endpoint's posture status is **Compliant**, **Noncompliant** or **Unknown**, and ISE uses it in its authorization policy, for example to restrict a noncompliant laptop. Each posture requirement has a type: **Mandatory** (the user must remediate within the remediation timer, otherwise the endpoint becomes Noncompliant), **Optional** (the user may skip it and the endpoint is Compliant) or **Audit** (for internal purposes: the agent shows no message and asks for no input). Devices without a posture agent take the **Default Posture Status** set in the posture settings, Compliant or Noncompliant.
- **Cisco Duo**: multifactor authentication.

> **Exam trap.** Antivirus decides once, when the file arrives; EDR keeps watching what the file does afterwards and can isolate the host. A requirement for "visibility into what happened on the endpoint after the infection" or "retrospective detection" points to EDR, not to signature antivirus.

> **Exam tip.** The 802.1X, MAB and WebAuth network access control topic was removed from ENCOR v1.2. Know that ISE uses the endpoint's identity and posture in its policy, but expect no 802.1X configuration questions under this objective.

<!-- section: next-generation-firewall | objectives: 5.4.3 -->
## Next-generation firewalls

A **traditional stateful firewall** tracks connections and decides on addresses, ports and protocol. A **next-generation firewall (NGFW)** keeps stateful inspection and adds application awareness and control, integrated intrusion prevention, advanced malware protection, user and identity awareness, TLS decryption and threat intelligence integration.

| Capability | Stateful firewall | NGFW |
| --- | --- | --- |
| Decision based on | 5-tuple and connection state | 5-tuple, state, application, user identity, URL category, reputation, file |
| Port 443 traffic | One rule for "HTTPS" | Identifies the application inside (a file-sharing service versus a business application) |
| Exploits inside allowed traffic | Not seen | Detected and blocked by the IPS |
| Malicious files | Not seen | Inspected (reputation, analysis) and blocked |
| Policy by user or group | No (IP addresses only) | Yes, with identity sources such as ISE |
| Encrypted traffic | Passed as is | Can be decrypted and inspected where policy allows |

Cisco's NGFW is **Cisco Secure Firewall**, running **Firewall Threat Defense** software. Its intrusion prevention is Snort-based. It is managed by **Secure Firewall Management Center**, by the on-box **Device Manager**, or from the cloud with **Cisco Security Cloud Control**.

**Regular firewall interfaces** work in one of two **firewall modes**:

| Mode | Behavior | Typical use |
| --- | --- | --- |
| Routed | The firewall is a **router hop**; each interface it routes between is on a different subnet | Perimeter, default gateway for screened subnets |
| Transparent | A **Layer 2 firewall**, a "bump in the wire" or "stealth firewall", **not seen as a router hop**; inside and outside interfaces are grouped in a **bridge group** with a Bridge Virtual Interface (BVI) address; all the usual firewall checks still apply | Insert a firewall into an existing subnet without readdressing |

**IPS-only interfaces** bypass many firewall checks and apply only the IPS (Snort) policy; they can be used in both firewall modes:

| IPS-only interface | Behavior |
| --- | --- |
| Inline set | A bump on the wire between an interface pair; traffic is retransmitted unless explicitly dropped, so the device can block |
| Inline set in tap mode | Cabled inline, but the device analyzes a copy of each packet and the traffic flow is undisturbed |
| Passive interface | Receives a copy of the traffic from a switch SPAN or mirror port (or ERSPAN); sees the traffic without participating in the flow, so it cannot block |

> **Exam trap.** Transparent mode is a firewall mode for regular interfaces; an inline set is an IPS-only interface type. Cisco notes that "transparent inline sets" are unrelated to the transparent firewall mode. And only an inline deployment can drop a packet: a passive (SPAN-fed) sensor only detects (IDS behavior).

<!-- section: trustsec | objectives: 5.4.4 -->
## Cisco TrustSec and Security Group Tags

Cisco TrustSec builds a domain of trusted network devices and enforces **group-based policy**: traffic is classified into security groups, identified by a **Security Group Tag (SGT)**, a unique **16-bit** security group number whose scope is global within the TrustSec domain. Policy is written between groups instead of IP addresses, so it survives readdressing and follows users wherever they connect.

TrustSec works in three steps:

| Step | How |
| --- | --- |
| Classification (ingress) | Dynamic: ISE assigns the SGT as an authorization result when the user or device authenticates. Static: IP-to-SGT (`cts role-based sgt-map`), subnet-to-SGT, VLAN-to-SGT (`cts role-based sgt-map vlan-list`), or a static SGT on a port |
| Propagation | **Inline tagging**: the SGT is carried inside the Ethernet frame (Cisco Meta Data, EtherType `0x8909`), hop by hop, in clear text, on hardware that supports it. **SXP** (SGT Exchange Protocol): a TCP-based control protocol that sends IP-to-SGT bindings from a **speaker** to a **listener**, for devices without TrustSec-capable hardware |
| Enforcement (egress) | **SGACLs** (security group ACLs), applied by the **egress** device for each source-group and destination-group pair; also security-group-aware firewalls |

Static configuration on an IOS XE switch (in production, ISE usually provides the SGTs and downloads the SGACL policy):

```text
SW1(config)# cts role-based sgt-map 10.10.20.0/24 sgt 20
SW1(config)# cts role-based enforcement
SW1(config)# cts role-based enforcement vlan-list 20,30
SW1(config)# ip access-list role-based ALLOW-HTTPS
SW1(config-rb-acl)# 10 permit tcp dst eq 443
SW1(config-rb-acl)# 20 deny ip
SW1(config-rb-acl)# exit
SW1(config)# cts role-based permissions from 30 to 20 ALLOW-HTTPS
SW1(config)# interface TenGigabitEthernet1/1/2
SW1(config-if)# cts manual
SW1(config-if-cts-manual)# propagate sgt
SW1(config-if-cts-manual)# policy static sgt 100 trusted
```

- `cts role-based enforcement` enables SGACL enforcement for routed ports; switched traffic inside a VLAN or to its SVI needs enforcement for that VLAN (`vlan-list`).
- `cts role-based permissions from 30 to 20` applies the role-based ACL to traffic **from** source SGT 30 **to** destination SGT 20. When no explicit policy exists for a pair, the default policy (`cts role-based permissions default`) applies.
- Under `cts manual`, `propagate sgt` sends the SGT in the frames (use it when the peer supports the CMD frame format), and the `trusted` keyword means SGTs received on this interface are trusted for enforcement and egress tagging.

SXP between an access switch without inline tagging hardware (speaker) and a switch that enforces (listener):

```text
SW2(config)# cts sxp enable
SW2(config)# cts sxp default source-ip 10.0.0.2
SW2(config)# cts sxp default password Sxp-Key1
SW2(config)# cts sxp connection peer 10.0.0.1 password default mode local speaker
```

> **Exam trap.** SGACLs are enforced at **egress**, where the destination group is known; classification happens at ingress. And SXP carries **bindings** (IP address to SGT) in a TCP session between speaker and listener, while inline tagging carries the **tag in each frame**.

<!-- section: macsec | objectives: 5.4.4 -->
## MACsec (IEEE 802.1AE)

**MACsec** is the IEEE 802.1AE standard for authenticating and encrypting packets between two MACsec-capable devices: MAC-layer encryption over wired networks. It protects each link separately: a frame is encrypted on the wire, decrypted by the next device (which can then switch it, apply QoS or inspect it) and re-encrypted on the next MACsec link.

- **MKA** (MACsec Key Agreement), defined by IEEE 802.1X, provides the session keys and manages the encryption keys. It runs over EAPOL; the **key server** generates the random **Secure Association Key (SAK)** used to encrypt the traffic, from a **Connectivity Association Key (CAK)** obtained from 802.1X (the master session key) or from a pre-shared key.
- **Switch-to-host** (downlinks): MKA with 802.1X authentication of the host, the switch acting as key server; interface command `macsec`.
- **Switch-to-switch** (uplinks): MKA with a pre-shared key (key chain) or certificates; interface command `macsec network-link`. Cisco TrustSec also defines switch-to-switch MACsec negotiated with **SAP** (Security Association Protocol) after NDAC authentication.
- The default cipher suite of an MKA policy is **GCM-AES-128**; GCM-AES-256 and the XPN suites (recommended for 40 Gbps and above) are options that need the Network Advantage license on Catalyst 9300 switches.
- With switch-to-switch MACsec, all traffic is encrypted **except EAPOL** packets. The `should-secure` policy encrypts only if the peer supports MACsec; `must-secure` drops unencrypted traffic (except EAPOL). On switch-to-switch links, must-secure is the default.
- MACsec is **not supported on EtherChannel (port-channel) interfaces**: configure it on each member port of the EtherChannel.
- A **fallback key** keeps MKA up when the primary pre-shared keys do not match: `mka pre-shared-key key-chain KC-UPLINK fallback key-chain KC-FALLBACK`. The fallback key chain holds one key with an infinite lifetime, and its CKN (key ID) must not match any CKN of the primary key chain.

Switch-to-switch MACsec with a pre-shared key on IOS XE:

```text
SW1(config)# key chain KC-UPLINK macsec
SW1(config-keychain)# key 1000
SW1(config-keychain-key)# cryptographic-algorithm aes-128-cmac
SW1(config-keychain-key)# key-string a1b2c3d4e5f60718293a4b5c6d7e8f90
SW1(config-keychain-key)# exit
SW1(config-keychain)# exit
SW1(config)# mka policy MKA-UPLINK
SW1(config-mka-policy)# macsec-cipher-suite gcm-aes-256
SW1(config-mka-policy)# exit
SW1(config)# interface TenGigabitEthernet1/1/1
SW1(config-if)# macsec network-link
SW1(config-if)# mka policy MKA-UPLINK
SW1(config-if)# mka pre-shared-key key-chain KC-UPLINK
```

`show mka sessions` then shows the MKA sessions and whether they are secured.

| Need | Technology |
| --- | --- |
| Encrypt every frame on a campus link, including non-IP traffic, at line rate | MACsec |
| Encrypt traffic across an untrusted routed network between sites | IPsec (Layer 3, end to end between the tunnel endpoints) |
| Policy by role, independent of IP addresses | TrustSec SGT and SGACL |
| Carry the user's group across switches without inline tagging hardware | SXP |

> **Exam trap.** MACsec is **hop by hop** at Layer 2: traffic is in clear text inside each switch, and MACsec does not cross a router or a provider network the way IPsec does. TrustSec and MACsec are complementary: TrustSec decides who may talk to whom, MACsec keeps the link private; the SGT itself can be carried inside the protected frames.

<!-- section: key-points -->
## Key points

- Threat defense = layers sharing intelligence: Talos, Secure Firewall, Secure Access DNS Defense (DNS layer, formerly Umbrella DNS), Secure Network Analytics (telemetry), ISE (identity, posture), Secure Endpoint, XDR.
- Endpoint security: antimalware, EDR, host firewall, patching, MFA, posture (Compliant, Noncompliant, Unknown; Mandatory, Optional and Audit requirements; Default Posture Status for devices without an agent). Secure Endpoint was formerly AMP for Endpoints.
- NGFW = stateful firewall + application control, IPS, malware protection, identity, TLS decryption, threat intelligence.
- Secure Firewall Threat Defense: routed mode (router hop) or transparent mode (Layer 2, bump in the wire, bridge group + BVI).
- IPS-only: inline set (can block), tap mode (copy, no block), passive (SPAN-fed, detect only).
- TrustSec: SGT is 16 bits; classify at ingress, propagate inline (CMD, `0x8909`) or with SXP (speaker to listener over TCP), enforce SGACLs at egress.
- `cts role-based enforcement` (routed) and `vlan-list` (switched); `cts role-based permissions from` source `to` destination.
- MACsec = IEEE 802.1AE, Layer 2, hop by hop; keys by MKA (802.1X); default cipher GCM-AES-128; `macsec` for hosts, `macsec network-link` for switch-to-switch, on EtherChannel member ports, not the port-channel; must-secure by default; fallback key chain with a different CKN.
