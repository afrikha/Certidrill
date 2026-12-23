A Catalyst 9800 can be managed by a program instead of a person. YANG describes the data of the controller: WLANs, tags, clients, radios. NETCONF is a protocol that reads and changes this data. This chapter explains both, with their commands on IOS XE 17.18, one full exchange that creates a WLAN, the datastores, and the subscriptions that send client data to a collector. RESTCONF uses the same models over HTTPS: see chapter 73.

<!-- section: yang-models | objectives: 7.2.1 -->
## YANG describes the data

**YANG** (RFC 7950) is a modeling language. A YANG module doesn't contain the values of your network. It says which data exists, how it is arranged, and which values are allowed.

| YANG node | Meaning | Wireless example |
| --- | --- | --- |
| **Module** | One file with one namespace | `Cisco-IOS-XE-wireless-wlan-cfg` |
| **Container** | Groups other nodes, holds no value itself | `wlan-cfg-entries` |
| **List** | Several entries of the same form | `wlan-cfg-entry`, one for each WLAN profile |
| **Leaf** | One value with a type | `wlan-id`, `ssid` |

Each node is either **configuration** (it can be written) or **state data** (read only). A **tree diagram** (RFC 8340) shows it for a whole module:

```text
+--rw wlan* [profile-name]
   +--rw profile-name    string
   +--rw ssid            string
   +--rw enabled?        boolean
   +--ro client-count?   uint32
```

`rw` is configuration and `ro` state data. The star marks a list, the brackets its key, and the question mark an optional leaf. In the module itself, `mandatory true` means that each entry needs the leaf, and `range` limits a number.

On the controller, the end of the module name helps you to choose:

| Module name | Content | Examples |
| --- | --- | --- |
| `...-cfg` | Configuration | `wireless-wlan-cfg` (WLANs, policy profiles), `wireless-ap-cfg` (tags of access points), `wireless-rf-cfg` (RF profiles and tags), `wireless-site-cfg` (site tags, join profiles) |
| `...-oper` | Operational state | `wireless-client-oper` (clients), `wireless-access-point-oper` (access points, radios), `wireless-rrm-oper`, `wireless-rogue-oper` |
| `...-rpc` | Actions | `wireless-actions-rpc` (for example, debugging conditions for one MAC address) |

All these names start with `Cisco-IOS-XE-`. They are Cisco **native** models. The controller also supports some **OpenConfig** models for access points (`openconfig-access-points`), which are written to be independent of the vendor.

> **Exam trap.** YANG is the model, not the protocol and not the format. NETCONF and RESTCONF carry the data; XML and JSON write it. "Send the YANG file to the controller to create a WLAN" is wrong: you send **data that follows** the model.

<!-- section: enable-netconf | objectives: 7.2.1 -->
## Enabling NETCONF on the controller

NETCONF (RFC 6241) runs over **SSH**, on TCP port **830** by default.

```text
WLC-1(config)# username netops privilege 15 secret Example-Pa55
WLC-1(config)# aaa new-model
WLC-1(config)# aaa authentication login default local
WLC-1(config)# aaa authorization exec default local
WLC-1(config)# netconf-yang
WLC-1(config)# end
WLC-1# show platform software yang-management process
WLC-1# show netconf-yang sessions
```

| Requirement | Detail |
| --- | --- |
| User | Privilege level **15**, defined locally or returned by RADIUS or TACACS+ |
| AAA | With `aaa new-model`, both login authentication **and** exec authorization are needed. Named method lists are accepted since IOS XE 17.9.1 |
| Process | `ncsshd` is the NETCONF SSH server: it must be running |
| Firewall | TCP 830 from the client to the controller |

Since IOS XE 17.5, a user of privilege **1** can be allowed to read. The controller first needs rules, created by `request platform software yang-management nacm populate-read-rules privilege 1`. This user can send only `get`, `get-config` and `get-schema`, and the sensitive parts, such as user names, are hidden.

Catalyst Center also needs NETCONF to manage a 9800. If someone removes `netconf-yang` to "close an unused port", they also break that integration.

> **Exam trap.** An SSH session on port 22 that works doesn't prove that NETCONF works. The port is different, and so is the service. A user with a low privilege level can open the CLI and still be refused by NETCONF.

<!-- section: operations | objectives: 7.2.1 -->
## Operations: read, then change

After the SSH connection, client and server exchange a **hello** message with their **capabilities**. Then the client sends requests (`rpc`) and receives answers (`rpc-reply`). Everything is in **XML**, and the `message-id` links an answer to its request.

