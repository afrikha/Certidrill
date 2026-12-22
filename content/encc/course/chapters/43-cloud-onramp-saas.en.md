A site often has several ways to reach a SaaS application: two local internet circuits, a tunnel to a security service, or a regional site with better internet access. The routing table doesn't know which one gives good results for Microsoft 365 at this moment. **Cloud OnRamp for SaaS** measures each exit, for each application, and steers the application to the best one. The exam topic calls it "Catalyst SD-WAN OnRamp to a SaaS cloud provider". Chapter 14 compares the access models; this chapter covers the exits, the probes, the choice of a path and the settings that decide them.

Don't confuse it with Cloud OnRamp for Multicloud (chapter 41), which deploys routers in a cloud. Cloud OnRamp for SaaS deploys nothing at the provider: it uses the routers that you already have.

<!-- section: exits | objectives: 4.2.1 -->
## The exits and the role of each site

Each site plays a role:

| Role | How its SaaS traffic leaves | Typical site |
| --- | --- | --- |
| Direct internet access (DIA) site | Its own internet interfaces | Branch with one or more internet circuits |
| Client site | Through the overlay to a gateway site | Branch with MPLS only |
| Gateway site | It offers its internet access to the client sites | Regional data center, carrier-neutral facility |
| Hybrid | Its own circuits or a gateway site, whichever is better | Branch with a weak local circuit |

An exit can also be a **tunnel to a cloud security service**: a SIG tunnel from Release 17.6.1a (the guide lists this option for 17.18.x and earlier), an SSE tunnel from Release 26.1.1. The tunnel can start at the branch or at the gateway site.

Rules for the gateway sites:

- A client site can use several gateway sites, and different applications can leave through different ones.
- The gateway reaches the internet through **VPN 0** or through a **service VPN**. All the edge routers of one gateway site must use the same type.
- With VPN 0, you choose all the DIA circuits or a list of colors. With a service VPN, you choose the interfaces router by router.
- If you name no interface, the router uses a physical interface of VPN 0 that has NAT enabled.
- To change the service VPN of the gateway interfaces, detach the site, update the interfaces, then attach the site again.

> **Exam trap.** A client site without local internet access isn't excluded from the feature. The gateway site probes the application on its own interfaces, and the client site sends the application there through the overlay.

<!-- section: probes-and-selection | objectives: 4.2.1 -->
## Probes and path selection

Cloud OnRamp for SaaS probes the application on every configured exit. The result feeds the choice of the **best path** for each application.

| Input | Applications | Condition |
| --- | --- | --- |
| Loss and latency of the probes | All | None |
| Application response time | Microsoft 365 | You enable it |
| Microsoft telemetry | Microsoft 365 | You enable it, and allow it to influence the traffic |

The status shown for an application is `local` (a DIA exit), `gateway` (through a gateway site) or `none` (no best path).

**When a path fails.** A DIA exit is unavailable when, for example, more than 90 % of its probes are lost. Detection by probes takes **two to four minutes**. If the site has no usable exit left for the application, its traffic follows the other routing rules of the router.

**vQoE.** SD-WAN Manager shows a quality score for each path, and a status of good, attention or poor. It is a monitoring indicator. The guide says that it doesn't directly influence the choice of the path, and that it isn't a failover threshold.

> **Exam trap.** No setting says "move the application when vQoE drops below 7". An option that tunes a vQoE threshold is wrong. To react faster to a failure, use a tracker. To accept or refuse a second interface, use the load-balancing limits.

<!-- section: applications | objectives: 4.2.1 -->
## Which applications can be steered

An application must have **endpoints**, the addresses that the router probes. Two kinds of lists exist:

| List | Endpoints |
| --- | --- |
| Default cloud application lists (14) | Predefined |
| User-defined lists (Releases 17.18.1a and 20.18.1) | One endpoint that you define, common to the applications of the list |

Limits: 8 applications in a user-defined list, and 8 user-defined lists on a device. The endpoint is an IP address (probed on port 80), a domain name, or a URL (HTTP on port 80, HTTPS on port 443). You define it in **Configuration > Application Catalog**, on an existing or a custom application.

Each list can receive two actions:

- **Cloud Monitoring** measures the application and shows the results.
- **Cloud SLA** steers the application on the best path that the monitoring computed.

> **Exam trap.** With monitoring alone, the dashboard shows good and bad paths, but the traffic doesn't move. "We see the scores, but the application still uses the slow circuit" means that Cloud SLA is missing.

Microsoft 365 has extra settings. Microsoft sorts its endpoints into **Optimize**, **Allow** and **Default**, and Cisco's guide for earlier releases lets you act on Optimize only, on Optimize and Allow, or on all. Optimize is the category most sensitive to the path.

The router must recognize the application **on the first packet** of a flow. If it recognizes it later, the packets already sent have taken another path. SD-AVC supplies this recognition for Microsoft 365 and Webex.

<!-- section: prerequisites-and-limits | objectives: 4.2.1 -->
## Prerequisites and limits

| Item | Rule |
| --- | --- |
| Feature | Enabled in **Administration > Settings**; enabled by default from Manager 20.13.1 |
| SD-AVC | Needed for Microsoft 365 and Webex. Up to Manager 20.16.1, enable cloud services too; from 20.18.1, SD-AVC is on by default |
| DIA interface | An SD-WAN tunnel interface configured on it. Without one, the exit isn't probed |
| DNS | The name server must not be reachable only through the overlay |
| Webex | A default route in the service VPN; SD-WAN Manager reaches Cisco's list of Webex regions |
| Interfaces | No cellular or VLAN interface; loopback and dialer from 17.13.1a; no PPP interface at a gateway site |
| ICMP | Not steered, from 17.8.1a |

