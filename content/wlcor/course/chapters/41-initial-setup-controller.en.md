A new Catalyst 9800 can't serve a client, and in some cases can't even accept an access point, until a small number of settings are present: a management interface, a country, a certificate and the correct time. Then comes the configuration model: settings live in **profiles**, profiles are grouped in **tags**, and each access point receives three tags. This chapter covers objective 4.1.1 on the controller side, with IOS XE 17.18. The same objective on the Meraki dashboard is in chapter 42, the join process in chapter 43 and the WLAN itself in chapter 45.

<!-- section: day-zero | objectives: 4.1.1 -->
## Day 0: from an empty controller to a working one

A controller that starts without a configuration offers a setup wizard, on the console or in the web interface. The main steps are:

| Step | What it sets | Optional? |
| --- | --- | --- |
| Device management interface | Address of the out-of-band port, route in `Mgmt-intf` | Yes |
| Administrator account | User name and password | No |
| Wireless management interface | Interface, VLAN, address, default route | No |
| Deployment mode | Standalone, active or standby | No |
| Host name | A name that follows the RFC rules | No |
| Access point credentials | User, password and privileged password (chapter 33) | Yes |
| Country | One or several ISO codes, US by default | No |
| Date and NTP | NTP server or manual time | Set it: see below |
| RADIUS servers, first WLAN, high availability | First services | Yes |

You can also skip the wizard and type the commands. Two of them end the Day 0 state: the **wireless management interface** and the **country code**. Until a country is set, the web interface keeps opening the Day 0 page.

```text
WLC-1(config)# vlan 20
WLC-1(config-vlan)# name WIRELESS-MGMT
WLC-1(config-vlan)# exit
WLC-1(config)# interface vlan 20
WLC-1(config-if)# ip address 10.10.20.10 255.255.255.0
WLC-1(config-if)# no shutdown
WLC-1(config-if)# exit
WLC-1(config)# interface TenGigabitEthernet0/0/0
WLC-1(config-if)# switchport mode trunk
WLC-1(config-if)# switchport trunk allowed vlan 20,110,120
WLC-1(config-if)# exit
WLC-1(config)# ip route 0.0.0.0 0.0.0.0 10.10.20.1
WLC-1(config)# wireless management interface vlan 20
WLC-1(config)# wireless country US
WLC-1(config)# ntp server 10.10.50.5
```

VLANs 110 and 120 are client VLANs. With central switching, the controller bridges the clients into the VLAN, and the network's own gateway routes them. These VLANs need no address on the controller, with a few exceptions: the controller relays DHCP, for example to add option 82, or clients with static addresses use a VLAN group.

> **Exam trap.** The web interface shows the Day 0 page again although the management address and the accounts are configured. The country code is missing.

<!-- section: country-time-certificate | objectives: 4.1.1 -->
## Country, time and certificate

**Country.** The controller holds a list of permitted countries. It must contain every country where access points are installed. With several countries in the list, set the right one for each site in the **AP join profile**. A country in a join profile works only if it is also in the controller's list. Disable the radio networks before you change this list. Controllers of the same RF group must have the same countries, in the same order: the list of the group leader decides which channels are available.

**Time.** The date and NTP must be set before access points join: certificates have start and end dates. Cisco also requires NTP for SNMPv3, for access point authentication and for protected management frames.

**Certificate.** The controller proves its identity to each access point in the DTLS exchange. The certificate that it uses is the *wireless management trustpoint*.

| Controller | Certificate | Action |
| --- | --- | --- |
| Physical appliance | Installed by the manufacturer (type MIC, trustpoint `CISCO_IDEVID_SUDI`) | None in a normal setup |
| 9800-CL (virtual) | No manufacturer certificate | Create a self-signed one (type SSC) in the wizard or by command, or import one from a CA |

```text
WLC-1# wireless config vwlc-ssc key-size 2048 signature-algo sha256 password 0 Ex4mplePwd
WLC-1# show wireless management trustpoint
Trustpoint Name  : WLC-1_WLC_TP
Certificate Info : Available
Certificate Type : SSC
Private key Info : Available
```

> **Exam trap.** A new 9800-CL answers to ping and its web interface works over HTTPS, but no access point joins. The HTTPS certificate says nothing about CAPWAP. Check `show wireless management trustpoint`: without a trustpoint, access points can't join a 9800-CL.

