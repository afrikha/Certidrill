With the Meraki dashboard there is no controller to install: the management plane runs in the cloud. The first setup puts objects in the right order. An **organization** contains **networks**, a network contains **devices**, and a device takes its configuration from its network. An access point needs only an address, a path to the internet and a place in a network. This chapter covers objective 4.1.1 on the dashboard side. Administrators and the local status page are in chapter 33, the controller in chapter 41, the SSIDs in chapter 45.

<!-- section: objects | objectives: 4.1.1 -->
## Organization, network and device

| Object | What it contains | What to decide |
| --- | --- | --- |
| **Account** | One person's access, identified by an e-mail address; it can open several organizations | Who owns it (chapter 33) |
| **Organization** | Networks, inventory, licences, administrators, configuration templates | The hosting region |
| **Network** | Devices, their shared configuration, their clients and statistics | One per site or branch, as a general rule |
| **Device** | One access point, switch or other appliance, with its own name, tags, notes and address | The network that it belongs to |

**Organizations are independent.** Licences, inventory and configuration stay inside each one. You can't copy a network from one organization to another, and you can't drag a device across: remove it from the first, then add it to the second. A company normally has one organization with many networks; a service provider has one per customer, and can create a new one by **cloning** another: administrators and templates are copied, but no network, device or licence.

**The region is permanent.** When you create an organization, you choose the region where its data is hosted. It can't be changed afterwards, and networks can't move between organizations of different regions.

> **Exam trap.** A company with 40 shops doesn't need 40 organizations. It needs one organization and 40 networks.

<!-- section: networks | objectives: 4.1.1 -->
## Creating the network

A network type determines which devices fit in it.

| Type | Contents |
| --- | --- |
| Wireless | Access points only |
| Switching, Security, Camera and others | One product family |
| **Combined hardware** | Several families of the same site, with one event log, one client list and common settings |
| Wireless LAN controller | Catalyst 9800 controllers that the dashboard only monitors (chapter 31) |

If you add a second product family to a network from the inventory, the dashboard turns it into a combined network. It takes only one network of each type: two wireless networks can't be combined.

Creating a network requires **full organization** rights. A network can be created **before** the devices arrive. The cloud pushes the configuration when each access point first connects. An empty network can't hold what belongs to one device: its name, tags, notes, radio settings and local settings.

Three starting points are offered:

| Choice | Result | Later changes |
| --- | --- | --- |
| Default configuration | Standard settings | Independent |
| **Clone** of a network | A copy of its settings, without the local settings of devices, such as static addresses | Independent: a change in the original isn't copied |
| **Bind to a template** | The network inherits the template | A change in the template reaches all bound networks |

An **existing** network can also be bound to a template: it loses its current configuration. To copy settings between two existing networks, use *Configuration Sync*; neither network can be combined or bound to a template.

**The default SSID.** A new wireless or combined network created with the default configuration already has one active SSID, named after the network. The others are disabled. Since June 2025, the first SSID uses WPA2 with a random 30-character password, and no longer an open SSID. Its clients get their addresses from the access point (NAT mode). Change this SSID or disable it before you install the access points: otherwise it is on the air as soon as they connect.

> **Exam trap.** Clone or template? If headquarters must change a setting once for 200 shops, choose the **template**.

<!-- section: templates-tags | objectives: 4.1.1 -->
## Templates and tags

A template fits many sites with nearly the same design. A bound network can still have some **local overrides**. For wireless networks, these are the name and state of SSIDs, a part of access control (some encryption and splash page options), SSID availability and the radio settings.

An override has priority over the template. If you change the same option in the template later, the network with the override doesn't follow. To clear overrides, unbind the network and bind it again; for a template that contains only wireless, you can also revert them from the templates page.

When you unbind a network, you choose: keep the current configuration, or return to the one that the network had before it was bound.

**Tags** are labels, and there are two sorts:

| Tag | Placed on | Typical use |
| --- | --- | --- |
| Network tag | A network | Give an administrator rights on all networks with this tag; reports |
| Device tag | An access point or another device | Choose which access points broadcast an SSID (chapter 45); reports |

Device tags contain no space and no comma, and they are case sensitive: `Floor1` isn't `floor1`. They have nothing in common with the policy, site and RF tags of a Catalyst 9800, which carry profiles.

> **Exam trap.** 199 shops follow a change in the template and one doesn't. If its access points are online, look for a local override of the same option.

<!-- section: claim | objectives: 4.1.1 -->
## Claiming devices: inventory and network

Two actions put an access point into service:

1. **Claim** it: the device appears in the inventory of the organization.
2. **Add it to a network**: the device receives a configuration.

| Method | What you enter | Good for |
| --- | --- | --- |
| Cloud ID (Meraki serial number) | 12 characters in three groups, printed on the device | A few devices |
| Order claim key | The key received by e-mail with the order | A complete delivery |
| Mobile app | A scan of the barcode | An installer on site |

