A provider runs scripts that log in to 300 edge routers, type commands and read the answers. An upgrade adds one word to a line of output, and half of the scripts stop working. The command line was made for people. This chapter explains what programs use instead: a **data model** written in YANG, carried by NETCONF on IOS XR and IOS XE, or by RESTCONF on IOS XE.

<!-- section: why-yang | objectives: 5.4.1 -->
## Why a modeling language

A **data model** says which data a device has, how it is organized and which values are valid. **YANG** (RFC 7950) is the language in which the model is written. It carries no data and sends nothing: it is the contract between the router and the program.

| With command output | With a YANG model |
| --- | --- |
| Text laid out for a reader | A tree in which every value has a name, a place and a type |
| The script guesses where a value is | The path to the value is known in advance |
| Configuration and counters are mixed | Each node is marked as configuration or as state |
| An error appears after the command | The client or the server can check types and constraints |
| One script per vendor and version | One script can serve several vendors, if they implement the same model |

YANG was designed for NETCONF, but it isn't tied to it. RESTCONF, gNMI (chapter 54) and orchestrators such as NSO (chapter 53) use the same models.

<!-- section: read-yang | objectives: 5.4.1 -->
## Reading a small module

A model is written in **modules**. This one, invented for the example, describes the customer ports of an edge router:

```text
module example-ports {
  namespace "urn:example:ports";
  prefix "prt";
  container ports {
    list port {
      key "name";
      leaf name { type string; }
      leaf mtu { type uint16 { range "1280..9216"; } }
      leaf-list vlan { type uint16; }
      leaf oper-state { type string; config false; }
    }
  }
}
```

| Node | Contains | Here |
| --- | --- | --- |
| **container** | Child nodes, no value of its own | `ports` |
| **list** | Several entries, each identified by its **key** | `port`, found by `name` |
| **leaf** | One value of one type | `mtu` |
| **leaf-list** | Several values of the same type | `vlan` |

- The type can carry limits. The value 65000 fits in a 16-bit integer, but the `range` refuses it for `mtu`.
- `config false` marks **state data**: a client can read `oper-state`, never write it. Without this statement, the node is configuration.
- The **namespace** identifies the module, so two modules can use the same node name without confusion.
- A module can **augment** another one: it adds nodes to an existing tree without changing the original file.

Tools such as `pyang` draw the same module as a tree:

```text
+--rw ports
   +--rw port* [name]
      +--rw name          string
      +--rw mtu?          uint16
      +--rw vlan*         uint16
      +--ro oper-state?   string
```

`rw` is configuration, `ro` is state. The star means several entries, the brackets hold the key and the question mark means optional.

<!-- section: model-families | objectives: 5.4.1 -->
## Model families, encodings and protocols

A router offers several models for the same function:

| Family | Written by | Use |
| --- | --- | --- |
| Native | Cisco, for one system: `Cisco-IOS-XR-…` or `Cisco-IOS-XE-native` | The features of that system |
| Unified (`Cisco-IOS-XR-um-…`) | Cisco, for IOS XR | Configuration organized like the command line |
| OpenConfig | A group of network operators | The same model on several vendors |
| IETF | Standards, such as `ietf-interfaces` | Common basic functions |

IOS XR shows the role in the name of a native module: `-cfg` for configuration, `-oper` for state, `-act` for actions.

Three layers must not be confused:

| Layer | Question | Answers |
| --- | --- | --- |
| Model | Which data, with which structure? | YANG |
| Encoding | How is it written in the message? | XML, JSON, protocol buffers |
| Protocol | How does it travel, with which operations? | NETCONF, RESTCONF, gNMI |

> **Exam trap.** YANG isn't a protocol, and it isn't the format of the message. NETCONF carries **XML** whose structure follows a YANG model.

<!-- section: netconf-protocol | objectives: 5.9.1 -->
## How NETCONF works

