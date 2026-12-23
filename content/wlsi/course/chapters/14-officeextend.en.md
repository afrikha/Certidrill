A company wants its employees to find the office network at home: same SSID, same authentication, same internal applications. **OfficeExtend** does it with an access point that crosses the Internet to join the company's controller. It isn't a new access point mode. It is a FlexConnect access point whose flex profile contains one more line, plus defaults suited to a home: encrypted data, no rogue detection, a local network for the family. This chapter covers objective 1.3.1 on the Catalyst 9800 (IOS XE 17.18).

<!-- section: what-it-adds | objectives: 1.3.1 -->
## What OfficeExtend adds to FlexConnect

An OfficeExtend access point (**OEAP**) joins the controller with CAPWAP, like any other. The differences come from the place where it works.

| Situation at home | What OfficeExtend does |
| --- | --- |
| Data crosses the public Internet | Link encryption (DTLS) protects client **data** too, not only control. It is on by default |
| Dozens of neighbors' networks | Rogue detection is **off** by default |
| The family uses the same box | *Local access*: a web page on the access point, its local LAN ports and a **personal SSID** |
| Private traffic shouldn't cross the company | Split tunneling, by address or by URL |
| Nobody from IT is on site | Link test started from the controller |

Defaults to know:

| Setting | Default | Where it is set |
| --- | --- | --- |
| OfficeExtend | Disabled | Flex profile |
| Link encryption | Enabled | AP join profile |
| Local access | Enabled | AP join profile |
| Rogue detection | Disabled | AP join profile |

The three settings of the join profile apply only to access points in OfficeExtend mode. They have no effect on the others.

> **Exam trap.** On an ordinary access point, the CAPWAP control channel is encrypted, and the data channel isn't by default. With OfficeExtend, both are encrypted without any extra command.

**When not to use it.** OfficeExtend serves a person at home. A shop or a clinic with its own switches, VLANs and servers needs ordinary FlexConnect with local switching (chapter 11). The embedded wireless controller on an access point doesn't support OfficeExtend access points.

<!-- section: reach-controller | objectives: 1.3.1 -->
## Reaching the controller from home

The home router gives the access point a private address and translates its traffic. At the other end, the controller is usually in a DMZ, behind a firewall that translates its address **one to one**: port address translation doesn't work for the controller. Three conditions are necessary:

1. **The firewall** in front of the controller permits UDP 5246 (control) and UDP 5247 (data) toward the controller's public address.
2. **The controller announces its public address.** Otherwise the discovery response contains a private address that means nothing at home. This is the `public-ip` command of the wireless management interface.
3. **The access point knows this address.** The home router won't provide DHCP option 43 or a company DNS name. The address is therefore prepared before shipping, or given by the cloud service *Plug and Play Connect*. This service works only for an access point that is new or reset to its factory settings, and needs the controller's IP address, not a host name.

```text
WLC-1(config)# wireless management interface vlan 20
WLC-1(config-mgmt-interface)# public-ip 203.0.113.10
WLC-1(config-mgmt-interface)# end
```

```text
AP-HOME1# capwap ap primary-base WLC-1 203.0.113.10
```

Assign the tags before the first join too: the employee then only connects the cable.

With `public-ip`, the controller announces both addresses by default. If it also serves access points inside the company, give the two groups **separate AP join profiles**: `no capwap-discovery private` for the homes, `no capwap-discovery public` for the offices.

**Who may join?** The controller can be reached from the Internet, so authorize the access points by serial number **or** by MAC address. If you enable both, the controller expects to find both for each access point.

> **Exam trap.** A new access point joins on the test bench inside the company, then never joins from home. The bench used the private address. At home, the access point needs the public address, a firewall rule for both ports, and `public-ip` on the controller.

<!-- section: configuration | objectives: 1.3.1 -->
## Configuration step by step

The requirement: the WLAN `HOMEOFFICE` gives access to the company network, 10.10.0.0/16. Everything else, such as the printer or a video site, stays at home.

**Step 1: the ACL.** `deny` = through the tunnel, `permit` = switched locally.

```text
WLC-1(config)# ip access-list extended HOME-SPLIT
WLC-1(config-ext-nacl)# 10 deny ip any 10.10.0.0 0.0.255.255
WLC-1(config-ext-nacl)# 20 permit ip any any
WLC-1(config-ext-nacl)# exit
```

**Step 2: the flex profile.** `office-extend` changes the role of the access point, and `acl-policy` sends it the ACL.

