A museum group offers free Wi-Fi at three sites. Marketing wants to know who is on site now, to show a different welcome page at each museum, to let visitors sign in with a social account, and to send a message to those who stay a long time. All this is done today with **Cisco Spaces**. The older functions of CMX for the same purpose, Connect and Presence Analytics, are retired. This chapter builds the service with a Catalyst 9800 and follows it when it fails. Chapter 62 covers guest access with ISE, and chapter 63 the login pages of the controller itself.

<!-- section: presence | objectives: 5.1.3 -->
## Presence: is the visitor here?

**Presence** answers "is this device at this site, and for how long?". **Location** answers "at which X and Y?". The first question needs much less:

| | Presence | X and Y location |
| --- | --- | --- |
| Result | A site, building or floor, with a time of arrival and a duration | A point on a floor map |
| Access points needed | Even one or two at a small site | At least three that hear the device |
| Floor map | Not needed for a site | Needed, with access points placed on it |
| Typical use | Count, welcome, notify | Find a device, follow a path |

A kiosk with one access point can therefore have presence services, never a position.

In Cisco Spaces, presence appears in several apps:

- **Live Occupancy** counts the visitors who are present now. A visitor is *active* when the device was present during the **last 10 minutes** and is **connected** to the network. A device with a dwell time below **one minute** isn't counted: it was passing by. **Density rules** send a notification when the number of devices, or the percentage of an occupancy limit, reaches a value. The limit is a property of the location in the hierarchy.
- **Engagements** reacts to the presence of one connected visitor (see below).
- **Captive Portals** uses the place of the visitor to choose a page.

All of them depend on the **location hierarchy**: the tree of sites, buildings, floors and zones built in chapter 41. Presence is attributed to a node of this tree. An access point imported under the wrong site makes its visitors appear in the wrong museum, although no signal is bad.

Two changes have side effects on Live Occupancy. Excluding an **SSID** removes its clients from the counts, from other apps **and from the density rules**, so a safety rule can stay silent. A change of the **hierarchy** resets the presence chart of the current day.

> **Exam trap.** "We have one access point per shop and want to know how many visitors are present" is a presence requirement. Adding access points for triangulation, or drawing a floor map, answers a question that nobody asked.

<!-- section: portal-parts | objectives: 5.1.4 -->
## The parts of a captive portal

Four objects must exist, and each one can be forgotten:

| Object | Where | Role |
| --- | --- | --- |
| **SSID** | On the controller **and** imported in Cisco Spaces, with the same name | Links the visitor's network to the rules |
| **Portal** | Cisco Spaces | The page: brand, welcome message, sign-in method, data form |
| **Captive portal rule** | Cisco Spaces | Says which visitor sees which portal, where and when |
| **External web authentication** | Controller | Sends the visitor's browser to Cisco Spaces |

A portal becomes live only when a rule uses it and that rule is **published**.

The **sign-in method** belongs to the portal:

| Requirement | Method |
| --- | --- |
| Accept the terms, nothing else | **No Authentication** |
| Prove that the phone number is real | **SMS with password verification**: a code received by SMS |
| Ask for a phone number without blocking those who skip the check | **SMS with link verification** |
| Collect an email address | **Email** |
| Only people who received a code at the desk | **Access Code**, shared or single use |
| Sign in with an existing social account | **Social Sign In** |

**Data Capture** adds a form (name, email, postal code and others). It is available with every method **except Social Sign In**. The opt-in message has the same limit. The variables `firstName` and `lastName` of the welcome message exist only if the form has these fields.

A known visitor normally doesn't fill in the page again. There are two exceptions:

- with **link verification**, the phone number is asked for at each visit until the visitor completes the verification;
- the **form** returns when a mandatory field is added, when a field that the visitor skipped becomes mandatory, or when a choice of a field is removed or replaced.

> **Exam trap.** "Visitors sign in with a social account *and* fill in our form" can't be done on one portal: Social Sign In has no Data Capture. Choose the method from the data that you really need.

<!-- section: controller | objectives: 5.1.4 -->
## The controller side

The visitor joins an open SSID, gets an address, and is held before login. The controller redirects the browser to the **splash page URL** given by Cisco Spaces. After sign-in, Cisco Spaces tells the network to open access for that device.

For local mode access points and a portal without RADIUS:

```text
WLC-1(config)# urlfilter list SPACES-PRE
WLC-1(config-urlfilter-params)# action permit
WLC-1(config-urlfilter-params)# url splash.dnaspaces.io
WLC-1(config-urlfilter-params)# exit
WLC-1(config)# parameter-map type webauth SPACES-MAP
WLC-1(config-params-parameter-map)# type consent
WLC-1(config-params-parameter-map)# redirect for-login https://splash.dnaspaces.io/p2/example
WLC-1(config-params-parameter-map)# redirect append ap-mac tag ap_mac
WLC-1(config-params-parameter-map)# redirect append wlan-ssid tag wlan
WLC-1(config-params-parameter-map)# redirect append client-mac tag client_mac
WLC-1(config-params-parameter-map)# redirect portal ipv4 198.51.100.20
WLC-1(config-params-parameter-map)# exit
WLC-1(config)# wireless profile policy MUSEUM-GUEST
WLC-1(config-wireless-policy)# urlfilter list pre-auth-filter SPACES-PRE
```

Then the WLAN uses `security web-auth` and `security web-auth parameter-map SPACES-MAP`.

The three `redirect append` lines are what makes the service **location-aware**. They add the MAC address of the access point, the SSID and the MAC address of the client to the redirect. The request then carries the place and the device, which the browser alone doesn't know.

`redirect portal ipv4` opens one address only, and the Cisco Spaces portal has more than one. The **URL filter** opens the name, whatever the address. The regional name matters: Europe uses `splash.dnaspaces.eu`.

A portal without RADIUS can show a page and open access. Session duration, bandwidth limits, denial, and access without a page (**Seamlessly Provision Internet**) need the **RADIUS servers of Cisco Spaces**, with MAC filtering on the WLAN and AAA override in the policy profile. The parameter map then uses `type webauth` instead of `type consent`. These servers accept only **PAP** for web authentication. Cisco recommends RADIUS for captive portals.

<!-- section: flexconnect | objectives: 5.1.4 -->
## The same portal in FlexConnect local switching

The three museums use FlexConnect access points with **local switching**. The configuration changes in two ways: an **enhanced** list, attached to the **flex profile**.

```text
WLC-1(config)# urlfilter enhanced-list SPACES-FLEX
WLC-1(config-urlfilter-params)# url splash.dnaspaces.io preference 1 action permit
WLC-1(config-urlfilter-params)# exit
WLC-1(config)# wireless profile flex MUSEUM-FLEX
WLC-1(config-wireless-flex-profile)# acl-policy SPACES-ACL
WLC-1(config-wireless-flex-profile-acl)# urlfilter list SPACES-FLEX
```

| | Local mode | FlexConnect local switching |
| --- | --- | --- |
| Command | `urlfilter list` | `urlfilter enhanced-list` |
| Attached to | Policy profile | Flex profile |
| Filter before login | Yes | Yes |
| Filter after login | Yes | Documented for local mode only |

Don't use an enhanced list for local mode or for FlexConnect central switching: Cisco warns of client connection problems.

To check that the list reached an access point, use `show flexconnect url-acl` on that access point. A known bug, CSCwi16553, can keep an enhanced list from being applied until you edit it.

> **Exam trap.** The portal works at headquarters (local mode) and stays blank in the branches (local switching), with the same WLAN and the same policy profile. For local switching, what matters is the filter of the flex profile. Check it first.

<!-- section: social | objectives: 5.2.1 -->
## Social sign-in

With **Social Sign In**, the visitor authenticates at the social network, which then confirms the identity to Cisco Spaces. Cisco Spaces supports Facebook, Twitter (the name in the documentation) and LinkedIn. Three places must be configured:

1. **At the social network**: create an application. Declare the portal's domain, and the exact **redirect URL** of Cisco Spaces, for example `https://splash.dnaspaces.io/p/facebook_auth`.
2. **In Cisco Spaces**: add the social application with its **app ID** and **app secret**, then select it on the portal. At least one network must be configured.
3. **On the controller**: open the domains of the social network **before** login.

The third step is the one that people forget. The visitor isn't authorized yet and must reach the login page of another company:

```text
WLC-1(config)# urlfilter list SPACES-PRE
WLC-1(config-urlfilter-params)# url *.facebook.com
WLC-1(config-urlfilter-params)# url *.fbcdn.net
WLC-1(config-urlfilter-params)# url *.linkedin.com
WLC-1(config-urlfilter-params)# url *.licdn.com
```