NETCONF (RFC 6241) is a session of **remote procedure calls** (RPC): the client sends `<rpc>`, the router answers `<rpc-reply>`. It runs over SSH, by default on TCP port **830**. At the start, both sides send a `<hello>` with their **capabilities**, the optional functions that they support.

NETCONF works on **datastores**, which are complete sets of configuration. *Running* is active. *Candidate*, when it exists, is a draft that a commit applies.

| Operation | Effect |
| --- | --- |
| `get-config` | Reads the configuration of one datastore |
| `get` | Reads the running configuration **and** the state data |
| `edit-config` | Changes the target datastore; the default is to **merge** |
| `commit` | Applies the candidate to running |
| `discard-changes` | Returns the candidate to the content of running |
| `lock`, `unlock` | Reserves a datastore for this session |
| `close-session`, `kill-session` | Ends this session, or forces another one to end |

A **confirmed commit** protects the access to the router. If no second commit arrives in time (600 seconds by default in the RFC), the router returns to the previous configuration.

A lock belongs to a session. It disappears when that session ends, even if the connection fails. Meanwhile, another session can still read.

<!-- section: netconf-xr | objectives: 5.9.1 -->
## NETCONF on IOS XR

SSH must work first, with its keys generated. Two more parts are then needed: the agent, and the NETCONF service of the SSH server.

```text
RP/0/RP0/CPU0:PE1(config)#ssh server v2
RP/0/RP0/CPU0:PE1(config)#ssh server netconf vrf default
RP/0/RP0/CPU0:PE1(config)#netconf-yang agent ssh
RP/0/RP0/CPU0:PE1(config)#commit
```

| Line | Role |
| --- | --- |
| `netconf-yang agent ssh` | Starts the YANG agent, over SSH |
| `ssh server netconf vrf default` | Opens the service in this VRF; repeat it for a management VRF |
| `ssh server netconf port 831` | Optional: replaces port 830 |

The program then sends its change to the candidate, with a separate commit, as in chapter 12:

```text
<rpc message-id="101" xmlns="urn:ietf:params:xml:ns:netconf:base:1.0">
  <edit-config>
    <target><candidate/></target>
    <config>
      <hostname xmlns="http://cisco.com/ns/yang/Cisco-IOS-XR-um-hostname-cfg">
        <system-network-name>PE1-PARIS</system-network-name>
      </hostname>
    </config>
  </edit-config>
</rpc>
<rpc message-id="102" xmlns="urn:ietf:params:xml:ns:netconf:base:1.0">
  <commit/>
</rpc>
```

The router answers each call with the same `message-id` and `<ok/>`, or with `<rpc-error>`. If the first call returns `<ok/>` and the name doesn't change, look for the missing commit.

Two commands verify the agent. `show netconf-yang clients` lists the sessions, and `show netconf-yang statistics` counts the requests of each type:

```text
RP/0/RP0/CPU0:PE1#show netconf-yang clients
client session ID| NC version| client connect time| last OP time| last OP type| <lock>|
            22969|        1.1|      0d  0h  0m  2s|     11:11:24|  edit-config|     No|
            15389|        1.1|      0d  0h  0m  1s|     11:11:25|   get-config|     No|
```

> **Exam trap.** Cisco warns that NETCONF gives write permission by default, even to a user who is read-only on the command line. On IOS XR, configure `aaa authorization exec` before you open the service: without it, the rules of the user's group are bypassed.

<!-- section: netconf-xe | objectives: 5.9.1 -->
## NETCONF on IOS XE

One command starts the service, but the user needs **privilege level 15**, with AAA for login and for exec:

```text
R1(config)#aaa new-model
R1(config)#aaa authentication login default local
R1(config)#aaa authorization exec default local
R1(config)#netconf-yang
R1(config)#netconf-yang feature candidate-datastore
```

The last line is optional and changes the rules: with the candidate enabled, running is **no longer writable** through NETCONF. A script that targets `<running/>` then fails, and must use the candidate and a commit. Adding or removing the line also ends the open sessions.

