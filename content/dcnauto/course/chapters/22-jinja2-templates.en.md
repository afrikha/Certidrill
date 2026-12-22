Topic 2.2 asks you to **construct** configuration templates with Jinja2. The exam gives data in YAML and a template, then asks for the output, the missing line or the reason why the switch rejects the result. Jinja only produces text: it does not know that the text is NX-OS configuration. Everything that makes the text correct for a Nexus switch, such as the order of commands, the indentation and the VLAN list format, is your work.

<!-- section: data-and-rendering | objectives: 2.2.1 -->
## From the data to the configuration

One file describes a leaf. It contains values only, no NX-OS syntax:

```yaml
hostname: Leaf101
router_id: 10.0.0.11
vni_base: 10000
vlans:
  - {id: 100, name: web, gateway: 10.1.100.1/24, vrf: TENANT-A}
  - {id: 110, name: app, gateway: 10.1.110.1/24, vrf: TENANT-A}
  - {id: 200, name: backup}
uplinks:
  Ethernet1/49: {ip: 10.254.1.1/31, peer: Spine201}
  Ethernet1/50: {ip: 10.254.1.3/31, peer: Spine202}
servers:
  - {port: 10, name: web-01, vlans: [110, 100], vpc: 10}
  - {port: 11, name: bkp-01, vlans: [200]}
```

A short script renders it:

```python
import sys

import yaml
from jinja2 import Environment, FileSystemLoader, StrictUndefined

env = Environment(
    loader=FileSystemLoader("templates"),
    undefined=StrictUndefined,
    trim_blocks=True,
    lstrip_blocks=True,
)
with open(f"host_vars/{sys.argv[1]}.yml", encoding="utf-8") as f:
    data = yaml.safe_load(f)
print(env.get_template(sys.argv[2]).render(data), end="")
```

A template has three kinds of tags: `{{ value }}` prints, `{% statement %}` controls, `{# comment #}` disappears. Read a value with a dot or with brackets. Brackets are necessary for a key such as `uplinks["Ethernet1/49"]`, because of the slash.

`StrictUndefined` matters. VLAN 200 has no gateway, so look at what `ip address {{ vlans[2].gateway }}` gives:

| `undefined=` | Result |
| --- | --- |
| Default (`Undefined`) | `ip address ` with nothing after it: the error appears on the switch, in the middle of the change |
| `StrictUndefined` | `UndefinedError: 'dict object' has no attribute 'gateway'`: nothing is sent |

> **Exam trap.** A template that renders without an error is not necessarily correct. With the default setting, a misspelled variable produces an incomplete command. Even `{% if not v.gateway %}` works silently with the default class and fails with the strict one; `{% if v.gateway is defined %}` works with both. A key with the value `null` is defined, and it prints `None`.

<!-- section: loops-nx-os | objectives: 2.2.1 -->
## Loops over VLANs, SVIs and interfaces

```text
{% for v in vlans %}
vlan {{ v.id }}
  name {{ v.name | upper }}
  vn-segment {{ vni_base + v.id }}
{% endfor %}
{% for v in vlans if v.gateway is defined %}
interface Vlan{{ v.id }}
  no shutdown
  vrf member {{ v.vrf | default("default") }}
  ip address {{ v.gateway }}
  fabric forwarding mode anycast-gateway
{% endfor %}
```

```text
vlan 100
  name WEB
  vn-segment 10100
vlan 110
  name APP
  vn-segment 10110
vlan 200
  name BACKUP
  vn-segment 10200
interface Vlan100
  no shutdown
  vrf member TENANT-A
  ip address 10.1.100.1/24
  fabric forwarding mode anycast-gateway
interface Vlan110
  no shutdown
  vrf member TENANT-A
  ip address 10.1.110.1/24
  fabric forwarding mode anycast-gateway
```

- The filter in the `for` line (`if v.gateway is defined`) skips VLAN 200. `loop.first`, `loop.last` and `loop.length` then count only the items that are kept.
- `vni_base + v.id` works because both are integers in the YAML file. With `id: "100"`, a string, it raises a `TypeError`; write `v.id | int`.
- NX-OS accepts the prefix length in `ip address`, so no conversion to a subnet mask is needed.
- The order inside the block is part of the configuration: `vrf member` comes **before** `ip address`, because Cisco requires you to assign the interface to its VRF before you configure the address.

A dictionary needs its keys and its values. `dictsort` sorts by key, so that two renderings of the same data are identical and a comparison in Git stays clean:

```text
{% for name, link in uplinks | dictsort %}
interface {{ name }}
  description {{ link.peer }}
  no switchport
  mtu 9216
  ip address {{ link.ip }}
  no shutdown
{% endfor %}
```

**Nested loops** follow the levels of NX-OS. In this BGP template, the inner loop reads the neighbors of the VRF of the outer loop:

```text
router bgp {{ bgp.asn }}
  router-id {{ router_id }}
{% for vrf, conf in bgp.vrfs | dictsort %}
  vrf {{ vrf }}
  {% for n in conf.neighbors %}
    neighbor {{ n.ip }}
      remote-as {{ n.asn }}
    {% if n.bfd | default(false) %}
      bfd
    {% endif %}
      address-family ipv4 unicast
  {% endfor %}
{% endfor %}
```

