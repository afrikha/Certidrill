Polling asks a device for its state again and again. **Model-driven telemetry (MDT)** reverses the direction: the device pushes YANG-modelled data to a collector, at an interval or when a value changes. Topic 4.5 asks you to construct the subscription itself on IOS XE, in three forms: CLI, NETCONF and RESTCONF. The questions give you one form with a missing line, or a subscription that is configured but sends nothing. This chapter is written for IOS XE 17.18.x.

<!-- section: subscription-model | objectives: 4.5.1 -->
## Two kinds of subscription

A subscription binds five things: a **stream** (where the data comes from), an **XPath filter** (which data), an **update policy** (when to send), an **encoding** and a **receiver**. IOS XE creates it in one of two ways:

| | Configured subscription (dial-out) | Dynamic subscription (dial-in) |
| --- | --- | --- |
| Created by | CLI, or a NETCONF or RESTCONF write | An RPC sent by the collector inside its own session |
| Who opens the connection | The device, toward the receiver | The collector, toward the device |
| Transport and encoding | gRPC, `encode-kvgpb` | NETCONF with XML, or gNMI |
| Subscription ID | Chosen by you, 0 to 2147483647 | Chosen by the device, from 2147483648 |
| Lifetime | In the running configuration; survives a reload if saved | Ends with the session, a reload or a switchover |
| Change it | Edit the configuration | Not possible: delete it and create a new one |

The transport used to **configure** a subscription is not the transport that **carries** the data. You can create a dial-out subscription with RESTCONF, and the updates still leave the device over gRPC.

The prerequisite is the same for all methods. The process that publishes the data, `pubd`, belongs to the programmability stack, so `netconf-yang` (or gNXI) must be enabled even when you only use the CLI. RESTCONF configuration also needs `restconf` and `ip http secure-server`.

> **Exam trap.** RESTCONF can configure a subscription, but it can't open a dynamic one or receive the updates. A stem that asks for updates inside the collector's own session needs NETCONF or gNMI; a stem that says "the subscription must survive a reload" needs a configured one.

<!-- section: stream-xpath-policy | objectives: 4.5.1 -->
## Stream, XPath filter and update policy

Two streams matter:

| Stream | Content | Update policy |
| --- | --- | --- |
| `yang-push` | Any data in the YANG datastore, configuration or state | Periodic **or** on-change |
| `yang-notif-native` | YANG notifications defined in the native models | On-change only; the XPath names one whole notification |

The filter is an XPath expression with the form `/prefix:container/list`:

- Use the **prefix** of the module, not its name: `/memory-ios-xe-oper:memory-statistics/memory-statistic`, not `/Cisco-IOS-XE-memory-oper:...`. RESTCONF URIs do the opposite. In YANG Suite, the properties of a node show both its XPath and its prefix.
- Keys select list entries: `[name="GigabitEthernet1"]`. Values are exact: no wildcard and no range.
- The union operator `|` works in NETCONF subscriptions, not in gRPC ones. For two paths over gRPC, configure two subscriptions.
- A subtree filter makes the subscription invalid.

The update policy decides when data leaves the device:

| | Periodic | On-change |
| --- | --- | --- |
| Suits | Counters and gauges: CPU, memory, traffic | States and events: neighbors, interface status |
| First update | Sent at once, full copy | Full copy (initial synchronization) |
| Next updates | Full copy at every period | Only the records that changed |
| Limits | Minimum 100 centiseconds | Not every path supports it; one object per XPath; child lists and containers aren't followed |

The period is in **centiseconds**: 1000 is 10 seconds, 6000 is one minute, 30000 is five minutes. It has no default. To know if a path supports on-change, read the model `Cisco-IOS-XE-mdt-capabilities-oper` on the device; a subscription to an unsupported path fails (dynamic) or stays invalid (configured).

> **Exam trap.** `update-policy periodic 60` isn't one minute. It means 0.6 seconds, which is below the minimum. One minute is `6000`.

<!-- section: cli-configuration | objectives: 4.5.1 -->
## Configuring a subscription with the CLI

This configuration sends memory statistics every minute, and CDP neighbor changes when they occur, to the collector 198.51.100.20:

```text
netconf-yang
!
telemetry ietf subscription 101
 encoding encode-kvgpb
 filter xpath /memory-ios-xe-oper:memory-statistics/memory-statistic
 source-vrf Mgmt-intf
 stream yang-push
 update-policy periodic 6000
 receiver ip address 198.51.100.20 57555 protocol grpc-tcp
!
telemetry ietf subscription 102
 encoding encode-kvgpb
 filter xpath /cdp-ios-xe-oper:cdp-neighbor-details/cdp-neighbor-detail
 source-vrf Mgmt-intf
 stream yang-push
 update-policy on-change
 receiver ip address 198.51.100.20 57555 protocol grpc-tcp
```

