A wireless network is rarely one product. The controller connects clients, ISE decides who they are, Catalyst Center watches and configures, Cisco Spaces turns positions into services, and the Meraki dashboard manages or monitors from the cloud. This chapter describes the links between them: who talks to whom, what is exchanged, what must be ready, and what stops when a link breaks. The configuration of each platform is in chapters 41 to 48, and their APIs are in chapter 73.

<!-- section: map | objectives: 6.4.1 -->
## The map of integrations

| Link | How | What is exchanged |
|---|---|---|
| Catalyst Center and Catalyst 9800 | SSH, SNMP, **NETCONF**; telemetry over TLS | Configuration toward the controller; health of controller, access points and clients toward Catalyst Center |
| Access points and Catalyst Center | HTTPS and gRPC, directly | Captures, client and radio statistics, spectrum |
| ISE and Catalyst 9800 | **RADIUS**, change of authorization | Authentication, VLAN, ACL, security group, accounting |
| ISE and Catalyst Center | **ERS** (REST) and **pxGrid** | Network devices toward ISE; user and device context toward Catalyst Center |
| Catalyst 9800 and Spaces | HTTPS, directly or through a **connector** | Positions and presence of clients |
| Catalyst Center and Spaces | Token | Sites and maps toward Spaces |
| Dashboard and Spaces | Authorization from the dashboard, or API key | Networks, maps, access points, client locations |
| Dashboard and Catalyst 9800 | **Meraki tunnel**, TCP 443 | Cloud Monitoring |
| Dashboard and ISE | RADIUS from the access points | The same decisions as with a controller |

Two questions help you to sort them in an exam: is the link used to **decide** (ISE), to **manage and observe** (Catalyst Center, dashboard), or to **serve the business** (Spaces)? And who opens the connection?

<!-- section: catalyst-center-wlc | objectives: 6.4.1 -->
## Catalyst Center and the controller

Catalyst Center discovers the controller by its **wireless management address**. For a 9800, three kinds of credentials are mandatory: CLI (SSH), SNMP and NETCONF. When the controller is assigned to a site, Catalyst Center writes the telemetry subscriptions and installs a certificate on it. From then on, **the controller opens the connection** and pushes its data to TCP port 25103 of Catalyst Center, inside TLS.

```text
WLC-1# show telemetry connection all
Index Peer Address  Port  VRF Source Address  State       State Description
----- ------------- ----- --- --------------- ----------- --------------------
 3628 10.10.1.50    25103   0 10.10.20.5      Connecting  Connection request made to transport handler
```

A healthy connection is **Active**. Here it stays in **Connecting**: the controller tries, but the session doesn't come up. Clients still work, since they don't need Catalyst Center. Only Assurance is empty. Check in this order:

1. The controller is reachable and managed in the inventory, with valid credentials.
2. No firewall blocks TCP 25103 from the controller to Catalyst Center. The [port list of Catalyst Center](https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-1-x/install_guide/3rdgen/b_cisco_catalyst_center_31x_3rdgen_install_guide/g_plan_deployment_2_x_x_3rdgen/r_communication_ports.html) gives this direction. The 17.18.5 release notes of the controller print the opposite one, but the output above shows who connects: the source is the controller.
3. `show clock`: the time is inside the validity dates of the certificate.
4. The certificate of the trustpoint `sdn-network-infra-iwan` is the one that Catalyst Center issued for this device.
5. If all is correct, use **Update Telemetry Settings** in the inventory to push the subscriptions again.

**Intelligent Capture is a different path.** The [access points themselves](https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/2-3-7/b_cisco_catalyst_assurance_2_3_7_ug/b_cisco_catalyst_assurance_2_3_6_ug_chapter_01110.html) connect to Catalyst Center, on TCP 443 and TCP 32626, without passing through the controller. This gives a classic fault: Assurance shows client health, but every capture is empty. The firewall was opened for the controller, not for the access point subnets.

> **Exam trap.** "Catalyst Center polls the controller for client data" describes the old model. With a 9800, the controller **streams** the data. Reading the inventory still uses SSH, SNMP and NETCONF.

<!-- section: ise | objectives: 6.4.1 -->
## ISE and its three partners