<!-- section: tags-profiles | objectives: 4.1.1 -->
## The configuration model: three tags, and the profiles they contain

An access point always has exactly one tag of each type. The tag answers one question and points to profiles.

| Tag | Question | Profiles inside |
| --- | --- | --- |
| **Policy tag** | *Which* WLANs are broadcast, and what happens to their clients? | Pairs: WLAN profile + policy profile, 16 at most |
| **Site tag** | *How* does the access point work with the controller, here or at a remote site? | AP join profile, and a flex profile for a FlexConnect site |
| **RF tag** | *With which* radio settings? | One RF profile per band: 2.4, 5 and 6 GHz |

The profiles divide the work:

| Profile | Contains |
| --- | --- |
| WLAN profile | SSID and Layer 2 or Layer 3 security |
| Policy profile | Client VLAN, ACL, QoS, timeouts, central or local switching |
| AP join profile | CAPWAP timers, backup controllers, SSH and credentials, country, 802.1X of the access point |
| Flex profile | Settings of a remote site: VLANs and their ACLs, local authentication |
| RF profile | Data rates, power and channel limits for one band |

Three consequences:

- The WLAN profile has **no VLAN**. The VLAN is in the policy profile. The same WLAN can therefore put clients in VLAN 110 in one building and in VLAN 120 in another: two policy profiles, two policy tags, one WLAN. Without a VLAN in the profile, the controller uses VLAN ID 1, which means the **wireless management VLAN** for centrally switched clients. The VLAN *name* `default` means the real VLAN 1.
- By default, a client that moves between two **different policy profiles** of one SSID has a slow roam, with a full authentication. Where clients roam, use the same policy profile, even in different policy tags.
- The policy tag broadcasts a WLAN only if **both** the WLAN profile and the policy profile are enabled. Each one has its own `no shutdown`.

The site tag also decides local mode or FlexConnect. With `no local-site`, its access points work in FlexConnect mode, and the tag can then hold a flex profile (chapter 44).

> **Exam trap.** The SSID doesn't appear, but the WLAN is enabled. Before you suspect the radio, check that the policy profile is enabled and that the pair is in the policy tag **of this access point**, not only in some other tag.

<!-- section: tags-configuration | objectives: 4.1.1 -->
## Configuring and assigning the tags

A logistics company opens a warehouse. The WLAN profile `STAFF` exists (chapter 45). The warehouse needs its own VLAN and its own radio profile in 5 GHz.

```text
WLC-1(config)# wireless profile policy WH-POLICY
WLC-1(config-wireless-policy)# vlan 120
WLC-1(config-wireless-policy)# no shutdown
WLC-1(config-wireless-policy)# exit
WLC-1(config)# wireless tag policy WH-PTAG
WLC-1(config-policy-tag)# wlan STAFF policy WH-POLICY
WLC-1(config-policy-tag)# exit
WLC-1(config)# wireless tag site WH-STAG
WLC-1(config-site-tag)# ap-profile WH-JOIN
WLC-1(config-site-tag)# exit
WLC-1(config)# wireless tag rf WH-RTAG
WLC-1(config-wireless-rf-tag)# 5ghz-rf-policy WH-RF5
WLC-1(config-wireless-rf-tag)# exit
WLC-1(config)# ap F866.F267.7DFB
WLC-1(config-ap-tag)# policy-tag WH-PTAG
WLC-1(config-ap-tag)# site-tag WH-STAG
WLC-1(config-ap-tag)# rf-tag WH-RTAG
```

The RF profile `WH-RF5` and the join profile `WH-JOIN` must exist: if the RF tag names an RF profile that doesn't exist, the radios don't operate. The address after `ap` is the **Ethernet** MAC address of the access point, not its radio address.

**Where can a tag come from?** Several sources can give tags to the same access point. The controller uses this order:

| Priority | Source | How it works |
| --- | --- | --- |
| 0 | Static | `ap` followed by the MAC address, or a *location* that lists access points |
| 1 | Filter | A regular expression on the access point name, such as `WH-.*` |
| 2 | AP | Tags that the access point itself remembers or received from a Plug and Play server |
| 3 | Default | The three default tags |

```text
WLC-1(config)# ap filter name WAREHOUSE
WLC-1(config-ap-filter)# ap name-regex WH-.*
WLC-1(config-ap-filter)# tag policy WH-PTAG
WLC-1(config-ap-filter)# tag site WH-STAG
WLC-1(config-ap-filter)# tag rf WH-RTAG
WLC-1(config-ap-filter)# exit
WLC-1(config)# ap filter priority 10 filter-name WAREHOUSE
```