`source-vrf` is needed when the collector is reachable only through a VRF, such as the management VRF. With `grpc-tcp` the data travels in clear text; `protocol grpc-tls profile NAME` encrypts it, and the certificate of the receiver must match the address or name you configured. Only one receiver per subscription is used: if you list several, the first valid one wins. To feed two collectors, configure two subscriptions.

A **named receiver** separates the destination from the subscription, and accepts a DNS name:

```text
telemetry receiver protocol COLLECTOR-1
 host name telemetry.example.com 57555
 protocol grpc-tcp
!
telemetry ietf subscription 103
 encoding encode-kvgpb
 filter xpath /memory-ios-xe-oper:memory-statistics/memory-statistic
 stream yang-push
 update-policy periodic 6000
 receiver-type protocol
 receiver name COLLECTOR-1
```

The two receiver styles can't be mixed in one subscription. In the YANG model, the receiver given by its address (`mdt-receivers`) is **deprecated**, and from IOS XE 17.18.1 deprecated elements are **disabled by default** (`yang-interfaces feature deprecated enable` brings them back). NETCONF and RESTCONF payloads must therefore use named receivers. `no telemetry ietf subscription 101` removes a configured subscription.

<!-- section: netconf-configuration | objectives: 4.5.1 -->
## Configuring and subscribing with NETCONF

For a **configured** subscription, send an `edit-config` with the model `Cisco-IOS-XE-mdt-cfg`. It contains the same elements as the CLI, here with a named receiver:

```python
MDT = """
<config xmlns="urn:ietf:params:xml:ns:netconf:base:1.0">
  <mdt-config-data xmlns="http://cisco.com/ns/yang/Cisco-IOS-XE-mdt-cfg">
    <mdt-named-protocol-rcvrs>
      <mdt-named-protocol-rcvr>
        <name>COLLECTOR-1</name>
        <protocol>grpc-tcp</protocol>
        <host><address>198.51.100.20</address></host>
        <port>57555</port>
      </mdt-named-protocol-rcvr>
    </mdt-named-protocol-rcvrs>
    <mdt-subscription>
      <subscription-id>101</subscription-id>
      <base>
        <stream>yang-push</stream>
        <encoding>encode-kvgpb</encoding>
        <period>6000</period>
        <rcvr-type>rcvr-type-protocol</rcvr-type>
        <xpath>/memory-ios-xe-oper:memory-statistics/memory-statistic</xpath>
      </base>
      <mdt-receiver-names>
        <mdt-receiver-name><name>COLLECTOR-1</name></mdt-receiver-name>
      </mdt-receiver-names>
    </mdt-subscription>
  </mdt-config-data>
</config>
"""
m.edit_config(target="running", config=MDT)
```

`m` is an open ncclient session. For on-change, replace the `period` element with `<no-synch-on-start-v2>false</no-synch-on-start-v2>`: the device sends the initial synchronization, then the changes. Keep the value `false`: this synchronization can't be disabled. To delete the subscription, send the `mdt-subscription` element with its ID and the attribute `operation="delete"`.

For a **dynamic** subscription, the collector sends an RPC instead of a configuration:

```text
<establish-subscription
    xmlns="urn:ietf:params:xml:ns:yang:ietf-event-notifications"
    xmlns:yp="urn:ietf:params:xml:ns:yang:ietf-yang-push">
  <stream>yp:yang-push</stream>
  <yp:xpath-filter>/cdp-ios-xe-oper:cdp-neighbor-details/cdp-neighbor-detail</yp:xpath-filter>
  <yp:dampening-period>0</yp:dampening-period>
</establish-subscription>
```

`dampening-period` with the value 0 means on-change. For a periodic subscription, use `<yp:period>1000</yp:period>` in its place. The reply contains `ok` and the ID that the device chose. The updates then arrive in the same session as `notification` messages with a `push-update` element.

There is no encoding and no receiver in this RPC: the encoding is XML, and the receiver is the session. Two RPCs end the subscription: `delete-subscription` for your own, `kill-subscription` for one opened by another session. From the CLI, use `clear telemetry subscription dynamic ID`.

> **Exam trap.** `delete-subscription` and `kill-subscription` act on dynamic subscriptions only. A configured subscription disappears only when its configuration is removed.

<!-- section: restconf-configuration | objectives: 4.5.1 -->
## Configuring a subscription with RESTCONF

The same model becomes a JSON body. The URI uses the module name; the XPath inside the body still uses the prefix. `COLLECTOR-1` already exists on the router:

```python
import os
import requests

URL = "https://r1.example.com/restconf/data/Cisco-IOS-XE-mdt-cfg:mdt-config-data"
BODY = {
    "Cisco-IOS-XE-mdt-cfg:mdt-config-data": {
        "mdt-subscription": [{
            "subscription-id": 101,
            "base": {
                "stream": "yang-push",
                "encoding": "encode-kvgpb",
                "period": 6000,
                "rcvr-type": "rcvr-type-protocol",
                "xpath": "/memory-ios-xe-oper:memory-statistics/memory-statistic",
            },
            "mdt-receiver-names": {
                "mdt-receiver-name": [{"name": "COLLECTOR-1"}]
            },
        }]
    }
}
r = requests.patch(
    URL,
    json=BODY,
    headers={"Content-Type": "application/yang-data+json",
             "Accept": "application/yang-data+json"},
    auth=(os.environ["IOSXE_USER"], os.environ["IOSXE_PASSWORD"]),
    timeout=30,
)
r.raise_for_status()
```

`PATCH` merges the subscription with the others. `PUT` on the same URI replaces the whole container, so every subscription that isn't in the body is removed. `DELETE` on `.../mdt-config-data/mdt-subscription=101` removes one.

| Element | CLI | NETCONF and RESTCONF (`mdt-cfg`) |
| --- | --- | --- |
| Data | `filter xpath PATH` | `base/xpath` |
| Period | `update-policy periodic 6000` | `base/period` = 6000 |
| On-change | `update-policy on-change` | `base/no-synch-on-start-v2` = false |
| Destination, by name | `receiver-type protocol` and `receiver name N` | `base/rcvr-type` and `mdt-receiver-names` |
| Destination, by address | `receiver ip address A PORT protocol P` | `mdt-receivers`: `address`, `port`, `protocol` (deprecated) |
| VRF | `source-vrf NAME` | `base/source-vrf` |

<!-- section: verify-troubleshoot | objectives: 4.5.1 -->
## Verifying and troubleshooting

A valid subscription and a connected receiver are two separate conditions. Check them in this order:

| Command | What to look for |
| --- | --- |
| `show platform software yang-management process` | `pubd` is running |
| `show telemetry ietf subscription all` | Type (Configured or Dynamic) and state (Valid or Invalid) |
| `show telemetry ietf subscription 101 detail` | Update trigger, period, XPath, and **Notes**, which give the reason for an invalid state |
| `show telemetry ietf subscription 101 receiver` | State of the receiver |

| Symptom | Probable cause |
| --- | --- |
| State Invalid, note about an XPath parse error | Wrong prefix, extra `/`, or a module name in place of the prefix |
| Receiver stays in `Resolving` | No route or source interface toward the receiver, or wrong `source-vrf` |
| Receiver alternates between `Resolving` and `Connecting` | Address or port not reachable |
| Receiver goes through all the states in a loop | The collector isn't a gRPC dial-out receiver, or TLS doesn't match |
| Connected, but no updates | On-change on data that doesn't change, or a very long period |

The same state is readable with a RESTCONF `GET` on `/restconf/data/Cisco-IOS-XE-mdt-oper-v2:mdt-oper-v2-data/mdt-subscriptions`; the list `mdt-named-receivers` of the same container gives the state of the named receivers. A script can check that `state` is `sub-state-valid` and that `updates-dropped` doesn't grow: growing drops mean that the collector is too slow.

> **Exam tip.** To compare two snippets quickly, check four points: prefix in the XPath, period in centiseconds, `encode-kvgpb` with gRPC, and a receiver present only in the configured form.

<!-- section: key-points -->
## Key points

- Configured subscription: dial-out, gRPC with `encode-kvgpb`, fixed ID, in the running configuration. Dynamic: dial-in over NETCONF or gNMI, ID chosen by the device, ends with the session.
- `netconf-yang` is required even for a subscription typed in the CLI, because `pubd` publishes the data.
- The XPath uses the YANG prefix; the RESTCONF URI uses the module name.
- Periods are in centiseconds, minimum 100, no default. Periodic sends full copies; on-change sends a full copy, then changed records.
- NETCONF: `edit-config` with `Cisco-IOS-XE-mdt-cfg` for a configured subscription, `establish-subscription` for a dynamic one. Use named receivers: `mdt-receivers` is deprecated, and disabled by default from 17.18.1.
- RESTCONF: `PATCH` on `mdt-config-data` adds a subscription; `PUT` replaces them all. RESTCONF doesn't open dynamic subscriptions.
- Check Valid state first, then the receiver state; the `detail` output explains an invalid subscription in its Notes.
