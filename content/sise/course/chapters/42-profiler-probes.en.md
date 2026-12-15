Topic 4.2 is about the probes: the collectors that feed the profiling service with endpoint attributes. Each probe sees a different kind of data (RADIUS and device sensor attributes, DHCP options, HTTP user agents, SNMP tables and traps, NetFlow records, DNS names, NMAP scans, Active Directory computer objects, pxGrid assets) and each needs something on the network side: an IP helper, a SPAN session, SNMP settings, NetFlow export or device sensor accounting. Exam items describe the network and the missing attribute and ask which probe to enable, what to configure on the switch, or why a probe sees nothing.

<!-- section: probe-overview | objectives: 4.2.1 -->
## Probes at a glance and where they are enabled

Probes are enabled per Policy Service node: Administration > System > Deployment, edit the PSN, check **Enable Profiling Service**, then open the **Profiling Configuration** tab. This is done from the primary Administration node, and each PSN keeps its own settings (Cisco recommends the same settings on every PSN). Not all probes are enabled by default, and some are partially active even when not checked.

| Probe | What it collects | Network side | Settings and defaults |
| --- | --- | --- | --- |
| RADIUS | RADIUS attributes (Calling-Station-ID, Framed-IP-Address, NAS-IP-Address, NAS-Port-Id, NAS-Port-Type…) and device sensor CDP, LLDP and DHCP data in accounting | RADIUS authentication and accounting to the PSN | No fields; the ISE 3.5 guide says it runs by default, even on systems not configured for the profiling service |
| DHCP | DHCP options (host name, class identifier, requested address) | IP helper toward the PSN | Interface; UDP port 67 by default |
| DHCP SPAN | Same attributes from mirrored DHCP traffic | SPAN of DHCP server traffic to a PSN interface | Interface |
| HTTP | User-Agent and other HTTP request headers | Traffic to ISE portals, or SPAN of HTTP traffic | Interface; enabled by default per the guide |
| SNMP Query | CDP, LLDP, ARP and interface data polled from network devices | SNMP settings on each network device in ISE | Retries, timeout, event timeout |
| SNMP Trap | linkUp, linkDown and MAC notification traps | Traps sent to the PSN | Link Trap Query, MAC Trap Query, interface, UDP port 162 by default |
| NetFlow | Flow records (NetFlow version 9 recommended) | Flow export to the PSN | Interface; port 9996 by default |
| DNS | FQDN by reverse lookup | Name servers configured on ISE | Timeout |
| Network Scan (NMAP) | Operating system, open ports, SNMP data of a scanned endpoint | Reachability from the PSN | Scans triggered automatically, by policy or manually |
| Active Directory | AD-Host-Exists, AD-Join-Point, AD-Operating-System, AD-OS-Version, AD-Service-Pack | ISE joined to AD | Days Before Rescan |
| pxGrid | Endpoint asset attributes published by other products | pxGrid publisher (for example Cisco Industrial Network Director) | pxGrid persona in the deployment |

**IP and MAC binding.** ISE identifies endpoints by MAC address. The profiler keeps an ARP cache that maps IP addresses to MAC addresses, and that cache works only when the **DHCP or RADIUS probe** is enabled (their packets carry both addresses). Without an ARP cache entry, ISE can still use the Layer 2 MAC address of an HTTP packet or the IN_SRC_MAC field of a NetFlow record, but that is reliable only when the endpoint is Layer 2 adjacent: across routed hops, those fields carry the MAC address of the last Layer 3 device.

> **Exam trap.** A probe enabled on the PAN does nothing for profiling; probes run on the PSNs that receive the data. The IP helper, SPAN destination, trap receiver or NetFlow collector must be the PSN where the probe is enabled.

<!-- section: radius-device-sensor | objectives: 4.2.1 -->
## RADIUS probe and device sensor

The RADIUS probe reads the attributes of the authentication and accounting requests that ISE already receives. The ISE 3.5 guide says it runs by default, even on systems not configured for the profiling service, so that ISE can track endpoint authentication and authorization details for Context Visibility and the creation and update times used by endpoint purge. When an accounting Stop arrives, ISE reprofiles an endpoint that was profiled with an IP address. It is also the probe that receives **device sensor** data: Catalyst switches with the embedded sensor gather CDP, LLDP and DHCP information from directly connected endpoints and add it to RADIUS accounting, so ISE profiles without SPAN or IP helpers. ISE's checklist: RADIUS probe enabled, CDP and LLDP running on the switch, session accounting configured, and accounting augmentation enabled.

```text
SW1(config)# aaa new-model
SW1(config)# aaa accounting dot1x default start-stop group radius
SW1(config)# radius-server vsa send accounting
SW1(config)# cdp run
SW1(config)# lldp run
SW1(config)# device-sensor accounting
SW1(config)# device-sensor notify all-changes
SW1(config)# interface GigabitEthernet1/0/10
SW1(config-if)# cdp enable
```