**With the controller.** The controller is a RADIUS client of ISE. It sends requests and accounting; ISE answers with a decision: VLAN, ACL name, security group. The controller applies them only if the policy profile accepts them (**AAA override**, and **NAC** for changes during a session). The change of authorization travels the other way: ISE opens it toward the controller, on UDP 1700. A firewall that allows only RADIUS from the controller therefore breaks guest portals and posture, but not 802.1X logins.

**With Catalyst Center.** The two platforms build a [trusted link](https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-1-x/install_guide/3rdgen/b_cisco_catalyst_center_31x_3rdgen_install_guide/g_complete_first_time_setup_2_x_x_3rdgen/t_ise_dnac_integration.html):

| Requirement | Detail |
|---|---|
| Node | The **primary PAN** in a distributed deployment |
| ERS | Read/write, enabled on the PAN, without the CSRF check |
| pxGrid | Enabled on at least one node of the deployment, not necessarily the PAN |
| Account | Member of **Super Admin**; ERS Admin isn't enough |
| Certificate | The ISE admin certificate contains its IP address or FQDN |
| Ports | 443, 5222, 8910 and 9060, open between the two |

The result: when Catalyst Center provisions a device in a site that uses ISE as its AAA server, it **creates the device in ISE**. Nobody types the controller and its secret a second time. A device that is only assigned to the site, and not provisioned, isn't created. In the other direction, ISE gives context, such as the user name and the operating system of wired clients.

**With the dashboard.** There is no controller, so each access point sends RADIUS requests with its own address, and ISE must know all of them, for example as a subnet. From release 3.2 patch 1, ISE can also synchronize its security groups and their policies to the dashboard, through the dashboard API. The dashboard applies them with its **Adaptive Policy** feature. If you type the groups by hand, each one must have the same **value** on both sides, because RADIUS sends the value, not the name. A group from RADIUS replaces the static group of the SSID.

> **Exam trap.** ERS and pxGrid don't do the same work. ERS is a REST interface: one platform creates or reads objects. pxGrid is a publish and subscribe bus: subscribers receive session information when it changes. RADIUS is neither: it stays between the network device and ISE.

<!-- section: spaces | objectives: 6.4.1 -->
## Cisco Spaces

Spaces is a cloud service. It calculates locations and offers applications on top: presence analytics, captive portals, OpenRoaming, sensors. It needs data from the network.

| | WLC Direct Connect | Spaces Connector |
|---|---|---|
| What it is | The controller talks to the cloud itself | A virtual machine on your site, between network and cloud |
| Transport to the cloud | HTTPS, a proxy is possible | HTTPS, a proxy is possible |
| Scale | Small deployments only | Recommended for large production |
| Several controllers | Each one connects | One connector serves several |
| Applications | Fewer | More, such as OpenRoaming and IoT services |

**The two can't run together on one controller.** To migrate, disable the direct connection first.

Direct Connect needs name resolution, internet access by HTTPS, a trusted root certificate and the token copied from Spaces:

```text
WLC-1(config)# ip name-server 10.10.1.53
WLC-1(config)# nmsp cloud-services server url <url-from-spaces>
WLC-1(config)# nmsp cloud-services server token <token>
WLC-1(config)# nmsp cloud-services enable
WLC-1# show nmsp cloud-services summary
```

The last command shows whether the service is enabled, whether the connection is up and whether the heartbeat is good.

**With Catalyst Center**, you create a token in Spaces and paste it in Catalyst Center within **five minutes**. The network must already be connected through the connector. Catalyst Center then exports its maps, and the site hierarchy stays synchronized: you draw the maps once.

**With the dashboard**, an organization administrator with full rights, who doesn't sign in through SAML, connects Spaces from the integrations page. All networks are synchronized by default. To limit this, add the tag `CiscoSpaces` to the networks that you want: only those are then synchronized. Spaces can also change some settings, such as the scanning API or the splash page of an SSID. If you remove the integration, **these settings stay**, and you must remove them by hand.

<!-- section: dashboard-links | objectives: 6.4.1 -->
## The dashboard and the Catalyst platforms

Three different integrations have similar names:

| Integration | What you see | Who keeps the configuration |
|---|---|---|
| **Cloud Monitoring for Wireless** | A 9800, its access points and clients, in the dashboard | The **controller** |
| **Meraki and Catalyst Center Global Overview** | Health and alerts of both worlds, in the dashboard | Each platform |
| **Meraki dashboard in the Catalyst Center inventory** | Meraki organizations and devices, in Catalyst Center | The dashboard |

