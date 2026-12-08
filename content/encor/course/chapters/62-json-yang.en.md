Model-driven automation rests on two things: a **data model** that defines exactly what can be configured and monitored on a device, and an **encoding** that carries the data. Objective 6.2 asks you to construct valid JSON, the encoding of REST APIs and of RESTCONF; exam items show a payload and ask which line is invalid, or ask you to complete or order the pieces of a valid body. Objective 6.3 asks you to describe the principles and benefits of a data modeling language such as YANG: what a module, container, list and leaf are, how a model maps to JSON or XML, and why models are better than screen-scraping CLI output.

<!-- section: json-syntax | objectives: 6.2.1 -->
## JSON syntax rules

JSON (RFC 8259) represents four primitive types (strings, numbers, booleans and null) and two structured types (objects and arrays).

| Element | Syntax | Example |
| --- | --- | --- |
| Object | `{ }` around comma-separated `"name": value` members | `{"hostname": "SW1", "vlan": 10}` |
| Array | `[ ]` around comma-separated values, ordered | `["Gi1/0/1", "Gi1/0/2"]` |
| String | Double quotes only; `"`, `\` and control characters must be escaped | `"uplink to \"core\""` |
| Number | Decimal digits, optional minus sign, fraction and exponent; no leading zeros, no hexadecimal, no `NaN` or `Infinity` | `10`, `-1`, `12.5`, `1e3` |
| Boolean | `true` or `false`, lowercase | `"enabled": true` |
| Null | `null`, lowercase | `"description": null` |

Rules the exam checks:

- **Member names are strings** in double quotes: `{hostname: "SW1"}` and `{'hostname': 'SW1'}` are invalid.
- **Commas separate**, they do not terminate: no comma after the last member or element (`[10, 20,]` is invalid), and a missing comma between two members is invalid.
- The literal names `true`, `false` and `null` **must be lowercase** (`True`, `NULL` are invalid). A quoted `"true"` is valid JSON, but it is a string, not a boolean.
- **No comments** of any kind.
- The only escapes in a string are `\"`, `\\`, `\/`, `\b`, `\f`, `\n`, `\r`, `\t` and `\u` followed by four hexadecimal digits: a Windows path written `"C:\dir"` or a sequence such as `\d` makes the payload invalid (write `\\`).
- Values can be nested to any depth: an object can contain arrays of objects.
- Whitespace and line breaks between tokens do not matter; the order of members in an object carries no meaning, the order of elements in an array does.
- Names within an object **should** be unique (RFC 8259 says SHOULD, not MUST); with a duplicate, many parsers, including Python's, silently keep the last value.

Invalid payload, with the problems marked:

```text
{
  'hostname': "SW1",                  <- single quotes around the name
  "vlans": [10, 20, 30,],             <- trailing comma in the array
  "enabled": True,                    <- literal must be lowercase: true
  "mgmt": {"ip": "10.10.1.11" "mask": "255.255.255.0"}   <- missing comma
}
```

The same data, valid:

```json
{
  "hostname": "SW1",
  "vlans": [10, 20, 30],
  "enabled": true,
  "mgmt": {
    "ip": "10.10.1.11",
    "mask": "255.255.255.0"
  }
}
```

> **Exam trap.** A payload can be valid JSON and still be rejected by the API: `"vlan": "10"` (a string) where the API expects a number, a misspelled member name or a missing required member. JSON validity is about syntax; the data model (or the API schema) decides whether the content is acceptable.

<!-- section: json-python | objectives: 6.2.1 -->
## Building and checking JSON with Python

The standard `json` module converts between JSON text and Python objects: `json.loads()` parses a string, `json.load()` reads a file, `json.dumps()` produces a string, `json.dump()` writes a file.

| JSON | Python |
| --- | --- |
| object | `dict` |
| array | `list` (a Python `tuple` is also written as an array) |
| string | `str` |
| number | `int` or `float` |
| `true` / `false` | `True` / `False` |
| `null` | `None` |

```python
import json

body = {"vlan": {"id": 10, "name": "USERS", "enabled": True, "description": None}}
print(json.dumps(body))
print(json.loads('{"ports": ["Gi1/0/1"], "up": false}'))
try:
    json.loads('{"vlans": [10, 20,]}')
except json.JSONDecodeError as err:
    print("Invalid JSON:", err)
```