| Command | Role |
| --- | --- |
| `aaa accounting dot1x default start-stop group radius` | Session accounting to ISE; device sensor data rides on these records |
| `radius-server vsa send accounting` | The switch sends vendor-specific attributes (attribute 26, cisco-av-pair) in accounting |
| `device-sensor accounting` | Accounting augmentation: adds sensor protocol data to accounting messages (a global command) |
| `device-sensor notify all-changes` | Sends an update for new TLVs and for changed values; the default (`device-sensor notify new-tlvs`) reports only TLVs not seen before in the session |

Filters choose which TLVs or options are sent:

```text
SW1(config)# device-sensor filter-list cdp list CDP-LIST
SW1(config-sensor-cdplist)# tlv name device-name
SW1(config-sensor-cdplist)# tlv name address-type
SW1(config-sensor-cdplist)# exit
SW1(config)# device-sensor filter-spec cdp include list CDP-LIST
```

Without filters, the sensor includes only a few TLVs by default: CDP types 28 and 29, LLDP type 127 and DHCP option 53 (message type). In IBNS 2.0 configurations, the same selection is written with `access-session attributes filter-list list` (entries `cdp`, `lldp`, `dhcp`, `dhcpv6`, `http`, `vlan-id`) and applied with `access-session accounting attributes filter-spec include list`.

Device sensor facts from the 17.15 guide: enabled by default and cannot be disabled; profiles only endpoints one hop away on access ports (trunk ports are not supported); DHCP and DHCPv6 only on access ports; 32 sessions per port for profiling. `show device-sensor cache all` and `show device-sensor cache mac` list what the sensor learned.

> **Exam tip.** "Profile phones and printers at the access layer without SPAN, without IP helpers to ISE and without SNMP" is the device sensor answer: RADIUS probe on the PSNs, `device-sensor accounting` and RADIUS accounting on the switch.

<!-- section: dhcp-http | objectives: 4.2.1 -->
## DHCP, DHCP SPAN, HTTP and HTTP SPAN

**DHCP probe.** The PSN listens for DHCP packets (UDP 67 by default) that the network relays to it, so the Layer 3 interface of the client VLAN gets a second helper pointing to the PSN next to the real DHCP server:

```text
SW1(config)# interface Vlan10
SW1(config-if)# ip helper-address 10.1.1.10
SW1(config-if)# ip helper-address 10.1.50.21
```

ISE reprofiles only on DHCPREQUEST messages sent in the INIT-REBOOT and SELECTING states; RENEWING and REBINDING requests are processed but not used for profiling. Lease renewals alone therefore do not trigger reprofiling. The DHCP probe supports IPv6 since ISE 3.3.

**DHCP SPAN.** The PSN listens on a dedicated interface to DHCP traffic mirrored from the network, for example the traffic of the DHCP server's port:

```text
SW1(config)# monitor session 1 source interface Gi1/0/4
SW1(config)# monitor session 1 destination interface Gi1/0/2
```

**HTTP probe.** The browser identification is in the HTTP `User-Agent` header, which Cisco profiles use to tell operating systems and mobile devices apart. Sessions redirected to ISE portals (CWA, hotspot, BYOD, MDM, posture) reach the PSN, which parses the user agent even when the HTTP probe is disabled; the attribute source then shows as Guest Portal or CP (Client Provisioning). **HTTP SPAN** captures HTTP requests from mirrored traffic and correlates them by MAC address; on an ISE virtual machine, the vSwitch port group used for SPAN must accept promiscuous mode (Reject by default), otherwise HTTP traffic is not collected.

> **Exam trap.** The DHCP probe needs DHCP packets to reach the PSN: a helper to the real DHCP server only does not feed ISE. With a wireless controller in DHCP proxy mode, Cisco recommends bridging mode so client DHCP packets are forwarded as sent.

<!-- section: snmp-netflow | objectives: 4.2.1 -->
## SNMP Query, SNMP Trap and NetFlow

**SNMP Query** polls network devices (configured with SNMP settings under Administration > Network Resources > Network Devices, including the polling interval). It reads CDP and LLDP neighbor data and the ARP table; the ARP table is how ISE learns the MAC address of mobile devices and other endpoints that do not support SNMP. Queries also run on link up and new MAC notifications when those are enabled per device; the default periodic query is once an hour per switch. CDP must stay enabled on the ports, or the CDP data of the attached endpoints is lost.

**SNMP Trap** receives linkUp, linkDown and MAC notification traps (UDP 162 by default). A trap alone does not create endpoints: SNMP Query must be enabled so that the trap triggers a poll of the port. ISE does not support SNMP traps from wireless LAN controllers and access points.

**NetFlow** receives flow exports (port 9996 by default). Version 9 records can carry source and destination MAC addresses, so endpoints can be created or updated; version 5 records carry no MAC address and only add attributes to endpoints already discovered by the RADIUS or SNMP probe, and work only from the access-layer device.

**Static IP devices.** An endpoint with a static address sends no DHCP; Cisco requires the RADIUS probe, or the SNMP Query and SNMP Trap probes, to profile it.