| Command on IOS XE | Shows |
| --- | --- |
| `show netconf-yang sessions` | Sessions, user, source, and who holds a global lock |
| `show netconf-yang datastores` | The locked datastore, and since when |
| `show platform software yang-management process` | The processes: `ncsshd` for NETCONF, `nginx` for RESTCONF |

The start can take up to 90 seconds.

<!-- section: restconf-xe | objectives: 5.9.2 -->
## RESTCONF on IOS XE

RESTCONF (RFC 8040) offers the same models through HTTPS. Each piece of data has an address, and HTTP methods act on it. Cisco documents it for **IOS XE**; on IOS XR, use NETCONF or gNMI. With the same AAA lines and a level 15 user, two commands are enough:

```text
R1(config)#restconf
R1(config)#ip http secure-server
```

The address follows the model:

```text
https://198.51.100.1/restconf/data/ietf-interfaces:interfaces/interface=GigabitEthernet0%2F0%2F1
        router      |root         |module : container    |list entry = key
```

The slash of an interface name is written `%2F`, because a normal slash would start a new level. The headers `Accept` and `Content-Type` choose the encoding: `application/yang-data+json` or `application/yang-data+xml`.

| Method | Effect | Usual success code |
| --- | --- | --- |
| GET | Reads | 200 |
| POST | Creates a child that doesn't exist yet | 201 |
| PUT | Creates, or **replaces** the whole target | 201 or 204 |
| PATCH | **Merges** the body into the target | 204 |
| DELETE | Removes the target | 204 |

To verify the service, read one entry. Here `-n` takes the password from a protected file, not from the command:

```bash
curl -n -H 'Accept: application/yang-data+json' \
  https://198.51.100.1/restconf/data/ietf-interfaces:interfaces/interface=GigabitEthernet0%2F0%2F1
```

The answer 200 with a JSON body proves the server, the certificate, the user and the path at once.

A script must change only the description of the port. It sends a PATCH to the address above, with this body:

```json
{
  "ietf-interfaces:interface": [
    { "name": "GigabitEthernet0/0/1", "description": "Customer 204" }
  ]
}
```

PUT is dangerous for this work, because it replaces the whole entry. A body with only the name, the type and the description would be valid, but the IP address of the port, which it leaves out, would be removed.

> **Exam trap.** RESTCONF has no candidate that you commit later and, on IOS XE, no confirmed commit. For a change to test before you keep it, choose NETCONF.

<!-- section: diagnose | objectives: 5.9.1, 5.9.2 -->
## Finding the fault

| Symptom | Check |
| --- | --- |
| IOS XR: SSH works, port 830 refuses | `ssh server netconf` for the right VRF, `netconf-yang agent ssh`, the commit |
| IOS XR: `edit-config` returns `<ok/>`, nothing changes | Commit of the candidate |
| IOS XE: `edit-config` on running fails, reading works | Candidate enabled, or a lock held by another session |
| IOS XE: NETCONF works, HTTPS refuses | `restconf` and `ip http secure-server` |
| RESTCONF answers 401 | User name, password or AAA |
| RESTCONF answers 404 | Module name, path or key in the address |
| RESTCONF answers 409 to a POST | The resource already exists: use PATCH or PUT |

<!-- section: key-points -->
## Key points

- YANG describes data: structure, types, constraints, configuration or state. It transports nothing.
- container groups, list repeats with a key, leaf holds one value, leaf-list several; `config false` is read-only.
- NETCONF: XML in RPCs over SSH, port 830, capabilities, datastores, lock, commit, confirmed commit.
- IOS XR needs the agent and `ssh server netconf`; the change goes to the candidate and waits for the commit.
- IOS XE needs `netconf-yang`, privilege 15 and AAA; with the candidate enabled, running can't be written directly.
- RESTCONF: HTTPS, XML or JSON, IOS XE only, with `restconf` and `ip http secure-server`.
- PATCH merges, PUT replaces, POST creates.
