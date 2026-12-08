Network APIs exchange structured data in three text formats: JSON, XML and YAML. RESTCONF answers in JSON or XML, NETCONF speaks only XML, Ansible playbooks and many inventories are YAML, and almost every Cisco platform API returns JSON. The exam shows the same data in two formats and asks which one is valid, what a given line means, or which Python expression extracts a value once the payload is parsed. This chapter compares the three formats, then shows how Python turns each of them into dictionaries and lists.

<!-- section: three-formats | objectives: 1.1.1 -->
## The same data in JSON, XML and YAML

Here is one interface, described three times. The structure is identical: an object with a name, a description, a Boolean, and a list of two addresses.

```json
{
  "interface": {
    "name": "GigabitEthernet2",
    "description": "Uplink to SW1",
    "enabled": true,
    "mtu": 1500,
    "addresses": ["192.0.2.1", "198.51.100.1"]
  }
}
```

```text
<?xml version="1.0" encoding="UTF-8"?>
<interface>
  <name>GigabitEthernet2</name>
  <description>Uplink to SW1</description>
  <enabled>true</enabled>
  <mtu>1500</mtu>
  <address>192.0.2.1</address>
  <address>198.51.100.1</address>
</interface>
```

```yaml
# Same interface in YAML
interface:
  name: GigabitEthernet2
  description: Uplink to SW1
  enabled: true
  mtu: 1500
  addresses:
    - 192.0.2.1
    - 198.51.100.1
```

| Feature | JSON | XML | YAML |
| --- | --- | --- | --- |
| Structure shown by | Braces `{}` and brackets `[]` | Opening and closing tags | Indentation (spaces) and `-` for list items |
| Key/value | `"key": value`, key always a double-quoted string | Element `<key>value</key>` or attribute `key="value"` | `key: value`, quotes optional |
| List | Array `[a, b]` | The same element repeated | Lines starting with `- `, or `[a, b]` |
| Native types | String, number, `true`/`false`, `null`, object, array | Everything is text; types come from a schema (XSD, YANG) | String, integer, float, Boolean, null (`~` or `null`), mapping, sequence, dates |
| Comments | None | `<!-- ... -->` | `#` to the end of the line |
| Attributes and namespaces | No | Yes (`id="1"`, `xmlns="urn:..."`) | No |
| Verbosity | Compact | Most verbose (every name written twice) | Most compact and readable |
| Typical use | REST APIs (Catalyst Center, Meraki, Webex), RESTCONF | NETCONF, RESTCONF, SOAP APIs (Unified CM AXL) | Ansible playbooks and inventories, configuration files, CI pipelines |

