The data plane is the only plane that carries user traffic. WAN Edge routers build tunnels between their TLOCs, encrypt them with IPsec (or use GRE where encryption isn't needed), and keep checking each tunnel with BFD. This chapter explains how the overlay protects data without IKE by default, when GRE fits, what BFD measures, and which hardware and virtual platforms can be WAN Edge routers. It also covers the controller mode that IOS XE needs to join the overlay. Chapter 32 configures the data plane; here the goal is to describe it.

<!-- section: ipsec-data-plane | objectives: 1.1.4 -->
## IPsec tunnels without IKE

By default, every router tries to build a tunnel from each of its TLOCs to each TLOC of every remote site, which makes a full mesh. Control policy (chapter 41) can narrow that down. The tunnels are IPsec, and their security comes from the control plane: each device has already been authenticated by the Validator and the Controllers, so the routers don't authenticate each other again.

A classic IPsec design runs IKE between every pair of peers. In a full mesh of n routers that means about n² key exchanges and n-1 keys per router, which doesn't scale. By default, Catalyst SD-WAN works without IKE:

1. Each router generates an AES-256 key per TLOC.
2. It sends the key to the Controllers in its TLOC routes, over the encrypted DTLS or TLS control connection.
3. The Controllers reflect the key to the routers allowed to build tunnels to that TLOC. If a control policy limits the topology, a router learns only the keys of the peers it may reach.

The default rekey timer is 24 hours. The previous key stays valid during the change, so no traffic is dropped. With the optional pairwise keys model, the Controllers distribute Diffie-Hellman public values instead of keys, and each pair of routers derives its own IPsec key with elliptic-curve Diffie-Hellman (ECDH) on the P-384 curve.

From IOS XE Catalyst SD-WAN 26.2.1 and SD-WAN Manager 26.2.1, IKEv2 is available as an **optional** keying method. The routers then negotiate and refresh the data plane keys directly with each other, and the Controller supplies the pre-shared key that authenticates the peers. It is the basis for post-quantum protection (ML-KEM on Cisco 8000 Series Secure Routers, or post-quantum pre-shared keys), and changing the keying method requires a router reload.

The packet itself uses an enhanced ESP, carried in UDP (RFC 3948):

| Protection | How it works |
| --- | --- |
| Encryption | AES-256-GCM encrypts the inner packet. The design guide notes a fallback to AES-256-CBC where needed, for example for multicast |
| Integrity | Standard ESP authenticates the inner headers and payload. The enhanced ESP also covers the outer IP and UDP headers, like AH would |
| Anti-replay | Sequence numbers and a sliding window drop duplicated packets. The window is 512 packets by default; `replay-window` sets another power of 2, from 64 upward |
| Segmentation | A label after the ESP header identifies the service VPN of the packet at the remote router |

The integrity methods a router supports travel in its TLOC properties. If two peers advertise different methods, they use the strongest one they share.

> **Exam trap.** By default, no IKE, no pre-shared keys and no crypto maps are involved between WAN Edge routers. Unless the stem mentions the IKEv2 option of Release 26.2.1, keep that answer. If a stem asks how routers get each other's IPsec keys, the answer is "through OMP, reflected by the Controllers".

Anti-replay explains a classic symptom. QoS queues packets after encryption, so low-priority packets can arrive outside the window and be dropped. A larger window or multiple sequence number spaces help (chapter 53).

<!-- section: gre-encapsulation | objectives: 1.1.4 -->
## GRE encapsulation

Each tunnel interface needs an encapsulation: `ipsec`, `gre`, or both. With both, the interface advertises two TLOCs with the same color, one per encapsulation. A tunnel only forms between TLOCs of the same encapsulation, so both ends need a matching type. `weight` (1 to 255, default 1) shares traffic between TLOCs:

```text
Edge1(config)# sdwan
Edge1(config-sdwan)# interface GigabitEthernet1
Edge1(config-interface-GigabitEthernet1)# tunnel-interface
Edge1(config-tunnel-interface)# encapsulation ipsec weight 1
Edge1(config-tunnel-interface)# encapsulation gre weight 1
Edge1(config-tunnel-interface)# color mpls
```

GRE isn't encrypted. It suits a transport you already trust where throughput matters more, such as the core region of a Multi-Region Fabric (chapter 13). The two encapsulations differ in a few ways the exam tests:

| | IPsec | GRE |
| --- | --- | --- |
| Encryption and integrity | Yes (enhanced ESP) | No |
| Default tunnel MTU | 1442 bytes | 1468 bytes |
| Behind NAT | Works with the NAT types of chapter 11 | One-to-one NAT only: GRE has no Layer 4 header, so port overloading can't work |
| Keys through OMP | Yes | Not needed |

Since 17.11.1a, the `gre-in-udp` command can add a UDP header to GRE tunnels.

> **Exam trap.** A router with `encapsulation gre` only can't build a tunnel to a peer TLOC with `encapsulation ipsec` only, even on the same color. The control plane is fine, but no BFD session comes up between them.

<!-- section: bfd-data-plane | objectives: 1.1.4 -->
## BFD on every tunnel

BFD starts automatically on every tunnel and can't be disabled. It runs inside the tunnel in echo mode: the remote router returns the packets without processing them. BFD answers two questions:

- Is the tunnel alive? By default, hellos leave every 1,000 ms and a tunnel is declared down after 7 lost hellos (the multiplier). If BFD is down, the TLOC isn't active for that peer, and OMP routes through it aren't installed in the forwarding table.
- How good is the path? The same packets measure loss, latency and jitter for application-aware routing (chapter 44).

BFD packets are marked DSCP 48 (CS6). Timers are set per color in global configuration, for example a 3-second hello on MPLS:

```text
Edge1(config)# bfd color mpls
Edge1(config-color-mpls)# hello-interval 3000
```

The hello interval ranges from 100 to 310,000 ms, and the multiplier from 1 to 60. The application-aware routing timers are separate. `bfd app-route poll-interval` (default 600,000 ms, or 10 minutes) and `bfd app-route multiplier` (default 6) set how often BFD collects loss and latency statistics, and the multiple of that interval after which application-aware routing acts on them.

`show sdwan bfd sessions` shows one line per tunnel. Both sessions to site 200 are up, one per color, over IPsec, with the default hello and multiplier:

```text
Edge1# show sdwan bfd sessions
                          SOURCE TLOC    REMOTE TLOC               DST PUBLIC   DST PUBLIC        DETECT      TX
SYSTEM IP  SITE ID STATE  COLOR          COLOR         SOURCE IP   IP           PORT       ENCAP  MULTIPLIER  INTERVAL(msec) UPTIME      TRANSITIONS
----------------------------------------------------------------------------------------------------------------------------------------------------
10.255.255.2   200     up     biz-internet   biz-internet  192.0.2.10  198.51.100.20  12346       ipsec    7           1000           0:02:11:40  0
10.255.255.2   200     up     mpls           mpls          10.1.1.1    10.2.2.1       12346       ipsec    7           1000           0:02:11:38  0
```

> **Exam trap.** Don't confuse the BFD hello of data tunnels with the hello of control connections. `hello-interval` (default 1,000 ms) and `hello-tolerance` (default 12 seconds) under `tunnel-interface` time the DTLS or TLS connections to the control components. `bfd color` times the tunnels between Edge routers.

<!-- section: edge-platforms | objectives: 1.2.1 -->
## WAN Edge platforms

A WAN Edge router is either a Cisco IOS XE Catalyst SD-WAN device or, as history, a Cisco vEdge device running Viptela OS. Cisco's device compatibility page (last updated in October 2026) lists these families:

| Family | Notes |
| --- | --- |
| Cisco 8100 to 8600 Series Secure Routers | The newest generation (G2 models), supported from releases 17.15 to 26.2 depending on the model |
| Cisco Catalyst 8200 and 8300 Series Edge Platforms | Branch platforms that can run the security virtual image |
| Cisco Catalyst 8500 Series Edge Platforms | Higher-throughput aggregation platforms |
| Cisco Catalyst 8200 uCPE Series Edge Platforms | Branches that also host virtual network functions |
| Cisco ISR 1000, ISR 1100 and 1100X, ISR 4000, ASR 1000 | Earlier generations; several ISR 4000 and ASR 1000 models have a last supported release |
| Rugged and embedded: IR1101, IR1800, IR8100, IR8300, ESR6300 | Industrial and IoT sites |
| Catalyst 8000V Edge Software (also CSR 1000v and ISRv) | Virtual router for public clouds, data centers and Cloud OnRamp |
| vEdge 100, 1000, 2000, 5000 and vEdge Cloud | History only: end of sale, with Catalyst 8300 and ISR 1100 models among the replacements |

The vEdge 100B, 100M and 1000 passed their last date of support on January 31, 2026. The vEdge 2000 and 5000 keep support until January 31, 2028, but no longer receive security fixes.

What a WAN Edge brings to the overlay depends on the platform: throughput, interface and module types (including cellular), and whether it can host the security features. Intrusion prevention, URL filtering and Advanced Malware Protection run in a security virtual image that needs memory: on Catalyst 8200 and 8300, at least 8 GB of DRAM and 16 GB of M.2 storage. Enterprise firewall with application awareness needs no extra image. All IOS XE Catalyst SD-WAN devices can be border routers in a Multi-Region Fabric, while vEdge devices can only be edge routers.

> **Exam tip.** For a WAN Edge router in AWS, Azure or Google Cloud, the answer is Catalyst 8000V, not a hardware platform and not a control component.

<!-- section: controller-autonomous-mode | objectives: 1.2.1 -->
## Controller mode and autonomous mode

The same `universalk9` IOS XE image runs in two modes. Autonomous mode is the classic standalone router. Controller mode is a Catalyst SD-WAN WAN Edge managed by the SD-WAN Manager:

| | Autonomous mode | Controller mode |
| --- | --- | --- |
| Configuration | CLI, NETCONF | SD-WAN Manager or NETCONF (YANG-based) |
| Global configuration command | `configure terminal` | `config-transaction` |
| Onboarding | PnP, configuration wizard, WebUI, bootstrap, auto-install, ZTP with DHCP options | PnP, bootstrap file (USB, bootflash and so on) |
| Licensing | Cisco Smart Licensing | HSEC (High Performance Security) licensing, no device licensing |
| Dual-IOSd redundancy, high availability | Supported | Not supported |

The `controller-mode enable` command, in privileged EXEC mode, switches a router to controller mode, and `controller-mode disable` switches it back. Neither switch keeps the configuration. Going to controller mode erases NVRAM and the startup configuration, and the router reboots with a day-zero configuration. It then onboards through PnP or a bootstrap file: `ciscosdwan.cfg` on ISR and ASR hardware, or `ciscosdwan_cloud_init.cfg` on Catalyst 8000V and other virtual platforms. A cloud bootstrap must contain the one-time password (`otp`), `uuid`, `vbond` and `org`. Back up the configuration before you switch.

To check the mode, `show version` displays `Router operating mode: Controller-Managed` or `Autonomous`, and `show platform software device-mode` displays the operating device mode.

> **Exam trap.** In controller mode, `configure terminal` is the wrong answer: the router uses `config-transaction`, and changes take effect only after `commit`.

<!-- section: key-points -->
## Key points

- Data tunnels run between TLOCs, as a full mesh by default. The control plane authenticates devices, so no IKE runs between routers by default (IKEv2 keying is an option from 26.2.1).
- Each router generates an AES-256 key per TLOC and sends it through OMP. The Controllers reflect it, and the default rekey timer is 24 hours. Pairwise keys use ECDH P-384.
- Enhanced ESP in UDP encrypts with AES-256-GCM and also authenticates the outer IP and UDP headers. Anti-replay uses a 512-packet window by default (configurable, a power of 2).
- GRE is unencrypted, works behind one-to-one NAT only, and has a default MTU of 1468 bytes (IPsec: 1442). Both encapsulations on one interface make two TLOCs, and the ends must match.
- BFD always runs, in echo mode, at a 1-second hello with a multiplier of 7 and DSCP 48. Timers are set per color with `bfd color`. A down BFD session makes the TLOC unusable for routes.
- Platforms: Cisco 8000 Series Secure Routers, Catalyst 8200, 8300 and 8500, ISR 1000, 1100 and 4000, ASR 1000, rugged IR models and Catalyst 8000V for the cloud. vEdge is history.
- Controller mode uses `config-transaction` and `commit`, and is managed by the SD-WAN Manager. `controller-mode enable` erases the configuration and returns the router to day zero.
