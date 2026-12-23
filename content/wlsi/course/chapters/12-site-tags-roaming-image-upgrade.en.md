On a FlexConnect site, access points help each other in two ways: they share the keys of clients, so that a roam is short, and they share a new software image, so that the WAN carries it only once per model. Both depend on the same object, the **site tag**. The exam topics still use its former name, *FlexConnect group*. This chapter covers objectives 1.2.1 and 1.2.4.

<!-- section: site-tag-group | objectives: 1.2.1 -->
## The site tag is the FlexConnect group

A site tag joins two profiles and one decision:

| Element | What it brings |
| --- | --- |
| `no local-site` | The access points work in FlexConnect mode |
| Flex profile | VLANs, native VLAN, ACLs, local authentication, image pre-download |
| AP join profile | How the access points join and are managed |

The flex profile describes **settings**. The site tag describes a **group of access points**. Ten similar clinics can use the same flex profile, but they need ten site tags.

```text
WLC-1(config)# wireless tag site CLINIC-A
WLC-1(config-site-tag)# no local-site
WLC-1(config-site-tag)# flex-profile CLINIC-FLEX
WLC-1(config-site-tag)# ap-profile CLINIC-JOIN
WLC-1(config-site-tag)# exit
WLC-1(config)# ap 0011.2233.4401
WLC-1(config-ap-tag)# site-tag CLINIC-A
WLC-1(config-ap-tag)# policy-tag CLINIC-POLICY
WLC-1(config-ap-tag)# rf-tag CLINIC-RF
```

Two details of this configuration are classic errors:

- **Order.** `no local-site` comes before `flex-profile`. In the other order, the flex profile isn't applied.
- **Address.** The `ap` command takes the **wired** MAC address of the access point.

With a new tag, the access point leaves the controller and joins again. Assign tags before clients arrive, or in a maintenance window.

> **Exam trap.** A flex profile that is perfect but attached to a site tag still marked as a local site changes nothing. The access points stay in local mode.

<!-- section: default-site-tag | objectives: 1.2.1, 1.2.4 -->
## Why the default site tag is never the answer

An access point without an assignment receives `default-site-tag`. With `no local-site` in this tag, the access points work in FlexConnect mode and clients connect. But two functions are missing:

| Function | With `default-site-tag` | With a custom site tag |
| --- | --- | --- |
| Client data, VLANs | Works | Works |
| Fast secure roaming | **No**: client keys aren't sent to the access points | Yes, inside the tag |
| Efficient image upgrade | **No** | Yes |

**Design rules from the Cisco guides:**

1. At least one custom site tag per FlexConnect site.
2. The same site tag for all access points between which clients roam.
3. Never the same site tag at two sites. A "local" copy of an image could cross the WAN.
4. At most **100** access points per FlexConnect site tag for fast roaming. In **high scale mode**, the limit is 300 access points and 3,000 802.1X clients.
5. A custom flex profile too. The best practices guide says that the default one doesn't support the *DHCP required* option.

High scale mode is the propagation of client keys between the access points of the site. It is disabled by default, and you enable it in the flex profile:

```text
WLC-1(config)# wireless profile flex CLINIC-FLEX
WLC-1(config-wireless-flex-profile)# pmk propagate
```

**Same private addresses at several sites.** The controller normally treats two clients with one address as an IP theft and blocks them. `ip overlap` in the flex profile accepts it, if each site has its own site tag, local switching and a local DHCP server.

> **Exam trap.** The limits of 100 and 300 describe two different modes. If a question doesn't mention high scale mode or key propagation, reason with 100.

<!-- section: fast-roaming | objectives: 1.2.1 -->
## Fast roaming inside a site tag

After 802.1X, client and network share a **PMK** (pairwise master key). A roam is fast when the next access point already has the key, so that the client doesn't repeat the RADIUS exchange.

In local mode, the controller holds the keys. In FlexConnect, each access point must receive them. When a client connects, the controller looks at the site tag of the access point, and distributes the key to the others of the group. The FlexConnect branch guide adds that these access points must have the same **policy tag** too.