YAML 1.2 is a superset of JSON: a valid JSON document is also a valid YAML document, so a YAML parser reads JSON (Python's `yaml.safe_load('{"vlan": 10}')` returns `{'vlan': 10}`). The reverse is false.

> **Exam tip.** NETCONF uses XML only. RESTCONF supports both XML and JSON: the client chooses with the media types `application/yang-data+xml` or `application/yang-data+json` in its `Accept` and `Content-Type` headers. A question that asks which format a NETCONF reply uses has one answer: XML.

<!-- section: json-rules | objectives: 1.1.1 -->
## JSON rules the exam checks

JSON (RFC 8259) has six value types: string, number, Boolean (`true`, `false`), `null`, object and array. An object is an unordered set of name/value pairs; an array is an ordered list.

| Rule | Valid | Invalid |
| --- | --- | --- |
| Keys are strings in double quotes | `{"vlan": 10}` | `{vlan: 10}`, `{'vlan': 10}` |
| Strings use double quotes | `"name": "users"` | `"name": 'users'` |
| Literals are lowercase | `true`, `false`, `null` | `True`, `False`, `None`, `NULL` |
| Commas separate items, no trailing comma | `[10, 20]` | `[10, 20,]` |
| Decimal numbers, no leading zero | `"vlan": 10` | `"vlan": 010`, `"vlan": 0x0A` |
| No comments | — | `// uplink`, `# uplink` |

Quotes change the type: `"mtu": 1500` is a number, `"mtu": "1500"` is valid JSON too, but the value is a string. An API that expects an integer may reject the second form with a 400 error.

> **Exam trap.** A printed Python dictionary is not JSON. `{'enabled': True, 'vrf': None}` uses single quotes, `True` and `None`: a JSON parser rejects it. The JSON text is `{"enabled": true, "vrf": null}`. When an exhibit shows single quotes or capitalized `True`, you are looking at Python, not at an API payload.

<!-- section: xml-rules | objectives: 1.1.1 -->
## XML rules and namespaces

An XML document is well formed when it has exactly one root element, every opening tag has its closing tag (or is self-closing, `<shutdown/>`), elements nest without overlapping, attribute values are quoted, and tag names match in case (`<Name>` does not close with `</name>`). The optional prolog `<?xml version="1.0" encoding="UTF-8"?>` comes first. The characters `<` and `&` inside text are written `&lt;` and `&amp;`.

Data can sit in an element's text or in an attribute. Both are legal; which one a payload uses is decided by its schema:

```text
<device type="router" id="1">
  <hostname>R1</hostname>
  <vlan>10</vlan>
  <vlan>20</vlan>
</device>
```

Here `type` and `id` are attributes of `device`; `hostname` and the two `vlan` elements are child elements. A list is simply a repeated element.

A **namespace** says which vocabulary (in network APIs, which YANG module) a name belongs to, so that two modules can both define `interface` without a clash. It is declared with `xmlns`, as a default namespace (`xmlns="urn:..."`) or with a prefix (`xmlns:if="urn:..."`, then `<if:interface>`). NETCONF and RESTCONF payloads always carry the namespace of their YANG module:

```text
<interfaces xmlns="urn:ietf:params:xml:ns:yang:ietf-interfaces">
  <interface>
    <name>GigabitEthernet1</name>
    <enabled>true</enabled>
  </interface>
  <interface>
    <name>Loopback0</name>
    <enabled>false</enabled>
  </interface>
</interfaces>
```

<!-- section: yaml-rules | objectives: 1.1.1 -->
## YAML rules and implicit typing

YAML expresses structure with indentation: a mapping is a set of `key: value` lines at the same indentation, a sequence is a set of `- item` lines. Indentation must use spaces; a tab used for indentation is a parsing error. A space is required after the colon (`vlan: 10`, not `vlan:10`). A file can hold several documents separated by `---`. JSON-like "flow" style is also accepted: `vlans: [10, 20]`, `owner: {name: netops}`.

```yaml
---
hostname: R1
vlans:
  - id: 10
    name: users
  - id: 20
    name: voice
banner: |
  Authorized access only
  Disconnect now if you are not authorized
```

`vlans` is a list of two mappings: `data["vlans"][1]["name"]` is `voice`. The block scalar `|` keeps line breaks; `>` folds them into spaces.

YAML guesses the type of unquoted values, which is convenient and a source of bugs. PyYAML, the usual Python library, follows YAML 1.1 rules:

| Unquoted value | Loaded by PyYAML as |
| --- | --- |
| `10` | Integer `10` |
| `1.10` | Float `1.1` (the trailing zero is lost) |
| `true`, `yes`, `on` | Boolean `True` |
| `false`, `no`, `off` | Boolean `False` |
| `~`, `null` or nothing | `None` |
| `010` | Integer `8` (leading zero = octal) |
| `2026-12-08` | A `datetime.date` |
| `'010'`, `"yes"` | Strings: quotes stop the guessing |

> **Exam trap.** Quote values that must stay strings: software versions (`"17.10"`), interface or port numbers with leading zeros, and words such as `yes`, `no`, `on` and `off`. Unquoted, they come back as floats, octal integers or Booleans.

<!-- section: json-in-python | objectives: 1.2.1 -->
## Parsing JSON in Python

The standard library module `json` converts in both directions. The letter `s` means "string": the `s` functions work on strings, the others on file objects.

| Function | Input | Output |
| --- | --- | --- |
| `json.loads(s)` | A JSON string (or bytes) | Python object |
| `json.load(fp)` | An open file | Python object |
| `json.dumps(obj)` | Python object | A JSON string |
| `json.dump(obj, fp)` | Python object and an open file | Writes JSON to the file |

| JSON | Python |
| --- | --- |
| object | `dict` |
| array | `list` |
| string | `str` |
| number (integer / real) | `int` / `float` |
| `true` / `false` | `True` / `False` |
| `null` | `None` |

```python
import json

payload = '''
{"response": {"hostname": "SW1",
              "interfaces": [{"name": "Gi1/0/1", "vlan": 10, "up": true},
                             {"name": "Gi1/0/2", "vlan": 20, "up": false}]}}
'''
data = json.loads(payload)           # dict
print(type(data))                    # <class 'dict'>
print(data["response"]["hostname"])  # SW1
print(data["response"]["interfaces"][1]["vlan"])  # 20

for intf in data["response"]["interfaces"]:
    if not intf["up"]:
        print(intf["name"])          # Gi1/0/2

with open("device.json") as f:       # a file: load, not loads
    device = json.load(f)

text = json.dumps(data, indent=2)    # str, pretty-printed
```

Navigate by type: a key in square brackets for every object (`["response"]`), an integer index for every array (`[1]`). `data["interfaces"]` on the example raises `KeyError`, because `interfaces` is inside `response`; `data["response"]["interfaces"]["name"]` raises `TypeError`, because `interfaces` is a list and needs an index or a loop. `dict.get("key")` returns `None` instead of raising when a key may be missing.

Useful details: `json.dumps` writes Python `True` and `None` as `true` and `null`, and a tuple as an array; `indent=2` pretty-prints (default `None`: one line); `sort_keys` defaults to `False`. Invalid input raises `json.JSONDecodeError`, a subclass of `ValueError`. With the `requests` library, `response.json()` does the `json.loads` for you.

> **Exam trap.** `json.loads` takes a string, `json.load` takes a file object; `json.dumps` returns a string, `json.dump` writes to a file. Swapping them is the most common distractor. After `json.loads`, the result is a `dict` or a `list`, never a JSON string, so string methods do not apply to it.

<!-- section: xml-in-python | objectives: 1.2.1 -->
## Parsing XML in Python

Two approaches appear in Cisco examples: the standard library's `xml.etree.ElementTree`, which gives a tree of elements, and the third-party `xmltodict`, which turns the document into dictionaries so that it can be navigated like JSON.

```python
import xml.etree.ElementTree as ET

xml_text = '<device type="router" id="1"><hostname>R1</hostname><vlan>10</vlan><vlan>20</vlan></device>'
root = ET.fromstring(xml_text)        # from a string; ET.parse("file.xml").getroot() from a file
print(root.tag)                       # device
print(root.attrib)                    # {'type': 'router', 'id': '1'}
print(root.get("type"))               # router
print(root.find("hostname").text)     # R1  (first matching child)
print([v.text for v in root.findall("vlan")])  # ['10', '20']  (all matching children)
```

| ElementTree | Returns |
| --- | --- |
| `ET.fromstring(text)` / `ET.parse(path).getroot()` | The root element |
| `elem.tag`, `elem.text`, `elem.attrib` | Tag name, text content, attributes as a `dict` |
| `elem.find(path)` | The first matching child, or `None` |
| `elem.findall(path)` | A list of all matching children |
| `elem.iter(tag)` | Every matching element at any depth |

With a namespace, the tag names include it as `{uri}name`: the root of the `ietf-interfaces` example is `{urn:ietf:params:xml:ns:yang:ietf-interfaces}interfaces`, and `root.find("interface")` returns `None`. Pass a prefix map instead: `root.findall("if:interface", {"if": "urn:ietf:params:xml:ns:yang:ietf-interfaces"})`.

```python
import xmltodict

data = xmltodict.parse(xml_text)
print(data["device"]["@type"])        # router  (attributes get an @ prefix)
print(data["device"]["hostname"])     # R1
print(data["device"]["vlan"])         # ['10', '20']  (repeated element -> list)
```

`xmltodict.parse` returns dictionaries: attributes become keys with `@`, a default namespace appears as an `@xmlns` key, and a repeated element becomes a list. Every value is a string: `'10'` and `'true'`, not `10` and `True`, because XML itself has no types. `xmltodict.unparse` converts a dictionary back to XML.

> **Exam trap.** With `xmltodict`, an element that appears once becomes a single value, not a list of one: if the device had one `vlan`, `data["device"]["vlan"]` would be `'10'`, and a loop over it would iterate over the characters `'1'` and `'0'`. Code that must always get a list uses `force_list` or checks the type.

<!-- section: yaml-in-python | objectives: 1.2.1 -->
## Parsing YAML in Python

YAML is not in the standard library: install the PyYAML package (`pip install pyyaml`) and `import yaml`.

```python
import yaml

with open("inventory.yml") as f:
    inventory = yaml.safe_load(f)       # dict or list, from a file or a string
print(inventory["vlans"][0]["id"])      # 10

docs = list(yaml.safe_load_all("a: 1\n---\nb: 2\n"))   # [{'a': 1}, {'b': 2}]
text = yaml.safe_dump({"hostname": "R1", "vlans": [10, 20]})
```

| Function | Use |
| --- | --- |
| `yaml.safe_load(stream)` | Parse one document using standard YAML tags only: the right choice for data from files and APIs |
| `yaml.safe_load_all(stream)` | Parse every document of a multi-document stream |
| `yaml.load(stream, Loader=...)` | Full loader; in PyYAML 6 the `Loader` argument is required, and with an unsafe loader a document can build arbitrary Python objects |
| `yaml.safe_dump(obj)` / `yaml.dump(obj)` | Serialize to YAML; keys are sorted by default |

YAML mappings become `dict`, sequences become `list`, and scalars get the types listed in the previous section. Unlike `json`, one function name handles strings and files: `safe_load` accepts either.

> **Exam trap.** `yaml.load` on untrusted input is a security risk, and `yaml.load(text)` without `Loader` raises `TypeError` in current PyYAML. When an option uses `yaml.safe_load`, it is the expected answer for reading configuration or API data.

<!-- section: choosing-a-format | objectives: 1.1.1, 1.2.1 -->
## Choosing and recognizing a format

| Situation | Answer |
| --- | --- |
| Exhibit with braces, double-quoted keys, `true`/`null` | JSON |
| Exhibit with tags, `xmlns`, attributes | XML |
| Exhibit with indentation, `- ` list items, `#` comments, no braces | YAML |
| File written and reviewed by people, needs comments (playbook, inventory) | YAML |
| NETCONF RPC or reply | XML |
| Compact payload for a REST API | JSON |
| Data must carry attributes or namespaces | XML |
| Read a JSON string from an API response | `json.loads(text)` or `response.json()` |
| Read a JSON file | `json.load(file)` |
| Read a YAML file safely | `yaml.safe_load(file)` |
| Find all `interface` elements in an XML document | `root.findall(...)`, or `xmltodict.parse` then a list |

<!-- section: key-points -->
## Key points

- JSON: double-quoted keys and strings, lowercase `true`/`false`/`null`, no comments, no trailing comma. Objects become `dict`, arrays become `list`.
- XML: one root, closed and properly nested tags, attributes and namespaces; values are text. NETCONF is XML only; RESTCONF is XML or JSON.
- YAML: indentation with spaces, `- ` for lists, `#` comments, a superset of JSON; quote values that must stay strings.
- `json.loads`/`json.dumps` work on strings, `json.load`/`json.dump` on files; invalid JSON raises `JSONDecodeError`.
- ElementTree: `find` returns the first match or `None`, `findall` a list, `.text` and `.attrib` hold the data; namespaced tags need the URI or a prefix map.
- `xmltodict`: `@` for attributes, repeated elements become lists, every value is a string.
- PyYAML: `yaml.safe_load` for data, `yaml.load` needs an explicit `Loader`.