```text
WLC-1(config)# wireless profile flex HOME-FLEX
WLC-1(config-wireless-flex-profile)# acl-policy HOME-SPLIT
WLC-1(config-wireless-flex-profile-acl)# exit
WLC-1(config-wireless-flex-profile)# office-extend
WLC-1(config-wireless-flex-profile)# exit
```

**Step 3: the join profile.** These lines confirm the defaults.

```text
WLC-1(config)# ap profile HOME-JOIN
WLC-1(config-ap-profile)# oeap link-encryption
WLC-1(config-ap-profile)# oeap local-access
WLC-1(config-ap-profile)# no oeap rogue-detection
WLC-1(config-ap-profile)# exit
```

**Step 4: the site tag.** `no local-site` makes the access points FlexConnect. Without it, there is no flex profile, so no OfficeExtend.

```text
WLC-1(config)# wireless tag site HOME-SITE
WLC-1(config-site-tag)# no local-site
WLC-1(config-site-tag)# flex-profile HOME-FLEX
WLC-1(config-site-tag)# ap-profile HOME-JOIN
WLC-1(config-site-tag)# exit
```

**Step 5: the policy profile.** The WLAN is **centrally switched**, in a VLAN of the company. DHCP is required, and the split ACL has the same name as in the flex profile. Cisco's OfficeExtend procedure also disables central association.

```text
WLC-1(config)# wireless profile policy HOME-POLICY
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# central switching
WLC-1(config-wireless-policy)# no central association
WLC-1(config-wireless-policy)# vlan 40
WLC-1(config-wireless-policy)# ipv4 dhcp required
WLC-1(config-wireless-policy)# flex split-mac-acl HOME-SPLIT
WLC-1(config-wireless-policy)# no shutdown
```

**Step 6: the tags.** The policy tag maps the WLAN to `HOME-POLICY`. Then the access point receives both tags.

```text
WLC-1(config)# wireless tag policy HOME-TAG
WLC-1(config-policy-tag)# wlan HOMEOFFICE policy HOME-POLICY
WLC-1(config-policy-tag)# exit
WLC-1(config)# ap 0011.2233.4455
WLC-1(config-ap-tag)# policy-tag HOME-TAG
WLC-1(config-ap-tag)# site-tag HOME-SITE
```

The access point leaves and joins again with its new role. To remove the function, use `no office-extend` in the flex profile. To return an access point to its factory settings, for example after an employee leaves, use `clear ap config` followed by its name.

> **Exam trap.** `office-extend` is in the **flex** profile; the `oeap` settings are in the **AP join** profile. A question that asks where to enable OfficeExtend and a question that asks where to disable local access have different answers.

<!-- section: personal-ssid | objectives: 1.3.1 -->
## Local access and the personal SSID

With **local access** enabled, the family can use the same access point for its own network:

- The employee opens the web page of the access point, at the address that the home router gave it. The first login forces a change of password.
- The employee then defines a personal SSID and its security. In the 17.18 guide, the access point doesn't broadcast a default personal SSID; the 17.3 guide describes one.

| | Company WLAN | Personal SSID |
| --- | --- | --- |
| Defined by | The administrator, on the controller | The employee, on the access point |
| Client address | From the company's DHCP server | From the home network |
| Traffic | Company tunnel, except what the split ACL permits | Home network and Internet |

`no oeap local-access` disables **three** things together: the web page, the local LAN ports and the personal SSID.

**A company device on a cable.** A wired phone can use the tunnel too, through a **remote LAN** (RLAN). Link an RLAN profile to an RLAN policy in the policy tag, with the port number, then enable the port: `ap name AP-HOME1 lan port-id 1 enable`. On a Catalyst 9105AXW in OfficeExtend mode, only LAN1 and LAN2 can do this. LAN3 is always local.

To erase only the personal SSID of one access point:

```text
WLC-1# ap name AP-HOME1 clear-personal-ssid
```

Two warnings from Cisco's best practices:

- Before IOS XE 17.3.2, the access point's own DHCP server is on by default. It can conflict with the home router and prevent the access point from joining again. Change this default.
- After a change of channel, bandwidth or radio state on the local page, CAPWAP restarts. Wait one or two minutes before the next change.

<!-- section: split-home | objectives: 1.3.1 -->
## Split tunneling at home: addresses and URLs

