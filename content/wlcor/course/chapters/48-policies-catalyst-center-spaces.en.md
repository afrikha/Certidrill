Chapters 46 and 47 set client policies on the controller, on the dashboard, in ISE and in a mobile device management server. Two more platforms of topic 4.5 remain. **Catalyst Center** doesn't touch client traffic itself: it writes the policy once and pushes it to the controllers. **Cisco Spaces** acts on visitors: its captive portal rules decide who sees a portal, who gets access without one and who gets none.

<!-- section: who-decides | objectives: 4.5.3, 4.5.5 -->
## Who writes the policy and who applies it

| | Catalyst Center | Cisco Spaces |
| --- | --- | --- |
| Role | Design and deployment of the configuration | Cloud service for visitors, based on their location and visits |
| What you write | SSID settings, access control policies, assignment to sites | Captive portal rules, tags, engagement rules |
| Who applies it to the client | The Catalyst 9800 that received the configuration | The controller or the dashboard network, following the answer of Spaces |
| Typical requirement | "The same corporate SSID in 60 branches, with one exception" | "Returning visitors skip the portal, and get 5 Mbps for two hours" |

<!-- section: ssid-design | objectives: 4.5.3 -->
## Catalyst Center: from the SSID to the client

The work follows four steps:

1. **Create the SSID** in the wireless network settings, at the **Global** level, as an **Enterprise** or a **Guest** network.
2. **Associate it with a wireless network profile.** The profile groups SSIDs and is assigned to sites.
3. **Assign the profile to sites.**
4. **Provision** the controller of these sites. Before this step, nothing has changed on the network.

For a Catalyst 9800, Catalyst Center asks for a **WLAN profile name** and a **policy profile name**. The second takes the value of the first by default. These are the objects of chapter 41.

The options of the SSID are the client policy. The most useful ones:

| Option | What it does | Point to remember |
| --- | --- | --- |
| **Layer 2 security** | Enterprise, Personal, Open Secured (OWE) or Open | Can be overridden per site, building or floor |
| **AAA override** | Lets the RADIUS server set the VLAN, ACL and other attributes per client | Dimmed until an AAA server is configured for the SSID |
| **MAC filtering** | Only known MAC addresses may join | An identification, not a proof: an address can be copied |
| **Deny RCM clients** | Refuses clients that use a randomized MAC address | Many phones randomize by default |
| **Identity PSK**, **MPSK** | Several keys on one SSID (chapter 52) | MPSK: up to five keys, WPA2-Personal |
| **Session timeout** | Time before the client must authenticate again | On by default, 1,800 seconds |
| **Client exclusion** | Blocks a client for a time after failures | On by default, 180 seconds |
| **Client user idle timeout** | Removes a silent client | On by default, 300 seconds |
| **Client rate limit** | Bandwidth per client | In bits per second, in multiples of 500 |
| **SSID scheduler** | *Client Deny* refuses clients during the period; *Enable SSID* broadcasts the SSID during it | Two opposite meanings of the same hours |

These are the defaults of Catalyst Center, not of a WLAN written by hand.

A **Guest** SSID adds layer 3 security: central web authentication, web authentication or web passthrough, with an internal or external page. For central web authentication, at least one AAA server or ISE policy service node is required. Catalyst Center generates the preauthentication ACL itself; if you disable these automatic rules, your list must permit the DHCP, DNS and AAA servers.

> **Exam trap.** "AAA override can't be selected in Catalyst Center" isn't a missing right or a wrong release. The option needs an AAA server on the SSID first. If no server is configured at all, Catalyst Center pushes local authentication.

<!-- section: site-overrides | objectives: 4.5.3 -->
## One policy, with exceptions per site

Settings go down the hierarchy: Global, site, building, floor. A lower level **inherits** the value until you override it. An override on a building also applies to its floors.

Many settings can be overridden: layer 2 security, AAA servers, protected management frames, MAC filtering, AAA override, client rate limit and, for WPA2-Personal, the passphrase.

Two consequences matter:

- **Different AAA servers create a new WLAN profile.** Each set of overridden AAA settings gives one more WLAN profile on the controller, with the same SSID: an override on three floors gives three. The controller must be provisioned again.
- **Names must differ.** If two overridden sites use the same WLAN or policy profile name on one controller, provisioning **fails**.

A case: a retailer has 60 shops with one SSID, `SHOP-CORP`, and one pair of RADIUS servers. A new country needs its own servers. The administrator overrides the AAA setting at the site of that country, gives another WLAN profile name, and provisions the controller again. No second SSID is needed.

<!-- section: access-policies | objectives: 4.5.3 -->
## Access control policies in Catalyst Center

The SSID decides how a client connects. An access control policy decides what it may reach. There are two families:

| | IP-based and URL-based policy | Group-based policy |
| --- | --- | --- |
| The rule is written with | IP network groups, URLs, ports | Security groups (source and destination) |
| Permit or deny is in | An **access contract** (ports, protocols), or a URL rule | An **access contract** |
| Applied to | The **SSIDs** of a **site** that you select | Traffic between two groups, wherever they are |
| Needs ISE | No | Yes: ISE is the policy platform at run time |

For the first family, the site must already be provisioned with a nonfabric SSID. If you change a contract that a policy uses, the policy becomes **modified** and has to be deployed again.

Group-based policies are **unidirectional**. A policy from *Contractors* to *Finance* doesn't cover the opposite direction. One policy uses one contract. A pair of groups without its own policy follows the **default policy**, which is **permit** until you change it.

Security groups, contracts and policies are synchronized with ISE. When Catalyst Center manages them, the matching ISE pages are **read-only**.

> **Exam trap.** Before you change the default policy from permit to deny, write the explicit permit policies. Pairs of groups without one lose connectivity.

<!-- section: provisioning | objectives: 4.5.3 -->
## Provisioning, and changes made by hand

During provisioning, you choose the site, the role of the controller (**active main** or **anchor**) and the **managed AP locations**: the sites whose access points it serves. One site has only one primary controller. The deployment can be previewed, immediate or scheduled.

After that, Catalyst Center holds the intended configuration. If someone changes the same setting directly on the controller, that is an **out-of-band** change. It works until the next provisioning, and Catalyst Center then **overwrites** it.

| Symptom | Likely cause |
| --- | --- |
| A setting was changed in the design, clients see no difference | The controller wasn't provisioned again |
| A fix typed on the controller disappeared after a maintenance window | Out-of-band change, overwritten by provisioning |
| Provisioning fails after a new site override | The same profile name is used twice on one controller |

So make a permanent change in the design, then provision.

<!-- section: spaces-rules | objectives: 4.5.5 -->
## Cisco Spaces: captive portal rules

Before a rule can work, Spaces must know the network. A Catalyst 9800 connects directly to the cloud or through a **Spaces Connector**. A Meraki organization is connected from the integrations page of the dashboard. You then import the SSID, define the locations and design a portal.

A **captive portal rule** reads like a sentence:

| Part | Question | Examples |
| --- | --- | --- |
| **Sense** | On which SSID? | `VISITORS` |
| **Locations** | Where? | All locations, one group, one floor, one zone |
| **Identify** | Which visitors? | Onboarded or not, opted in or not, with or without a tag, number of earlier visits |
| **Schedule** | When? | Dates, hours, days of the week |
| **Actions** | What happens? | See below |

The main actions are the policy itself:

| Action | Result for the visitor | RADIUS needed |
| --- | --- | --- |
| **Show Captive Portal** | The chosen portal opens | Only for a session duration or a bandwidth limit |
| **Seamlessly Provision Internet** | Access without a portal | **Yes** |
| **Deny Internet** | No connection to the SSID | **Yes** |

A rule can also add or remove a tag, or send the visitor's details to an external API. A rule that is only saved does nothing: it must be **published**.

A session duration set in the rule replaces the session expiry of the wireless network. For Seamlessly Provision Internet on Meraki, the rule also names a **policy that exists on the dashboard**, and the bandwidth is the one configured there. A Catalyst 9800 doesn't need that name.

> **Exam trap.** "The portal works, but the two-hour limit is ignored" points to the SSID, not to the rule. Without RADIUS between the network and Spaces, a portal can still be shown, but session duration, bandwidth, seamless access and denial can't be applied.