Take the current list from the Cisco Spaces guide: these domains belong to the social networks and can change at any time. The filter has its own limits:

- Only the first **20** URLs of a list are considered, with at most **16** wildcards.
- A wildcard goes at the beginning or the end (`*.example.com`), not between two parts of the name.

There is a price. Everything on an open domain is reachable without signing in. Open only the networks that the portal offers.

> **Exam trap.** The portal opens, the social button is there, and the next page never loads. The redirect works, so the parameter map is right. The missing part is the social network's domain in the pre-authentication filter. If the social network shows its own error about the redirect address, look at the application's settings instead.

<!-- section: location-aware | objectives: 5.2.1 -->
## Making the service depend on the place

One SSID, `MUSEUM-GUEST`, is enough for the three sites. The rules make the difference:

```text
Rule   SSID           Locations       Visitors             Action
R1     MUSEUM-GUEST   Lyon            All                  Show portal LYON-SOCIAL
R2     MUSEUM-GUEST   Paris, Lille    First visit          Show portal WELCOME-EMAIL
R3     MUSEUM-GUEST   Paris, Lille    5 visits or more     Seamlessly Provision Internet
```

R1 and R2 can work without RADIUS. R3 can't.

There are three tools for location-aware content:

- **Portal per location.** A portal is available at all locations by default; you can limit it to some.
- **Smart link variables.** One portal can insert the name of the location in its message. First-time and repeat visitors can read different messages.
- **Rule filters.** Location metadata, tags, number of previous visits, dates, hours and days of the week.

For messages after the connection, use an **engagement rule**. It has three triggers:

| Trigger | Sent when a connected visitor |
| --- | --- |
| **Entering a Location** | Arrives |
| **Present at Location** | Has been there for a given time, or is there at a given time |
| **Away from the Location** | Has been away for a given number of minutes |

Its frequency is **Only Once**, or **Once In** a chosen interval. An engagement rule applies to **all the SSIDs** of its locations.

"Send a café voucher after 40 minutes" is **Present at Location**. Customers are reached by SMS or email (employees also by Webex), so the portal must first have **collected** the number or the address. If it collects neither, the rule only knows a MAC address.

> **Exam trap.** For an engagement rule, presence means *connected to the Wi-Fi*. A visitor who is still in the café but whose phone has left the SSID for the configured time is **away** for the rule. A "come back soon" message sent to someone still on site is the expected behavior, not a fault.

<!-- section: troubleshoot | objectives: 5.1.4, 5.2.1 -->
## When the service fails

| Symptom | Cause to check |
| --- | --- |
| The controller's internal page opens instead of Cisco Spaces | No virtual IP address in the global parameter map; set IPv4 **and** IPv6 |
| Cisco Spaces answers with HTTP error 503 | The controller isn't in the location hierarchy |
| Blank page or time-out before the portal | URL filter: name, region, wrong profile |
| Portal opens, social page doesn't | Social domains missing before login |
| New portal never appears | Rule not published, or another location or SSID |
| Session limit ignored | WLAN without the RADIUS servers of Cisco Spaces |
| Portal returns after sign-in | Error while access was being opened: client state and RADIUS |

On the controller, `show wireless client mac-address <mac> detail` shows the policy state and the applied URL filter, and `show wireless urlfilter details <name>` shows the list. A client that stays in the web authentication state hasn't finished signing in.

Leave **HTTPS interception** off unless there is a real need. The phone's own detection opens the portal over HTTP, and intercepting HTTPS loads the CPU and causes certificate warnings. The Cisco Spaces guide enables it in its procedure, but Cisco's configuration note for the Catalyst 9800 advises against it.

<!-- section: key-points -->
## Key points

- Presence says at which site, even with one access point. X and Y need a map and at least three.
- Live Occupancy: connected, last 10 minutes, dwell of at least one minute.
- A portal needs an imported SSID, a published rule and a redirect with the access point's address.
- Local mode: `urlfilter list` in the policy profile. FlexConnect local switching: `enhanced-list` in the flex profile.
- Social sign-in: application, app ID and secret, open domains. No Data Capture.
- Without RADIUS: page and access. With RADIUS: duration, bandwidth, denial, seamless access.
- Engagement rules notify connected visitors only.