```text
{"vlan": {"id": 10, "name": "USERS", "enabled": true, "description": null}}
{'ports': ['Gi1/0/1'], 'up': False}
Invalid JSON: Illegal trailing comma before end of array: line 1 column 18 (char 17)
```

- `json.dumps()` writes `True` as `true` and `None` as `null`; `indent=2` pretty-prints.
- Printing a Python dictionary is **not** JSON: Python shows single quotes and `True`. Send `json.dumps(body)`, or let `requests` encode it with `json=body`, which also sets `Content-Type: application/json`.
- A syntax error raises `json.JSONDecodeError` with the line and column of the problem (the message wording depends on the Python version; this output is from Python 3.13). Note that Python's `json` module is more permissive than RFC 8259: its parser accepts `NaN` and `Infinity` and keeps the last of duplicate names, and `json.dumps()`, with its default `allow_nan=True`, **writes** `NaN`, `Infinity` and `-Infinity` for such float values, which is not valid JSON. With `allow_nan=False`, it raises `ValueError` instead.

> **Exam tip.** To decide whether a payload is valid, scan it in this order: every opening `{` and `[` has its closing pair; every name is in double quotes; a comma between members but not after the last one; strings in double quotes; literals in lowercase; numbers without quotes, leading zeros or hexadecimal.

<!-- section: yang-principles | objectives: 6.3.1 -->
## YANG: what a data modeling language is

**YANG** is a data modeling language, originally designed to model the configuration and state data manipulated by NETCONF, NETCONF remote procedure calls and NETCONF notifications (YANG 1.1 is RFC 7950). It is now also used by RESTCONF, and YANG data can be encoded in XML or in JSON (RFC 7951). Cisco IOS XE supports YANG; its Cisco-defined models are YANG 1.1 from IOS XE 17.10.1.

A YANG model is a **schema**: it describes the structure, the data types and the constraints of the data, not the data itself. The protocols carry instances of the model:

| Layer | Examples |
| --- | --- |
| Data model | YANG modules: IETF standard models (such as `ietf-interfaces`), vendor-neutral OpenConfig models, Cisco native models (such as `Cisco-IOS-XE-native`) |
| Protocol | NETCONF (SSH, port 830 by default on IOS XE), RESTCONF (HTTPS) |
| Encoding | XML (NETCONF; RESTCONF), JSON (RESTCONF) |
| Transport | SSH, HTTPS (TLS) |

Benefits compared with CLI and screen scraping:

| Benefit | Why it matters |
| --- | --- |
| Structured, machine-readable data | Scripts read named fields instead of parsing text output that changes between releases |
| Validation | Types, ranges, mandatory nodes and keys are defined in the model, so invalid data is rejected before it is applied |
| Standard and vendor-neutral models | IETF and OpenConfig models let one script configure devices from several vendors |
| Clear separation of configuration and operational state | `config true` (read-write) and `config false` (read-only) nodes |
| Same model, several protocols and encodings | One model serves NETCONF with XML and RESTCONF with JSON or XML |
| Tooling | Models are published, so tools can generate documentation, tree diagrams and code from them |
| Human-readable | The model, with its descriptions, documents the data |

> **Exam trap.** YANG is neither a protocol nor an encoding. "YANG over port 830" or "YANG instead of JSON" mixes the layers: NETCONF is the protocol, XML or JSON the encoding, YANG the model of the data they carry.

<!-- section: yang-structure | objectives: 6.3.1 -->
## Modules, nodes and tree diagrams

A **module** is the unit of definition: it has a name, a namespace, a prefix and the data definitions. Its data nodes form a tree:

| Statement | Definition (RFC 7950) | JSON encoding |
| --- | --- | --- |
| `leaf` | Exactly one value of a particular type, no child nodes | A member with a scalar value |
| `leaf-list` | A sequence of values of a particular type | An array of scalars |
| `container` | Groups related nodes in a subtree; has only child nodes, no value | An object |
| `list` | A sequence of entries, each like a container, uniquely identified by its **key** leafs | An array of objects |

