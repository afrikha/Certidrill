Topics 1.3 and 1.4 ask you to construct a JSON or XML payload from a YANG model, with tools such as Cisco YANG Suite and pyang. The exam gives a module, a tree or a tool screen and a requirement, then asks which payload is valid, which line is wrong, or which command produces the output. JSON follows RFC 7951 and is what you send with RESTCONF. XML follows RFC 7950 and is what NETCONF requires. This chapter builds the same data in both encodings, so that the differences stand out. The symbols of tree diagrams are in chapter 11.

<!-- section: workflow | objectives: 1.3.1, 1.4.1 -->
## From the model to a tested payload

The work always follows the same order:

1. **Get the modules the device really runs**, with the NETCONF `get-schema` RPC or with YANG Suite, not a random copy of the standard.
2. **Resolve the imports.** A module that augments or imports another one is useless alone.
3. **Print the tree** and find the path: list keys, mandatory nodes, choices, `ro` nodes to leave out.
4. **Write the payload**: names and namespaces first, then values.
5. **Check it offline**, then send it to a lab device before production.

| Need | Tool and function |
| --- | --- |
| Validate a module and its dependencies | `pyang module.yang` |
| Print an RFC 8340 tree | `pyang -f tree`, or **Explore > YANG** in YANG Suite |
| Get an empty XML payload to fill in | `pyang -f sample-xml-skeleton` |
| Convert a JSON payload to XML with the model | `pyang -f jtox`, then `json2xml` |
| Build an `edit-config` RPC by clicking in the tree and run it | YANG Suite, **Protocols > NETCONF** |
| Try RESTCONF calls from a generated Swagger page | YANG Suite, RESTCONF plugin |
| See the payload of a configuration that already exists | `show running-config` with `format` on IOS XE |

<!-- section: pyang | objectives: 1.3.1, 1.4.1 -->
## pyang commands

pyang is a command-line validator and converter written in Python (`pip install pyang`). It works on files and never contacts a device.

```bash
# Tree of one branch, with the module that augments it
pyang -p ./models -f tree --tree-path /interfaces/interface/ipv4 \
  models/ietf-interfaces.yang models/ietf-ip.yang

# Tree with the deviations of the device applied
pyang -p ./models -f tree --deviation-module models/example-site-deviation.yang \
  models/example-site.yang

# Empty configuration payload in XML, with type hints as comments
pyang -p ./models -f sample-xml-skeleton --sample-xml-skeleton-doctype=config \
  --sample-xml-skeleton-annotations models/example-site.yang

# Check a JSON payload against the model and convert it to XML
pyang -p ./models -f jtox -o site.jtox models/example-site.yang models/example-site-poe.yang
json2xml -t config -o site.xml site.jtox site.json
```

| Option | Role |
| --- | --- |
| `-f` | Output format: `tree`, `sample-xml-skeleton`, `jtox`, `yin`, `uml`... |
| `-p` | Search path for imported modules, separated by `:` |
| `-o` | Output file |
| `--tree-depth`, `--tree-path` | Limit the tree to some levels or to one branch |
| `-F module:` | Hide the nodes of features the device doesn't support (an empty list hides them all) |
| `--deviation-module` | Apply a deviation module |
| `-L` | The input is a saved NETCONF `hello`, which names modules, features and deviations |

For `jtox`, name every module that the payload uses, including the one that defines an identity. Without `iana-if-type.yang` on the command line, `json2xml` rejects `"type": "iana-if-type:ethernetCsmacd"` with `is not a valid value of "identityref" type`.

The skeleton needs editing before use. It omits leaves that have a default value, and it prints the nodes of every case of a choice.

> **Exam trap.** `module "example-site" not found in search path` isn't a syntax error in your file. pyang can't find an imported module: add its folder with `-p`. And an augmentation shows inside the main tree only if **both** modules are on the command line.

<!-- section: yang-suite | objectives: 1.3.1, 1.4.1 -->
## Cisco YANG Suite

YANG Suite is Cisco's web tool for exploring models and testing them on a device. It runs as a Docker container or as a Python package (`yangsuite`). The steps, in order:

1. **Setup > Device profiles**: create the device, with its address and credentials, and select NETCONF, RESTCONF or both.
2. **Setup > YANG files and repositories**: create a repository and fill it by downloading the schemas from the device over NETCONF, or by uploading files.
3. **Setup > YANG module sets**: choose the modules you want to work with. **Locate and add missing dependencies** adds the imports.
4. **Explore > YANG**: browse the tree and read the properties of a node.
5. **Protocols > NETCONF**: select the module set and load the modules. Enter values in the **Value** column and, for `edit-config`, set the **Operation** column (default `merge`). Select the device and click **Build RPC**, then **Run RPC**.

For RESTCONF, you select the module set, load the model, choose the device and a branch of the tree, then **Generate APIs**. YANG Suite shows them as Swagger operations and proxies the calls to the device.