| Method | Central authentication | Local authentication | Standalone mode |
| --- | --- | --- | --- |
| Sticky key caching | No | No | No |
| OKC | Yes | Yes | Yes, with a key already in the cache |
| CCKM | Yes | Yes | No (table of the Cisco roaming primer) |
| 802.11r over the air | Yes | Yes, but **not on Wave 2** access points | Yes, until the session expires |
| 802.11r over the DS | Yes | **No** | **No** |

How to read this table:

- **OKC and 802.11r over the air** are the usual choices at a FlexConnect site.
- **Over the DS** excludes local authentication and standalone mode. It is enabled by default on a new WLAN. Cisco recommends over the air for FlexConnect: enter `no security ft over-the-ds` in the WLAN.
- **Wave 2 access points** don't support 802.11r with local switching and local authentication. The 17.18 guide asks you to disable 802.11r on such a WLAN.
- In **standalone mode**, nobody distributes new keys. A client that was already known can roam quickly until its session expires. A client that authenticates *after* the loss of the controller has no fast secure roaming.

**Between two site tags**, there is no fast roaming in FlexConnect: the client does a full authentication again. In local mode, fast roaming works across site tags.

**The VLAN must follow.** With local switching, the client keeps its IP address only if the next access point puts it into the same subnet. Cisco therefore asks for one common Layer 2 client VLAN across the roaming area. If floor 1 uses VLAN 20 and floor 2 VLAN 21, keys can be perfect and the client still holds an address that doesn't work.

<!-- section: roaming-case | objectives: 1.2.1 -->
## Worked case: calls that drop in a clinic

A clinic has 14 FlexConnect access points. Phones use 802.1X with 802.11r over the air. Calls drop in the corridor between the wards and the laboratory, and nowhere else. The engineer lists the tags (output shortened):

```text
WLC-1# show ap tag summary
AP Name     AP Mac          Site Tag Name     Policy Tag Name
WARD-AP1    0011.2233.4401  CLINIC-A          CLINIC-POLICY
WARD-AP2    0011.2233.4402  CLINIC-A          CLINIC-POLICY
LAB-AP1     0011.2233.4411  CLINIC-A-LAB      CLINIC-POLICY
LAB-AP2     0011.2233.4412  CLINIC-A-LAB      CLINIC-POLICY
```

- Roams between two ward access points are fast: same site tag.
- A roam from `WARD-AP2` to `LAB-AP1` changes the site tag. The laboratory never received the key, so the phone repeats the whole 802.1X exchange across the WAN.

The correction is one site tag for the building. To confirm it, `show wireless pmk-cache` lists the cached keys, and `show wireless client mac-address 0011.2233.4455 mobility history` shows the roams of a client.

| Symptom at a FlexConnect site | Probable cause |
| --- | --- |
| No roam is fast, clients work otherwise | Default site tag |
| Fast inside a zone, slow between two zones | Two site tags |
| Roam succeeds, then no traffic | Different client subnets, or VLAN missing on the new switch port |
| 802.11r doesn't work with local authentication | Over the DS in use, or Wave 2 access points |
| Slow only during a WAN failure | Client authenticated in standalone mode |

> **Exam trap.** "Increase the coverage overlap" is a good answer to a roaming problem caused by RF. It isn't one when the output shows two site tags and correct signal levels.

<!-- section: efficient-upgrade | objectives: 1.2.4 -->
## Efficient image upgrade: one download per model

In the standard pre-download, **every** access point downloads its image from the controller. At a remote site, the same file crosses the WAN many times.

**Efficient image upgrade** (the *Smart AP image upgrade* of the exam topics) changes this:

1. In each site tag, the system chooses one **primary** access point **per model**.
2. The primary downloads the image from the controller, across the WAN.
3. The other access points of the same model and site tag copy it from the primary, on the local network, with **TFTP**. At most **three** copy at the same time.