**Cloud Monitoring.** On the controller, one command starts it:

```text
WLC-1(config)# service meraki connect
WLC-1# show meraki connect
```

The controller registers, gets a **Cloud ID**, then opens a tunnel to the cloud on TCP 443. You claim it in the organization with this identifier. Its joined access points register by themselves, so they need DNS and internet access too.

[Requirements](https://documentation.meraki.com/Wireless/Cloud-Managed_Hybrid_Operating_Mode_for_Catalyst_Wireless_LAN_Controllers/Connecting_Catalyst_9800_Wireless_Controller_to_Dashboard) that often fail:

- IP routing, DNS and NTP on the controller. A wrong clock breaks the mutual TLS authentication.
- The tunnel uses the **global VRF** only.
- No web proxy, and no TLS inspection on this traffic.

The dashboard writes the commands that it needs (NETCONF, a user, access lists, telemetry) and puts them back if you delete them. Your WLANs and policies stay on the controller. Roaming and client events also need `network-assurance enable`. For an SSO pair, claim both Cloud IDs; only the active controller has a tunnel.

**Global Overview** joins several organizations and several Catalyst Centers in one page. From an alert, single sign-on opens the right Catalyst Center, if the same user name exists on both sides (the passwords can differ) and the browser can reach it.

**The reverse direction** uses the dashboard API. In the Catalyst Center inventory, add a device of type **Meraki Dashboard**, enter the API key and choose the organizations.

**Toward other tools.** Three functions send data out by themselves:

| Function | What it sends |
|---|---|
| **Webhook** | Dashboard alerts, or Catalyst Center events, to a web address, for example to open a ticket. The Meraki cloud needs a reachable HTTPS receiver with a publicly signed certificate |
| **Scanning API** (dashboard) | Wi-Fi devices seen by the access points. Version 3 gives a position only if at least three of them hear the device |
| **Device analytics** (9800, per WLAN) | On by default. With `device-analytics export`, the controller shares its details and the access point model with compatible clients |

> **Exam trap.** Cloud Monitoring doesn't move access points to the cloud. They stay joined to the controller by CAPWAP. To manage them from the dashboard, you change their **management mode** (chapter 44), and they leave the controller.

<!-- section: when-it-breaks | objectives: 6.4.1 -->
## When a link breaks

Observation and decision links don't have the same consequences:

| Broken link | What continues | What stops |
|---|---|---|
| Controller to Catalyst Center | Client traffic, new connections | Assurance data, configuration from Catalyst Center |
| Access points to Catalyst Center | Client traffic, health scores | Intelligent Capture |
| Controller to ISE | Sessions already open, until they must authenticate again | New 802.1X and guest logins |
| ISE to controller (UDP 1700) | 802.1X logins | Portal and posture changes during a session |
| Controller or connector to Spaces | Client traffic | Location and presence data |
| 9800 to dashboard (tunnel) | The whole wireless network | Cloud Monitoring |

**A case.** A hospital opens a site with a 9800, ISE and Catalyst Center. Staff connect with 802.1X. Guests see the portal, log in, then see the portal again. Catalyst Center shows no client.

- Staff logins work, so RADIUS from the controller to ISE is good.
- Guests stay on the portal: the change of authorization is lost. Check UDP 1700 **from ISE to the controller**.
- An empty Assurance page is a second, independent fault: check TCP 25103 **from the controller to Catalyst Center**.

One firewall can cause both, but with two missing rules in two directions. Write each integration with its **direction** and its port: this list is the best troubleshooting document of the project.

<!-- section: key-points -->
## Key points

- Catalyst Center needs SSH, SNMP and NETCONF for a 9800. The controller pushes telemetry on TCP 25103; access points send captures directly.
- ISE decides through RADIUS; its change of authorization comes back on UDP 1700.
- Catalyst Center with ISE: primary PAN, ERS, pxGrid, a Super Admin account.
- Spaces: Direct Connect for small sites, a connector for production, never both on one controller.
- Cloud Monitoring shows a 9800 in the dashboard; the configuration stays on the controller.
- A broken monitoring link doesn't disconnect clients. A broken link to ISE stops new logins.