Other statements you should recognize: `type` (built-in types such as `string`, `boolean`, `uint16`, `int32`, `enumeration`, `identityref`, `leafref`, `empty`), `typedef` (a named derived type), `grouping` and `uses` (a reusable block of nodes), `augment` (adds nodes to another module's tree), `deviation` (declares that a server does not implement part of a module faithfully), `rpc` and `notification`, `mandatory`, `default`, `range`, and `config`.

```text
module example-vlans {
  yang-version 1.1;
  namespace "urn:example:vlans";
  prefix vl;

  container vlans {
    list vlan {
      key "id";
      leaf id {
        type uint16 {
          range "1..4094";
        }
      }
      leaf name {
        type string;
        mandatory true;
      }
      leaf-list tagged-ports {
        type string;
      }
      leaf shutdown {
        type boolean;
        default "false";
      }
      leaf active-ports {
        type uint32;
        config false;
      }
    }
  }
}
```

The same module as a **tree diagram** (RFC 8340), the compact form used in documentation:

```text
module: example-vlans
  +--rw vlans
     +--rw vlan* [id]
        +--rw id              uint16
        +--rw name            string
        +--rw tagged-ports*   string
        +--rw shutdown?       boolean
        +--ro active-ports?   uint32
```

| Symbol | Meaning |
| --- | --- |
| `rw` | Configuration data (read-write) |
| `ro` | Non-configuration (state) data, read-only |
| `*` | A list or a leaf-list |
| `[id]` | The list's key |
| `?` | An optional node |

- `config` is inherited: a node without a `config` statement takes its parent's value, and a top-level node defaults to `true`. Below a `config false` node, nothing can be `config true`.
- A list that represents configuration **must** have a `key`.
- The key leaf `id` has no `?`: keys are always present; `name` has no `?` because it is `mandatory`.

A JSON instance of this model, as RESTCONF would carry it (RFC 7951): the top-level member is qualified with the **module name**, a list becomes an array of objects and a leaf-list an array of values. A value of type `int64`, `uint64` or `decimal64` would be written as a string, and an `empty` leaf as `[null]`.

```json
{
  "example-vlans:vlans": {
    "vlan": [
      {
        "id": 10,
        "name": "USERS",
        "tagged-ports": ["Gi1/0/1", "Gi1/0/2"],
        "shutdown": false
      }
    ]
  }
}
```

The same rules apply to real models. The standard `ietf-interfaces` module (RFC 8343) has an `interfaces` container with an `interface` list keyed by `name`, and a mandatory `type` leaf whose value is an identity:

```json
{
  "ietf-interfaces:interfaces": {
    "interface": [
      {
        "name": "GigabitEthernet1",
        "description": "Uplink to R2",
        "type": "iana-if-type:ethernetCsmacd",
        "enabled": true
      }
    ]
  }
}
```

The `type` value shows the RFC 7951 rule for **identityref** values: the value is the identity's name, and when the identity is defined in a module other than the one of the leaf, it **must** be qualified with the name of the module that defines it. `ethernetCsmacd` is defined in `iana-if-type`, not in `ietf-interfaces`, so `"type": "ethernetCsmacd"` alone is not valid here, and neither is the short prefix `ianaift:`.

> **Exam trap.** The module prefix in a JSON member name is the **module name** (`ietf-interfaces:interfaces`), not the short `prefix` declared inside the module; it appears on the top-level member and wherever a node comes from another module (an augmentation), not on every member. And a YANG list is a JSON **array**, even when it has a single entry.

<!-- section: key-points -->
## Key points

- JSON types: object, array, string, number, `true`/`false`, `null`.
- Names and strings in double quotes; literals lowercase; no trailing comma, no comments, no leading zeros or hex numbers.
- Valid JSON is not necessarily an acceptable payload: the model or API schema checks types and required members.
- Python: `json.loads()` / `json.dumps()`; `True`/`None` become `true`/`null`; a printed dict is not JSON.
- YANG = data modeling language (RFC 7950); NETCONF and RESTCONF are protocols; XML and JSON are encodings.
- Benefits: structured data, validation, vendor-neutral models, config versus state, one model for several protocols, tooling.
- Nodes: leaf (one value), leaf-list (array of values), container (object), list with key (array of objects).
- Tree diagrams: `rw` config, `ro` state, `*` list or leaf-list, `[key]`, `?` optional.
- RFC 7951 JSON: top-level member `module-name:node`; identityref values from another module as `module-name:identity`; 64-bit numbers as strings; `empty` as `[null]`.
- Python `json.dumps()` writes `NaN` and `Infinity` by default (`allow_nan=True`): not valid JSON.