The third row surprises candidates. A circuit used only for internet access carries no fabric tunnel, so it may have no tunnel interface. The guide asks for one, with a default or dummy color, so that the probes can run.

**DNS and the best path.** The feature also redirects the DNS requests of the applications, which follow its best path. From Release 26.1.1, a data policy with `redirect-dns` has priority over this redirection. If UTD inspects DNS on the path of a SIG tunnel, an SSE tunnel or a service VPN gateway, responses may be dropped: add a firewall rule that lets DNS skip the inspection.

<!-- section: configuration | objectives: 4.2.1 -->
## Configuration: the decisions in order

From SD-WAN Manager 20.15.1, a guided workflow is available in **Workflows > Workflow Library > Cloud OnRamp for SaaS**. Whatever the screens of your release, the decisions are the same:

1. **Applications.** Select the default lists, and create your own if needed.
2. **Actions.** Monitoring only, or monitoring and Cloud SLA.
3. **Site roles.** DIA, gateway or client, for each site.
4. **Exits.** Interfaces or colors, SIG or SSE tunnels.
5. **Options.** Load balancing, tracker, excluded prefixes.
6. **Deploy**, then check the best path of each application.

You can start with monitoring alone, read the measurements of each exit, and add Cloud SLA later.

**Load balancing** uses up to three DIA interfaces for the steered applications. The best interface is the reference, and another one joins only if it stays close:

| Setting | Default | Meaning |
| --- | --- | --- |
| Loss | 10 % | Maximum difference with the loss of the best interface |
| Latency | 50 ms | Maximum difference with the latency of the best interface |
| Source IP based | Your choice | All the traffic of a host stays on one interface |

Example: the best circuit shows 2 % loss and 5 ms. With the defaults, a second circuit qualifies up to 12 % loss and up to 55 ms. A circuit at 60 ms stays out, even with no loss. Select the source IP option when the DNS requests and the application traffic of a host must use the same path.

**Tracker.** To avoid the two to four minutes of the probes, associate a DIA tracker with the exits. From Manager 20.13.1, a tracker can also be associated with a gateway site, only when the gateway uses VPN 0.

**Excluded prefixes.** Some destinations look like the SaaS application but are yours, such as an on-premises SharePoint server. Put their prefixes in the exclusion list, so that this traffic stays on the normal routing.

<!-- section: security-exits | objectives: 4.2.1 -->
## Leaving through a SIG or SSE tunnel

If the company requires inspection in the cloud, the tunnels of chapter 42 become the exits. Cloud OnRamp for SaaS probes the application **through each tunnel** and selects the best one.

- For one application list, choose a SIG exit **or** a DIA exit, not both.
- With SSE, select all the tunnels or a specific one. All the devices of a site share the same SSE instance.
- The SIG configuration needs a valid **tracker source IP**, because the probes use it as their source.
- The DNS server must be on the internet and reachable through the SIG tunnel.
- Microsoft 365 telemetry and Webex server-side metrics aren't available on a site that uses SIG exits. From Manager 20.6.1 to 20.13.x, one such site removes them from the whole network.
- At a gateway site, enable NBAR protocol discovery on the SIG tunnel interfaces.
- IPv6 isn't supported on SIG exits.

On the router, the exits chosen for a branch look like this:

```text
Edge1# show sdwan run probe-path
probe-path branch sig-tunnel-list Tunnel100015 Tunnel100016
```

> **Exam tip.** Read the security requirement first. "All SaaS traffic must be inspected by the cloud provider" removes the local exits, even if they are faster. The feature then chooses among tunnels, not between a tunnel and a local circuit.

<!-- section: verification | objectives: 4.2.1 -->
## Verification

In SD-WAN Manager, **Configuration > Cloud OnRamp for SaaS** lists the applications and the sites. The details of a site show the selected interface, the gateway in use, the local and remote colors, and the vQoE.

On a router, the commands keep the former name of the feature, `cloudexpress`:

| Question | Command |
| --- | --- |
| Which exit is used for each application? | `show sdwan cloudexpress applications` |
| What do the local exits measure? | `show sdwan cloudexpress local-exits` |
| What do the gateway sites offer? | `show sdwan cloudexpress gateway-exits` |
| Which tunnels are probed? | `show sdwan run probe-path` |
| Which interface does a flow really use? | `show sdwan app-fwd cflowd flows` |

Go from the choice to the traffic: first the best path, then the measurements behind it, then the flows. If the best path is right but the flows ignore it, look for a missing Cloud SLA action, an excluded prefix, or an application that isn't recognized on the first packet.

<!-- section: key-points -->
## Key points

- The feature chooses an exit per application: local DIA, gateway site, SIG tunnel or SSE tunnel. Nothing is deployed at the provider.
- Inputs: loss and latency of the probes; for Microsoft 365, also response time and telemetry if you enable them.
- vQoE is a display, not a threshold.
- Cloud Monitoring measures, Cloud SLA steers.
- Probes detect a failure in two to four minutes; a tracker is faster.
- Load balancing: up to three DIA interfaces, within 10 % loss and 50 ms of the best one by default.
- An exit needs an SD-WAN tunnel interface to be probed, even on an internet-only circuit.
- For one application list, SIG or DIA, not both.
- Exclude the prefixes of your own servers that look like the SaaS application.