The FlexConnect branch guide says that the primary is the access point with the lowest MAC address of its model. The choice is made when the upgrade starts: an access point that joins later with a lower address doesn't change it.

**Worked example.** A clinic has 24 access points: 16 of model A and 8 of model B. Suppose that each image is 80 MB.

| Method | Downloads across the WAN | Volume |
| --- | --- | --- |
| Standard | 24 | 24 × 80 = 1,920 MB |
| Efficient | 2, one per model | 2 × 80 = 160 MB |

On the LAN, the 15 others of model A copy from their primary, three at a time.

**Conditions:** FlexConnect mode, a custom site tag, and access points of one tag at the same physical location. If one site tag covered two buildings linked by a WAN, copies between access points would use that link.

> **Exam trap.** "One download per site" is wrong. It is one download per **model** and per **site tag**. Three models in two site tags can mean six downloads.

<!-- section: upgrade-procedure | objectives: 1.2.4 -->
## Running the upgrade

The controller must be in **install mode**, not bundle.

```text
WLC-1(config)# wireless profile flex CLINIC-FLEX
WLC-1(config-wireless-flex-profile)# predownload
WLC-1(config-wireless-flex-profile)# end
WLC-1# install add file bootflash:<image>
WLC-1# ap image predownload site-tag CLINIC-A start
WLC-1# show ap primary list
WLC-1# show ap image
WLC-1# install activate
WLC-1# install commit
```

1. `predownload` in the flex profile enables the function for the site.
2. The new image is added to the controller. Nothing restarts.
3. The pre-download starts **for the site tag**. The branch guide is clear: without the site tag in this command, the access points use the standard download.
4. You wait and check. The clients keep working during the copy. In `show ap image`, every access point must pass from *Predownloading* to *Completed*, and none may be in *Failed*, before you activate.
5. Activation restarts the controller, and access points come back with an image that they already have. The commit makes the change permanent.

| Command | What it proves |
| --- | --- |
| `show wireless profile flex detailed CLINIC-FLEX` | The line `Efficient Image Upgrade` says `ENABLED` |
| `show ap primary list` | The primary access points, with model and site tag |
| `show ap image` | The state of each access point, its retry count and the version received |

**HTTPS instead of CAPWAP.** The *out-of-band* download (`ap upgrade method https`) changes the **transport** between controller and access point: HTTPS, outside the CAPWAP control path. It doesn't reduce the number of downloads. If it fails, the access point returns to CAPWAP, for example when an `ip http access-class` list on the controller doesn't permit the subnets of the access points (chapter 83). The port, 8443 by default, serves other file transfers too and stays open when the function is disabled.

**A larger CAPWAP window.** An access point at home has no neighbor to copy from. For OfficeExtend only (chapter 14), `capwap window size` in the AP join profile speeds up the download on a link with a long delay. The default is 1. The access point reads the value only when it **joins**. Cisco advises 10 at most during the upgrade, then a return to 1.

**Without a controller**, load one access point from its own command line with `archive download-sw`.

| Symptom | Probable cause |
| --- | --- |
| All access points download across the WAN | Default site tag, function not enabled in the flex profile, or command without the site tag |
| Two access points of one site download across the WAN | Normal if they are two models |
| Out-of-band configured, but the method shown is CAPWAP | Access list, HTTPS server or port unreachable |

<!-- section: key-points -->
## Key points

- FlexConnect group = custom site tag. The flex profile holds settings; the site tag groups access points.
- `no local-site` first, then `flex-profile`.
- Default site tag: no key distribution, no efficient image upgrade.
- One site tag per site and roaming area, never reused elsewhere. 100 access points, or 300 in high scale mode (`pmk propagate`).
- Between two FlexConnect site tags: full authentication. In local mode, tags don't stop fast roaming.
- Local authentication or standalone mode: 802.11r over the air only, and not on Wave 2 access points with local authentication.
- Efficient upgrade: one primary per model and site tag, TFTP copies on the LAN, three at a time.
- Give the site tag in the pre-download command. Out-of-band HTTPS and the CAPWAP window size are different functions.