> **Exam trap.** A variable changed with `set` inside a loop loses its value when the iteration ends. `{% set last = none %}` before the loop and `{% set last = v.id %}` in it still print `None` afterwards. Create `{% set ns = namespace(last=none) %}` and change `ns.last`: the result is `200`. An `if` block has no scope of its own: a variable set in it is visible after it.

<!-- section: conditionals | objectives: 2.2.1 -->
## Conditionals

```text
{% for s in servers %}
interface Ethernet1/{{ s.port }}
  description {{ s.name }}
  switchport
  switchport mode {{ "trunk" if s.vlans | length > 1 else "access" }}
  {% if s.vlans | length > 1 %}
  switchport trunk allowed vlan {{ s.vlans | sort | join(",") }}
  {% else %}
  switchport access vlan {{ s.vlans | first }}
  {% endif %}
  {% if s.vpc is defined %}
  channel-group {{ s.vpc }} mode active
  {% endif %}
  no shutdown
{% endfor %}
```

```text
interface Ethernet1/10
  description web-01
  switchport
  switchport mode trunk
  switchport trunk allowed vlan 100,110
  channel-group 10 mode active
  no shutdown
interface Ethernet1/11
  description bkp-01
  switchport
  switchport mode access
  switchport access vlan 200
  no shutdown
```

| Need | Expression |
| --- | --- |
| The key exists | `s.vpc is defined` |
| The key exists and is true | `n.bfd \| default(false)` |
| One value of a list | `role in ["leaf", "border"]` (`role == "leaf" or "border"` is always true) |
| A key of a dictionary that may be absent | `(p.qos \| default({})).mtu \| default(1500)` |
| Choice inside a line | `{{ "trunk" if ... else "access" }}` |
| At least one VLAN with a gateway | `vlans \| selectattr("gateway", "defined") \| list` |

The last expression decides on a line that must appear **once**, before the loop, such as `feature interface-vlan`:

```text
{% if vlans | selectattr("gateway", "defined") | list %}
feature interface-vlan
{% endif %}
```

A template that only adds lines never removes anything from the switch. If VLAN 110 disappears from the data, the new output does not mention it, and VLAN 110 stays configured. Removal needs either an explicit list of objects to delete (`no vlan 110`) or a method that compares the complete configuration.

<!-- section: output-modifiers | objectives: 2.2.1 -->
## Output modifiers: whitespace and indentation

"Output modifiers" is Cisco's wording, not a term of the Jinja documentation. It covers what changes the output without changing the data: environment options, the minus and plus signs in tags, and the filters of the next section.

| Setting | Effect | Python default | Ansible `template` module |
| --- | --- | --- | --- |
| `trim_blocks` | Removes the newline after a `{% %}` tag | Off | **On** |
| `lstrip_blocks` | Removes the spaces before a `{% %}` tag alone on its line | Off | Off |

| Sign | Effect |
| --- | --- |
| `{%-` or `{{-` | Removes all whitespace **before** the tag, newlines included |
| `-%}` or `-}}` | Removes all whitespace **after** the tag, newlines included |
| `{%+` | Keeps the spaces before this tag, despite `lstrip_blocks` |

Render the server template of the previous section with the options of the Ansible module, and the indented `{% if %}` tags leave their spaces in the output:

```text
interface Ethernet1/10
  description web-01
  switchport
  switchport mode trunk
    switchport trunk allowed vlan 100,110
      channel-group 10 mode active
    no shutdown
```

The indentation is not decoration for the tools that follow. The `cisco.nxos.nxos_config` module compares lines as they appear in the running configuration, indentation included, so a wrong level can make the task report a change at every run. Put the control tags in the first column, or set `lstrip_blocks: true` in the task.

The opposite mistake is more serious. In the first loop of the VLAN template, `{%- endfor %}` instead of `{% endfor %}` removes the newline after the last command:

```text
vlan 100
  name WEB
  vn-segment 10100vlan 110
  name APP
  vn-segment 10110vlan 200
  name BACKUP
  vn-segment 10200
```

> **Exam trap.** Empty lines and extra spaces come from a **missing** option or minus sign. Commands glued together come from a minus sign **too many**. Decide which of the two you see before you choose the correction.

<!-- section: filters | objectives: 2.2.1 -->
## Filters for data center configurations

A filter takes the value on its left. Several filters run from left to right.