Chapter 13 explains the principle. At home, the usual list is reversed: corporate networks are the exception, and all the rest is local. If the company must inspect DNS, add `deny udp any any eq domain` **before** `permit ip any any`.

**Why translation is needed.** A laptop on `HOMEOFFICE` has the address 10.10.40.25, given by the company. The home printer is 192.168.1.20 and doesn't know how to answer 10.10.40.25. The access point therefore translates the laptop's address to its own home address, 192.168.1.99. The printer answers its neighbor.

**URL lists.** Many cloud services change addresses. A URL filter list with the **same name** as the ACL completes it:

```text
WLC-1(config)# urlfilter list HOME-SPLIT
WLC-1(config-urlfilter-params)# action permit
WLC-1(config-urlfilter-params)# filter-type post-authentication
WLC-1(config-urlfilter-params)# url video.example.com
WLC-1(config-urlfilter-params)# exit
WLC-1(config)# wireless profile flex HOME-FLEX
WLC-1(config-wireless-flex-profile)# acl-policy HOME-SPLIT
WLC-1(config-wireless-flex-profile-acl)# urlfilter list HOME-SPLIT
```

Here too, `permit` sends traffic directly to the home network and `deny` sends it to the company. The action applies to the **whole list**: you can't permit one URL and deny another. The IP ACL gives the path of traffic that matches no URL.

| Limit | Value |
| --- | --- |
| URLs in the list | 512 |
| URLs in a list that contains wildcard URLs | 10 in total |
| Wildcards `*` or `.` alone | Not allowed |
| URL split tunneling | IPv4 addresses only |
| Standalone access point | Split tunneling not supported |
| Mesh | Not supported |

> **Exam tip.** Apple iOS devices need a DNS server (DHCP option 6) in the DHCP offer for split tunneling. If only iPhones and iPads send everything through the company, look at the DHCP scope before the ACL.

<!-- section: verify | objectives: 1.3.1 -->
## Verifying and troubleshooting

On the controller, check the mode, the tags and the join profile:

| Command | What to look for |
| --- | --- |
| `show ap name AP-HOME1 config general` | AP mode *FlexConnect*, Office Extend mode *Enabled*, the right site and policy tags |
| `show ap profile name HOME-JOIN detailed` | Section *OEAP Mode Config*: link encryption, rogue detection, local access |

On the access point, the split tunnel commands show whether traffic takes the right path:

```text
AP-HOME1# show split-tunnel mapping
VAP-Id       ACL Name
    0        HOME-SPLIT

AP-HOME1# show split-tunnel client 00:11:22:33:44:55 access-list
Split tunnel ACLs for Client: 00:11:22:33:44:55
IP ACL: HOME-SPLIT
Tunnel packets Tunnel bytes NAT packets NAT bytes
           214        51360           0         0
```

This client sends 214 packets through the tunnel and **none** to the home network. If the employee has just tried to print, look for a `deny` that is too broad, or for a home network that uses the same addresses as the company.

**A slow connection.** The link test measures the DTLS upload speed, the latency and the jitter between the access point and the controller:

```text
WLC-1# ap name AP-HOME1 network-diagnostic
WLC-1# show flexconnect office-extend diagnostics
```

A poor result points to the Internet line. A good result sends you back to the radio.

| Symptom | Look at |
| --- | --- |
| Never joins from home | Public address, firewall ports 5246 and 5247, address prepared on the access point |
| Joins, but is an ordinary FlexConnect access point | `office-extend` missing, or another flex profile in the site tag |
| Company applications work, printer doesn't | Split ACL, name different between the flex and policy profiles |
| No personal SSID | Not yet defined on the web page, or `no oeap local-access` |
| Web page and wired ports stopped together | `no oeap local-access` |
| Joins again and again, release before 17.3.2 | DHCP server of the access point in conflict with the router |

<!-- section: key-points -->
## Key points

- OfficeExtend = FlexConnect + `office-extend` in the flex profile, applied by a site tag with `no local-site`.
- Defaults: link encryption on, local access on, rogue detection off. All three are in the AP join profile.
- From home, the access point needs the controller's **public** address, and UDP 5246 and 5247 open.
- The company WLAN is centrally switched; the split ACL keeps private traffic at home, with translation to the access point's address.
- `deny` = to the company, `permit` = local. In a URL list, one action for all the URLs.
- `no oeap local-access` stops the web page, the LAN ports and the personal SSID.
- The link test separates a problem of the Internet line from a problem of radio.
- Authorize access points by serial number or MAC address, not both.