<!-- section: spaces-9800 | objectives: 4.5.5 -->
## What the Catalyst 9800 needs for Spaces

For the controller, the Spaces portal is an **external web authentication page** (chapter 53). The requirement decides between two designs:

| | Without RADIUS | With Spaces as RADIUS server |
| --- | --- | --- |
| Use it when | The visitor only has to see and accept a page | You need limits, seamless access or denial |
| Parameter map type | `consent` | `webauth` |
| Layer 2 | None, no MAC filtering | MAC filtering with an authorization list that points to Spaces |
| Extra WLAN setting | None | `security web-auth on-macfilter-failure` |
| Policy profile | URL filter | URL filter and `aaa-override` |

In the second design, the controller first sends the MAC address. If Spaces accepts it, the visitor gets access with no portal. If not, the controller falls back to web authentication:

```text
WLC-1(config)# wlan VISITORS 40 VISITORS
WLC-1(config-wlan)# no security wpa
WLC-1(config-wlan)# no security wpa akm dot1x
WLC-1(config-wlan)# no security wpa wpa2 ciphers aes
WLC-1(config-wlan)# mac-filtering SPACES-AUTHZ
WLC-1(config-wlan)# security web-auth
WLC-1(config-wlan)# security web-auth authentication-list SPACES-AUTHC
WLC-1(config-wlan)# security web-auth on-macfilter-failure
WLC-1(config-wlan)# security web-auth parameter-map SPACES-MAP
WLC-1(config-wlan)# no shutdown
WLC-1(config-wlan)# exit
WLC-1(config)# wireless profile policy VISITORS-POLICY
WLC-1(config-wireless-policy)# aaa-override
WLC-1(config-wireless-policy)# urlfilter list pre-auth-filter SPACES-URL
WLC-1(config-wireless-policy)# no shutdown
```

Four details to check:

- **The URL filter.** The controller opens only one portal address before login, and Spaces uses two. The filter opens the portal's domain, whatever its address.
- **PAP.** The RADIUS service of Spaces accepts only PAP from the controller.
- **The virtual IP address** of the global parameter map. Without one, visitors are sent to the controller's internal page instead of Spaces. Set an IPv4 and an IPv6 address.
- **The location hierarchy.** If the controller isn't in the one of Spaces, clients get an error 503 during the redirection.

<!-- section: tags-engagement | objectives: 4.5.5 -->
## Tags and engagement rules

A **tag** is a label on a visitor. Rules in the **Location Personas** app create tags from behavior: for example, *Regular* for visitors who came at least 10 times. Captive portal rules can then include or exclude that tag.

An **engagement rule** sends a message by SMS, email or API when a connected visitor enters a location, stays there for some time or has been away. It applies to **all** the SSIDs of the chosen locations. *Only Once* sends the message once per user; *Once In* repeats it after the interval that you choose.

| Requirement | Rule |
| --- | --- |
| "Block this group of visitors on the visitor SSID" | Captive portal rule, Deny Internet, filtered by tag |
| "Text a coupon to visitors who stay 20 minutes" | Engagement rule |
| "Mark the visitors who came 10 times" | Location Personas rule |

> **Exam trap.** An engagement rule never opens or closes access. It only notifies.

<!-- section: key-points -->
## Key points

- Catalyst Center: create the SSID at the Global level, associate it with a network profile, assign it to sites, provision.
- AAA override needs an AAA server on the SSID. Defaults: session timeout 1,800 s, exclusion 180 s, idle timeout 300 s.
- Lower levels inherit. An AAA override creates a new WLAN profile; duplicate names on one controller make provisioning fail.
- IP-based and URL-based policies apply to SSIDs of a site. Group-based policies need ISE, are unidirectional, and permit by default.
- A change typed on the controller is overwritten at the next provisioning.
- Spaces captive portal rule: SSID, locations, visitors, schedule, action, publish.
- Seamless access, denial, session duration and bandwidth need RADIUS; a simple portal doesn't.
- Tags group visitors. Engagement rules only notify.