Without a priority, the filter is not active. The range is 0 to 1023, and 0 is the highest priority. If you change the order of the sources with `ap tag-source-priority`, the change takes effect only after `ap tag-sources revalidate`.

> **Exam trap.** A filter matches the name of an access point, but the access point keeps its old tags. A static assignment has priority over a filter. Remove the static entry, or change it.

<!-- section: default-tags | objectives: 4.1.1 -->
## Default tags, changes and their effect

An access point without any assignment gets `default-policy-tag`, `default-site-tag` and `default-rf-tag`. It joins and works, which hides the missing design: the default policy tag links the WLANs with an ID from 1 to 16 to the **default** policy profile, so clients don't get the VLAN that you planned. If you assign only one tag, the other two stay on the default ones.

Why you should create your own site tags:

- Client keys are not distributed between access points that use the default site tag. Fast roaming at FlexConnect sites suffers.
- The controller uses site tags to share access points between its internal processes. Cisco recommends custom site tags, with at most 500 access points per tag.
- Access points between which clients roam belong in the same site tag. Different FlexConnect sites need different site tags.

**Effect of a change.** When you change the tags of an access point, its DTLS session is reset: the access point leaves and joins again, and its clients can lose their connection. The same happens to all access points of a site tag when you replace the join or flex profile named in it. Plan these changes for a maintenance window.

**Moving to another controller.** Static tags are in the configuration of one controller. An access point that fails over to `WLC-2` finds its tags only if `WLC-2` has the same definitions, or if the access point remembers their names. `ap tag persistency enable` makes the controller save the names of the tags on its access points. It is disabled by default. `WLC-2` must still define tags with the same names, and it applies **its own** content to them: the VLAN can differ. A static entry, a location or a filter on `WLC-2` comes before the saved tags.

> **Exam tip.** After a failover, the access points have joined `WLC-2`, but an SSID is missing or its clients are in the wrong VLAN. Look at the tags first, with `show ap tag summary` on `WLC-2`.

<!-- section: verification | objectives: 4.1.1 -->
## Verifying the setup

| Command | Question it answers |
| --- | --- |
| `show wireless interface summary` | Which interface is the WMI, and with which address? |
| `show wireless country configured` | Which countries are permitted? |
| `show wireless management trustpoint` | Is there a certificate for access points? |
| `show ap tag summary` | Which tags does each access point have, from which source, and are they misconfigured? |
| `show ap tag sources` | In which order does the controller look for tags? |
| `show ap filters active` | Which filters have a priority, and in which order? |
| `show ap name AP1 tag detail` | Which profiles are behind the tags of AP1? |
| `show wireless tag policy detailed WH-PTAG` | Which pairs are in this policy tag? |
| `wireless config validate` | Does the configuration contain inconsistent references? |

This extract compares two access points:

```text
WLC-1# show ap tag summary
AP Name  AP Mac          Site Tag Name     Policy Tag Name     RF Tag Name     Misconfigured  Tag Source
---------------------------------------------------------------------------------------------------------
WH-AP1   f866.f267.7dfb  WH-STAG           WH-PTAG             WH-RTAG         No             Static
WH-AP2   f866.f267.7e10  default-site-tag  default-policy-tag  default-rf-tag  No             Default
```

`WH-AP2` is not misconfigured: its tags exist. But no source matched it. If `STAFF` has an ID from 1 to 16, `WH-AP2` broadcasts it with the default policy profile, so not in VLAN 120. Assign the tags.

<!-- section: key-points -->
## Key points

- Day 0 ends when the wireless management interface **and** the country code are configured.
- A 9800-CL needs a self-signed or CA certificate for access points; an appliance uses its manufacturer certificate.
- Policy tag = WLAN + policy profiles (what). Site tag = AP join + flex profiles (where, how). RF tag = RF profiles for 2.4, 5 and 6 GHz.
- The VLAN is in the policy profile, not in the WLAN; without one, clients land in the management VLAN. Both profiles must be enabled.
- Order of tag sources: static, filter, AP, default. A filter needs a priority to be active.
- A tag change makes the access point leave and join again. Avoid the default site tag.
- Tag persistency saves tag names on the access point; the other controller must define the same tags, and its definitions apply.