<!-- section: dns-nmap-ad-pxgrid | objectives: 4.2.1 -->
## DNS, NMAP, Active Directory and pxGrid probes

**DNS probe.** Performs a reverse lookup and adds the `FQDN` attribute. It needs an IP address collected by another probe, so one of DHCP, DHCP SPAN, HTTP, RADIUS or SNMP must run with it: `dhcp-requested-address` (DHCP), `SourceIP` (HTTP), `Framed-IP-Address` (RADIUS) or `cdpCacheAddress` (SNMP).

**Network Scan (NMAP) probe.** Runs from a PSN with profiling enabled.

- **Automatic scan**: endpoints that match the Unknown profile and have an IP address, or that match a policy rule with a network scan action, are scanned, at most three times.
- **Manual subnet scan** (Work Centers > Profiler > Manual Scans): one subnet at a time, OS detection plus UDP 161 and 162. When UDP 161 is open, ISE adds an SNMP query with the community `public` (SNMP v2c) and any custom read-only communities set in the profiler settings. Useful for printers with static addresses that no other probe sees. Run it from the PSN that holds the endpoint's IP and MAC binding (bindings are not replicated between PSNs).
- **SNMP scans** (Work Centers > Profiler > Network Scans) query whole subnets or ranges on a schedule with up to 5 credentials; SNMPv3 with SHA (or higher) and AES is the only setting ISE classifies as secure.

**Active Directory probe.** Once a host name is known (usually from DHCP or DNS), ISE queries AD for that computer and adds AD-Host-Exists, AD-Join-Point, AD-Operating-System, AD-OS-Version and AD-Service-Pack, usable in profiling conditions. These attributes distinguish corporate assets (in AD) from personal ones and give reliable Windows versions. ISE does not query again until **Days Before Rescan** expires, unless new profiling activity occurs.

**pxGrid probe.** Other products publish endpoint data on the pxGrid endpoint asset topic (`assetMacAddress`, `assetVendor`, `assetDeviceType`, custom attributes); ISE PSNs subscribe as consumers. Cisco Industrial Network Director uses it for IoT devices.

<!-- section: probe-choice | objectives: 4.2.1 -->
## Choosing probes

| Requirement | Probe |
| --- | --- |
| OS type from DHCP fingerprints, no change to client VLAN helpers allowed | DHCP SPAN, or device sensor (DHCP in accounting) |
| Identify the browser and mobile OS of guests already redirected to the portal | Nothing to add: portal traffic is parsed (HTTP probe for other traffic) |
| Know whether a Windows endpoint is a domain member | Active Directory probe |
| Classify printers with static IP addresses that never authenticate | NMAP (manual or scan action) with SNMP, or SNMP Query and SNMP Trap |
| Learn host names for rules on names | DNS probe with DHCP, HTTP, RADIUS or SNMP |
| Profile from flows seen at the access layer | NetFlow version 9 |
| Receive endpoint context from an IoT or asset management platform | pxGrid probe |

Cisco's performance and scalability best practices favor device sensor where available, device sensor or URL redirection over HTTP SPAN, DHCP relays over DHCP SPAN, SNMP polling intervals of at least eight hours, NetFlow only for specific use cases, and the pxGrid probe on one or two PSNs; for small deployments they recommend disabling unused probes to conserve memory. For Multi-Factor Classification and AI proposals, Cisco recommends enabling most probes (Active Directory, DHCP, DHCP SPAN, DNS, HTTP, NetFlow, NMAP, RADIUS, SNMP Trap and SNMP Query).

> **Exam trap.** NMAP scans and SNMP scans send traffic to the endpoints themselves. The other probes read data that network devices, Active Directory, DNS or the endpoints' own traffic already provide. A stem that forbids scanning endpoints rules out NMAP, scan actions and SNMP scans.

<!-- section: key-points -->
## Key points

- Probes are enabled per PSN (Enable Profiling Service, Profiling Configuration tab), from the PAN; keep PSN settings identical.
- Defaults: DHCP UDP 67, SNMP Trap UDP 162, NetFlow 9996; RADIUS probe running by default; SNMP query once an hour per switch.
- The ARP cache that binds IP to MAC needs the DHCP or RADIUS probe.
- Device sensor: RADIUS probe plus switch accounting, `radius-server vsa send accounting`, `device-sensor accounting`, `device-sensor notify all-changes`; filters with `device-sensor filter-list` and `filter-spec`; one hop, access ports only.
- DHCP probe: IP helper to the PSN; reprofiles on INIT-REBOOT and SELECTING only. DHCP SPAN: mirrored traffic on a dedicated interface.
- HTTP: User-Agent; portal-redirected traffic is parsed even with the probe off.
- SNMP Trap needs SNMP Query; no traps from WLCs or APs. NetFlow v9 carries MAC addresses, v5 does not.
- DNS needs another IP-collecting probe. NMAP scans Unknown endpoints automatically up to three times; manual scans one subnet at a time with SNMP `public` v2c.
- AD probe: AD-Host-Exists and OS attributes after a host name is learned; Days Before Rescan.