> **Exam tip.** A repository is everything you downloaded; a module set is the part you load. If an augmented branch such as `ipv4` is missing from the tree of `ietf-interfaces`, `ietf-ip` isn't in the module set or wasn't loaded.

<!-- section: json-payload | objectives: 1.3.1 -->
## Constructing JSON

The model from chapter 11, without its deprecated leaf and its operations:

```text
module: example-site
  +--rw site!
     +--rw name              string
     +--rw role?             identityref
     +--rw committed-rate?   uint64
     +--rw dns-server*       inet:ipv4-address
     +--rw guest-access!
     |  +--rw vlan?   uint16
     +--rw uplink* [interface]
     |  +--rw interface         -> /if:interfaces/interface/name
     |  +--rw cost?             decimal64
     |  +--rw backup?           empty {backup-link}?
     |  +--rw (addressing)
     |  |  +--:(static)
     |  |  |  +--rw address?    inet:ipv4-prefix
     |  |  +--:(dynamic)
     |  |     +--rw dhcp?       boolean
     |  +--ro oper-state        enumeration
     +--rw poe:poe-budget?   uint32
```

Requirement: site Lyon, a branch with a 10 Gbit/s rate, two DNS servers, guest access with the default VLAN, a static uplink on GigabitEthernet1, a DHCP backup uplink on GigabitEthernet2 and a PoE budget of 370 W.

```json
{
  "example-site:site": {
    "name": "Lyon",
    "role": "example-site:branch",
    "committed-rate": "10000000000",
    "dns-server": ["192.0.2.53", "198.51.100.53"],
    "guest-access": {},
    "uplink": [
      {
        "interface": "GigabitEthernet1",
        "cost": "1.50",
        "address": "203.0.113.10/30"
      },
      {
        "interface": "GigabitEthernet2",
        "backup": [null],
        "dhcp": true
      }
    ],
    "example-site-poe:poe-budget": 370
  }
}
```

The rules behind each line:

- The top-level member is qualified with the **module name**. A child is qualified only when its module differs from its parent's: `example-site-poe:poe-budget`, not `poe:poe-budget`.
- A list is an array of objects, a leaf-list an array of values, both even with one entry.
- `uint64`, `int64` and `decimal64` are **strings**; shorter integers are numbers; booleans are `true` or `false`.
- An `empty` leaf is `[null]`. A presence container with no content is `{}`.
- An identity needs its module name if it is defined in another module than the leaf; otherwise it is optional.
- Choice and case names don't appear, and one case only is used. `oper-state` is `ro`, so it is absent.

<!-- section: xml-payload | objectives: 1.4.1 -->
## Constructing XML

The same data in XML, inside the `config` element of an `edit-config`:

```text
<config xmlns="urn:ietf:params:xml:ns:netconf:base:1.0">
  <site xmlns="urn:example:site">
    <name>Lyon</name>
    <role>branch</role>
    <committed-rate>10000000000</committed-rate>
    <dns-server>192.0.2.53</dns-server>
    <dns-server>198.51.100.53</dns-server>
    <guest-access/>
    <uplink>
      <interface>GigabitEthernet1</interface>
      <cost>1.50</cost>
      <address>203.0.113.10/30</address>
    </uplink>
    <uplink>
      <interface>GigabitEthernet2</interface>
      <backup/>
      <dhcp>true</dhcp>
    </uplink>
    <poe-budget xmlns="urn:example:site-poe">370</poe-budget>
  </site>
</config>
```

| Point | JSON (RFC 7951) | XML (RFC 7950) |
| --- | --- | --- |
| Identifies the module | Module name in the member name | Namespace URI in `xmlns` |
| List | One array of objects | One element per entry, repeated; **no** element around the list |
| Leaf-list | One array of values | One element per value, repeated |
| Order | Members of an object in any order | List keys **first**, in the order of the `key` statement |
| Value types | Numbers, strings, booleans differ | Everything is text |
| `empty` leaf | `[null]` | Empty element, `<backup/>` |
| Identity of another module | `module:identity` | `prefix:identity`, with the prefix declared by an `xmlns:prefix` |
| Per-node operation | None; the HTTP method decides | Attribute `operation` in the NETCONF namespace |

A child inherits the default namespace of its parent. That is why an augmented node must declare its own `xmlns`.

> **Exam trap.** An `xmlns` with the module **name** (`xmlns="example-site"`) is wrong. XML uses the URI of the `namespace` statement, JSON uses the module name, and the YANG prefix alone identifies nothing in a payload.

<!-- section: interface-payloads | objectives: 1.3.1, 1.4.1 -->
## An interface payload for RESTCONF and NETCONF

On a real model, the requirement "GigabitEthernet2, 10.1.12.1/24, enabled" with `ietf-interfaces` and `ietf-ip` gives this body for a `PATCH` on `/restconf/data/ietf-interfaces:interfaces`:

```json
{
  "ietf-interfaces:interfaces": {
    "interface": [
      {
        "name": "GigabitEthernet2",
        "type": "iana-if-type:ethernetCsmacd",
        "enabled": true,
        "ietf-ip:ipv4": {
          "address": [{ "ip": "10.1.12.1", "prefix-length": 24 }]
        }
      }
    ]
  }
}
```

And this complete RPC for NETCONF, which also removes the description:

```text
<rpc xmlns="urn:ietf:params:xml:ns:netconf:base:1.0" message-id="101">
  <edit-config>
    <target><running/></target>
    <config>
      <interfaces xmlns="urn:ietf:params:xml:ns:yang:ietf-interfaces"
                  xmlns:nc="urn:ietf:params:xml:ns:netconf:base:1.0">
        <interface>
          <name>GigabitEthernet2</name>
          <description nc:operation="remove"/>
          <type xmlns:ianaift="urn:ietf:params:xml:ns:yang:iana-if-type">ianaift:ethernetCsmacd</type>
          <enabled>true</enabled>
          <ipv4 xmlns="urn:ietf:params:xml:ns:yang:ietf-ip">
            <address>
              <ip>10.1.12.1</ip>
              <prefix-length>24</prefix-length>
            </address>
          </ipv4>
        </interface>
      </interfaces>
    </config>
  </edit-config>
</rpc>
```

The payload starts at the resource of the URI. With `PUT` or `PATCH` on `.../interface=GigabitEthernet2`, the body starts with `"ietf-interfaces:interface": [ ... ]`, without the `interfaces` container, and the key in the body must equal the key in the URI. With `POST`, the URI is the **parent** and the body holds the new child.

<!-- section: native-payloads | objectives: 1.3.1, 1.4.1 -->
## Payloads of the native model

IOS XE can write native payloads for you. Configure the feature once in the CLI, with `netconf-yang` running, then display it:

```text
R1# show running-config | format restconf-json
R1# show running-config | format netconf-xml
```

The interface part of the JSON output looks like this:

```json
{
  "Cisco-IOS-XE-native:native": {
    "interface": {
      "GigabitEthernet": [
        {
          "name": "2",
          "ip": {
            "address": {
              "primary": {
                "address": "10.1.12.1",
                "mask": "255.255.255.0"
              }
            }
          },
          "Cisco-IOS-XE-ethernet:negotiation": {
            "auto": true
          }
        }
      ]
    }
  }
}
```

Compare it with the IETF payload: the list is named after the interface type, the key is `"2"`, the mask is dotted decimal, and `negotiation` carries the name of another Cisco module because that module augments the native one. In XML, the native namespace is `http://cisco.com/ns/yang/Cisco-IOS-XE-native`.

<!-- section: finding-errors | objectives: 1.3.1, 1.4.1 -->
## Finding the error in a payload

These are real messages of `json2xml` for broken versions of the payloads above:

| Message | Mistake |
| --- | --- |
| `error at /interfaces - invalid node` | Top-level member without the module name |
| `error at .../interface/0/ipv4 - invalid node` | Augmented node without its module name |
| `error at .../interface - must be a list` | A single entry written as an object instead of an array |
| `error at .../uplink/0/addressing - invalid node` | Choice name used as a member |
| `error at .../dns-server - must be a leaf-list` | A single value instead of an array |
| `error at .../uplink/1/backup - None is not a valid value of "empty" type` | `null` instead of `[null]` |

`json2xml` checks names and structure, not everything. It lets through an `ro` node, a 64-bit integer written as a number and two cases of the same choice. Only the server rejects those, so a clean conversion isn't proof that the payload is valid.

> **Exam tip.** To compare four candidate payloads, check in this order: module name or namespace at the top, the same on augmented nodes, arrays for lists, key present (and first in XML), one case per choice, value types, no `ro` node.

<!-- section: key-points -->
## Key points

- Take the modules from the device, resolve the imports, print the tree, write the payload, check it offline, then test it in a lab.
- pyang works on files: `-f tree`, `-f sample-xml-skeleton`, `-f jtox` with `json2xml`, `-p` for imports, `--deviation-module` for deviations.
- YANG Suite order: device profile, repository, module set, explore, build and run the RPC or generate the RESTCONF APIs.
- JSON: module name on the top-level member and on nodes of another module; arrays for lists; strings for 64-bit integers and `decimal64`; `[null]` for `empty`.
- XML: namespace URI in `xmlns`, repeated on augmented nodes; repeated elements for lists; keys first; identities with a declared prefix; `nc:operation` per node.
- The body starts at the resource named in the URI for `PUT` and `PATCH`, and at the child for `POST`.
- `show running-config | format restconf-json` or `netconf-xml` shows how IOS XE writes a configuration in its native model.