| Operation | Effect |
| --- | --- |
| `get-config` | Reads **configuration** from the datastore that you name |
| `get` | Reads the running configuration **and state data** |
| `edit-config` | Changes the configuration of a target datastore |
| `lock`, `unlock` | Reserves a datastore for one session |
| `commit`, `discard-changes` | Applies or drops the candidate |
| `close-session`, `kill-session` | Ends its own session, or another one |

So the list of connected clients needs `get`: it is state data, and `get-config` never returns it. A **filter** limits the answer to a part of the tree. Without a filter, the controller sends everything.

This filter, sent in a `get`, asks for the traffic data of the clients:

```text
<filter type="subtree">
  <client-oper-data xmlns="http://cisco.com/ns/yang/Cisco-IOS-XE-wireless-client-oper">
    <traffic-stats/>
  </client-oper-data>
</filter>
```

The answer has one `traffic-stats` element for each client, shortened here:

```text
<traffic-stats>
  <ms-mac-address>00:00:5e:00:53:21</ms-mac-address>
  <most-recent-rssi>-63</most-recent-rssi>
  <most-recent-snr>14</most-recent-snr>
</traffic-stats>
```

The signal of this client is correct, but its SNR is low: look for noise (chapter 14), not for a missing access point.

This request creates a WLAN profile with WPA2 and 802.1X:

```text
<rpc message-id="101" xmlns="urn:ietf:params:xml:ns:netconf:base:1.0">
  <edit-config>
    <target><running/></target>
    <config>
      <wlan-cfg-data xmlns="http://cisco.com/ns/yang/Cisco-IOS-XE-wireless-wlan-cfg">
        <wlan-cfg-entries>
          <wlan-cfg-entry>
            <profile-name>CORP</profile-name>
            <wlan-id>4</wlan-id>
            <security-wpa>true</security-wpa>
            <wpa2-enabled>true</wpa2-enabled>
            <wpa2-aes>true</wpa2-aes>
            <auth-key-mgmt-dot1x>true</auth-key-mgmt-dot1x>
            <apf-vap-id-data>
              <ssid>Corp</ssid>
              <broadcast-ssid>true</broadcast-ssid>
            </apf-vap-id-data>
          </wlan-cfg-entry>
        </wlan-cfg-entries>
      </wlan-cfg-data>
    </config>
  </edit-config>
</rpc>
```

Read it from the outside: the operation, the target, then the data. The `xmlns` attribute names the YANG module. The profile is `CORP`; the network that users see is `Corp`. A success returns `ok`, and a failure returns `rpc-error` with an `error-tag`.

The WLAN then exists in the configuration, but no access point offers it yet: the WLAN and a policy profile must be enabled, and a policy tag must link them (chapter 41). NETCONF doesn't replace the logic of the controller.

By default, `edit-config` **merges** the new data with the existing data. The attribute `operation` on an element changes this:

| Value | Effect on the element | If the data exists | If it doesn't exist |
| --- | --- | --- | --- |
| `merge` (default) | Adds or updates | Updated | Created |
| `replace` | Puts the new data in place of the old: a leaf that is left out goes back to its default value | Replaced | Created |
| `create` | Creates only | Error `data-exists` | Created |
| `delete` | Deletes | Deleted | Error `data-missing` |
| `remove` | Deletes | Deleted | No error |

> **Exam trap.** Look at which element holds `operation="delete"`. On one `wlan-cfg-entry`, it concerns one WLAN. On the container `wlan-cfg-entries`, it concerns the whole container.

<!-- section: datastores | objectives: 7.2.1 -->
## Datastores: running, candidate and startup

A datastore is a complete set of configuration.

| Datastore | Role |
| --- | --- |
| **running** | The configuration that the controller uses now |
| **candidate** | A draft. Changes in it have no effect until `commit` |
| **startup** | The configuration loaded at the next start |

By default, a client writes directly to running. The candidate is an option:

```text
WLC-1(config)# netconf-yang feature candidate-datastore
```

This command has three consequences:

1. NETCONF and RESTCONF restart, and the open sessions are lost.
2. The running datastore is **no longer writable** through NETCONF. An `edit-config` with target running fails, and the hello no longer contains the capability `writable-running`.
3. Each change needs two steps: `edit-config` to candidate, then `commit`.

The candidate is **shared** by all sessions. If two scripts write in it at the same time, the first `commit` applies the changes of both. That is why the usual order is:

1. `lock` the datastores.
2. `edit-config` to candidate, once or several times.
3. `commit`, or `discard-changes` to give up.
4. `unlock`.

The lock on the candidate is **refused** while it contains uncommitted changes, even those of another session. Send `discard-changes` first, then `lock`. When the lock is released, the changes that weren't committed are dropped.