| Need on NX-OS | Expression | Result with the data above |
| --- | --- | --- |
| VLAN list of a trunk | `servers[0].vlans \| sort \| join(",")` | `100,110` |
| IDs of the VLANs with an SVI | `vlans \| selectattr("gateway", "defined") \| map(attribute="id") \| join(",")` | `100,110` |
| VLANs without an SVI | `vlans \| rejectattr("gateway", "defined") \| map(attribute="id") \| list` | `[200]` |
| All VRFs, once each | `vlans \| map(attribute="vrf", default="default") \| unique \| join(",")` | `TENANT-A,default` |
| Address without the prefix length | `uplinks["Ethernet1/49"].ip.split("/")[0]` | `10.254.1.1` |
| Value if the key is absent | `mtu \| default(9216)` | `9216` |
| Value if the text is absent or empty (`true` also replaces `false`, 0 and `null`) | `desc \| default("UNUSED", true)` | `UNUSED` |
| Numbers stored as text, in numeric order | `["110", "20"] \| map("int") \| sort \| join(",")` | `20,110` |
| Several lines, all indented | `text \| indent(2, first=true)` | Without `first=true`, the first line isn't indented |
| Groups of a fixed size | `[10, 20, 30, 40, 50] \| batch(2) \| list` | `[[10, 20], [30, 40], [50]]` |

`map("int")` applies the filter to each item. Without it, `sort` compares text character by character, and 110 comes before 20. In the same way, `length` counts the items of a list but the characters of a text.

Without `join`, Python's notation goes to the switch: `switchport trunk allowed vlan [110, 100]`, which NX-OS rejects.

A long VLAN list can be cut into several commands. The first one sets the list, the next ones must **add** to it, since a second command without `add` would replace the first:

```text
{% for chunk in [10, 20, 30, 40, 50] | batch(2) %}
  switchport trunk allowed vlan {{ "add " if not loop.first }}{{ chunk | join(",") }}
{% endfor %}
```

```text
  switchport trunk allowed vlan 10,20
  switchport trunk allowed vlan add 30,40
  switchport trunk allowed vlan add 50
```

**JSON payloads.** For NX-API or gNMI, do not write braces and commas by hand. Build the structure and let `tojson` print it. Printing the object directly gives Python text, with `'name'`, `True` and `None`, which is not JSON:

| Expression | Output |
| --- | --- |
| `{{ body }}` | `{'name': 'WEB', 'enabled': True, 'x': None}` |
| `{{ body \| tojson }}` | `{"enabled": true, "name": "WEB", "x": null}` |

If you do write a list by hand, `{{ "," if not loop.last }}` avoids the comma after the last item.

`ansible.utils.ipaddr` and the other `ansible.*` filters come from Ansible collections. In a plain Python script, the same template stops with `No filter named`.

<!-- section: reuse-and-check | objectives: 2.2.1 -->
## Reuse, checks and delivery

| Tool | Use |
| --- | --- |
| `{% macro svi(vlan, mtu=9216) %}` | A block that you call like a function: `{{ svi(v) }}` |
| `{% include "ntp.j2" %}` | Inserts another template, which **sees** the current variables |
| `{% extends "leaf.j2" %}` | Starts from a base template and replaces its `{% block %}` parts; `{{ super() }}` prints the content of the base block |
| `{% import "macros.j2" as m %}` | Loads macros: `{{ m.svi(v) }}`; they **do not see** the variables unless you add `with context` |

A macro ends with its own newline, so calls in a loop leave an empty line between two blocks. `{%- endfor %}` is right in that case, unlike in the VLAN template.

| Message | Meaning |
| --- | --- |
| `Unexpected end of template ... 'endfor'` | A block is not closed; nothing was rendered |
| `UndefinedError: 'dict object' has no attribute 'vrf'` | One item of the list has no such key: add `default`, or filter with `selectattr` |
| `TypeError: can only concatenate str (not "int") to str` | A number was read as text: use `int`, or `~` to join text |
| `No filter named` | Spelling, or a filter that exists only in Ansible |

Then the text must reach the switch:

- With Ansible, render the file with `ansible.builtin.template`, or pass `lookup("ansible.builtin.template", ...)` to the `content` option of `nxos_config`. Its `src` option will no longer process Jinja2 templates from January 2028.
- Write full commands (`shutdown`, not `shut`), as the running configuration shows them. Abbreviated commands are not idempotent in `nxos_config`.
- Do not give a rendered file directly to `configure replace`. NX-OS expects a **complete** configuration, in the order of the running configuration, and Cisco warns that a file written by hand can fail. Apply the template to a test switch, then export its running configuration.

> **Exam tip.** To predict an output, work in this order: which items pass the `for ... if`, which branch is taken for each one, what the filters return, then the newlines. Most wrong answers differ only in the last step.

<!-- section: key-points -->
## Key points

- Data in YAML, logic in the template; `StrictUndefined` stops the rendering when a variable is missing.
- `for ... if` filters items, `dictsort` gives a stable order, `namespace` carries a value out of a loop.
- On NX-OS: `vrf member` before `ip address`, prefix length accepted, `join(",")` for VLAN lists, `add` for the following trunk commands.
- `trim_blocks` removes newlines after tags (on in the Ansible module), `lstrip_blocks` removes spaces before tags (off there).
- Too many blank lines: an option is missing. Glued commands: one minus sign too many.
- `selectattr`, `map`, `unique`, `join` build lists; `default(x, true)` also covers empty text; `tojson` produces valid JSON.
- `include` sees the variables, `import` does not. A template that no longer mentions an object does not remove it from the switch.