- For CW devices, use the **Cloud ID**. The Cisco serial number doesn't work.
- Claiming by plain order number is deprecated: use the order claim key. Once one device of an order has been claimed, the order can't be claimed as a whole any more. Claim the others one by one.
- A claim into the inventory does **not** make the organization the owner of the device. Only a place in a network does.
- Network administrators can't claim into the inventory. They claim from the *add devices* page of their own network.
- A device that is in a network of another organization can't be claimed. An administrator there must remove it; Cisco support doesn't. Allow up to 60 minutes.

The inventory has two states: **Available** (claimed, not in a network) and **Deployed** (in a network).

**Moving an access point.** Between two networks of the same organization, use the *move* action. The access point keeps its name, address, tags, notes and location, but loses the other settings of the old network. Allow up to 15 minutes of interruption. The destination must accept access points: a switch-only network isn't offered in the list.

> **Exam trap.** The access point is in the inventory, has power and an internet connection, but broadcasts none of the company's SSIDs. "Claimed" isn't "configured": its state is Available, and it must be added to a network.

<!-- section: connection | objectives: 4.1.1 -->
## Getting the access point online

At the first start, an access point needs three things from the local network.

| Need | Detail |
| --- | --- |
| An IP address | By DHCP, which Cisco recommends, or static |
| Name resolution | A DNS server that can resolve the names of the Meraki cloud |
| Outbound connections | The tunnel to the cloud is always opened **by the device**: UDP 7351 for most devices, or TCP 443 depending on the model and firmware; NTP on UDP 123 |

No inbound rule is needed. The exact list of addresses and ports depends on the region and the devices: read it on the dashboard's **Firewall info** page. If UDP 7351 is blocked, devices that use it fall back to HTTP or HTTPS, and the dashboard reports the *backup cloud connection*. The network works, but configuration updates can be slower.

**A static address** can be set in two places:

- on the dashboard, if the access point is already online;
- on the local status page, if it isn't, for example on a network without DHCP.

If you enter a VLAN with the static address, the access point **tags** its management traffic. Leave the VLAN empty (or 0 on the local page) if the switch port is an access port. An access point that can't reach the gateway of its static configuration falls back to DHCP.

**First connection.** The access point downloads its configuration and, if necessary, a firmware version, then restarts. On a CW9176I, a solid orange light means that it is starting, a blinking blue one that it is upgrading, and solid green (no client) or blue (clients) that it is in service.

**Global-use access points** (CW917x) can work with the cloud or with a controller. On its first start, such an access point tries the cloud first, then looks for a controller. To make it a cloud device, claim it and give it internet access. In its VLAN, there must be no recent Catalyst 9800 and no DHCP option or DNS name that points to a controller (chapter 43).

> **Exam trap.** A new access point has a static address with VLAN 30 on a switch port in access mode for VLAN 30. It doesn't come online: it tags frames that the port expects without a tag. Remove the VLAN from the access point, or make the port a trunk.

<!-- section: country | objectives: 4.1.1 -->
## Country and regulatory domain

The software applies the rules of a country, and this country belongs to the **network**.

- You can set it in the general settings of the network. Otherwise, the first device added determines it.
- The dashboard compares it with the country where the device was shipped and with the location of its public IP address.
- If they differ, the dashboard reports a mismatch.

A network works in only one country, so sites in two countries need two networks.

**Concrete case.** A company has offices in the United States. Their internet traffic leaves through a VPN hub in Mexico, so the public address is Mexican, and the dashboard reports a mismatch. Check the physical location, set the network to the United States, and override the access points to match the network. The configured country must always be the **real** location.

After a change of country, access points can stop serving clients for several minutes.

<!-- section: order | objectives: 4.1.1 -->
## A complete first setup, in order

A chain of clinics opens its first site with 12 access points:

1. Create the account and the organization, in the right region.
2. Add a second full administrator and require two-factor authentication.
3. Claim the order with its claim key.
4. Create the network, combined if the site also has cloud-managed switches.
5. Set the country, the time zone and the password of the local status page.
6. Replace the default SSID with the clinic's own.
7. Add the access points to the network, with names and tags.
8. Open the outbound flows of the firewall info page.
9. Connect the access points, wait for the firmware, and check that each one is online.

Steps 1 to 7 can be done before anybody visits the site.

Comparison with the controller:

| Subject | Catalyst 9800 | Meraki dashboard |
| --- | --- | --- |
| Assigning a configuration | Three tags per access point | Membership of a network |
| Same design for many sites | Same tags and profiles | Template or clone |
| Finding the management platform | DHCP option, DNS, broadcast, static | Outbound connection to the cloud |
| Country | List on the controller, value in the join profile | One value per network |

<!-- section: key-points -->
## Key points

- Organization → network → device. One organization per company, one network per site. The hosting region can't be changed.
- Clone = a copy at one moment. Template = a permanent link, and local overrides have priority over it.
- Claim, then add to a network. Only the second action gives a configuration and ownership.
- Use the Cloud ID or the order claim key, not the Cisco serial number.
- Connections are outbound only. Static address with a VLAN = tagged management traffic.
- A new network has an active default SSID: change it before the installation.
- The country belongs to the network and must be the real location.