**Confirmed commit.** A `commit` with `confirmed` applies the change, but the change is canceled if a normal `commit` doesn't arrive in time: 600 seconds by default. A second `commit` with `confirmed` isn't the confirmation: it starts the timer again. Without the `persist` parameter, the end of the session cancels the change at once. This helps when a change can cut your own access. A team changes the configuration of a remote controller and loses the connection. Nobody can send the confirmation, so the controller returns to the previous configuration by itself.

A change in running isn't a change in startup. The IOS XE guide documents a `save-config` RPC, which copies the running configuration to startup, as `write memory` does.

> **Exam tip.** Match the need to the function. "Several changes at once, or none": candidate and commit. "No other session may write": lock. "Return automatically if I lose access": confirmed commit.

<!-- section: ncclient-script | objectives: 7.2.1 -->
## The same steps in Python

`ncclient` is the usual Python library for NETCONF. In this script, `payload` is a string with a `config` element, like the one above.

```python
import os

from ncclient import manager

with manager.connect(
    host="wlc-1.example.com",
    port=830,
    username="netops",
    password=os.environ["WLC_PASSWORD"],
    device_params={"name": "iosxe"},
) as m:
    m.discard_changes()
    with m.locked("candidate"):
        m.edit_config(target="candidate", config=payload)
        m.commit()
```

The first `with` closes the session at its end, and the second one releases the lock, even after an error. `discard_changes()` comes **before** the lock: it removes an old draft, which would make the lock fail. If you delete the `commit()` line, the script ends without an error, but nothing changes in the running configuration.

Where to look when such a script fails:

| Symptom | Probable cause |
| --- | --- |
| Connection refused or timeout on port 830 | `netconf-yang` missing, or a firewall |
| Connection accepted, login refused | Password, privilege level, or AAA authorization |
| `commit()` raises `MissingCapabilityError` | The candidate datastore isn't enabled on the controller |
| `lock-denied` | Another session holds the lock: see `show netconf-yang datastores` |
| `commit()` fails with `in-use` | Somebody else has locked running or the candidate. The session ID 0 means a lock taken in the CLI, with `configure terminal lock` |
| `unknown-element` | An element name that isn't in the model |

<!-- section: subscriptions | objectives: 7.2.1 -->
## Subscriptions: the controller sends the data

Reading 3,000 clients again and again is slow. With **model-driven telemetry**, a collector subscribes to a part of the YANG tree, and the controller sends the updates.

| | Dial-in (dynamic) | Dial-out (configured) |
| --- | --- | --- |
| Who opens the connection | The collector | The controller |
| Where the subscription is | In the session | In the running configuration |
| After a disconnection or a restart | Must be created again | Starts again by itself |
| Transport | NETCONF or gNMI | gRPC |

```text
WLC-1(config)# telemetry ietf subscription 101
WLC-1(config-mdt-subs)# encoding encode-kvgpb
WLC-1(config-mdt-subs)# filter xpath /wireless-client-oper:client-oper-data/traffic-stats
WLC-1(config-mdt-subs)# stream yang-push
WLC-1(config-mdt-subs)# update-policy periodic 6000
WLC-1(config-mdt-subs)# receiver ip address 10.10.1.30 57500 protocol grpc-tcp
WLC-1(config-mdt-subs)# end
WLC-1# show telemetry ietf subscription 101 detail
```

This subscription sends the traffic counters of the clients, with their last RSSI and SNR, every **60 seconds**: the period is in **hundredths** of a second. The other policy is **on-change**: the first update contains all the subscribed data, and the next ones are sent only when a value changes. Not all model paths support it.

A subscription uses **one receiver**. If you configure several, only the first valid one gets the data: create a second subscription for a second collector.

Enable `netconf-yang` before you configure telemetry, even toward a gRPC receiver.

<!-- section: key-points -->
## Key points

- YANG is the model, NETCONF the protocol, XML the format.
- `-cfg` modules hold configuration, `-oper` modules hold state data.
- NETCONF: SSH, TCP 830, command `netconf-yang`, user of level 15, or a read-only level 1 user with rules.
- `get-config` returns configuration only; `get` also returns clients and other state data.
- `edit-config` merges by default. `create` and `delete` can fail; `remove` doesn't fail on missing data.
- With the candidate datastore, running can't be written directly: edit, then `commit`.
- The candidate is shared: lock it. An old draft makes the lock fail: discard it first. A confirmed commit returns to the old configuration after 600 seconds by default.
- Dial-in telemetry ends with its session; dial-out is in the configuration.
